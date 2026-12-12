"""Transition: marker scribble cover. Fat brand marker bands scribble across the frame band by band, a solid backstop holds
the cut, then the bands scribble off the other way. Ported from the HyperFrames block hw-scribble-transition (Apache-2.0),
re-laid for 1080 x 1920, brand tokens instead of its marker yellow, and a fixed hash instead of its seed table."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "scribble_cover", "Marker scribble cover", (0.9, 2.0),
    "A hand made, energetic scene change: into a list, a plan, a step by step, a sketch of an idea, or a fresh section. "
    "Brand marker bands cover the frame like a highlighter. About 1.2 to 1.6 s. Suits style a (stroke motif) best, works in b.",
    ["wz-writing-scribble", "wz-writing-marker-tick"], [-0.55, 0.05],
    params={"color": {"type": "color", "default": "brand", "doc": "colour token of the marker bands"},
            "backstop": {"type": "color", "default": "brand", "doc": "colour token of the solid that holds the cut"},
            "bands": {"type": "int", "default": 9, "min": 6, "max": 12, "doc": "how many horizontal scribble bands"}},
    example={},
    source="https://github.com/heygen-com/hyperframes/tree/main/registry/blocks/hw-scribble-transition", licence="Apache-2.0",
    credit="2026 HeyGen, Inc. (HyperFrames hw-scribble-transition), ported to the Ainable template contract: 9:16, brand tokens, GSAP tl")

W, H = _tx.W, _tx.H


def _hash(n, seed=17):
    x = math.sin(n * 127.1 + seed * 311.7) * 43758.5453
    return (x - math.floor(x)) * 2 - 1


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    col, back = color(ctx.tok, p["color"]), color(ctx.tok, p["backstop"])
    n = p["bands"]
    bh = H / n
    paths, lens = [], []
    for b in range(n):
        y0 = b * bh + bh / 2
        pts = [(-240, y0 + _hash(b * 17) * 20)]
        zigs = 5
        for i in range(1, zigs + 1):
            pts.append(((W + 480) * i / zigs - 240, y0 + (-1 if i % 2 else 1) * bh * 0.32 + _hash(b * 17 + i) * 16))
        dd = "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in pts)
        ln = sum(math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1))
        lens.append(ln)
        paths.append(f'<path id="{P(f"b{b}")}" d="{dd}" stroke-width="{math.ceil(bh * 0.95)}" '
                     f'stroke-dasharray="{ln:.1f}" stroke-dashoffset="{ln if b % 2 == 0 else -ln:.1f}"/>')
    css = (f"#{P('w')} svg path{{fill:none;stroke:{col};stroke-linecap:round;stroke-linejoin:round}}"
           f"#{P('s')}{{background:{back};opacity:0}}")
    inner = f'<svg class="{P("l")}" viewBox="0 0 {W} {H}">{"".join(paths)}</svg><div class="{P("l")}" id="{P("s")}"></div>'
    js = _tx.on_off(ctx)
    on = c * 0.62                      # each band draws on in this long
    st = (c * 0.92 - on) / max(1, n - 1)  # stagger so the last band finishes just before the cut
    for b in range(n):
        js += f'tl.to("#{P(f"b{b}")}", {{strokeDashoffset:0, duration:{on:.3f}, ease:"power2.in"}}, {st * b:.3f});\n'
    js += (f'tl.to("#{P("s")}", {{opacity:1, duration:{c * 0.08:.3f}, ease:"none"}}, {c * 0.92:.3f});\n'
           f'tl.to("#{P("s")}", {{opacity:0, duration:{(d - c) * 0.15:.3f}, ease:"none"}}, {c + 0.04:.3f});\n')
    off = (d - c) * 0.58
    st2 = (d - c - 0.06 - off - 0.04) / max(1, n - 1)
    for b in range(n):
        ln = lens[b]
        js += (f'tl.to("#{P(f"b{b}")}", {{strokeDashoffset:{-ln if b % 2 == 0 else ln:.1f}, duration:{off:.3f}, ease:"power2.out"}}, '
               f'{c + 0.04 + st2 * b:.3f});\n')
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
