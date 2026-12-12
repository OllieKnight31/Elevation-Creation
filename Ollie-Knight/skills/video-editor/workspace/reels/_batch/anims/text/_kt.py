"""Shared helpers for the kinetic text templates in anims/text/ (not a template: the registry skips files starting with _).
Brand faces from the tokens, balanced line breaking that fits a region, per-character and per-word markup with oid-prefixed
classes, and the standard soft shadow that keeps text readable over footage."""
import itertools
import sys
from pathlib import Path

_HERE = Path(__file__).resolve().parent
if str(_HERE.parent) not in sys.path:
    sys.path.insert(0, str(_HERE.parent))
from _base import EM, ST, esc, fit_size, rgba, stretch_of  # noqa: E402

# measured 2026-11-18 in Chrome (work/_anim/kinetic, kinetic.md): mean glyph width per size of a brand face against the EM model in
# _base.fit_size. Faces wider than the model get this extra stretch so text sized by fit_size still fits.
WIDE = {"Playfair Display": 1.2}

SHADOW = "0 4px 22px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.7), 0 0 60px rgba(0,0,0,0.35)"   # as the caption shadowDark tokens, a touch wider


def text_box(ctx, prefer_h=200):
    """The box a text template lays out in. Any region but full: the region itself. full: the tallest clear horizontal band of the
    safe frame (the top band when it is at least prefer_h tall), clear of the face (+40 px), captions, demo, label, title and cta
    zones (+16 px), because text in full must still stay in the safe frame and off the face (CONTRACT.md, Regions)."""
    if ctx.region != "full":
        return tuple(ctx.box)
    sx0, sy0, sx1, sy1 = ST.SAFE
    obst = []
    if ctx.face:
        obst.append((ctx.face[1] - 40, ctx.face[3] + 40))
    try:
        zs = ST.zones(ctx.kind, 0.2611)
    except Exception:  # noqa: BLE001
        zs = {}
    for name, z in zs.items():
        if name in ("captions", "demo", "label", "title", "cta", "chip"):
            obst.append((z[1] - 16, z[3] + 16))
    bands, y = [], sy0
    for a, b in sorted(obst):
        if a > y:
            bands.append((y, min(a, sy1)))
        y = max(y, b)
    if y < sy1:
        bands.append((y, sy1))
    bands = [bd for bd in bands if bd[1] - bd[0] >= 110]
    if not bands:
        return (sx0, sy0, sx1, sy0 + 110)
    top = bands[0]
    pick = top if top[1] - top[0] >= prefer_h else max(bands, key=lambda bd: bd[1] - bd[0])
    return (sx0, pick[0], sx1, pick[1])


def face(tok, kind="title"):
    """(css declarations, EM key, stretch) of one brand face. kind: title, serif (italic key word face), sans, label, number."""
    f = tok["f"]
    if kind == "serif":
        w = tok["caption"].get("keyWeight", 400)
        return (f'font-family:"{f["serif"]}",serif;font-style:italic;font-weight:{w};letter-spacing:0;font-stretch:100%;', "serif",
                WIDE.get(f["serif"], 1.0))
    if kind == "sans":
        return (f'font-family:"{f["sans"]}",sans-serif;font-style:normal;font-weight:700;letter-spacing:-0.005em;font-stretch:100%;', "sans", 1.0)
    if kind == "label":
        lb = tok["label"]
        return (f'font-family:"{f["label"]}",sans-serif;font-style:normal;font-weight:{lb["weight"]};letter-spacing:{lb["tracking"]};'
                f'text-transform:uppercase;font-stretch:100%;', "label", 1.18)
    if kind == "number":
        nb = tok["number"]
        return (f'font-family:"{f["number"]}",sans-serif;font-style:normal;font-weight:{nb["weight"]};letter-spacing:-0.03em;'
                f'font-stretch:{nb["stretch"]};font-variant-numeric:tabular-nums;', "number", stretch_of(tok, "number"))
    t = tok["title"]
    return (f'font-family:"{f["title"]}",sans-serif;font-style:normal;font-weight:{t["weight"]};letter-spacing:{t["tracking"]};'
            f'font-stretch:{t["stretch"]};', "title", stretch_of(tok, "title"))


def _balance(words, n):
    """Split words into n lines with the shortest longest line."""
    best = None
    for cut in itertools.combinations(range(1, len(words)), n - 1):
        b = (0,) + cut + (len(words),)
        lines = [" ".join(words[b[i]:b[i + 1]]) for i in range(n)]
        key = max(len(x) for x in lines)
        if best is None or key < best[0]:
            best = (key, lines)
    return best[1]


def layout(text, w, h, max_size, em="title", stretch=1.0, max_lines=3, line_h=1.08, min_size=28):
    """(lines, size): the line count (1..max_lines) and balanced breaks that give the biggest size inside w x h.
    A second line only wins when it buys at least 12 % more size, so short phrases stay on one line."""
    words = str(text).split()
    if not words:
        return [""], min_size
    best = None
    for n in range(1, min(max_lines, len(words)) + 1):
        lines = _balance(words, n)
        size = fit_size("\n".join(lines), w, h, max_size, font=em, stretch=stretch, line_h=line_h, min_size=min_size, lines=n)
        if best is None or size > best[1] * 1.12:
            best = (lines, size)
    return best


def width_of(text, size, em="title", stretch=1.0):
    """Estimated rendered width in px (the same glyph model as fit_size)."""
    return int(len(str(text)) * size * EM.get(em, 0.6) * stretch)


def chars(text, cls, extra=""):
    """Each character in its own inline-block span of class cls (spaces kept as fixed-width spaces)."""
    out = []
    for ch in str(text):
        if ch == " ":
            out.append(f'<span class="{cls}" style="display:inline-block;white-space:pre{extra}"> </span>')
        else:
            out.append(f'<span class="{cls}" style="display:inline-block{extra}">{esc(ch)}</span>')
    return "".join(out)


def mask_words(line, cls_outer, cls_inner):
    """Each word of a line inside an overflow mask, so it can rise up out of its own baseline."""
    return " ".join(f'<span class="{cls_outer}" style="display:inline-block;overflow:hidden;vertical-align:top;padding:0.06em 0.04em 0.12em">'
                    f'<span class="{cls_inner}" style="display:inline-block">{esc(wd)}</span></span>' for wd in line.split())


def glow(tok, name, a=0.35):
    """A soft brand glow text-shadow addition from a colour token (empty when the token is not a hex)."""
    v = tok["c"][name]
    g = rgba(v, a)
    return f", 0 0 40px {g}" if g != v else ""


EM = EM
__all__ = ["EM", "SHADOW", "text_box", "face", "layout", "width_of", "chars", "mask_words", "glow", "esc"]
