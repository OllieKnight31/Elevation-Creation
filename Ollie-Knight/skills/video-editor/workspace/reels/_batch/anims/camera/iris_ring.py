"""Transition: iris with glow rings. A brand iris closes on the centre of the frame to hold the cut and opens again, with three
thin rings riding its edge. Ported from the HyperFrames block sdf-iris (Apache-2.0): its shader blends two video frames
through a signed distance circle with three trailing glow rings. An overlay has no frames to blend, so the circle becomes an
SVG mask over a brand solid and the rings become strokes on the same GSAP timeline (no WebGL, seek exact)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "iris_ring", "Iris with glow rings", (0.8, 1.8),
    "A focused, cinematic scene change that zooms the attention in: into the key point, the one thing that matters, a zoom "
    "into a detail, or the result. About 1 to 1.4 s. Calm enough for style a, strong in b.",
    ["wz-whoosh-medium-soft", "wz-mechanical-shutter-light"], [-0.35, 0.0],
    params={"color": {"type": "color", "default": "dark", "doc": "colour token of the iris"},
            "ring": {"type": "color", "default": "keyOnDark", "doc": "colour token of the glow rings"},
            "cy": {"type": "float", "default": 0.42, "min": 0.25, "max": 0.7, "doc": "height of the iris centre, share of the frame"}},
    example={},
    source="https://github.com/heygen-com/hyperframes/tree/main/registry/blocks/sdf-iris", licence="Apache-2.0",
    credit="2026 HeyGen, Inc. (HyperFrames sdf-iris shader), rebuilt as an SVG mask with brand tokens for the overlay contract")

W, H = _tx.W, _tx.H
R_OPEN = 1250  # covers the corners from any centre height in range


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    col, ring = color(ctx.tok, p["color"]), color(ctx.tok, p["ring"])
    cx, cy = W / 2, round(H * p["cy"])
    rings = [(0, 16, 1.0), (38, 9, 0.7), (80, 5, 0.45)]  # (lag behind the edge px, width, opacity) like ring1..ring3
    defs = (f'<defs><mask id="{P("m")}" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}">'
            f'<rect width="{W}" height="{H}" fill="white"/><circle id="{P("h")}" cx="{cx}" cy="{cy}" r="{R_OPEN}" fill="black"/></mask></defs>')
    rs = "".join(f'<circle id="{P(f"r{i}")}" cx="{cx}" cy="{cy}" r="{R_OPEN}" fill="none" stroke="{rgba(ring, op)}" stroke-width="{w}" opacity="0"/>'
                 for i, (_lag, w, op) in enumerate(rings))
    inner = (f'<svg class="{P("l")}" viewBox="0 0 {W} {H}">{defs}<rect width="{W}" height="{H}" fill="{col}" mask="url(#{P("m")})"/>{rs}</svg>')
    js = _tx.on_off(ctx)
    close, opn = c * 0.92, (d - c) * 0.88
    js += (f'tl.fromTo("#{P("h")}", {{attr:{{r:{R_OPEN}}}}}, {{attr:{{r:0}}, duration:{close:.3f}, ease:"power2.inOut"}}, 0);\n'
           f'tl.to("#{P("h")}", {{attr:{{r:{R_OPEN}}}, duration:{opn:.3f}, ease:"power2.inOut"}}, {c + 0.03:.3f});\n')
    for i, (lag, _w, _op) in enumerate(rings):
        sel = f"#{P(f'r{i}')}"
        js += (f'tl.fromTo("{sel}", {{attr:{{r:{R_OPEN + lag}}}, opacity:0}}, {{attr:{{r:{lag}}}, opacity:1, duration:{close:.3f}, ease:"power2.inOut"}}, 0);\n'
               f'tl.to("{sel}", {{opacity:0, duration:0.06, ease:"none"}}, {close:.3f});\n'
               f'tl.fromTo("{sel}", {{attr:{{r:{lag + 6}}}, opacity:0}}, {{attr:{{r:{R_OPEN + lag}}}, opacity:1, duration:{opn:.3f}, ease:"power2.inOut", '
               f'immediateRender:false}}, {c + 0.03:.3f});\n'
               f'tl.to("{sel}", {{opacity:0, duration:{opn * 0.4:.3f}, ease:"power1.in"}}, {c + 0.03 + opn * 0.6:.3f});\n')
    css, body = _tx.stage(ctx, inner)
    return {"css": css, "body": body, "js": js}
