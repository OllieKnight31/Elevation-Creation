"""Reference template (text): one or two words slam in big, shake once, a brand bar snaps under them, then they drop away."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, fit_size, rgba, stretch_of, timing, wobble  # noqa: E402

META = {
    "id": "slam_word",
    "category": "text",
    "name": "Slam word",
    "params": {
        "text": {"type": "str", "required": True, "max": 18, "doc": "the word or two to slam (what he stresses)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the word"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the bar under it"},
        "upper": {"type": "bool", "default": True, "doc": "set in capitals"},
        "serif": {"type": "bool", "default": False, "doc": "italic serif (the caption key word face) instead of the title face"},
    },
    "regions": ["upper", "lower", "card", "full"],
    "dur": [0.9, 3.0],
    "when_to_use": "A single stressed word or very short phrase he hits hard (never, nobody, zero, done, every time). "
                   "Put it above his head (upper) on a face scene or in the upper band of a demo scene, timed so it lands on the word.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,  # library sfx id or None (CONTRACT.md, Sound)
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"text": "Nobody"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    text = p["text"].upper() if p["upper"] else p["text"]
    fam = tok["f"]["serif"] if p["serif"] else tok["f"]["title"]
    st = 1.0 if p["serif"] else stretch_of(tok, "title")
    size = fit_size(text, x1 - x0, (y1 - y0) * 0.72, 170, font="serif" if p["serif"] else "title", stretch=st)
    ink, acc = color(tok, p["ink"]), color(tok, p["accent"])
    tm = timing(ctx.dur, enter=0.22, exit=0.2)
    jx = wobble(4, seed=len(text), amp=10)
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column;justify-content:center;align-items:center}}"
           f"#{P('t')}{{display:inline-block;white-space:nowrap;font-family:\"{fam}\",sans-serif;font-size:{size}px;line-height:1.02;"
           f"font-weight:{600 if p['serif'] else tok['title']['weight']};font-style:{'italic' if p['serif'] else 'normal'};"
           f"font-stretch:{'100%' if p['serif'] else tok['title']['stretch']};letter-spacing:{'0' if p['serif'] else tok['title']['tracking']};"
           f"color:{ink};text-shadow:0 6px 28px rgba(0,0,0,0.55), 0 0 40px {rgba(acc, 0.35)};opacity:0;will-change:transform}}"
           f"#{P('b')}{{display:block;margin-top:{max(8, size // 9)}px;width:{min(x1 - x0 - 40, int(size * 0.62 * len(text) * st * 0.8))}px;"
           f"height:{max(8, size // 11)}px;border-radius:{tok['radius']['label']}px;background:{acc};transform-origin:0 50%;transform:scaleX(0);"
           f"box-shadow:0 0 22px {rgba(acc, 0.6)}}}")
    body = f'<div id="{P("w")}"><span id="{P("t")}" data-safe>{esc(text)}</span><span id="{P("b")}" data-anim-box></span></div>'
    t, h, o = tm["in"] + 0.0, tm["hold"], tm["out"]
    js = (f'tl.fromTo("#{P("t")}", {{scale:1.9, opacity:0, filter:"blur(10px)"}}, {{scale:1, opacity:1, filter:"blur(0px)", duration:{tm["enter"]}, ease:"power4.in"}}, {t:.3f});\n'
          f'tl.to("#{P("t")}", {{keyframes:[{{x:{jx[0]}, y:{jx[1] / 2}, duration:0.04}}, {{x:{jx[2]}, y:{jx[3] / 2}, duration:0.04}}, {{x:0, y:0, duration:0.06}}]}}, {h:.3f});\n'
          f'tl.to("#{P("b")}", {{scaleX:1, duration:0.18, ease:"power3.out"}}, {h + 0.04:.3f});\n'
          f'tl.to("#{P("t")}", {{y:-8, duration:{max(0.1, o - h - 0.2):.3f}, ease:"sine.inOut"}}, {h + 0.2:.3f});\n'
          f'tl.to(["#{P("t")}", "#{P("b")}"], {{opacity:0, y:24, duration:{tm["exit"]}, ease:"power2.in"}}, {o:.3f});\n')
    return {"css": css, "body": body, "js": js}
