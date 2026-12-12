"""Shapes: the region dims except a soft round spotlight that irises in on one spot (his face or a detail), holds, then lifts."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import timing  # noqa: E402
from _kit import local  # noqa: E402

META = {
    "id": "spotlight_vignette",
    "category": "shapes",
    "name": "Spotlight vignette",
    "params": {
        "target": {"type": "enum", "default": "point", "values": ["point", "face"], "doc": "light the point (x, y) or the head of the scene"},
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "spot centre, share of the region width (target point)"},
        "y": {"type": "float", "default": 0.4, "min": 0.0, "max": 1.0, "doc": "spot centre, share of the region height (target point)"},
        "r": {"type": "int", "default": 260, "min": 60, "max": 700, "doc": "spot radius in px (target face: fitted to the head)"},
        "dim": {"type": "float", "default": 0.62, "min": 0.25, "max": 0.88, "doc": "how dark the rest goes"},
        "feather": {"type": "int", "default": 90, "min": 10, "max": 300, "doc": "soft edge width in px"},
    },
    "regions": ["full", "card"],
    "dur": [1.0, 5.0],
    "when_to_use": "A reveal or a 'this is the bit that matters' beat: dim everything but his face (target face, region full) on a "
                   "personal line, or everything on the demo card but one field (region card, target point with x, y).",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, radial gradient iris driven by a GSAP tween",
    "text": False,
    "example": {"target": "face"},
}


def render(ctx):
    p, P = ctx.params, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    r = p["r"]
    if p["target"] == "face" and ctx.face:
        fx0, fy0, fx1, fy1 = ctx.face
        cx, cy = (fx0 + fx1) / 2 - x0, (fy0 + fy1) / 2 - y0
        r = max(fx1 - fx0, fy1 - fy0) * 0.62
    else:
        cx, cy = local(ctx.box, p["x"], p["y"])
    big = (w * w + h * h) ** 0.5
    tm = timing(ctx.dur, enter=0.5, exit=0.4)
    a = p["dim"]
    # the gradient is redrawn from a proxy so every seeked frame is exact (no CSS transition)
    css = f"#{P('v')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;opacity:0;pointer-events:none}}"
    body = f'<div id="{P("v")}" data-anim-box></div>'
    js = (f'var el = document.getElementById("{P("v")}"), o = {{r:{big:.0f}}};\n'
          f'function draw(){{ el.style.background = "radial-gradient(circle at {cx:.0f}px {cy:.0f}px, rgba(0,0,0,0) " + o.r.toFixed(1) + "px, '
          f'rgba(0,0,0,{a:.2f}) " + (o.r + {p["feather"]}).toFixed(1) + "px)"; }}\n'
          f'draw();\n'
          f'tl.set(el, {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo(o, {{r:{big:.0f}}}, {{r:{r:.0f}, duration:{tm["enter"]}, ease:"power3.out", onUpdate:draw, immediateRender:false}}, {tm["in"]:.3f});\n'
          f'tl.to(o, {{r:{r * 0.94:.0f}, duration:{max(0.1, tm["out"] - tm["hold"]):.3f}, ease:"sine.inOut", onUpdate:draw}}, {tm["hold"]:.3f});\n'
          f'tl.to(el, {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
