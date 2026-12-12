"""Transition: grid ripple. Square tiles pop in from the centre outwards until the frame is covered, the cut happens under
them, and they pop out again in the same order. Ported from the HyperFrames block transitions-grid, "Grid Dissolve"
(Apache-2.0): its 4 x 3 landscape grid becomes a 4 x 7 portrait grid, its five neon colours become two brand tones, and the
tiles scale and round off instead of only fading."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "grid_ripple", "Grid ripple", (0.7, 1.6),
    "A tidy, techy scene change: into a system, a dashboard, a set of results, an organised list or anything about structure "
    "and automation. About 0.9 to 1.2 s. Suits style b best, works in a.",
    ["wz-zip-in-soft", "px-pop-low"], [-0.3, 0.02],
    params={"color": {"type": "color", "default": "brand", "doc": "colour token of half the tiles"},
            "color2": {"type": "color", "default": "brand", "doc": "colour token of the other half (a checker when it differs from color)"},
            "origin": {"type": "enum", "values": ["centre", "top", "bottom"], "default": "centre", "doc": "where the ripple starts"}},
    example={},
    source="https://github.com/heygen-com/hyperframes/tree/main/registry/blocks/transitions-grid", licence="Apache-2.0",
    credit="2026 HeyGen, Inc. (HyperFrames transitions-grid, Grid Dissolve), ported to 9:16 with brand tokens")

W, H = _tx.W, _tx.H
COLS, ROWS = 4, 7
ORIGIN = {"centre": (1.5, 3.0), "top": (1.5, -0.5), "bottom": (1.5, 6.5)}


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    c1, c2 = color(ctx.tok, p["color"]), color(ctx.tok, p["color2"])
    tw, th = W / COLS, H / ROWS
    ox, oy = ORIGIN[p["origin"]]
    cells = []
    inner = ""
    for r in range(ROWS):
        for q in range(COLS):
            k = r * COLS + q
            cells.append((math.hypot(q - ox, (r - oy) * 0.9), k))
            inner += (f'<div id="{P(f"t{k}")}" class="{P("t")}" style="left:{q * tw - 1:.1f}px;top:{r * th - 1:.1f}px;'
                      f'background:{c1 if (q + r) % 2 == 0 else c2}"></div>')
    cells.sort()
    css = f"#{P('w')} .{P('t')}{{position:absolute;width:{tw + 2:.1f}px;height:{th + 2:.1f}px;transform:scale(0);border-radius:50%}}"
    js = _tx.on_off(ctx)
    pop_in = c * 0.42
    st_in = (c * 0.97 - pop_in) / (len(cells) - 1)
    pop_out = (d - c) * 0.4
    st_out = (d - c - 0.05 - pop_out) / (len(cells) - 1)
    for i, (_dist, k) in enumerate(cells):
        sel = f"#{P(f't{k}')}"
        js += (f'tl.fromTo("{sel}", {{scale:0, borderRadius:"50%"}}, {{scale:1, borderRadius:"0%", duration:{pop_in:.3f}, ease:"power3.out"}}, {st_in * i:.3f});\n'
               f'tl.to("{sel}", {{scale:0, borderRadius:"50%", duration:{pop_out:.3f}, ease:"power2.in"}}, {c + 0.02 + st_out * i:.3f});\n')
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
