"""Transition: film burn. A hot brand burn eats in from one edge with a flicker, whites out the cut and burns away.
CSS gradients, not the library mp4 burns: the anim contract has no video route (CONTRACT.md: images and Lottie inline only)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, wobble  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "film_burn", "Film burn", (0.8, 2.0),
    "A dramatic, warm scene change: a turning point, the old way ending, a big time jump (fast forward, a year later, then "
    "everything changed). 1 to 1.5 s. At most once a reel.",
    ["px-reverse-whoosh-short", "px-shimmer-bright"], [0.0, 0.05],
    params={"edge": {"type": "enum", "values": ["left", "right", "bottom"], "default": "left", "doc": "edge the burn starts from"},
            "hot": {"type": "color", "default": "light", "doc": "colour token of the hot core"},
            "color": {"type": "color", "default": "keyOnDark", "doc": "colour token of the flame"},
            "char": {"type": "color", "default": "brand", "doc": "colour token of the burnt rim"}},
    example={})

ORIGIN = {"left": (0, 1150, -1, 0), "right": (1080, 860, 1, 0), "bottom": (540, 1920, 0, 1)}
R = 700      # the burn is a round blob that fades out well inside its own edge, so scaling it never shows a hard border


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    hot, fl, ch = color(ctx.tok, p["hot"]), color(ctx.tok, p["color"]), color(ctx.tok, p["char"])
    ox, oy, dx, dy = ORIGIN[p["edge"]]
    burn = (f"radial-gradient(circle closest-side, {rgba(hot, 1)} 0%, {rgba(hot, 0.95)} 18%, {rgba(fl, 0.95)} 34%, "
            f"{rgba(ch, 0.85)} 50%, {rgba(ch, 0.35)} 62%, {rgba(ch, 0)} 74%)")
    css = (f"#{P('bn')}{{position:absolute;left:{ox - R}px;top:{oy - R}px;width:{2 * R}px;height:{2 * R}px;background:{burn};filter:blur(18px) saturate(1.2);opacity:0}}"
           f"#{P('wh')}{{background:{rgba(hot, 1)};opacity:0}}"
           f"#{P('gr')}{{background:repeating-radial-gradient(circle at 30% 40%, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0) 3px, rgba(0,0,0,0.06) 5px);opacity:0}}")
    inner = f'<div id="{P("bn")}"></div><div class="{P("l")}" id="{P("wh")}"></div><div class="{P("l")}" id="{P("gr")}"></div>'
    js = _tx.on_off(ctx) + (
        f'tl.fromTo("#{P("bn")}", {{scale:0.3, opacity:0}}, {{scale:4.2, opacity:1, duration:{c:.3f}, ease:"power2.in"}}, 0);\n'
        f'tl.fromTo("#{P("wh")}", {{opacity:0}}, {{opacity:0.95, duration:{c * 0.3:.3f}, ease:"power2.in"}}, {c * 0.7:.3f});\n'
        f'tl.to("#{P("wh")}", {{opacity:0, duration:{(d - c) * 0.55:.3f}, ease:"power2.out"}}, {c + 0.04:.3f});\n'
        f'tl.to("#{P("bn")}", {{x:{-dx * 700 if dx else 0}, y:{-dy * 900 if dy else 0}, scale:5.5, opacity:0, duration:{d - c - 0.04:.3f}, ease:"power1.in"}}, {c:.3f});\n'
        f'tl.fromTo("#{P("gr")}", {{opacity:0}}, {{opacity:0.8, duration:0.1}}, {c * 0.5:.3f});\n'
        f'tl.to("#{P("gr")}", {{opacity:0, duration:0.15}}, {d - 0.2:.3f});\n')
    flick = wobble(int(d * 15), 4.4, 1.0)      # 15 fps flicker of the burn, deterministic
    for i, f in enumerate(flick):
        t = round(i / 15, 3)
        if 0.05 < t < d - 0.1 and abs(t - c) > 0.08:
            js += f'tl.set("#{P("bn")}", {{filter:"blur(18px) saturate(1.2) brightness({1 + 0.25 * f:.2f})"}}, {t});\n'
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
