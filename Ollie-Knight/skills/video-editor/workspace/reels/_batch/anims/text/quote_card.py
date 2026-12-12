"""Kinetic text: a quote card. A rounded brand card scales in, a big serif quote mark drops, the quote fades in word by word in
the italic serif, the attribution slides in under a short rule."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "quote_card",
    "category": "text",
    "name": "Quote card",
    "params": {
        "quote": {"type": "str", "required": True, "max": 90, "doc": "the quote, up to about 14 words (no quote marks needed)"},
        "by": {"type": "str", "default": "", "max": 30, "doc": "who said it (a client name, a book, 'a client last week')"},
        "card": {"type": "color", "default": "dark2", "doc": "colour token of the card"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the quote"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the quote mark, rule and attribution"},
    },
    "regions": ["card", "upper", "full"],
    "dur": [2.5, 7.0],
    "when_to_use": "He quotes someone: a client's words or review, a message he got, a famous line, or 'someone told me...'. "
                   "Hold long enough to read (about 0.35 s a word). Over the demo card (card) or the upper band when it is tall.",
    "source": "https://github.com/ibelick/motion-primitives",
    "licence": "MIT",
    "sfx": None,
    "credit": "Per word blur in timing after motion-primitives TextEffect by ibelick (MIT); card and code built fresh for Ainable on GSAP",
    "text": True,
    "example": {"quote": "I stopped writing notes on calls and nothing slips any more", "by": "Client, week two"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    scss, sem, sst = K.face(tok, "serif")
    lcss, lem, lst = K.face(tok, "label")
    has_by = bool(p["by"].strip())
    pad = int(min(60, max(24, h * 0.08)))
    mark = int(min(140, h * 0.22))
    bsize = K.layout(p["by"], w - 2 * pad - 40, 44, 32, lem, lst, max_lines=1, line_h=1.2, min_size=18)[1] if has_by else 0
    qh = h - 2 * pad - mark * 0.45 - (bsize * 2.2 if has_by else 0) - 10
    lines, qsize = K.layout(p["quote"], w - 2 * pad - 30, qh, 84, sem, sst, max_lines=5, line_h=1.18, min_size=30)
    card, ink, acc = color(tok, p["card"]), color(tok, p["ink"]), color(tok, p["accent"])
    sfam = tok["f"]["serif"]
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('c')}{{position:relative;max-width:{w}px;max-height:{h}px;background:{card};border:{tok['border']}px solid {color(tok, 'cardBorder')};"
           f"border-radius:{tok['radius']['card']}px;padding:{int(pad + mark * 0.45)}px {pad}px {pad}px;opacity:0;"
           f"box-shadow:0 30px 80px rgba(0,0,0,0.55), 0 0 {tok['glow']['size']}px {rgba(color(tok, 'glow'), tok['glow']['strength'] * 0.5)}}}"
           f"#{P('m')}{{position:absolute;left:{pad - 6}px;top:{int(pad * 0.2)}px;font-family:\"{sfam}\",serif;font-style:italic;font-size:{mark}px;"
           f"line-height:1;color:{acc};opacity:0}}"
           f"#{P('q')}{{{scss}font-size:{qsize}px;line-height:1.18;color:{ink};text-align:left;white-space:nowrap}}"
           f".{P('x')}{{display:inline-block;opacity:0}}"
           f"#{P('h')}{{display:block;width:{int(min(120, w * 0.15))}px;height:{max(3, tok['border'])}px;background:{acc};margin:{int(bsize * 0.8)}px 0 {int(bsize * 0.5)}px;"
           f"transform:scaleX(0);transform-origin:0 50%}}"
           f"#{P('b')}{{display:block;{lcss}font-size:{bsize}px;line-height:1.2;color:{acc};white-space:nowrap;opacity:0}}")
    rows = " <br>".join(" ".join(f'<span class="{P("x")}">{esc(wd)}</span>' for wd in ln.split()) for ln in lines)
    body = (f'<div id="{P("w")}"><div id="{P("c")}" data-anim-box><span id="{P("m")}">“</span><div id="{P("q")}" data-safe>{rows}</div>'
            + (f'<span id="{P("h")}"></span><span id="{P("b")}" data-safe>{esc(p["by"])}</span>' if has_by else "") + "</div></div>")
    n = len(p["quote"].split())
    tm = timing(ctx.dur, enter=0.35, exit=0.3)
    stag = min(0.12, max(0.03, (ctx.dur * 0.35) / max(1, n)))
    words_end = 0.3 + stag * n + 0.3
    js = (f'tl.fromTo("#{P("c")}", {{opacity:0, scale:0.92}}, {{opacity:1, scale:1, duration:{tm["enter"]}, ease:"power3.out"}}, 0.02);\n'
          f'tl.fromTo("#{P("m")}", {{opacity:0, y:-30}}, {{opacity:1, y:0, duration:0.3, ease:"bounce.out"}}, 0.18);\n'
          f'tl.fromTo(".{P("x")}", {{opacity:0, y:10, filter:"blur(6px)"}}, {{opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power2.out", '
          f'stagger:{stag:.3f}}}, 0.3);\n')
    if has_by:
        js += (f'tl.to("#{P("h")}", {{scaleX:1, duration:0.25, ease:"power2.out"}}, {min(words_end, tm["out"] - 0.4):.3f});\n'
               f'tl.fromTo("#{P("b")}", {{opacity:0, x:-14}}, {{opacity:1, x:0, duration:0.25}}, {min(words_end + 0.1, tm["out"] - 0.3):.3f});\n')
    js += f'tl.to("#{P("w")}", {{opacity:0, scale:0.97, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
    return {"css": css, "body": body, "js": js}
