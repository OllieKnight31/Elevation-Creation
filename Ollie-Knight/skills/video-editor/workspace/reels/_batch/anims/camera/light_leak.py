"""Transition: light leak. Warm brand light blooms across the frame, washes out the cut and drifts off.
CSS gradients, not the library mp4 leaks: the anim contract has no video route (CONTRACT.md: images and Lottie inline only)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "light_leak", "Light leak", (0.8, 2.0),
    "A soft, warm scene change: a story moment, a before and after, the outcome, a calm change of topic. Slower, 1 to 1.6 s. "
    "Suits style a (calm) best, works in b.",
    ["px-riser-noise-1s", "px-shimmer-soft"], [0.0, 0.05],
    params={"color": {"type": "color", "default": "keyOnDark", "doc": "colour token of the main leak"},
            "color2": {"type": "color", "default": "brand", "doc": "colour token of the deeper leak"},
            "wash": {"type": "color", "default": "light", "doc": "colour token of the wash on the cut"},
            "from_corner": {"type": "enum", "values": ["top_left", "top_right", "bottom_left", "bottom_right"], "default": "top_right"}},
    example={}, weight=1)

CORNERS = {"top_left": (-1, -1), "top_right": (1, -1), "bottom_left": (-1, 1), "bottom_right": (1, 1)}


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    a, b, wash = color(ctx.tok, p["color"]), color(ctx.tok, p["color2"]), color(ctx.tok, p["wash"])
    sx, sy = CORNERS[p["from_corner"]]
    blobs = [("b1", a, 1500, 0.95, 0.0), ("b2", b, 1700, 0.85, 0.08), ("b3", wash, 900, 0.9, 0.16)]
    css = ""
    inner = ""
    js = _tx.on_off(ctx)
    for name, col, size, op, lag in blobs:
        css += (f"#{P(name)}{{position:absolute;left:{540 - size / 2:.0f}px;top:{960 - size / 2:.0f}px;width:{size}px;height:{size}px;"
                f"border-radius:50%;background:radial-gradient(circle, {rgba(col, op)} 0%, {rgba(col, op * 0.55)} 38%, {rgba(col, 0)} 70%);"
                f"filter:blur(40px);opacity:0}}")
        inner += f'<div id="{P(name)}"></div>'
        x0, y0 = sx * 900, sy * 1300
        js += (f'tl.fromTo("#{P(name)}", {{x:{x0}, y:{y0}, scale:0.6, opacity:0}}, {{x:{x0 * 0.1:.0f}, y:{y0 * 0.1:.0f}, scale:1.5, opacity:1, '
               f'duration:{c - lag * d * 0.3:.3f}, ease:"sine.inOut"}}, {lag * d * 0.3:.3f});\n'
               f'tl.to("#{P(name)}", {{x:{-x0 * 0.8:.0f}, y:{-y0 * 0.6:.0f}, scale:1.1, opacity:0, duration:{d - c - 0.04:.3f}, ease:"sine.in"}}, {c:.3f});\n')
    css += f"#{P('wa')}{{background:{rgba(wash, 0.85)};opacity:0}}"
    inner += f'<div class="{P("l")}" id="{P("wa")}"></div>'
    js += (f'tl.fromTo("#{P("wa")}", {{opacity:0}}, {{opacity:0.9, duration:{c * 0.35:.3f}, ease:"power2.in"}}, {c * 0.65:.3f});\n'
           f'tl.to("#{P("wa")}", {{opacity:0, duration:{(d - c) * 0.6:.3f}, ease:"power2.out"}}, {c + 0.03:.3f});\n')
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
