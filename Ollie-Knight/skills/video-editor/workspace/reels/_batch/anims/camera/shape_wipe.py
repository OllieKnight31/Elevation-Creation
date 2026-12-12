"""Transition: a brand shape wipes over the frame (circle, diagonal or bars), covers the cut, then wipes off."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "shape_wipe", "Shape wipe", (0.6, 1.6),
    "A bold scene change for a new section or a jump in topic (first, second, next, here is how). The circle suits a reveal "
    "or a result, the diagonal a move forward, the bars a list or a new step. It covers the whole frame for an instant, so "
    "use it between sentences, never mid word.",
    ["wz-swipe-medium-soft", "px-pop-low"], [-0.05, 0.25],
    params={"shape": {"type": "enum", "values": ["circle", "diagonal", "bars"], "default": "circle", "doc": "shape of the wipe"},
            "color": {"type": "color", "default": "brand", "doc": "colour token of the covering shape"},
            "color2": {"type": "color", "default": "accent1", "doc": "colour token of the leading edge layer"},
            "bars": {"type": "int", "default": 6, "min": 3, "max": 10, "doc": "number of bars (bars shape only)"}},
    example={"shape": "circle"})


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    c1, c2 = color(ctx.tok, p["color"]), color(ctx.tok, p["color2"])
    js = _tx.on_off(ctx)
    if p["shape"] == "bars":
        n = p["bars"]
        bw = 1080 / n
        inner = "".join(f'<div class="{P("bar")}" id="{P(f"b{i}")}" style="left:{i * bw:.2f}px;width:{bw + 1:.2f}px;'
                        f'background:{c1 if i % 2 == 0 else c2}"></div>' for i in range(n))
        css = f".{P('bar')}{{position:absolute;top:0;height:1920px;transform:scaleY(0);transform-origin:50% 0%}}"
        st = min(0.06, c * 0.5 / n)
        ein, eout = c - st * (n - 1), d - c - st * (n - 1) - 0.03
        for i in range(n):
            j = i if i % 2 == 0 else n - 1 - i    # alternate in and out of the middle so it reads as a pattern, not a blind
            sel = f"#{P(f'b{i}')}"
            js += (f'tl.fromTo("{sel}", {{scaleY:0, transformOrigin:"50% {0 if i % 2 == 0 else 100}%"}}, {{scaleY:1, duration:{ein:.3f}, ease:"power3.in"}}, {st * j:.3f});\n'
                   f'tl.set("{sel}", {{transformOrigin:"50% {100 if i % 2 == 0 else 0}%"}}, {c:.3f});\n'
                   f'tl.to("{sel}", {{scaleY:0, duration:{eout:.3f}, ease:"power3.out"}}, {c + st * j:.3f});\n')
        css, body = _tx.stage(ctx, inner, css)
        return {"css": css, "body": body, "js": js}
    if p["shape"] == "circle":
        start = ["circle(0% at 50% 42%)", "circle(0% at 50% 42%)"]
        full = "circle(80% at 50% 42%)"
        gone = "circle(0% at 50% 100%)"
    else:   # diagonal: a slanted band sweeps from the left, then its tail leaves to the right
        start = ["polygon(-60% 0%, -60% 0%, -100% 100%, -100% 100%)"] * 2
        full = "polygon(-60% 0%, 160% 0%, 120% 100%, -100% 100%)"
        gone = "polygon(160% 0%, 160% 0%, 120% 100%, 120% 100%)"
    inner = (f'<div class="{P("l")}" id="{P("e")}" style="background:{c2};clip-path:{start[0]}"></div>'
             f'<div class="{P("l")}" id="{P("f")}" style="background:{c1};clip-path:{start[1]}"></div>')
    lead = min(0.1, c * 0.25)
    js += (f'tl.fromTo("#{P("e")}", {{clipPath:"{start[0]}"}}, {{clipPath:"{full}", duration:{c - lead:.3f}, ease:"power3.in"}}, 0);\n'
           f'tl.fromTo("#{P("f")}", {{clipPath:"{start[1]}"}}, {{clipPath:"{full}", duration:{c - lead:.3f}, ease:"power3.in"}}, {lead:.3f});\n'
           f'tl.to("#{P("f")}", {{clipPath:"{gone}", duration:{d - c - 0.03 - lead:.3f}, ease:"power3.out"}}, {c:.3f});\n'
           f'tl.to("#{P("e")}", {{clipPath:"{gone}", duration:{d - c - 0.03 - lead:.3f}, ease:"power3.out"}}, {c + lead:.3f});\n')
    css, body = _tx.stage(ctx, inner)
    return {"css": css, "body": body, "js": js}
