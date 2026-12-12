"""Transition: zoom blur flash. Radial speed streaks rush out from the centre, a bright flash hides the cut, the streaks fall away."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "zoom_blur", "Zoom blur flash", (0.4, 1.2),
    "A punchy scene change into a result, a reveal or the big claim (and the result was, here is what happened). The flash "
    "is bright, so use it at most twice a reel, and not into a quiet, serious moment.",
    ["px-whoosh-fast", "wz-shimmer-short-sparkle"], [-0.1, 0.05],
    params={"color": {"type": "color", "default": "keyOnDark", "doc": "colour token of the streaks"},
            "flash": {"type": "color", "default": "light", "doc": "colour token of the flash on the cut"},
            "flash_peak": {"type": "float", "default": 0.92, "min": 0.3, "max": 1.0, "doc": "flash opacity on the cut"}},
    example={})


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    col, fl = color(ctx.tok, p["color"]), color(ctx.tok, p["flash"])
    rays = (f"repeating-conic-gradient(from 0deg at 50% 42%, {rgba(col, 0)} 0deg 2.2deg, {rgba(col, 0.75)} 2.6deg 3.1deg, "
            f"{rgba(col, 0)} 3.5deg 5.3deg, {rgba(fl, 0.55)} 5.6deg 5.9deg, {rgba(fl, 0)} 6.2deg 7.5deg)")
    mask = "radial-gradient(circle at 50% 42%, transparent 0%, transparent 16%, black 42%, black 100%)"
    css = (f"#{P('r')}{{background:{rays};-webkit-mask-image:{mask};mask-image:{mask};transform-origin:50% 42%;filter:blur(1.5px);opacity:0}}"
           f"#{P('v')}{{background:radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.6) 100%);opacity:0}}"
           f"#{P('f')}{{background:radial-gradient(circle at 50% 42%, {rgba(fl, 1)} 0%, {rgba(fl, 0.9)} 55%, {rgba(fl, 0.75)} 100%);opacity:0}}")
    inner = f'<div class="{P("l")}" id="{P("v")}"></div><div class="{P("l")}" id="{P("r")}"></div><div class="{P("l")}" id="{P("f")}"></div>'
    pre, post = c, d - c - 0.03
    js = _tx.on_off(ctx) + (
        f'tl.fromTo("#{P("v")}", {{opacity:0}}, {{opacity:1, duration:{pre:.3f}, ease:"power2.in"}}, 0);\n'
        f'tl.to("#{P("v")}", {{opacity:0, duration:{post:.3f}, ease:"power2.out"}}, {c:.3f});\n'
        f'tl.fromTo("#{P("r")}", {{opacity:0, scale:1.05, rotation:0}}, {{opacity:1, scale:1.6, rotation:4, duration:{pre:.3f}, ease:"power3.in"}}, 0);\n'
        f'tl.to("#{P("r")}", {{opacity:0, scale:2.4, rotation:8, duration:{post:.3f}, ease:"power2.out"}}, {c:.3f});\n'
        f'tl.fromTo("#{P("f")}", {{opacity:0}}, {{opacity:{p["flash_peak"]}, duration:{min(0.12, pre * 0.4):.3f}, ease:"power2.in"}}, {c - min(0.12, pre * 0.4):.3f});\n'
        f'tl.to("#{P("f")}", {{opacity:0, duration:{post * 0.8:.3f}, ease:"power2.out"}}, {c + 0.02:.3f});\n')
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
