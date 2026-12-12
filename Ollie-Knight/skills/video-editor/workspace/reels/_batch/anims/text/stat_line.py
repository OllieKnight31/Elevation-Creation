"""Kinetic text: a stat line. One big word rises in through a mask, a thin brand rule draws under it, a small explaining line
reveals under the rule. 'ZERO / notes taken by hand'."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, rgba, timing  # noqa: E402

META = {
    "id": "stat_line",
    "category": "text",
    "name": "Stat line (big word plus small line)",
    "params": {
        "big": {"type": "str", "required": True, "max": 12, "doc": "the big word (ZERO, DONE, HALF, ALL, 2 MIN)"},
        "small": {"type": "str", "required": True, "max": 34, "doc": "the small line that says what it means"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the big word"},
        "accent": {"type": "color", "default": "keyOnDark", "doc": "colour token of the rule"},
        "small_ink": {"type": "color", "default": "darkInk", "doc": "colour token of the small line"},
        "serif": {"type": "bool", "default": False, "doc": "big word in the italic serif instead of the title face"},
    },
    "regions": ["upper", "card", "lower", "full"],
    "dur": [1.5, 4.5],
    "when_to_use": "He states a result as one strong word plus what it refers to: 'zero manual notes', 'all of it automated', "
                   "'half the admin', 'done before the call ends'. The big word is the stressed one; the small line is the rest.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"big": "Zero", "small": "notes written by hand"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    big = p["big"] if p["serif"] else p["big"].upper()
    fcss, em, st = K.face(tok, "serif" if p["serif"] else "title")
    scss, sem, sst = K.face(tok, "sans")
    ssize = K.layout(p["small"], w - 80, h * 0.24, 56, sem, sst, max_lines=1, line_h=1.2, min_size=22)[1]
    rule = max(4, int(h * 0.018))
    bsize = K.layout(big, w - 80, h - ssize * 1.3 - rule - 50, 210, em, st, max_lines=1, line_h=1.0)[1]
    ink, acc, sink = color(tok, p["ink"]), color(tok, p["accent"]), color(tok, p["small_ink"])
    rule_w = int(min(w - 80, max(K.width_of(big, bsize, em, st) * 0.7, K.width_of(p["small"], ssize, sem, sst) * 0.8)))
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;flex-direction:column;justify-content:center;align-items:center}}"
           f"#{P('m')}{{overflow:hidden;padding:0 0.1em 0.06em}}"
           f"#{P('b')}{{display:block;{fcss}font-size:{bsize}px;line-height:1.0;color:{ink};white-space:nowrap;text-shadow:{K.SHADOW}{K.glow(tok, p['accent'], 0.3)}}}"
           f"#{P('r')}{{display:block;width:{rule_w}px;height:{rule}px;background:{acc};border-radius:{rule}px;margin:{int(bsize * 0.08)}px 0 {int(ssize * 0.35)}px;"
           f"transform:scaleX(0);box-shadow:0 0 18px {rgba(acc, 0.6) if acc.startswith('#') else acc}}}"
           f"#{P('s')}{{display:block;{scss}font-size:{ssize}px;line-height:1.2;color:{sink};white-space:nowrap;text-shadow:{K.SHADOW};"
           f"clip-path:inset(0 50% 0 50%)}}")
    body = (f'<div id="{P("w")}"><div id="{P("m")}"><span id="{P("b")}" data-safe>{esc(big)}</span></div><span id="{P("r")}" data-anim-box></span>'
            f'<span id="{P("s")}" data-safe>{esc(p["small"])}</span></div>')
    tm = timing(ctx.dur, enter=0.35, exit=0.25)
    js = (f'tl.fromTo("#{P("b")}", {{yPercent:80}}, {{yPercent:0, duration:0.36, ease:"expo.out"}}, 0.02);\n'
          f'tl.fromTo("#{P("b")}", {{opacity:0}}, {{opacity:1, duration:0.3, ease:"power2.in"}}, 0.02);\n'
          f'tl.to("#{P("r")}", {{scaleX:1, duration:0.3, ease:"power3.inOut"}}, 0.24);\n'
          f'tl.to("#{P("s")}", {{clipPath:"inset(0 0% 0 0%)", duration:0.36, ease:"power2.out"}}, 0.42);\n'
          f'tl.fromTo("#{P("b")}", {{scale:1}}, {{scale:1.03, duration:{max(0.1, tm["out"] - 0.6):.3f}, ease:"sine.out", immediateRender:false}}, 0.5);\n'
          f'tl.to("#{P("w")}", {{opacity:0, y:-16, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n')
    return {"css": css, "body": body, "js": js}
