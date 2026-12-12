"""Transition: whip pan. A dark motion smear and brand streaks race across the frame and hide the cut in the blur."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, wobble  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "whip_pan", "Whip pan streaks", (0.3, 0.9),
    "A fast, energetic scene change: he moves on quickly (anyway, so, next, but here is the thing) or the pace picks up. "
    "Short, 0.4 to 0.6 s. Alternate the direction between uses.",
    ["wz-whoosh-fast-hard", "px-whoosh-fast-airy"], [-0.05, 0.2],
    params={"direction": {"type": "enum", "values": ["left", "right"], "default": "left", "doc": "which way the picture seems to whip"},
            "color": {"type": "color", "default": "keyOnDark", "doc": "colour token of the streaks"},
            "smear": {"type": "color", "default": "dark", "doc": "colour token of the motion smear that hides the cut"}},
    example={"direction": "left"})


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    col, sm = color(ctx.tok, p["color"]), color(ctx.tok, p["smear"])
    sgn = -1 if p["direction"] == "left" else 1      # content whips left: streaks travel left
    n = 16
    ys, ws, hs = wobble(n, 3.1, 1.0), wobble(n, 7.7, 1.0), wobble(n, 5.3, 1.0)
    streaks = ""
    js = _tx.on_off(ctx)
    for i in range(n):
        y = int(60 + (1800 / n) * i + ys[i] * 40)
        w = int(520 + ws[i] * 300)
        h = max(3, int(9 + hs[i] * 7))
        a = 0.55 + 0.4 * abs(ys[i])
        grad = f"linear-gradient({90 if sgn < 0 else 270}deg, {rgba(col, a)}, {rgba(col, 0)})"
        streaks += (f'<div class="{P("s")}" id="{P(f"s{i}")}" style="top:{y}px;width:{w}px;height:{h}px;'
                    f'background:{grad};filter:blur({1 + i % 3}px)"></div>')
        x_from, x_to = (1180, -w - 100) if sgn < 0 else (-w - 100, 1180)
        st = (i * 0.37 % 1) * d * 0.35
        js += f'tl.fromTo("#{P(f"s{i}")}", {{x:{x_from}}}, {{x:{x_to}, duration:{d * 0.5:.3f}, ease:"power1.inOut"}}, {st:.3f});\n'
    smear = (f'<div class="{P("l")}" id="{P("m")}" style="width:3000px;left:-960px;'
             f'background:linear-gradient(90deg, {rgba(sm, 0)} 0%, {rgba(sm, 0.94)} 25%, {rgba(sm, 0.97)} 50%, {rgba(sm, 0.94)} 75%, {rgba(sm, 0)} 100%);'
             f'filter:blur(30px)"></div>')
    sweep = 3000 + 1080
    xs = (sweep / 2, -sweep / 2) if sgn < 0 else (-sweep / 2, sweep / 2)
    js += (f'tl.fromTo("#{P("m")}", {{x:{xs[0]:.0f}}}, {{x:{xs[1]:.0f}, duration:{d - 0.03:.3f}, ease:"power2.inOut"}}, 0);\n')
    css = (f".{P('s')}{{position:absolute;left:0;border-radius:99px}}")
    css, body = _tx.stage(ctx, smear + streaks, css)
    return {"css": css, "body": body, "js": js}
