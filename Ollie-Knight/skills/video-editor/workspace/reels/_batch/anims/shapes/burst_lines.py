"""Shapes: spark lines shoot out round a point (a cartoon 'pow' accent), then retract and fade."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, timing  # noqa: E402
from _kit import fit_r, glow_css, hashf, local  # noqa: E402

META = {
    "id": "burst_lines",
    "category": "shapes",
    "name": "Burst spark lines",
    "params": {
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region width"},
        "y": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "centre, share of the region height"},
        "n": {"type": "int", "default": 10, "min": 5, "max": 18, "doc": "number of lines"},
        "r_in": {"type": "int", "default": 70, "min": 10, "max": 300, "doc": "inner radius in px (leave the thing itself clear)"},
        "r_out": {"type": "int", "default": 150, "min": 30, "max": 480, "doc": "outer radius in px (shrunk to fit the region)"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the lines"},
        "stroke": {"type": "int", "default": 8, "min": 3, "max": 18, "doc": "stroke width in px"},
        "glow": {"type": "bool", "default": True, "doc": "soft glow in the same colour"},
    },
    "regions": ["card", "upper", "lower", "full"],
    "dur": [0.5, 2.0],
    "when_to_use": "A short 'pow' around something that just appeared or a word he punches (boom, done, instantly, wow). "
                   "Centre it on the thing (an icon, a number on the card). Pair with an icon or emoji pop at the same point.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, burst idea after mo.js Burst (MIT), redrawn as SVG lines on GSAP",
    "text": False,
    "example": {},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    cx, cy = local(ctx.box, p["x"], p["y"])
    pad = p["stroke"] + 4
    ro = fit_r(ctx.box, cx, cy, p["r_out"], pad)
    ri = min(p["r_in"], ro * 0.6)
    lines = []
    for i in range(p["n"]):
        a = 2 * math.pi * i / p["n"] + (hashf(i, p["n"]) - 0.5) * 0.25 - math.pi / 2
        k = 0.75 + 0.25 * hashf(i + 7, ro)
        ax, ay = cx + ri * math.cos(a), cy + ri * math.sin(a)
        bx, by = cx + (ri + (ro - ri) * k) * math.cos(a), cy + (ri + (ro - ri) * k) * math.sin(a)
        lines.append(f'<path class="{P("l")}" d="M{ax:.1f} {ay:.1f} L{bx:.1f} {by:.1f}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>')
    tm = timing(ctx.dur, enter=0.22, exit=0.2)
    css = (f"#{P('s')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:visible;opacity:0;{glow_css(col, p['glow'], 0.7)}}}"
           f".{P('l')}{{fill:none;stroke:{col};stroke-width:{p['stroke']};stroke-linecap:round}}")
    body = f'<svg id="{P("s")}" data-anim-box viewBox="0 0 {w} {h}">{"".join(lines)}</svg>'
    # dashoffset 1 -> 0 draws the line out from the centre side; 0 -> -1 then pulls its tail out after it (a spark)
    js = (f'tl.set("#{P("s")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo(".{P("l")}", {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{tm["enter"]}, ease:"power3.out", stagger:0.012}}, {tm["in"]:.3f});\n'
          f'tl.to(".{P("l")}", {{attr:{{"stroke-dashoffset":-1}}, duration:{max(0.12, tm["out"] - tm["hold"]):.3f}, ease:"power2.in", stagger:0.01}}, {tm["hold"] + 0.04:.3f});\n'
          f'tl.to("#{P("s")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
