"""Transition: 3D card flip. A brand panel the size of the frame turns in edge on, covers the cut, and turns away like a card.
An overlay cannot turn the footage itself, so the panel is the card; a depth shadow behind it sells the turn."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "card_flip", "3D card flip", (0.6, 1.6),
    "A scene change that turns the page: the other side, the flip side, before and after, myth then truth, or into a new "
    "chapter of a list. About 0.8 to 1.2 s.",
    ["wz-appear-flip-slow", "px-paper-flip"], [-0.35, 0.05],
    params={"axis": {"type": "enum", "values": ["y", "x"], "default": "y", "doc": "y turns left to right, x turns top over bottom"},
            "front": {"type": "color", "default": "brand", "doc": "colour token of the card face turning in"},
            "back": {"type": "color", "default": "dark2", "doc": "colour token of the card face turning away"},
            "rim": {"type": "color", "default": "keyOnDark", "doc": "colour token of the thin edge line"}},
    example={})


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    fr, bk, rim = color(ctx.tok, p["front"]), color(ctx.tok, p["back"]), color(ctx.tok, p["rim"])
    rot = "rotationY" if p["axis"] == "y" else "rotationX"
    rad = ctx.tok["radius"]["card"]
    css = (f".{P('cd')}{{position:absolute;left:0;top:0;width:1080px;height:1920px;border-radius:{rad}px;backface-visibility:hidden;"
           f"opacity:0;transform-origin:50% 50%;box-shadow:inset 0 0 0 {ctx.tok['border'] + 3}px {rgba(rim, 0.9)}, inset 0 0 160px rgba(0,0,0,0.35)}}"
           f"#{P('cf')}{{background:linear-gradient(160deg, {fr} 0%, {rgba(fr, 0.92)} 60%, {rgba(bk, 0.9)} 100%)}}"
           f"#{P('cb')}{{background:linear-gradient(160deg, {bk} 0%, {rgba(bk, 0.95)} 70%, {rgba(fr, 0.6)} 100%)}}"
           f"#{P('sh')}{{background:rgba(0,0,0,0.55);opacity:0}}")
    inner = (f'<div class="{P("l")}" id="{P("sh")}"></div><div class="{P("cd")}" id="{P("cf")}"></div>'
             f'<div class="{P("cd")}" id="{P("cb")}"></div>')
    js = _tx.on_off(ctx) + (
        f'tl.fromTo("#{P("sh")}", {{opacity:0}}, {{opacity:1, duration:{c:.3f}, ease:"power2.in"}}, 0);\n'
        f'tl.to("#{P("sh")}", {{opacity:0, duration:{d - c - 0.04:.3f}, ease:"power2.out"}}, {c:.3f});\n'
        f'tl.set("#{P("cf")}", {{opacity:1}}, 0);\n'
        f'tl.fromTo("#{P("cf")}", {{{rot}:88, scale:0.92, transformPerspective:1400}}, {{{rot}:0, scale:1, duration:{c:.3f}, ease:"power2.in"}}, 0);\n'
        f'tl.set("#{P("cf")}", {{opacity:0}}, {c:.3f});\n'
        f'tl.set("#{P("cb")}", {{opacity:1}}, {c:.3f});\n'
        f'tl.fromTo("#{P("cb")}", {{{rot}:0, scale:1, transformPerspective:1400}}, {{{rot}:-88, scale:0.92, duration:{d - c - 0.04:.3f}, ease:"power2.out"}}, {c:.3f});\n'
        f'tl.set("#{P("cb")}", {{opacity:0}}, {d - 0.04:.3f});\n')
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
