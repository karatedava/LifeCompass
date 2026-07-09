"""Flask backend for the LifeCompass web app."""
from __future__ import annotations

import json
import os
import queue
import re
import threading
import time
import uuid
from pathlib import Path

from flask import Flask, Response, jsonify, redirect, render_template, request, send_from_directory, session, stream_with_context, url_for
from flask_cors import CORS

from .config import APP_PASSWORD, JUDGES_DIR, MAX_WORDS, RUNS_DIR, SECRET_KEY
from .octoslave_client import submit_agent_task, detect_mood_from_events
from .prompts import build_lifecompass_task


def list_judges() -> list[dict]:
    """Return all available judge profiles found in JUDGES_DIR at runtime."""
    judges = [{"id": "", "name": "None"}]
    if not JUDGES_DIR.exists():
        return judges
    for path in sorted(JUDGES_DIR.glob("*.md")):
        # Use the markdown H1 title as the display name, fallback to filename.
        text = path.read_text(encoding="utf-8")
        name = path.stem.replace("_", " ").title()
        for line in text.splitlines():
            if line.startswith("#"):
                name = line.lstrip("#").strip()
                break
        judges.append({"id": path.name, "name": name})
    return judges


def load_judge_profile(judge_id: str | None) -> str | None:
    """Load a judge profile markdown file by filename; return None if absent or empty."""
    if not judge_id:
        return None
    path = JUDGES_DIR / judge_id
    if not path.exists() or not path.is_file():
        return None
    return path.read_text(encoding="utf-8")

def resolve_mood(mood_name: str | None, palette: list[str] | None = None) -> dict:
    """Return a mood theme, building one dynamically from a hex palette if needed."""
    from .mood_themes import build_theme, PRESET_THEMES
    if palette:
        try:
            return build_theme(palette, mood_name or "custom")
        except Exception:
            pass
    if not mood_name:
        return PRESET_THEMES["neutral"]
    return PRESET_THEMES.get(mood_name.lower(), PRESET_THEMES["neutral"])


app = Flask(__name__, template_folder="templates", static_folder="static")
app.secret_key = SECRET_KEY
CORS(app)


# Routes that do not require authentication.
PUBLIC_PATHS = {
    "login",
    "static",
    "health",
}


def _is_public_endpoint() -> bool:
    """Return True if the current request endpoint is public."""
    if not APP_PASSWORD:
        # Auth is disabled when no password is configured.
        return True
    endpoint = request.endpoint
    if endpoint is None:
        return False
    # Blueprint endpoints come as "bp.view"; check the view name.
    view_name = endpoint.rsplit(".", 1)[-1]
    return view_name in PUBLIC_PATHS


@app.before_request
def require_auth():
    """Redirect unauthenticated users to the login page."""
    if _is_public_endpoint():
        return None
    if not session.get("authenticated"):
        if request.path.startswith("/api/"):
            return jsonify({"ok": False, "error": "Authentication required."}), 401
        return redirect(url_for("login"))


@app.route("/login", methods=["GET", "POST"])
def login():
    """Password-only login page."""
    if not APP_PASSWORD:
        session["authenticated"] = True
        return redirect(url_for("index"))

    error = None
    if request.method == "POST":
        password = (request.form.get("password") or "").strip()
        if password == APP_PASSWORD:
            session["authenticated"] = True
            next_url = request.args.get("next") or url_for("index")
            # Prevent open redirects to external hosts.
            if not next_url.startswith("/"):
                next_url = url_for("index")
            return redirect(next_url)
        error = "The seal remains closed."
    return render_template("login.html", error=error)


@app.route("/logout")
def logout():
    """Clear the session and return to login."""
    session.clear()
    return redirect(url_for("login"))


def _word_count(text: str) -> int:
    return len(re.findall(r"\b\w+\b", text))


@app.route("/")
def index():
    return render_template("intro.html")


@app.route("/reflect")
def reflect():
    return render_template("reflect.html")


@app.route("/api/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/api/judges")
def judges():
    return jsonify({"judges": list_judges()})


# Descriptions shown on the intro page for each judge card.
JUDGE_DESCRIPTIONS: dict[str, str] = {
    "andrew_tate.md": (
        "A modern gladiator. His verdict is blunt, muscular, and merciless: "
        "weakness is sin, strength is salvation, and excuses burn on contact."
    ),
    "jordan_b_peterson.md": (
        "A clinical prophet of order and chaos. He names the lie at the center of a life, "
        "points to the coming catastrophe, and demands responsibility."
    ),
    "old_testament_god.md": (
        "The Divine. His word comes as thunder, law, and fire — a verdict, not a therapy session, "
        "weighing your deeds and idols against the dust."
    ),
}


def list_judge_details() -> list[dict]:
    """Return judge metadata including a local portrait URL and description."""
    details = []
    for judge in list_judges():
        judge_id = judge["id"]
        if not judge_id:
            continue
        # Each judge gets a fixed portrait SVG path.
        slug = Path(judge_id).stem
        # Prefer a real downloaded portrait if available, else fall back to SVG.
        for ext in (".png", ".jpg", ".jpeg", ".webp", ".svg"):
            candidate = JUDGES_DIR.parent / "static" / "portraits" / f"{slug}{ext}"
            if candidate.exists():
                portrait = f"/static/portraits/{slug}{ext}"
                break
        else:
            portrait = f"/static/portraits/{slug}.svg"
        details.append({
            "id": judge_id,
            "name": judge["name"],
            "portrait_url": portrait,
            "description": JUDGE_DESCRIPTIONS.get(judge_id, ""),
        })
    return details


@app.route("/api/judges-details")
def judges_details():
    return jsonify({"judges": list_judge_details()})


@app.route("/api/submit", methods=["POST"])
def submit():
    data = request.get_json(silent=True) or {}
    reflection = (data.get("reflection") or "").strip()
    judge_id = (data.get("judge") or "").strip() or None

    if not reflection:
        return jsonify({"ok": False, "error": "Reflection cannot be empty."}), 400

    words = _word_count(reflection)
    if words > MAX_WORDS:
        return jsonify({
            "ok": False,
            "error": f"Reflection is {words} words; the limit is {MAX_WORDS}.",
        }), 400

    judge_profile = load_judge_profile(judge_id)
    task = build_lifecompass_task(reflection, max_words=MAX_WORDS, judge_profile=judge_profile)
    result = submit_agent_task(task)

    if not result.get("ok"):
        return jsonify({
            "ok": False,
            "error": result.get("error", "Unknown agent error."),
            "run_id": result.get("run_id"),
        }), 500

    run_id = result["run_id"]
    report_path = RUNS_DIR / run_id / "report.html"
    mood = detect_mood_from_events(result.get("events", []), report_path=report_path)
    return jsonify({
        "ok": True,
        "run_id": run_id,
        "report_url": f"/runs/{run_id}/report.html",
        "mood": mood["mood"] if mood else None,
        "palette": mood["palette"] if mood else None,
    })


@app.route("/api/submit-stream", methods=["POST"])
def submit_stream():
    """Server-sent events endpoint that streams concise progress lines.

    Each event is a JSON object:
      {"type": "progress", "text": "..."}
      {"type": "done", "ok": true, "report_url": "...", "run_id": "..."}
      {"type": "error", "text": "..."}
    """
    data = request.get_json(silent=True) or {}
    reflection = (data.get("reflection") or "").strip()
    judge_id = (data.get("judge") or "").strip() or None

    if not reflection:
        return jsonify({"ok": False, "error": "Reflection cannot be empty."}), 400

    words = _word_count(reflection)
    if words > MAX_WORDS:
        return jsonify({
            "ok": False,
            "error": f"Reflection is {words} words; the limit is {MAX_WORDS}.",
        }), 400

    judge_profile = load_judge_profile(judge_id)
    task = build_lifecompass_task(reflection, max_words=MAX_WORDS, judge_profile=judge_profile)

    def event_stream():
        q: queue.Queue = queue.Queue()
        result_holder: dict = {}

        def _set_run_id(run_id: str):
            result_holder["run_id"] = run_id

        def progress_callback(payload: dict):
            q.put({
                "type": "progress",
                "text": payload.get("text", ""),
                "names": payload.get("names", []),
            })

        def worker():
            try:
                run_id = uuid.uuid4().hex[:12]
                _set_run_id(run_id)
                result = submit_agent_task(task, run_id=run_id, progress_callback=forward_progress)
                result_holder.update(result)
            except Exception as exc:
                result_holder.update({"ok": False, "error": str(exc)})
            finally:
                q.put(None)  # sentinel

        # Shared state to deduplicate mood/image events across the probe and progress hook.
        last_mood_key: list[str | None] = [None]
        last_queries_key: list[str | None] = [None]

        def _emit_mood_from_file(mood_path: Path) -> None:
            try:
                mood = json.loads(mood_path.read_text(encoding="utf-8"))
                if not isinstance(mood, dict):
                    return
            except Exception:
                return
            palette = mood.get("palette")
            # Accept palette as a list of hexes; stringify for dedup key.
            palette_key = json.dumps(palette, separators=(",", ":")) if isinstance(palette, list) else str(palette)
            key = f"{mood.get('mood')}:{palette_key}"
            if key == last_mood_key[0]:
                return
            last_mood_key[0] = key
            q.put({"type": "mood", "mood": mood.get("mood"), "palette": palette})

        def _emit_image_queries_from_file(queries_path: Path) -> None:
            try:
                data = json.loads(queries_path.read_text(encoding="utf-8"))
                if not isinstance(data, dict):
                    return
                queries = data.get("queries")
                if not isinstance(queries, list) or not queries:
                    return
            except Exception:
                return
            key = json.dumps(queries, separators=(",", ":"))
            if key == last_queries_key[0]:
                return
            last_queries_key[0] = key
            q.put({"type": "image_queries", "queries": queries})

        def mood_probe():
            # Watch mood.json and image_queries.json in the run directory for live updates.
            # Poll quickly so the page feels like mood is constantly shifting.
            while not result_holder.get("ok") and not result_holder.get("error"):
                time.sleep(0.3)
                run_id = result_holder.get("run_id")
                if not run_id:
                    continue
                mood_path = RUNS_DIR / run_id / "mood.json"
                if mood_path.exists():
                    _emit_mood_from_file(mood_path)
                queries_path = RUNS_DIR / run_id / "image_queries.json"
                if queries_path.exists():
                    _emit_image_queries_from_file(queries_path)

        def forward_progress(payload: dict):
            progress_callback(payload)
            # Also immediately check for mood.json / image_queries.json updates after each progress event,
            # so the UI reacts as soon as the agent writes a new mood.
            run_id = result_holder.get("run_id")
            if not run_id:
                return
            mood_path = RUNS_DIR / run_id / "mood.json"
            if mood_path.exists():
                _emit_mood_from_file(mood_path)
            queries_path = RUNS_DIR / run_id / "image_queries.json"
            if queries_path.exists():
                _emit_image_queries_from_file(queries_path)

        mood_thread = threading.Thread(target=mood_probe, daemon=True)
        mood_thread.start()

        thread = threading.Thread(target=worker, daemon=True)
        thread.start()

        yield f"data: {json.dumps({'type': 'progress', 'text': 'Connecting to agent…', 'names': []})}\n\n"

        while True:
            event = q.get()
            if event is None:
                break
            yield f"data: {json.dumps(event)}\n\n"
            # Explicit flush helps small mood events reach the browser immediately.
            import sys as _sys
            if hasattr(_sys.stdout, "flush"):
                try:
                    _sys.stdout.flush()
                except Exception:
                    pass

        result = result_holder
        run_id = result.get("run_id")
        report_path = RUNS_DIR / run_id / "report.html" if run_id else None
        # Final fallback mood detection from the completed event stream or report file.
        final_mood = detect_mood_from_events(result.get("events", []), report_path=report_path)
        if result.get("ok"):
            run_id = result["run_id"]
            done_payload = {
                "type": "done",
                "ok": True,
                "report_url": f"/runs/{run_id}/report.html",
                "run_id": run_id,
                "mood": final_mood["mood"] if final_mood else None,
                "palette": final_mood["palette"] if final_mood else None,
            }
            yield f"data: {json.dumps(done_payload)}\n\n"
        else:
            err_payload = {"type": "error", "text": result.get("error", "Unknown agent error.")}
            yield f"data: {json.dumps(err_payload)}\n\n"

    return Response(
        stream_with_context(event_stream()),
        mimetype="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )


@app.route("/runs/<path:filename>")
def serve_run_file(filename: str):
    """Serve generated reports from the runs directory."""
    return send_from_directory(str(RUNS_DIR), filename)


def main():
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=False, threaded=True)


if __name__ == "__main__":
    main()
