"""Shapes: a hand drawn loop is drawn round one point in the region (a number on the card, a button, a detail), holds, fades."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, timing  # noqa: E402
from _kit import fit_r, glow_css, local, loop_path  # noqa: E402

META = {
    "id": "circle_point",
    "category": "shapes",
    "name": "Hand drawn circle round a point",
    "params": {
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region width"},
        "y": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region height"},
        "r": {"type": "int", "default": 120, "min": 30, "max": 480, "doc": "radius in px (shrunk to stay in the region)"},
        "squash": {"type": "float", "default": 0.78, "min": 0.4, "max": 1.0, "doc": "height / width of the loop (1 is a circle)"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the stroke"},
        "stroke": {"type": "int", "default": 9, "min": 4, "max": 22, "doc": "stroke width in px"},
        "glow": {"type": "bool", "default": True, "doc": "soft glow in the same colour"},
    },
    "regions": ["card", "upper", "lower", "full"],
    "dur": [0.8, 4.0],
    "when_to_use": "He points at one small thing on screen: a number, a button, a field on the demo card ('this bit here', 'see that'). "
                   "Give x and y of the thing inside the card region. For his whole face use circle_draw instead.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, SVG stroke draw on a GSAP timeline",
    "text": False,
    "example": {"x": 0.62, "y": 0.4, "r": 150},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    cx, cy = local(ctx.box, p["x"], p["y"])
    pad = p["stroke"] + 4
    rx = max(14.0, min(p["r"], cx - pad, w - cx - pad))
    ry = fit_r(ctx.box, cx, cy, rx * p["squash"], pad)
    d = loop_path(cx, cy, rx, ry, loops=1.15, seed=cx + cy)
    tm = timing(ctx.dur, enter=0.45, exit=0.25)
    css = (f"#{P('s')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:visible;opacity:0;{glow_css(col, p['glow'])}}}"
           f"#{P('p')}{{fill:none;stroke:{col};stroke-width:{p['stroke']};stroke-linecap:round;stroke-linejoin:round}}")
    body = (f'<svg id="{P("s")}" data-anim-box viewBox="0 0 {w} {h}"><path id="{P("p")}" d="{d}" pathLength="1" '
            f'stroke-dasharray="1" stroke-dashoffset="1"/></svg>')
    js = (f'tl.set("#{P("s")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo("#{P("p")}", {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{tm["enter"]}, ease:"power2.inOut"}}, {tm["in"]:.3f});\n'
          f'tl.to("#{P("p")}", {{strokeWidth:{round(p["stroke"] * 1.4, 1)}, duration:0.12, ease:"sine.out", yoyo:true, repeat:1}}, {tm["hold"]:.3f});\n'
          f'tl.to("#{P("s")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
