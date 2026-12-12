"""Shapes: a hand drawn curved arrow draws itself from a start point towards a target, the head flicks on, it holds, then fades."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, timing  # noqa: E402
from _kit import glow_css, hashf, local  # noqa: E402

META = {
    "id": "arrow_draw",
    "category": "shapes",
    "name": "Arrow draws to a target",
    "params": {
        "from_x": {"type": "float", "default": 0.15, "min": 0.0, "max": 1.0, "doc": "tail, share of the region width"},
        "from_y": {"type": "float", "default": 0.2, "min": 0.0, "max": 1.0, "doc": "tail, share of the region height"},
        "to_x": {"type": "float", "default": 0.7, "min": 0.0, "max": 1.0, "doc": "target, share of the region width"},
        "to_y": {"type": "float", "default": 0.75, "min": 0.0, "max": 1.0, "doc": "target, share of the region height"},
        "curve": {"type": "float", "default": 0.35, "min": -1.0, "max": 1.0, "doc": "bend (0 straight, sign picks the side)"},
        "gap": {"type": "int", "default": 26, "min": 0, "max": 120, "doc": "px the head stops short of the target"},
        "color": {"type": "color", "default": "motif", "doc": "colour token of the arrow"},
        "stroke": {"type": "int", "default": 10, "min": 4, "max": 22, "doc": "stroke width in px"},
        "glow": {"type": "bool", "default": True, "doc": "soft glow in the same colour"},
    },
    "regions": ["card", "full", "upper", "lower"],
    "dur": [0.9, 4.0],
    "when_to_use": "He says 'look here', 'this one', 'right there' or names a part of the screen: an arrow sweeps in and points at it. "
                   "Use card for a detail of the demo, full to point from empty space at something on the frame. Never across his face.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, SVG stroke draw on a GSAP timeline",
    "text": False,
    "example": {},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    col = color(tok, p["color"])
    pad = p["stroke"] + 6
    ax, ay = local(ctx.box, p["from_x"], p["from_y"])
    tx, ty = local(ctx.box, p["to_x"], p["to_y"])
    ax, ay = min(max(ax, pad), w - pad), min(max(ay, pad), h - pad)
    dx, dy = tx - ax, ty - ay
    ln = math.hypot(dx, dy) or 1.0
    ux, uy = dx / ln, dy / ln
    bx, by = tx - ux * p["gap"], ty - uy * p["gap"]          # the head stops short of the target
    bx, by = min(max(bx, pad), w - pad), min(max(by, pad), h - pad)
    nx, ny = -uy, ux
    k = p["curve"] * ln * 0.45
    cx, cy = (ax + bx) / 2 + nx * k, (ay + by) / 2 + ny * k
    cx, cy = min(max(cx, pad), w - pad), min(max(cy, pad), h - pad)
    j = (hashf(3, ln) - 0.5) * 8
    shaft = f"M{ax:.1f} {ay:.1f} Q{cx + j:.1f} {cy - j:.1f} {bx:.1f} {by:.1f}"
    # head direction = tangent of the curve at its end
    hx, hy = bx - cx, by - cy
    hl = math.hypot(hx, hy) or 1.0
    hx, hy = hx / hl, hy / hl
    size = max(28.0, min(70.0, ln * 0.16)) + p["stroke"]
    heads = []
    for s in (1, -1):
        a = math.atan2(hy, hx) + math.pi + s * math.radians(32)
        ex, ey = bx + size * math.cos(a), by + size * math.sin(a)
        ex, ey = min(max(ex, pad), w - pad), min(max(ey, pad), h - pad)
        heads.append(f"M{bx:.1f} {by:.1f} L{ex:.1f} {ey:.1f}")
    tm = timing(ctx.dur, enter=0.55, exit=0.25)
    e1 = round(tm["enter"] * 0.75, 3)
    css = (f"#{P('s')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:visible;opacity:0;{glow_css(col, p['glow'])}}}"
           f"#{P('s')} path{{fill:none;stroke:{col};stroke-width:{p['stroke']};stroke-linecap:round;stroke-linejoin:round}}")
    body = (f'<svg id="{P("s")}" data-anim-box viewBox="0 0 {w} {h}"><g id="{P("g")}">'
            f'<path id="{P("a")}" d="{shaft}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
            f'<path id="{P("h1")}" d="{heads[0]}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
            f'<path id="{P("h2")}" d="{heads[1]}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g></svg>')
    js = (f'tl.set("#{P("s")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo("#{P("a")}", {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{e1}, ease:"power2.in"}}, {tm["in"]:.3f});\n'
          f'tl.fromTo(["#{P("h1")}", "#{P("h2")}"], {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{max(0.08, tm["enter"] - e1):.3f}, ease:"power3.out", stagger:0.03}}, {tm["in"] + e1:.3f});\n'
          f'tl.to("#{P("g")}", {{x:{ux * 8:.1f}, y:{uy * 8:.1f}, duration:0.16, ease:"sine.inOut", yoyo:true, repeat:1}}, {tm["hold"]:.3f});\n'
          f'tl.to("#{P("s")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
