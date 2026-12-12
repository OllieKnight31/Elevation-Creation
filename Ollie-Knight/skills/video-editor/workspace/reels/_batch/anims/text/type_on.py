"""Kinetic text: a short line types on letter by letter behind a brand block cursor, the cursor blinks, then it all fades."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "type_on",
    "category": "text",
    "name": "Type on with cursor",
    "params": {
        "text": {"type": "str", "required": True, "max": 34, "doc": "the line that types on (a prompt, a command, what he typed)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the letters"},
        "cursor": {"type": "color", "default": "keyOnDark", "doc": "colour token of the block cursor"},
        "font": {"type": "enum", "values": ["sans", "title", "label"], "default": "sans", "doc": "brand face"},
        "plate": {"type": "bool", "default": True, "doc": "dark rounded plate behind the line (keeps it readable over a busy card)"},
    },
    "regions": ["upper", "card", "lower", "full"],
    "dur": [1.4, 5.0],
    "when_to_use": "He reads out something typed: a prompt he gives the AI, a search, a message, a command, or a line he 'just writes'. "
                   "The letters type on as he says it. Upper band in a face scene, or over the demo card (card) when the screen shows the app.",
    "source": "https://github.com/magicuidesign/magicui",
    "licence": "MIT",
    "sfx": None,
    "credit": "Timing idea from Magic UI TypingAnimation (MIT, Dillion Verma); written fresh as a seekable GSAP timeline for Ainable",
    "text": True,
    "example": {"text": "Turn this call into tasks"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    fcss, em, st = K.face(tok, p["font"])
    pad = 44 if p["plate"] else 0
    lines, size = K.layout(p["text"], x1 - x0 - 2 * pad - 60, (y1 - y0) - 2 * pad * 0.6 - 12, 88, em, st, max_lines=2, line_h=1.12)
    ink, cur = color(tok, p["ink"]), color(tok, p["cursor"])
    text = "\n".join(lines)
    n = len(text)
    tm = timing(ctx.dur, enter=0.18, exit=0.22)
    type_end = min(tm["out"] - 0.35, max(0.5, ctx.dur * 0.55))
    step = max(0.02, (type_end - 0.12) / max(1, n))
    plate = (f"background:rgba(8,8,10,0.86);border:{tok['border']}px solid {rgba(cur, 0.55) if cur.startswith('#') else cur};"
             f"border-radius:{tok['radius']['box'] * 2}px;padding:{int(pad * 0.6)}px {pad}px;box-shadow:0 20px 60px rgba(0,0,0,0.5);" if p["plate"] else "")
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('p')}{{{plate}opacity:0}}"
           f"#{P('t')}{{{fcss}font-size:{size}px;padding-right:{max(6, size // 9) + 8}px;line-height:1.15;color:{ink};white-space:pre;text-shadow:{K.SHADOW}}}"
           f".{P('c')}{{position:relative;opacity:0}}"
           f".{P('k')}{{position:absolute;left:100%;top:8%;width:{max(6, size // 9)}px;height:84%;margin-left:3px;background:{cur};opacity:0;"
           f"border-radius:2px;box-shadow:0 0 14px {rgba(cur, 0.7) if cur.startswith('#') else cur}}}")
    spans, i = [], 0
    for ch in text:
        if ch == "\n":
            spans.append("<br>")
            continue
        inner = " " if ch == " " else esc(ch)
        spans.append(f'<span class="{P("c")}" style="display:inline-block;white-space:pre">{inner}<span class="{P("k")}"></span></span>')
        i += 1
    count = i
    body = f'<div id="{P("w")}"><div id="{P("p")}" data-anim-box><div id="{P("t")}" data-safe>{"".join(spans)}</div></div></div>'
    js = (f'var {P("C")} = document.querySelectorAll(".{P("c")}"), {P("K")} = document.querySelectorAll(".{P("k")}");\n'
          f'tl.fromTo("#{P("p")}", {{opacity:0, scale:0.96}}, {{opacity:1, scale:1, duration:{tm["enter"]}, ease:"power2.out"}}, 0);\n')
    t = 0.12
    for j in range(count):
        js += f'tl.set({P("C")}[{j}], {{opacity:1}}, {t:.3f}); tl.set({P("K")}[{j}], {{opacity:1}}, {t:.3f});'
        if j:
            js += f' tl.set({P("K")}[{j - 1}], {{opacity:0}}, {t:.3f});'
        js += "\n"
        t += step
    # blink the last cursor until the exit (sets, so any seeked frame is the same)
    b, on = t + 0.25, False
    while b < tm["out"] - 0.05:
        js += f'tl.set({P("K")}[{count - 1}], {{opacity:{1 if on else 0}}}, {b:.3f});\n'
        on, b = not on, b + 0.27
    js += f'tl.to("#{P("w")}", {{opacity:0, scale:0.97, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
    return {"css": css, "body": body, "js": js}
