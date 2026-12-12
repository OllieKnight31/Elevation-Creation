"""Reference template (shapes): a hand drawn loop is drawn round its region (the face, a card detail), holds, then fades."""
import math

from _base import color, rgba, timing, wobble

META = {
    "id": "circle_draw",
    "category": "shapes",
    "name": "Hand drawn circle",
    "params": {
        "color": {"type": "color", "default": "motif", "doc": "colour token of the stroke"},
        "stroke": {"type": "int", "default": 10, "min": 4, "max": 24, "doc": "stroke width in px"},
        "inset": {"type": "int", "default": 0, "min": 0, "max": 200, "doc": "draw this far inside the region box"},
        "loops": {"type": "float", "default": 1.12, "min": 1.0, "max": 1.6, "doc": "how far round it goes (over 1 overlaps the start like a pen)"},
        "glow": {"type": "bool", "default": True, "doc": "soft glow in the same colour"},
    },
    "regions": ["face", "card", "upper", "lower", "full"],
    "dur": [0.8, 4.0],
    "when_to_use": "Point at something without words: circle his face when he says 'me' or 'I' about a result, or circle a detail of "
                   "the demo card when he names it (use the card region). Never with text inside; it is a shape only.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,  # library sfx id or None (CONTRACT.md, Sound)
    "credit": "Built for Ainable, SVG stroke draw on a GSAP timeline",
    "text": False,
    "example": {},
}


def _path(cx, cy, rx, ry, loops, seed):
    """A slightly uneven loop, start at about 11 o'clock, clockwise, a little past the start."""
    n = 48
    jit = wobble(6, seed=seed, amp=0.025)
    pts = []
    for i in range(int(n * loops) + 1):
        a = math.radians(-120) + 2 * math.pi * i / n
        k = 1 - 0.035 - jit[i % 6] * math.sin(3 * a) - 0.02 * (i / (n * loops))      # always <= 1: stays inside the box
        pts.append((cx + rx * k * math.cos(a), cy + ry * k * math.sin(a)))
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for (ax, ay), (bx, by) in zip(pts[1::2], pts[2::2]):
        d += f" Q{ax:.1f} {ay:.1f} {bx:.1f} {by:.1f}"
    return d


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    pad = p["inset"] + p["stroke"]
    w, h = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    d = _path(w / 2, h / 2, w / 2 - pad, h / 2 - pad, p["loops"], seed=w + h)
    tm = timing(ctx.dur, enter=0.5, exit=0.3)
    glow = f"filter:drop-shadow(0 0 10px {rgba(col, 0.75)}) drop-shadow(0 0 26px {rgba(col, 0.4)});" if p["glow"] else ""
    css = (f"#{P('s')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:visible;opacity:0;{glow}}}"
           f"#{P('p')}{{fill:none;stroke:{col};stroke-width:{p['stroke']};stroke-linecap:round;stroke-linejoin:round}}")
    body = (f'<svg id="{P("s")}" data-anim-box viewBox="0 0 {w} {h}"><path id="{P("p")}" d="{d}" pathLength="1" stroke-dasharray="1" '
            f'stroke-dashoffset="1"/></svg>')
    js = (f'tl.set("#{P("s")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo("#{P("p")}", {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{tm["enter"]}, ease:"power2.inOut"}}, {tm["in"]:.3f});\n'
          f'tl.to("#{P("p")}", {{strokeWidth:{round(p["stroke"] * 1.35, 1)}, duration:0.14, ease:"sine.out", yoyo:true, repeat:1}}, {tm["hold"]:.3f});\n'
          f'tl.to("#{P("s")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
