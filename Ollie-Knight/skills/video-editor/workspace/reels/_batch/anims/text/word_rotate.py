"""Kinetic text: a fixed lead line with a slot under it whose word flips through 2 to 4 options (rolling up out of a mask),
landing on the last one in the accent. 'Built for / coaches / agencies / you'."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, fit_size, timing  # noqa: E402

META = {
    "id": "word_rotate",
    "category": "text",
    "name": "Word rotate (rolling slot)",
    "params": {
        "lead": {"type": "str", "required": True, "max": 26, "doc": "the fixed line (Built for, Works with, Stop losing)"},
        "words": {"type": "list", "required": True, "max": 4, "doc": "2 to 4 words that roll in the slot; the last one stays"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the lead"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the rolling words"},
    },
    "regions": ["upper", "card", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He runs through options or audiences quickly ('for coaches, agencies, consultants', 'calls, DMs, emails', "
                   "'Zoom, Meet or Teams') or a list that ends on the real point. The slot rolls on each word. Upper band or the card.",
    "source": "https://github.com/magicuidesign/magicui",
    "licence": "MIT",
    "sfx": None,
    "credit": "Idea from Magic UI WordRotate (MIT); written fresh as a masked GSAP roll for Ainable",
    "text": True,
    "example": {"lead": "Works with", "words": ["calls", "DMs", "emails", "everything"]},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    words = [str(x).strip() for x in p["words"] if str(x).strip()][:4] or ["..."]
    n = len(words)
    fcss, em, st = K.face(tok, "title")
    scss, sem, sst = K.face(tok, "serif")
    lsize = K.layout(p["lead"], w - 80, h * 0.36, 80, em, st, max_lines=1, line_h=1.1, min_size=26)[1]
    wsize = fit_size(max(words, key=len), w - 80, (h - lsize * 1.15 - 40) * 0.8, 150, font=sem, stretch=sst, line_h=1.2)
    ink, acc = color(tok, p["ink"]), color(tok, p["accent"])
    slot_h = int(wsize * 1.25)
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column;justify-content:center;align-items:center}}"
           f"#{P('l')}{{display:block;{fcss}font-size:{lsize}px;line-height:1.1;color:{ink};white-space:nowrap;text-shadow:{K.SHADOW};opacity:0}}"
           f"#{P('s')}{{position:relative;width:{w - 40}px;height:{slot_h}px;overflow:hidden}}"
           f".{P('x')}{{position:absolute;left:0;right:0;top:0;text-align:center;{scss}font-size:{wsize}px;line-height:1.2;color:{acc};"
           f"white-space:nowrap;text-shadow:{K.SHADOW}{K.glow(tok, p['accent'])};opacity:0}}")
    xs = "".join(f'<span id="{P("x" + str(i))}" class="{P("x")}" data-safe>{esc(wd)}</span>' for i, wd in enumerate(words))
    body = f'<div id="{P("w")}"><span id="{P("l")}" data-safe>{esc(p["lead"])}</span><div id="{P("s")}" data-anim-box>{xs}</div></div>'
    tm = timing(ctx.dur, enter=0.3, exit=0.25)
    start = 0.22
    span = max(0.3, (tm["out"] - start - 0.5) / n)
    js = f'tl.fromTo("#{P("l")}", {{opacity:0, y:-16}}, {{opacity:1, y:0, duration:0.28, ease:"power3.out"}}, 0.02);\n'
    for i in range(n):
        a = start + i * span
        js += f'tl.fromTo("#{P("x" + str(i))}", {{yPercent:45, opacity:0}}, {{yPercent:0, opacity:1, duration:0.26, ease:"power3.out"}}, {a:.3f});\n'
        if i < n - 1:
            js += f'tl.to("#{P("x" + str(i))}", {{yPercent:-45, opacity:0, duration:0.22, ease:"power2.in"}}, {a + span - 0.02:.3f});\n'
            js += f'tl.set("#{P("x" + str(i))}", {{opacity:0}}, {a + span + 0.21:.3f});\n'
    last = start + (n - 1) * span
    js += (f'tl.fromTo("#{P("x" + str(n - 1))}", {{scale:1}}, {{scale:1.08, duration:0.14, yoyo:true, repeat:1, immediateRender:false}}, {last + 0.28:.3f});\n'
           f'tl.to("#{P("w")}", {{opacity:0, y:-14, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
