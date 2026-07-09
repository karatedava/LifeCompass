"""Mood theme helpers: presets + dynamic palette-to-CSS-theme builder."""
from __future__ import annotations

import re


# Curated presets.  Each theme is a mapping of CSS variable names so the UI can
# apply them directly.  New model-named moods fall back to build_theme() from
# their 5-hex palette.
PRESET_THEMES: dict[str, dict[str, str]] = {
    "neutral": {
        "name": "neutral",
        "bg": "#0a0a0a",
        "panel": "rgba(20,20,20,0.82)",
        "panel2": "rgba(40,40,40,0.72)",
        "text": "#e0e0e0",
        "muted": "#9e9e9e",
        "accent": "#e0e0e0",
        "accentGlow": "rgba(224,224,224,0.25)",
        "accent2": "#9e9e9e",
        "border": "#333333",
        "danger": "#ff6b6b",
        "success": "#a5d6a7",
        "glow1": "rgba(224,224,224,0.08)",
        "glow2": "rgba(100,100,100,0.10)",
        "aura0": "224,224,224",
        "aura1": "120,120,130",
        "agitation": "0.35",
        "tempo": "1.0",
        "emotion": "listening",
        "portrait": "grayscale(1) contrast(1.05) brightness(0.9)",
        "particle": "0.10",
        "pkind": "mote",
        "creature": "neutral",
    },
    "dark": {
        "name": "dark",
        "bg": "#050505",
        "panel": "rgba(12,6,6,0.86)",
        "panel2": "rgba(24,0,0,0.74)",
        "text": "#f2e8e8",
        "muted": "#a08080",
        "accent": "#d90404",
        "accentGlow": "rgba(217,4,4,0.45)",
        "accent2": "#8a0000",
        "border": "#3a1010",
        "danger": "#ff4444",
        "success": "#c2ff7c",
        "glow1": "rgba(217,4,4,0.14)",
        "glow2": "rgba(138,0,0,0.20)",
        "aura0": "217,4,4",
        "aura1": "120,0,0",
        "agitation": "1.0",
        "tempo": "1.7",
        "emotion": "seething",
        "portrait": "grayscale(0.15) contrast(1.5) brightness(0.78) sepia(0.6) hue-rotate(-25deg) saturate(3)",
        "particle": "1.7",
        "pkind": "ember",
        "creature": "demon",
    },
    "light": {
        "name": "light",
        "bg": "#0a0a0a",
        "panel": "rgba(13,27,30,0.84)",
        "panel2": "rgba(30,58,58,0.72)",
        "text": "#e8f4f8",
        "muted": "#80a0a0",
        "accent": "#4fc3f7",
        "accentGlow": "rgba(79,195,247,0.35)",
        "accent2": "#66bb6a",
        "border": "#1e3a3a",
        "danger": "#ff6b6b",
        "success": "#7ce2a5",
        "glow1": "rgba(79,195,247,0.10)",
        "glow2": "rgba(102,187,106,0.12)",
        "aura0": "79,195,247",
        "aura1": "102,187,106",
        "agitation": "0.25",
        "tempo": "0.8",
        "emotion": "radiant",
        "portrait": "grayscale(0.15) brightness(1.22) contrast(0.98) saturate(1.1)",
        "particle": "1.0",
        "pkind": "mote",
        "creature": "angel",
    },
    "twilight": {
        "name": "twilight",
        "bg": "#050505",
        "panel": "rgba(26,10,10,0.85)",
        "panel2": "rgba(60,10,20,0.72)",
        "text": "#f8ece8",
        "muted": "#b09080",
        "accent": "#ff8f00",
        "accentGlow": "rgba(255,143,0,0.35)",
        "accent2": "#5c0a1e",
        "border": "#4a2020",
        "danger": "#ff4444",
        "success": "#c2ff7c",
        "glow1": "rgba(255,143,0,0.10)",
        "glow2": "rgba(92,10,30,0.18)",
        "aura0": "255,143,0",
        "aura1": "92,10,30",
        "agitation": "0.6",
        "tempo": "1.2",
        "emotion": "aching",
        "portrait": "grayscale(0.2) contrast(1.15) brightness(0.95) sepia(0.5) hue-rotate(-15deg) saturate(1.5)",
        "particle": "0.5",
        "pkind": "ember",
        "creature": "twilight",
    },
    # New extremes / common moods.
    "heavenly": {
        "name": "heavenly",
        "bg": "#050505",
        "panel": "rgba(20,16,10,0.86)",
        "panel2": "rgba(40,32,18,0.72)",
        "text": "#fff8e7",
        "muted": "#c2b090",
        "accent": "#ffd54f",
        "accentGlow": "rgba(255,213,79,0.45)",
        "accent2": "#8d6e63",
        "border": "#4a3b28",
        "danger": "#ff8a80",
        "success": "#a5d6a7",
        "glow1": "rgba(255,213,79,0.12)",
        "glow2": "rgba(141,110,99,0.16)",
        "aura0": "255,213,79",
        "aura1": "255,248,231",
        "agitation": "0.2",
        "tempo": "0.7",
        "emotion": "transcendent",
        "portrait": "grayscale(0.1) brightness(1.25) contrast(0.95) saturate(1.05)",
        "particle": "1.1",
        "pkind": "mote",
        "creature": "angel",
    },
    "satanic": {
        "name": "satanic",
        "bg": "#020202",
        "panel": "rgba(14,0,0,0.92)",
        "panel2": "rgba(38,0,0,0.85)",
        "text": "#ffe8e8",
        "muted": "#b07070",
        "accent": "#ff0000",
        "accentGlow": "rgba(255,0,0,0.55)",
        "accent2": "#550000",
        "border": "#4a0808",
        "danger": "#ff3333",
        "success": "#c2ff7c",
        "glow1": "rgba(255,0,0,0.18)",
        "glow2": "rgba(80,0,0,0.24)",
        "aura0": "255,0,0",
        "aura1": "60,0,0",
        "agitation": "1.25",
        "tempo": "1.9",
        "emotion": "infernal",
        "portrait": "grayscale(0.1) contrast(1.65) brightness(0.72) sepia(0.7) hue-rotate(-30deg) saturate(4)",
        "particle": "2.2",
        "pkind": "ember",
        "creature": "demon",
    },
    "ambitious": {
        "name": "ambitious",
        "bg": "#050505",
        "panel": "rgba(12,8,4,0.86)",
        "panel2": "rgba(30,18,6,0.74)",
        "text": "#f5efe8",
        "muted": "#b8a090",
        "accent": "#ff9100",
        "accentGlow": "rgba(255,145,0,0.40)",
        "accent2": "#bf360c",
        "border": "#4a2810",
        "danger": "#ff6b6b",
        "success": "#ffcc80",
        "glow1": "rgba(255,145,0,0.12)",
        "glow2": "rgba(191,54,12,0.16)",
        "aura0": "255,145,0",
        "aura1": "191,54,12",
        "agitation": "0.65",
        "tempo": "1.3",
        "emotion": "hungry",
        "portrait": "grayscale(0.15) contrast(1.25) brightness(0.95) sepia(0.35) saturate(1.6)",
        "particle": "1.2",
        "pkind": "ember",
        "creature": "twilight",
    },
    "competitive": {
        "name": "competitive",
        "bg": "#050505",
        "panel": "rgba(8,12,20,0.88)",
        "panel2": "rgba(16,28,48,0.76)",
        "text": "#e8f0ff",
        "muted": "#90a0c0",
        "accent": "#00e5ff",
        "accentGlow": "rgba(0,229,255,0.45)",
        "accent2": "#2962ff",
        "border": "#1a3a6a",
        "danger": "#ff5252",
        "success": "#69f0ae",
        "glow1": "rgba(0,229,255,0.12)",
        "glow2": "rgba(41,98,255,0.18)",
        "aura0": "0,229,255",
        "aura1": "41,98,255",
        "agitation": "0.75",
        "tempo": "1.4",
        "emotion": "relentless",
        "portrait": "grayscale(0.1) contrast(1.35) brightness(1.05) saturate(1.4)",
        "particle": "1.3",
        "pkind": "ember",
        "creature": "twilight",
    },
}


_HEX_RE = re.compile(r"^#([0-9a-fA-F]{3}){1,2}$")


def _hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def _rgba(hex_color: str, alpha: float) -> str:
    r, g, b = _hex_to_rgb(hex_color)
    return f"rgba({r},{g},{b},{alpha:.2f})"


def _luma(rgb: tuple[int, int, int]) -> float:
    r, g, b = rgb
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def _name_to_emotion(name: str) -> str:
    # A few friendly defaults; UI can also derive from the name.
    table = {
        "heavenly": "transcendent",
        "satanic": "infernal",
        "ambitious": "hungry",
        "competitive": "relentless",
        "dark": "seething",
        "light": "radiant",
        "twilight": "aching",
        "neutral": "listening",
    }
    return table.get(name.lower(), name.lower())


def _creature_for(name: str, accent: tuple[int, int, int]) -> str:
    low = name.lower()
    if low in ("satanic", "dark", "violent", "nihilistic", "furious"):
        return "demon"
    if low in ("heavenly", "light", "spiritual", "tender", "hopeful", "peaceful"):
        return "angel"
    # Fallback by warmth.
    r, g, b = accent
    warmth = r - (g + b) / 2
    return "demon" if warmth > 40 else "angel" if g + b > r + 40 else "twilight"


def build_theme(palette: list[str], name: str = "custom") -> dict[str, str]:
    """Convert a 5-hex palette [bg, panel, text, accent, accent2] into a full theme dict."""
    cleaned: list[str] = []
    for c in palette:
        c = c.strip()
        if not _HEX_RE.match(c):
            raise ValueError(f"Invalid hex color in palette: {c}")
        cleaned.append(c.lower())
    if len(cleaned) < 5:
        raise ValueError("Palette must contain at least 5 hex colors")

    bg, panel, text, accent, accent2 = cleaned[:5]
    bg_rgb = _hex_to_rgb(bg)
    accent_rgb = _hex_to_rgb(accent)
    accent2_rgb = _hex_to_rgb(accent2)
    text_rgb = _hex_to_rgb(text)

    # Panels are passed through with opacity so the glass effect works.
    panel_rgba = _rgba(panel, 0.84)
    panel2_rgba = _rgba(accent2 if _luma(_hex_to_rgb(panel)) > 60 else panel, 0.72)

    danger = "#ff5252" if _luma(bg_rgb) < 40 else "#c62828"
    success = "#69f0ae" if _luma(bg_rgb) < 40 else "#2e7d32"

    creature = _creature_for(name, accent_rgb)
    pkind = "ember" if creature == "demon" else "mote"
    # Agitation/tempo keyed to creature and luminance contrast.
    agitation = 1.0 if creature == "demon" else 0.25 if creature == "angel" else 0.6
    if _luma(accent_rgb) > 180:
        agitation = max(0.2, agitation - 0.15)
    tempo = 0.8 + agitation * 0.9

    return {
        "name": name.lower(),
        "bg": bg,
        "panel": panel_rgba,
        "panel2": panel2_rgba,
        "text": text,
        "muted": _rgba(accent2, 0.75),
        "accent": accent,
        "accentGlow": _rgba(accent, 0.4),
        "accent2": accent2,
        "border": accent2,
        "danger": danger,
        "success": success,
        "glow1": _rgba(accent, 0.12),
        "glow2": _rgba(accent2, 0.16),
        "aura0": f"{accent_rgb[0]},{accent_rgb[1]},{accent_rgb[2]}",
        "aura1": f"{accent2_rgb[0]},{accent2_rgb[1]},{accent2_rgb[2]}",
        "agitation": f"{agitation:.2f}",
        "tempo": f"{tempo:.2f}",
        "emotion": _name_to_emotion(name),
        "portrait": _portrait_filter(creature, accent_rgb, bg_rgb),
        "particle": f"{tempo * 0.8:.2f}",
        "pkind": pkind,
        "creature": creature,
    }


def _portrait_filter(creature: str, accent: tuple[int, int, int], bg: tuple[int, int, int]) -> str:
    if creature == "demon":
        return "grayscale(0.15) contrast(1.5) brightness(0.78) sepia(0.6) hue-rotate(-25deg) saturate(3)"
    if creature == "angel":
        return "grayscale(0.15) brightness(1.22) contrast(0.98) saturate(1.1)"
    return "grayscale(0.2) contrast(1.15) brightness(0.95) sepia(0.4) saturate(1.3)"
