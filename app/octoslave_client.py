"""Thin client for submitting a task to the OctoSlave agent and retrieving files.

The OctoSlave web UI exposes a WebSocket at ``/ws`` and a file-view REST endpoint at
``/api/files/view/{path}``.  We use those rather than importing Octoslave internals,
because this app should run as a standalone service that only needs the agent URL.
"""
from __future__ import annotations

import json
import re
import threading
import time
import uuid
from pathlib import Path
from typing import Callable

import requests
import websocket

from .config import MAX_POLL_SECONDS, OCTOSLAVE_URL, RUNS_DIR


def _http_url() -> str:
    return OCTOSLAVE_URL.rstrip("/")


def _ws_url() -> str:
    url = _http_url()
    if url.startswith("https://"):
        return url.replace("https://", "wss://", 1) + "/ws"
    return url.replace("http://", "ws://", 1) + "/ws"


def _file_url(path: str | Path) -> str:
    return f"{_http_url()}/api/files/view/{Path(path).resolve()}"


# ---------------------------------------------------------------------------
# Progress filtering helpers — surface *interesting* progress, not tool plumbing
# ---------------------------------------------------------------------------

# Two consecutive capitalised words → likely a person's full name.
# Allow internal hyphen/apostrophe (e.g. "Marquis de Sade" won't match, but
# "Eric Harris", "Elliot Rodger", "Charles Manson" will).
_PERSON_RE = re.compile(
    r"\b([A-Z][a-zA-Z]+(?:[-'][A-Z]?[a-zA-Z]+)?\s+[A-Z][a-zA-Z]+(?:[-'][A-Z]?[a-zA-Z]+)?)\b"
)

# Skip noisy raw plumbing events.
_IGNORED_TYPES = {"reasoning", "stream_start", "stream_end", "token", "config", "ok"}

# Phrases that suggest the agent is comparing/discarding/selecting a person.
_SELECTION_WORDS = {
    "match", "candidate", "consider", "select", "compare", "similar",
    "overlap", "echo", "mirror", "resemble", "parallel", "top",
    "shortlist", "finalist", "distill", "combine", "merge",
}

# Names / phrases that are not real people.
_NAME_BLOCKLIST = {
    "the user", "we can", "this is", "there is", "i think", "i believe",
    "source reflection", "life compass", "new type", "top type", "final report",
    "html report", "research notes", "distilled persona", "path of life",
    "the culture", "enlightenment values", "fairness cooperation",
    "my twisted", "key life", "shared threads", "composite persona",
    "path of", "source reflection", "task list", "still thinking",
    "similar people", "distilled composite", "answers in character",
    "the industrial", "columbine high", "share flipboard", "email and",
    "lifecompass reflection", "search strategy", "the rejector", "segoe ui",
    "nazi germany", "eric david", "law enforcement", "denver westword",
    "articles january", "history chick", "most notorious", "far-right extremist",
    "love it", "add path", "cautionary profile", "reflection analysis",
    "persona study", "times new", "jesus christ", "similar public",
    "life arcs", "persona sketch", "vex harlow", "helvetica neue",
    "discover gg", "updated june", "died today", "natural causes",
    "parts of", "man behind", "serial killer", "send report",
    "night stalker", "stalker ken", "whippoorwill hollow", "los ange",
}

# Light set of common words that make a regex-matched bigram obviously not a
# real person.  We keep the list short so the log stays lively and fun, while
# filtering out the worst search-result noise ("Amazon.com:", "From Wikipedia",
# "URL", "http").  A little eccentricity in the live feed is fine.
_NOISE_WORDS = {
    "url", "http", "https", "wikipedia", "wikiquote", "amazon", "pinterest",
    "tiktok", "scrolller", "looksmax", "forum", "faculty", "medicine",
    "best", "quotes", "quote", "share", "flipboard", "email",
    "that", "are", "weirdly", "not", "being", "industrial", "high",
    "school", "papers", "self", "improvement", "from", "the", "a", "an",
}


def _extract_people(text: str, max_people: int = 2) -> list[str]:
    """Return a list of likely full names found in *text*."""
    seen = set()
    people = []
    for name in _PERSON_RE.findall(text):
        key = name.lower()
        if key in _NAME_BLOCKLIST or key in seen:
            continue
        # Skip all-uppercase / title-case noise like "TOP 25" or "URL".
        if len(name) < 6 or name.isupper():
            continue
        # Skip bigrams whose component words look like obvious page/URL noise
        # rather than real names (e.g. "From Wikipedia", "Amazon.com:").
        tokens = key.split()
        if len(tokens) >= 2 and any(tok in _NOISE_WORDS for tok in tokens):
            continue
        seen.add(key)
        people.append(name)
        if len(people) >= max_people:
            break
    return people


def _search_topic(text: str) -> str | None:
    """Extract a clean search topic from a web_search query or summary string."""
    # The agent sends the raw query directly in `summary` / args_preview.query,
    # not as a function-call string, so just return the trimmed text when it is
    # a sensible human-readable query.
    t = text.strip().strip('"').strip("'")
    if t and not t.startswith("http") and len(t) <= 120:
        return t[:80]
    return None


def _looks_like_person_query(text: str) -> str | None:
    """If a search query is clearly about a person, return that person's name."""
    people = _extract_people(text, max_people=1)
    if people:
        return people[0]
    return None


def _phase_label(text: str) -> str | None:
    """Map a short agent status text to a friendly phase label."""
    t = text.strip().lower()
    if "orient" in t:
        return "Orienting in workspace…"
    if ("plan" in t or "deciding" in t) and len(text) < 200:
        return "Planning the research…"
    if "distill" in t or "composite" in t:
        return "Distilling the composite persona…"
    if "writing" in t and "report" in t:
        return "Writing the HTML report…"
    if "verify" in t or "check" in t and "report" in t:
        return "Verifying the report…"
    if "finaliz" in t:
        return "Finalizing report…"
    return None


_MOOD_RE = re.compile(r'MOOD:\s*\{\s*"mood"\s*:\s*"([^"]+)"\s*,\s*"palette"\s*:\s*([^}]+)\s*\}')


def _parse_palette(raw: str) -> list[str] | str:
    """The agent may emit palette as a string or a JSON array of hexes."""
    raw = raw.strip()
    # JSON array of hexes.
    if raw.startswith("["):
        try:
            parsed = json.loads(raw.replace("'", '"'))
            if isinstance(parsed, list) and all(isinstance(c, str) for c in parsed):
                return parsed
        except Exception:
            pass
    # Comma-separated hex list.
    if "#" in raw:
        parts = re.findall(r"#[0-9a-fA-F]{3,6}", raw)
        if len(parts) >= 3:
            return parts
    return raw.strip().strip('"').strip("'")


def extract_mood(text: str) -> dict | None:
    """Look for a JSON mood/palette marker in the agent's final message.

    Also tolerate stray backticks that the model sometimes emits around
    literals copied from the prompt.
    """
    t = (text or "").replace("`", "")
    m = _MOOD_RE.search(t)
    if m:
        return {"mood": m.group(1).lower().strip(), "palette": _parse_palette(m.group(2))}
    return None


def extract_mood_from_file(path: str | Path) -> dict | None:
    """Fallback: scan the generated report.html for a mood meta tag."""
    try:
        content = Path(path).read_text(encoding="utf-8", errors="ignore")
    except Exception:
        return None
    m = re.search(r'<meta\s+name=["\']lifecompass-mood["\']\s+content=(["\'])([^>]+?)\1', content)
    if not m:
        m = re.search(r'<meta\s+content=(["\'])([^>]+?)\1\s+name=["\']lifecompass-mood["\']', content)
    if m:
        try:
            return json.loads(m.group(2))
        except Exception:
            return None
    return None


def detect_mood_from_events(events: list[dict], report_path: str | Path | None = None) -> dict | None:
    """Scan event stream (and optionally the report file) for a mood/palette marker."""
    for ev in reversed(events):
        mood = extract_mood(_event_text(ev))
        if mood:
            return mood
    if report_path:
        return extract_mood_from_file(report_path)
    return None


def _should_surface_person_in_context(text: str) -> bool:
    low = text.lower()
    return any(w in low for w in _SELECTION_WORDS) and bool(_extract_people(text, max_people=1))


def _event_text(event: dict) -> str:
    """Flatten an OctoSlave event into a single searchable string.

    OctoSlave tool events carry their payload in different fields depending on
    the event type — `text` for info/plan/reasoning, `summary` for tool_call,
    `preview` for tool_result, plus structured `args_preview`.  The old code
    only read `text`, which is empty for every tool_call/tool_result, so no
    people were ever surfaced.  We assemble everything here.
    """
    parts = [str(event.get("text", "") or ""),
             str(event.get("summary", "") or ""),
             str(event.get("preview", "") or "")]
    ap = event.get("args_preview")
    if isinstance(ap, dict):
        parts.append(" ".join(str(v) for v in ap.values()))
    elif ap:
        parts.append(str(ap))
    return " ".join(p for p in parts if p)


def _dedup_seen(label: str) -> bool:
    """Return True if *label* is new (record it); False if already emitted."""
    if not hasattr(format_progress_line, "_seen_labels"):
        format_progress_line._seen_labels = set()
    if label in format_progress_line._seen_labels:
        return False
    format_progress_line._seen_labels.add(label)
    return True


def extract_person_names(event: dict) -> list[str]:
    """Return any person names detected in the event payload."""
    if event.get("type", "") in _IGNORED_TYPES:
        return []
    text = _event_text(event)
    return _extract_people(text[:1200], max_people=3)


def format_progress_line(event: dict) -> str | None:
    """Turn a raw OctoSlave event into a brief, interesting user-facing status line.

    We intentionally ignore raw token/reasoning plumbing.  Instead we surface:
      - research phases (planning, distilling, writing…)
      - people being searched or read about
      - candidates being considered / selected
      - files being written
    """
    mtype = event.get("type", "")
    if mtype in _IGNORED_TYPES:
        return None

    text = _event_text(event).strip()
    name = str(event.get("name", "") or "")

    # Phase labels from info / plan events.
    phase = _phase_label(str(event.get("text", "") or ""))
    if phase:
        if _dedup_seen(phase):
            return phase

    # Tool calls: surface web_search / web_fetch queries and write_file saves.
    if mtype == "tool_call":
        ap = event.get("args_preview") or {}
        if name == "web_search":
            query = ""
            if isinstance(ap, dict):
                query = str(ap.get("query", "") or "")
            if not query:
                query = str(event.get("summary", "") or "")
            person = _looks_like_person_query(query)
            if person:
                return f"Searching for {person}…"
            topic = _search_topic(query)
            if topic and len(topic) > 8:
                return f"Searching: {topic}…"
            return None
        if name == "web_fetch":
            url = ""
            if isinstance(ap, dict):
                url = str(ap.get("url", "") or "")
            if not url:
                url = str(event.get("summary", "") or "")
            person = _looks_like_person_query(url)
            if person:
                return f"Reading about {person}…"
            if url and url.startswith("http"):
                return f"Fetching source…"
            return None
        if name == "write_file":
            fname = ""
            if isinstance(ap, dict):
                fname = str(ap.get("path", "") or ap.get("filename", "") or "")
            if not fname:
                fname = str(event.get("summary", "") or "")
            # Reduce to basename for readability.
            fname = fname.split("/")[-1] if fname else ""
            if fname:
                label_map = {
                    "research_notes.md": "Writing research notes…",
                    "distilled_persona.md": "Distilling the composite persona…",
                    "report.html": "Writing the HTML report…",
                }
                return label_map.get(fname, f"Writing {fname}…")
            return None
        if name in ("list_dir", "bash", "read_file", "todo_write"):
            return None
        return None

    # Tool results: surface people discovered in search/fetch results.
    if mtype == "tool_result":
        # Only mine results that carry biographical content.
        if name in ("web_search", "web_fetch"):
            people = _extract_people(text[:1200], max_people=2)
            if people:
                if len(people) == 1:
                    return f"Found candidate: {people[0]}"
                return f"Found candidates: {people[0]}, {people[1]}"
        return None

    # Info / plan / token-free text can mention matches or phases.
    if mtype in ("info", "plan"):
        # A discovered/selected person in natural language.
        if _should_surface_person_in_context(text):
            found = _extract_people(text[:400], max_people=1)
            if found:
                person = found[0]
                low = text.lower()
                if any(w in low for w in {"select", "final", "top", "shortlist"}):
                    return f"Selected candidate: {person}"
                return f"Considering {person}…"

        # General phase labels again (without dedup, since info may repeat).
        general_phase = _phase_label(str(event.get("text", "") or ""))
        if general_phase:
            return general_phase

        # Short success / milestone lines.
        if len(text) < 200 and any(w in text.lower() for w in {"found", "matched", "identified", "candidate"}):
            people = _extract_people(text, max_people=1)
            if people:
                return f"Found candidate: {people[0]}"
            return text[:120]

        return None

    if mtype in ("done", "_sentinel"):
        return "Report ready — opening…"

    return None


# ---------------------------------------------------------------------------
# WebSocket agent client
# ---------------------------------------------------------------------------

def submit_agent_task(
    task: str,
    run_id: str | None = None,
    progress_callback: Callable[[dict], None] | None = None,
) -> dict:
    """Submit a task to the OctoSlave agent and block until it finishes.

    ``progress_callback`` receives a dict: ``{"text": str, "names": [str]}``.
    ``text`` is the human-facing status line; ``names`` is a list of real-person
    names detected in the same raw event so the UI can highlight them.
    """
    run_id = run_id or uuid.uuid4().hex[:12]
    run_dir = RUNS_DIR / run_id
    run_dir.mkdir(parents=True, exist_ok=True)

    report_path = run_dir / "report.html"

    events: list[dict] = []
    done = threading.Event()
    result: dict = {"ok": False, "run_id": run_id, "events": events}
    error_text: list[str] = []

    last_progress_time = time.time()
    heartbeat_interval = 18.0  # seconds; keep quiet unless truly idle

    def emit_progress(line: str):
        nonlocal last_progress_time
        last_progress_time = time.time()
        if progress_callback:
            try:
                progress_callback({"text": line, "names": []})
            except Exception:
                pass

    def on_message(ws, raw):
        try:
            msg = json.loads(raw)
        except json.JSONDecodeError:
            return
        events.append(msg)

        mtype = msg.get("type", "")
        text = msg.get("text", "")

        if mtype in ("done", "_sentinel"):
            done.set()
        elif mtype == "error":
            error_text.append(str(text))

        line = format_progress_line(msg)
        names = extract_person_names(msg)
        # Emit even when there is no printable line: a names-only payload lets
        # the UI summon the person's ghost without adding a log entry.
        if line or names:
            last_progress_time = time.time()
            if progress_callback:
                try:
                    progress_callback({"text": line or "", "names": names})
                except Exception:
                    pass

    def on_error(ws, exc):
        error_text.append(str(exc))
        done.set()

    def on_close(ws, status, msg):
        done.set()

    # Heartbeat thread: keeps the UI alive during long silent model-thinking gaps.
    # NOTE: `last_progress_time` is shared with emit_progress, so we must declare
    # it nonlocal — otherwise the assignment below makes it a local and the read
    # raises UnboundLocalError on the first iteration (the original bug).
    def heartbeat():
        nonlocal last_progress_time
        while not done.is_set():
            if time.time() - last_progress_time > heartbeat_interval:
                emit_progress("Still thinking…")
                last_progress_time = time.time()
            time.sleep(1.0)

    hb_thread = threading.Thread(target=heartbeat, daemon=True)
    hb_thread.start()

    ws_app = websocket.WebSocketApp(
        _ws_url(),
        on_message=on_message,
        on_error=on_error,
        on_close=on_close,
    )

    ws_thread = threading.Thread(target=ws_app.run_forever, daemon=True)
    ws_thread.start()

    connected = False
    for _ in range(50):
        if ws_app.sock and ws_app.sock.connected:
            connected = True
            break
        time.sleep(0.1)
    if not connected:
        ws_app.close()
        return {"ok": False, "error": f"Could not connect to OctoSlave agent at {_ws_url()}", "run_id": run_id}

    ws_app.send(json.dumps({"type": "set_working_dir", "working_dir": str(run_dir.resolve())}))
    time.sleep(0.1)

    ws_app.send(json.dumps({
        "type": "chat",
        "message": task,
        "mode": "standard",
        "working_dir": str(run_dir.resolve()),
    }))

    finished = done.wait(timeout=MAX_POLL_SECONDS)
    ws_app.close()

    if error_text and not finished:
        return {"ok": False, "error": "; ".join(error_text), "run_id": run_id}

    if not finished:
        return {"ok": False, "error": "Agent did not finish within the time limit.", "run_id": run_id}

    time.sleep(0.5)
    if not report_path.exists():
        files = [str(p) for p in run_dir.iterdir()]
        return {
            "ok": False,
            "error": f"report.html was not generated. Files in run dir: {files}",
            "run_id": run_id,
        }

    local_report = run_dir / "report.html"
    result.update({
        "ok": True,
        "report_path": str(local_report.resolve()),
        "run_id": run_id,
    })
    return result


def fetch_report_from_agent(path: str | Path) -> bytes:
    """Fetch a file that the OctoSlave agent generated."""
    url = _file_url(path)
    resp = requests.get(url, timeout=30)
    resp.raise_for_status()
    return resp.content
