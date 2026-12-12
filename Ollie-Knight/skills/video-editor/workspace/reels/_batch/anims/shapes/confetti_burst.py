"""Shapes: brand confetti bursts up from a point, flutters down under gravity and fades. DOM pieces moved by one GSAP proxy tween,
every path worked out in Python from a fixed seed, so any seeked frame is exact (no Math.random, no requestAnimationFrame)."""
import json
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, timing  # noqa: E402
from _kit import hashf, local  # noqa: E402

META = {
    "id": "confetti_burst",
    "category": "shapes",
    "name": "Confetti burst",
    "params": {
        "x": {"type": "float", "default": 0.5, "min": 0.0, "max": 1.0, "doc": "burst origin, share of the region width"},
        "y": {"type": "float", "default": 0.75, "min": 0.0, "max": 1.0, "doc": "burst origin, share of the region height"},
        "n": {"type": "int", "default": 56, "min": 16, "max": 110, "doc": "number of pieces"},
        "power": {"type": "float", "default": 1.0, "min": 0.4, "max": 1.8, "doc": "how high it throws"},
        "spread": {"type": "int", "default": 70, "min": 20, "max": 180, "doc": "cone width in degrees round straight up"},
        "palette": {"type": "list", "default": ["brand", "keyOnDark", "accent1", "accent2", "darkInk"], "max": 6,
                    "doc": "colour token names the pieces cycle through"},
        "seed": {"type": "int", "default": 7, "min": 1, "max": 999, "doc": "another seed gives another (fixed) burst"},
    },
    "regions": ["full", "upper", "card", "lower"],
    "dur": [1.2, 4.0],
    "when_to_use": "A celebration beat: a win, a launch, a result he is proud of ('we hit it', 'first client', 'it worked'). "
                   "Full region from low in the frame, or card for a success state on the demo. Once or twice per reel at most.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable; seeded physics in the spirit of canvas-confetti (ISC), no code taken",
    "text": False,
    "example": {},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    x0, y0, x1, y1 = ctx.box
    w, h = x1 - x0, y1 - y0
    cols = [color(tok, c) for c in (p["palette"] or ["brand"])]
    ox, oy = local(ctx.box, p["x"], p["y"])
    sd = p["seed"]
    v0 = (1500 + 0.9 * h) * p["power"]
    pieces, divs = [], []
    for i in range(p["n"]):
        a = math.radians(-90 + (hashf(i, sd) - 0.5) * p["spread"])
        sp = v0 * (0.45 + 0.55 * hashf(i + 101, sd))
        kind = i % 3                                    # 0 rectangle, 1 strip, 2 dot
        sz = 22 + 16 * hashf(i + 202, sd)
        pw, ph = (sz, sz * 0.62) if kind == 0 else (sz * 0.42, sz * 1.5) if kind == 1 else (sz * 0.7, sz * 0.7)
        pieces.append([round(sp * math.cos(a), 1), round(sp * math.sin(a), 1), round(360 * hashf(i + 303, sd)),
                       round((hashf(i + 404, sd) - 0.5) * 1400), round(6 + 8 * hashf(i + 505, sd), 2), round(6.28 * hashf(i + 606, sd), 2),
                       round((hashf(i + 707, sd) - 0.5) * 0.25, 3)])
        divs.append(f'<i class="{P("q")}" style="width:{pw:.0f}px;height:{ph:.0f}px;margin:{-ph / 2:.0f}px 0 0 {-pw / 2:.0f}px;'
                    f'background:{cols[i % len(cols)]};border-radius:{"50%" if kind == 2 else "2px"}"></i>')
    tm = timing(ctx.dur, enter=0.1, exit=0.35)
    life = max(0.5, tm["out"] + tm["exit"] - tm["in"])
    css = (f"#{P('b')}{{position:absolute;left:{x0}px;top:{y0}px;width:{w}px;height:{h}px;overflow:hidden;opacity:0;pointer-events:none}}"
           f".{P('q')}{{position:absolute;left:{ox:.0f}px;top:{oy:.0f}px;display:block;will-change:transform}}")
    body = f'<div id="{P("b")}" data-anim-box>{"".join(divs)}</div>'
    js = (f'var q = document.querySelectorAll(".{P("q")}"), D = {json.dumps(pieces, separators=(",", ":"))}, o = {{t:0}}, K = 2.4, G = 2100;\n'
          f'function draw(){{ var t = o.t, e = 1 - Math.exp(-K * t);\n'
          f'  for (var i = 0; i < q.length; i++) {{ var d = D[i], x = d[0] / K * e + d[6] * G * t * t * 0.1, y = (d[1] - G / K) / K * e + G / K * t;\n'
          f'    q[i].style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (d[2] + d[3] * t).toFixed(1) + "deg) scaleY(" + Math.cos(d[5] + d[4] * t).toFixed(3) + ")"; }} }}\n'
          f'draw();\n'
          f'tl.set("#{P("b")}", {{opacity:1}}, {tm["in"]:.3f});\n'
          f'tl.fromTo(o, {{t:0}}, {{t:{life:.3f}, duration:{life:.3f}, ease:"none", onUpdate:draw, immediateRender:false}}, {tm["in"]:.3f});\n'
          f'tl.to("#{P("b")}", {{opacity:0, duration:{tm["exit"]}, ease:"power1.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
