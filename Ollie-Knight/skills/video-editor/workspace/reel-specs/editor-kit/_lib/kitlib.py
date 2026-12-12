"""Shared constants and helpers for the round 6 editor kit (stdlib only).

Source of every value: rev/part1.md section 2 (transition table and SFX pair lookup table),
section 1 (tokens), section 4 (audio), library/index.json (SFX ids and durations).
"""
import json
import re
from pathlib import Path

FPS = 30
LIB = Path(__file__).resolve().parent
KIT = LIB.parent

# T# -> duration (s), EDL kind, the exact SFX pair: (file, gainDb, offset relative to c)
TRANSITIONS = {
    "T1": {"name": "Ink Bleed", "D": 2.4, "kind": "dissolve", "pair": [("whoosh.wav", -14, -0.6), ("hit.wav", -18, 0.0)]},
    "T2": {"name": "Cursor Dive", "D": 2.0, "kind": "zoom", "pair": [("swoosh-short.wav", -10, -0.3), ("pop.wav", -12, 0.0)]},
    "T3": {"name": "Word Roll", "D": 2.2, "kind": "slide", "pair": [("swoosh-short.wav", -14, -0.5), ("click.wav", -16, 0.4)]},
    "T4": {"name": "Card Stack", "D": 2.0, "kind": "slide", "pair": [("whoosh.wav", -14, -0.4), ("pop.wav", -14, 0.5)]},
    "T5": {"name": "Signal Break", "D": 2.0, "kind": "dissolve", "pair": [("glitch.wav", -12, -0.3), ("bass-drop.wav", -18, 0.0)]},
    "T6": {"name": "Streak Whip", "D": 2.0, "kind": "whip", "pair": [("whoosh.wav", -10, -0.3), ("swoosh-short.wav", -16, 0.2)]},
    "T7": {"name": "Aperture", "D": 2.0, "kind": "flash", "pair": [("camera-shutter.wav", -10, -0.05), ("ding.wav", -18, 0.4)]},
    "T8": {"name": "Word Bridge", "D": 2.6, "kind": "dissolve", "pair": [("riser.wav", -18, -1.6), ("hit.wav", -14, 0.0)]},
}

TOKENS = {"#0E0E10": "ink", "#F6F6F4": "paper", "#0A0A0B": "night", "#F5F5F7": "bone", "#45454A": "graphite", "#A8A8B0": "mist"}
TOKEN_RGB = {(14, 14, 16), (246, 246, 244), (10, 10, 11), (245, 245, 247), (69, 69, 74), (168, 168, 176)}
# mask-only colours: pure black/white are allowed ONLY inside <mask> (they are alpha, never painted)
MASK_ONLY = {"#000000", "#FFFFFF"}

SFX_LIB = {"whoosh", "swoosh-short", "pop", "click", "hit", "riser", "ding", "bass-drop", "glitch",
           "typewriter-tick", "camera-shutter", "record-scratch-lite", "bleep-1khz"}
MUSIC_LIB = {"subtle-piano-72", "energetic-pop-120", "cinematic-strings-80", "corporate-acoustic-100", "lofi-chill-85", "trending-trap-140"}

NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
                "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty",
                "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand", "million", "billion",
                "dozen", "dozens", "hundreds", "thousands", "millions"]
NUMBER_WORD_RE = re.compile(r"\b(" + "|".join(NUMBER_WORDS) + r")\b", re.I)
DIGIT_RE = re.compile(r"[0-9£$]|\[X\]")


def frame(sec: float) -> int:
    """frame = round(seconds x 30), half away from zero (Python round() is banker's rounding)."""
    x = round(sec * FPS, 6)  # kill float noise (17.55 x 30 = 526.4999...)
    return int(x + 0.5) if x >= 0 else -int(-x + 0.5)


def r2(x: float) -> float:
    return round(x + 0.0, 2)


def fill_template(tid: str, *, oid: str, reel: str, c: float, purpose: str, params: dict | None) -> str:
    """Instantiate _lib/transitions/T#.html for one cut. Returns the fragment text for anim/<oid>.html."""
    t = TRANSITIONS[tid]
    src = (LIB / "transitions" / f"{tid}.html").read_text()
    half = t["D"] / 2
    tin, tout = r2(c - half), r2(c + half)
    rep = {"{{ID}}": oid, "{{REEL}}": reel, "{{PURPOSE}}": purpose, "{{IN}}": f"{tin:.2f}", "{{OUT}}": f"{tout:.2f}",
           "{{IN_F}}": str(frame(tin)), "{{OUT_F}}": str(frame(tout)), "{{C}}": f"{c:.2f}", "{{C_F}}": str(frame(c))}
    for k, v in rep.items():
        src = src.replace(k, v)
    if params is not None:
        new, n = re.subn(r"/\*P\*/.*?/\*P\*/", "/*P*/" + json.dumps(params, separators=(",", ":")) + "/*P*/", src, count=1, flags=re.S)
        if n != 1:
            raise SystemExit(f"{tid}: template has no /*P*/ block but params were given")
        src = new
    return src


def transition_items(tid: str, *, n: int, reel: str, c: float, after_seg: str, html: str, reason: str):
    """EDL transition + overlay + exactly two SFX for one Part 1 transition."""
    t = TRANSITIONS[tid]
    oid = f"tr{reel}_{n}_{tid}"
    half = t["D"] / 2
    trans = {"id": f"t_{n:02d}", "afterSegmentId": after_seg, "kind": t["kind"], "durationSec": t["D"]}
    ov = {"id": oid, "anchor": None, "start": r2(c - half), "end": r2(c + half), "component": "HtmlOverlay",
          "engine": "hyperframes", "props": {"html": html, "src": f"anim/{oid}.html"}, "reason": reason}
    sfx = []
    for i, (f, g, off) in enumerate(t["pair"]):
        sfx.append({"id": f"s_{oid}_{'ab'[i]}", "anchor": None, "start": r2(c + off), "path": f"cache/lib/sfx/{f}",
                    "name": f[:-4], "gainDb": g, "linkedTo": oid})
    return trans, ov, sfx
