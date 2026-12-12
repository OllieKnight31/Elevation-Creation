"""Shapes: a marker highlighter swipes left to right across a band of the region (the brand's pen stroke shape), holds, fades."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, timing  # noqa: E402

META = {
    "id": "highlighter_swipe",
    "category": "shapes",
    "name": "Highlighter swipe",
    "params": {
        "x": {"type": "float", "default": 0.08, "min": 0.0, "max": 1.0, "doc": "left edge, share of the region width"},
        "y": {"type": "float", "default": 0.35, "min": 0.0, "max": 1.0, "doc": "top edge, share of the region height"},
        "w": {"type": "float", "default": 0.84, "min": 0.05, "max": 1.0, "doc": "width, share of the region width"},
        "h": {"type": "float", "default": 0.3, "min": 0.05, "max": 1.0, "doc": "height, share of the region height"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the marker"},
        "opacity": {"type": "float", "default": 0.42, "min": 0.15, "max": 0.9, "doc": "marker strength"},
        "skew": {"type": "float", "default": -1.5, "min": -6.0, "max": 6.0, "doc": "tilt in degrees, like a hand swipe"},
    },
    "regions": ["card", "upper", "lower", "full"],
    "dur": [0.7, 4.0],
    "when_to_use": "Mark a line of text already on screen as the important one: a row of the demo card, a field, a price, a title. "
                   "Give the band (x, y, w, h) that covers that line. Works best over light cards; on footage use a stronger opacity.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable from the brand pen stroke (styles.PEN_STROKE) as a mask, clip wipe on GSAP",
    "text": False,
    "example": {},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    bw, bh = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    left = x0 + bw * p["x"]
    top = y0 + bh * p["y"]
    w = max(20, min(bw * p["w"], x1 - left - 4))
    h = max(14, min(bh * p["h"], y1 - top - 4))
    pen = tok["pen"]
    tm = timing(ctx.dur, enter=0.38, exit=0.3)
    css = (f"#{P('m')}{{position:absolute;left:{left:.0f}px;top:{top:.0f}px;width:{w:.0f}px;height:{h:.0f}px;opacity:0;"
           f"background:{rgba(col, p['opacity'])};-webkit-mask:{pen} center/100% 100% no-repeat;mask:{pen} center/100% 100% no-repeat;"
           f"transform:rotate({p['skew']}deg);clip-path:inset(0 100% 0 0)}}")
    body = f'<div id="{P("m")}" data-anim-box></div>'
    js = (f'tl.set("#{P("m")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo("#{P("m")}", {{clipPath:"inset(0% 100% 0% 0%)"}}, {{clipPath:"inset(0% 0% 0% 0%)", duration:{tm["enter"]}, ease:"power2.out"}}, {tm["in"]:.3f});\n'
          f'tl.to("#{P("m")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
