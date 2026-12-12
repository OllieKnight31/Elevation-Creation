"""Kinetic text: a number word ('10x', '3 hours', 'Day 1') punches in huge with a brand ring burst behind it, the small
word under it slides up, then both drop away. A static number with impact, where counter counts up."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing, wobble  # noqa: E402

META = {
    "id": "number_punch",
    "category": "text",
    "name": "Number word punch",
    "params": {
        "big": {"type": "str", "required": True, "max": 7, "doc": "the number word as said: 10x, 3, 24/7, Day 1, #1"},
        "small": {"type": "str", "default": "", "max": 22, "doc": "short word or line under it (hours saved, faster, every week)"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the number"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the ring"},
        "chip": {"type": "color", "default": "labelBg", "doc": "colour token of the chip behind the small line (readable on light walls)"},
        "chip_ink": {"type": "color", "default": "labelInk", "doc": "colour token of the small line"},
    },
    "regions": ["upper", "card", "full"],
    "dur": [1.0, 3.5],
    "when_to_use": "He says a short number word that should hit rather than count: '10x', 'three times', 'day one', '24/7', 'number one', "
                   "a multiplier or a rank. Punches in on the word. For a quantity that grows (money, hours, percent) use counter instead.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"big": "10x", "small": "faster follow up"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    fcss, em, st = K.face(tok, "number")
    lcss, lem, lst = K.face(tok, "label")
    has_small = bool(p["small"].strip())
    small_size = K.layout(p["small"], w - 140, min(52, h * 0.16), 40, lem, lst, max_lines=1, line_h=1.2, min_size=24)[1] if has_small else 0
    big_h = h - (small_size * 2.3 if has_small else 0) - 20
    size = K.layout(p["big"], w - 120, big_h * 0.92, 260, em, st, max_lines=1, line_h=1.0)[1]
    ink, acc = color(tok, p["ink"]), color(tok, p["accent"])
    ring = int(min(w - 40, big_h, size * 1.2))
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column;justify-content:center;align-items:center}}"
           f"#{P('r')}{{position:absolute;left:50%;top:{int((big_h + 20) / 2)}px;width:{ring}px;height:{ring}px;margin:-{ring // 2}px 0 0 -{ring // 2}px;"
           f"border-radius:50%;border:{max(4, ring // 40)}px solid {acc};opacity:0;box-shadow:0 0 30px {rgba(acc, 0.5) if acc.startswith('#') else acc}}}"
           f"#{P('b')}{{position:relative;display:inline-block;{fcss}font-size:{size}px;line-height:1.0;color:{ink};white-space:nowrap;"
           f"text-shadow:{K.SHADOW}{K.glow(tok, p['accent'], 0.45)};opacity:0}}"
           f"#{P('s')}{{display:inline-block;{lcss}font-size:{small_size}px;line-height:1.2;color:{color(tok, p['chip_ink'])};white-space:nowrap;"
           f"margin-top:{int(small_size * 0.3)}px;background:{color(tok, p['chip'])};padding:{int(small_size * 0.22)}px {int(small_size * 0.6)}px;"
           f"border-radius:{tok['radius']['label']}px;box-shadow:0 8px 24px rgba(0,0,0,0.35);opacity:0}}")
    body = (f'<div id="{P("w")}"><span id="{P("r")}" data-anim-box></span><span id="{P("b")}" data-safe>{esc(p["big"])}</span>'
            + (f'<span id="{P("s")}" data-safe>{esc(p["small"])}</span>' if has_small else "") + "</div>")
    tm = timing(ctx.dur, enter=0.2, exit=0.22)
    # the punch starts big but never past the region (qc measures every visible frame against the face)
    est_w = max(1, K.width_of(p["big"], size, em, st))
    s0 = round(max(1.05, min(2.0, (w - 20) / est_w, (big_h + 10) / (size * 1.05))), 2)
    j = wobble(4, seed=len(p["big"]) + 3, amp=9)
    js = (f'tl.fromTo("#{P("b")}", {{opacity:0, scale:{s0}}}, {{opacity:1, scale:1, duration:{tm["enter"]}, ease:"power4.in"}}, 0.02);\n'
          f'tl.to("#{P("b")}", {{keyframes:[{{x:{j[0]}, y:{j[1]}, duration:0.04}}, {{x:{j[2]}, y:{j[3]}, duration:0.04}}, {{x:0, y:0, duration:0.05}}]}}, {tm["hold"]:.3f});\n'
          f'tl.fromTo("#{P("r")}", {{opacity:0.95, scale:0.55}}, {{opacity:0, scale:1, duration:0.55, ease:"power2.out", immediateRender:false}}, {tm["hold"]:.3f});\n'
          f'tl.fromTo("#{P("b")}", {{scale:1}}, {{scale:1.02, duration:{max(0.1, tm["out"] - tm["hold"] - 0.1):.3f}, ease:"sine.out", immediateRender:false}}, {tm["hold"] + 0.15:.3f});\n')
    if has_small:
        js += f'tl.fromTo("#{P("s")}", {{opacity:0, y:16}}, {{opacity:1, y:0, duration:0.24, ease:"power3.out"}}, {tm["hold"] + 0.12:.3f});\n'
    js += f'tl.to("#{P("w")}", {{opacity:0, y:22, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
    return {"css": css, "body": body, "js": js}
