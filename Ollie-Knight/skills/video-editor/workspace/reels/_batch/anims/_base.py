"""Shared helpers for animation templates (see anims/CONTRACT.md). A template imports only this module (and the standard
library): brand tokens, safe text sizing, the element id prefix, the standard enter / hold / exit timing."""
import math
import sys
from pathlib import Path

_BATCH = Path(__file__).resolve().parent.parent
if str(_BATCH) not in sys.path:
    sys.path.insert(0, str(_BATCH))
import styles as ST  # noqa: E402

MIN_ENTER = ST.MIN_ENTER


class AnimError(ValueError):
    """A template or an anims.json entry that cannot be built. The build skips that entry and logs this message."""


# ------------------------------------------------------------------ brand tokens
def tokens(style):
    """Every brand token of a style in one dict. Colours: tok["c"][name]; fonts: tok["f"]["title"|"serif"|"sans"|"number"|"label"];
    sizes: tok["title"], tok["caption"], tok["number"], tok["label"], tok["cta"]; tok["radius"], tok["border"], tok["glow"], tok["motif"]."""
    if style not in ST.STYLES:
        raise AnimError(f"unknown style {style!r} (styles.py has {', '.join(ST.STYLES)})")
    s = ST.STYLES[style]
    t = {k: v for k, v in s.items() if k not in ("c", "fonts")}
    t.update({"style": style, "c": dict(s["c"]), "f": {k: v for k, v in s["fonts"].items() if k != "url"}, "pen": ST.PEN_STROKE})
    return t


def color(tok, name):
    """A brand colour by token name (never a hex from a template or a param)."""
    if name not in tok["c"]:
        raise AnimError(f"colour token {name!r} is not in styles.py (have: {', '.join(sorted(tok['c']))})")
    return tok["c"][name]


def color_names():
    """The colour token names every style has (what a "color" param may take)."""
    names = None
    for s in ST.STYLES.values():
        names = set(s["c"]) if names is None else names & set(s["c"])
    return sorted(names or [])


def rgba(hex_or_token, a, tok=None):
    """rgba() of a hex colour, or of a token name when tok is given. Non hex values (rgba(...)) come back unchanged."""
    v = color(tok, hex_or_token) if tok is not None and not str(hex_or_token).startswith("#") else hex_or_token
    if not str(v).startswith("#") or len(v) != 7:
        return v
    return f"rgba({int(v[1:3], 16)},{int(v[3:5], 16)},{int(v[5:7], 16)},{a:.3f})"


# ------------------------------------------------------------------ text
def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


EM = {"title": 0.62, "number": 0.62, "sans": 0.57, "serif": 0.46, "label": 0.62}   # average glyph width as a share of the size


def fit_size(text, box_w, box_h, max_size, font="title", stretch=1.0, line_h=1.1, min_size=28, lines=1):
    """The largest font size (px) that keeps text inside box_w x box_h on the given number of lines, never over max_size.
    Estimated from an average glyph width (EM) with a 10 % margin; qc_style.py measures the real box afterwards."""
    longest = max((len(x) for x in str(text).split("\n")), default=1) or 1
    by_w = box_w * 0.9 / (EM.get(font, 0.6) * stretch * longest)
    by_h = box_h * 0.9 / (line_h * lines)
    return int(max(min_size, min(max_size, by_w, by_h)))


def stretch_of(tok, part="title"):
    """font-stretch of a token group as a number (1.12 for "112%")."""
    v = str(tok.get(part, {}).get("stretch", "100%")).rstrip("%")
    try:
        return float(v) / 100
    except ValueError:
        return 1.0


# ------------------------------------------------------------------ ids and geometry
def ids(oid):
    """Element id maker: P = ids(oid); P("w") -> "<oid>w". Every id and class in a template's output starts with oid."""
    return lambda name="": f"{oid}{name}"


def box_css(box):
    """left/top/width/height CSS for a region box (x0, y0, x1, y1)."""
    x0, y0, x1, y1 = box
    return f"left:{x0}px;top:{y0}px;width:{x1 - x0}px;height:{y1 - y0}px"


def shrink(box, pad):
    x0, y0, x1, y1 = box
    return (x0 + pad, y0 + pad, x1 - pad, y1 - pad)


# ------------------------------------------------------------------ timing
def timing(dur, enter=0.3, exit=0.25, start=0.0):
    """The standard enter / hold / exit plan in overlay seconds (0 = the anim's t0):
    in  = when the entrance starts, enter = its length, hold = when it is fully on, out = when the exit starts, exit = its length.
    Enter and exit shrink on a short anim so the hold is always at least 40 % of it."""
    dur = float(dur)
    k = min(1.0, dur * 0.6 / max(1e-6, enter + exit))
    e, x = round(enter * k, 3), round(exit * k, 3)
    return {"in": round(start, 3), "enter": e, "hold": round(start + e, 3), "out": round(max(start + e, dur - x - 0.02), 3), "exit": x, "dur": dur}


def wobble(n, seed=1.0, amp=1.0):
    """n deterministic offsets in -amp..amp (no Math.random: a seeked timeline must draw the same frame every time)."""
    return [round(amp * math.sin(seed * 12.9898 + i * 78.233) * math.cos(i * 1.7 + seed), 3) for i in range(n)]
