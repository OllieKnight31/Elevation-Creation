"""Kinetic text: the old word shows, a brand line strikes through it, it drops and dims, the new word pops in above it
in the italic serif accent (myth versus truth, before versus after)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "strike_replace",
    "category": "text",
    "name": "Strike through and replace",
    "params": {
        "old": {"type": "str", "required": True, "max": 18, "doc": "the word or two that gets struck out (the old way, the myth)"},
        "new": {"type": "str", "required": True, "max": 18, "doc": "the word or two that replaces it (the new way, the truth)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the old word"},
        "strike": {"type": "color", "default": "keyOnDark", "doc": "colour token of the strike line"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the new word"},
    },
    "regions": ["upper", "card", "lower", "full"],
    "dur": [1.6, 4.5],
    "when_to_use": "He corrects an idea or contrasts old and new: 'not more hours, more systems', 'stop guessing, start tracking', "
                   "'it is not X, it is Y', a before and after. Old word struck out as he says not, new one lands on the correction.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"old": "More hours", "new": "Better systems"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    fcss, em, st = K.face(tok, "title")
    scss, sem, sst = K.face(tok, "serif")
    old_size = K.layout(p["old"], w - 80, h * 0.38, 92, em, st, max_lines=1, line_h=1.1)[1]
    new_size = K.layout(p["new"], w - 80, h * 0.44, 140, sem, sst, max_lines=1, line_h=1.1)[1]
    ink, sk, acc = color(tok, p["ink"]), color(tok, p["strike"]), color(tok, p["accent"])
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column-reverse;justify-content:center;align-items:center}}"
           f"#{P('o')}{{position:relative;display:inline-block;{fcss}font-size:{old_size}px;line-height:1.1;color:{ink};white-space:nowrap;"
           f"text-shadow:{K.SHADOW};opacity:0}}"
           f"#{P('s')}{{position:absolute;left:2%;right:2%;top:52%;height:{max(6, old_size // 10)}px;background:{sk};"
           f"border-radius:{max(3, old_size // 20)}px;transform:scaleX(0);transform-origin:0 50%;"
           f"box-shadow:0 0 16px {rgba(sk, 0.6) if sk.startswith('#') else sk}}}"
           f"#{P('n')}{{display:inline-block;{scss}font-size:{new_size}px;line-height:1.1;color:{acc};white-space:nowrap;padding:0 0.08em;"
           f"text-shadow:{K.SHADOW}{K.glow(tok, p['accent'])};opacity:0;margin-bottom:{int(h * 0.02)}px}}")
    body = (f'<div id="{P("w")}"><span id="{P("o")}" data-safe>{esc(p["old"])}<span id="{P("s")}" data-anim-box></span></span>'
            f'<span id="{P("n")}" data-safe>{esc(p["new"])}</span></div>')
    tm = timing(ctx.dur, enter=0.25, exit=0.25)
    a = 0.02
    strike = a + min(0.55, ctx.dur * 0.22)
    swap = strike + 0.24
    js = (f'tl.fromTo("#{P("o")}", {{opacity:0, y:20}}, {{opacity:1, y:0, duration:{tm["enter"]}, ease:"power3.out"}}, {a:.3f});\n'
          f'tl.fromTo("#{P("s")}", {{scaleX:0, rotation:-2}}, {{scaleX:1, rotation:-2, duration:0.2, ease:"power2.inOut"}}, {strike:.3f});\n'
          f'tl.to("#{P("o")}", {{opacity:0.55, scale:0.9, duration:0.25, ease:"power2.out"}}, {swap - 0.04:.3f});\n'
          f'tl.fromTo("#{P("n")}", {{opacity:0, y:-14, scale:1.12}}, {{opacity:1, y:0, scale:1, duration:0.32, ease:"back.out(2.4)"}}, {swap:.3f});\n'
          f'tl.to("#{P("w")}", {{opacity:0, y:-14, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
