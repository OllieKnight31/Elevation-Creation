"""Shapes: a quick pen underline (one stroke, or a scribbled back and forth) is drawn under a line of the region, holds, fades."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, timing  # noqa: E402
from _kit import glow_css, hashf, local  # noqa: E402

META = {
    "id": "underline_scribble",
    "category": "shapes",
    "name": "Underline scribble",
    "params": {
        "y": {"type": "float", "default": 0.78, "min": 0.0, "max": 1.0, "doc": "height of the line, share of the region height"},
        "x0": {"type": "float", "default": 0.12, "min": 0.0, "max": 1.0, "doc": "left end, share of the region width"},
        "x1": {"type": "float", "default": 0.88, "min": 0.0, "max": 1.0, "doc": "right end, share of the region width"},
        "passes": {"type": "int", "default": 2, "min": 1, "max": 4, "doc": "1 = a single swoosh, 2 to 4 = a scribble back and forth"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the stroke"},
        "stroke": {"type": "int", "default": 9, "min": 4, "max": 20, "doc": "stroke width in px"},
        "glow": {"type": "bool", "default": False, "doc": "soft glow in the same colour"},
    },
    "regions": ["card", "upper", "lower", "full"],
    "dur": [0.7, 4.0],
    "when_to_use": "Stress a line that is already on screen: a title in the upper band, a row of the demo card, a figure. "
                   "Set y just under that line. Two passes reads as excited, one pass as calm.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, look after rough-notation's underline (MIT), redrawn as one seeded SVG path on GSAP",
    "text": False,
    "example": {"y": 0.7},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    pad = p["stroke"] + 4
    lx, _ = local(ctx.box, min(p["x0"], p["x1"]), 0)
    rx, _ = local(ctx.box, max(p["x0"], p["x1"]), 0)
    lx, rx = max(lx, pad), min(rx, w - pad)
    _, cy = local(ctx.box, 0, p["y"])
    amp = min(14.0, h / 8)
    cy = min(max(cy, pad + amp * 2), h - pad - amp * 2)
    pts = [(lx, cy)]
    for i in range(1, p["passes"] + 1):
        end = rx if i % 2 else lx + (rx - lx) * 0.08
        dy = (i * 0.9 + (hashf(i, w) - 0.5)) * amp * 0.7
        pts.append((end - (6 if i % 2 else -6), cy + dy))
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for i, ((ax, ay), (bx, by)) in enumerate(zip(pts, pts[1:])):
        mx, my = (ax + bx) / 2, (ay + by) / 2 - amp * (0.9 if i % 2 == 0 else -0.5)
        d += f" Q{mx:.1f} {my:.1f} {bx:.1f} {by:.1f}"
    tm = timing(ctx.dur, enter=0.22 + 0.12 * p["passes"], exit=0.25)
    css = (f"#{P('s')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:visible;opacity:0;{glow_css(col, p['glow'])}}}"
           f"#{P('p')}{{fill:none;stroke:{col};stroke-width:{p['stroke']};stroke-linecap:round;stroke-linejoin:round}}")
    body = (f'<svg id="{P("s")}" data-anim-box viewBox="0 0 {w} {h}"><path id="{P("p")}" d="{d}" pathLength="1" '
            f'stroke-dasharray="1" stroke-dashoffset="1"/></svg>')
    js = (f'tl.set("#{P("s")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo("#{P("p")}", {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{tm["enter"]}, ease:"power1.inOut"}}, {tm["in"]:.3f});\n'
          f'tl.to("#{P("s")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
