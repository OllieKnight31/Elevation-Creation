"""Transition: ink blob reveal. Brand ink blobs spread and merge (SVG goo filter) until they cover the cut, then shrink apart."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, wobble  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "ink_reveal", "Ink blob reveal", (0.8, 1.8),
    "An organic, playful scene change: into an idea, a creative step, a fresh start or a lighter moment. About 1 to 1.4 s. "
    "Brand colour ink, so it suits both styles.",
    ["px-whoosh-medium", "oga-plop-1"], [-0.2, 0.08],
    params={"color": {"type": "color", "default": "brand", "doc": "colour token of the ink"},
            "color2": {"type": "color", "default": "dark2", "doc": "colour token of the second wave of ink"},
            "blobs": {"type": "int", "default": 7, "min": 4, "max": 10, "doc": "how many blobs"}},
    example={})


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    c1, c2 = color(ctx.tok, p["color"]), color(ctx.tok, p["color2"])
    n = p["blobs"]
    jx, jy = wobble(n, 1.9, 1.0), wobble(n, 6.2, 1.0)
    pts = [(int(540 + jx[i] * 520), int(960 + (i - (n - 1) / 2) / max(1, n - 1) * 1700 + jy[i] * 140)) for i in range(n)]
    filt = (f'<filter id="{P("goo")}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="28" result="b"/>'
            f'<feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 36 -14"/></filter>')
    g1 = "".join(f'<circle id="{P(f"a{i}")}" cx="{x}" cy="{y}" r="0" fill="{c2}"/>' for i, (x, y) in enumerate(pts))
    g2 = "".join(f'<circle id="{P(f"b{i}")}" cx="{1080 - x}" cy="{y}" r="0" fill="{c1}"/>' for i, (x, y) in enumerate(pts))
    inner = (f'<svg class="{P("l")}" viewBox="0 0 1080 1920"><defs>{filt}</defs>'
             f'<g filter="url(#{P("goo")})">{g1}</g><g filter="url(#{P("goo")})">{g2}</g></svg>')
    js = _tx.on_off(ctx)
    big = 1200
    st = c * 0.35 / n
    for i in range(n):
        for grp, lag in (("a", 0.0), ("b", c * 0.18)):
            sel = f"#{P(f'{grp}{i}')}"
            grow = c - lag - st * i
            js += (f'tl.fromTo("{sel}", {{attr:{{r:0}}}}, {{attr:{{r:{big}}}, duration:{grow:.3f}, ease:"power2.in"}}, {lag + st * i:.3f});\n'
                   f'tl.to("{sel}", {{attr:{{r:0}}, duration:{d - c - 0.05 - st * (n - 1) - (c * 0.18 - lag):.3f}, ease:"power2.inOut"}}, {c + st * (n - 1 - i) + (c * 0.18 - lag):.3f});\n')
    css, body = _tx.stage(ctx, inner)
    return {"css": css, "body": body, "js": js}
