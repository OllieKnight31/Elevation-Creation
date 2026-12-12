"""Transition: noise dissolve. Brand colour grows out of a fractal noise field with a bright leading rim, holds the cut, then
dissolves away through the same field. Ported from the HyperFrames block domain-warp-dissolve (Apache-2.0): its shader
thresholds fbm noise against the progress and paints the edge. Here the fbm is an SVG feTurbulence (fixed seed, so every
seeked frame is the same) and the threshold is a feFuncA intercept on the GSAP timeline. No WebGL, nothing loaded."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "noise_dissolve", "Noise dissolve", (0.8, 2.0),
    "A soft, textured scene change: an idea forming, something changing state, a time skip, a before and after, or moving "
    "from the problem to the fix. About 1 to 1.6 s. Organic rather than punchy, suits both styles.",
    ["wz-appear-dissolve", "px-shimmer-soft"], [-0.6, 0.05],
    params={"color": {"type": "color", "default": "brand", "doc": "colour token that covers the cut"},
            "rim": {"type": "color", "default": "keyOnDark", "doc": "colour token of the leading rim"},
            "grain": {"type": "enum", "values": ["fine", "medium", "large"], "default": "medium", "doc": "size of the noise blobs"}},
    example={},
    source="https://github.com/heygen-com/hyperframes/tree/main/registry/blocks/domain-warp-dissolve", licence="Apache-2.0",
    credit="2026 HeyGen, Inc. (HyperFrames domain-warp-dissolve shader), rebuilt as an SVG turbulence threshold with brand tokens")

W, H = _tx.W, _tx.H
FREQ = {"fine": 0.009, "medium": 0.0055, "large": 0.0034}
SLOPE = 24.0
LO, HI = -SLOPE * 0.9, -SLOPE * 0.1 + 1.05   # intercept with nothing shown / everything covered (fractalNoise sits in 0.2..0.78)
RIM = 2.6                                      # how far the rim leads the fill


def _filter(fid, fa, col, freq):
    return (f'<filter id="{fid}" filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}" color-interpolation-filters="sRGB">'
            f'<feTurbulence type="fractalNoise" baseFrequency="{freq}" numOctaves="4" seed="7" result="n"/>'
            f'<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="a"/>'
            f'<feComponentTransfer in="a" result="m"><feFuncA id="{fa}" type="linear" slope="{SLOPE}" intercept="{LO:.3f}"/></feComponentTransfer>'
            f'<feFlood flood-color="{col}" result="f"/><feComposite in="f" in2="m" operator="in"/></filter>')


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    col, rim = color(ctx.tok, p["color"]), color(ctx.tok, p["rim"])
    fq = FREQ[p["grain"]]
    defs = f'<defs>{_filter(P("fr"), P("ar"), rim, fq)}{_filter(P("ff"), P("af"), col, fq)}</defs>'
    inner = (f'<svg class="{P("l")}" viewBox="0 0 {W} {H}">{defs}'
             f'<rect width="{W}" height="{H}" fill="#000" filter="url(#{P("fr")})"/>'
             f'<rect width="{W}" height="{H}" fill="#000" filter="url(#{P("ff")})"/></svg>')
    js = _tx.on_off(ctx)
    grow, back = c * 0.9, (d - c) * 0.85
    # rim leads on the way in; on the way out the fill clears first and the rim trails behind it
    js += (f'tl.fromTo("#{P("ar")}", {{attr:{{intercept:{LO:.3f}}}}}, {{attr:{{intercept:{HI + RIM:.3f}}}, duration:{grow:.3f}, ease:"sine.in"}}, 0);\n'
           f'tl.fromTo("#{P("af")}", {{attr:{{intercept:{LO - RIM:.3f}}}}}, {{attr:{{intercept:{HI:.3f}}}, duration:{grow:.3f}, ease:"sine.in"}}, 0);\n'
           f'tl.to("#{P("af")}", {{attr:{{intercept:{LO - RIM:.3f}}}, duration:{back:.3f}, ease:"sine.out"}}, {c + 0.03:.3f});\n'
           f'tl.to("#{P("ar")}", {{attr:{{intercept:{LO:.3f}}}, duration:{back:.3f}, ease:"sine.out"}}, {c + 0.03:.3f});\n')
    css, body = _tx.stage(ctx, inner)
    return {"css": css, "body": body, "js": js}
