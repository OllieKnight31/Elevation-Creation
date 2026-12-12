"""Donut / progress ring: a ring fills round to the percentage while the number counts up in the middle; label under it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "progress_ring",
    "category": "data",
    "name": "Progress ring",
    "params": {
        "value": {"type": "float", "required": True, "min": 0, "max": 100, "doc": "the percentage he says (0 to 100)"},
        "label": {"type": "str", "default": "", "max": 24, "doc": "one short line beside the ring"},
        "suffix": {"type": "str", "default": "%", "max": 2},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "upper", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He says a percentage or a share (80 percent of leads, 9 in 10 clients, half the work). The ring fills to it "
                   "while the number counts. Over the demo card, or above his head (upper) in a face scene.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "credit": "Built for Ainable, GSAP timeline, SVG stroke-dashoffset ring",
    "text": True,
    "example": {"value": 80, "label": "of admin automated"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    wide = (ctx.box[2] - ctx.box[0]) / max(1, ctx.box[3] - ctx.box[1]) > 1.9 or not p["label"]
    W, H = (900, 330) if wide else (620, 640)
    st = U.stage(ctx, W, H, dim=p["dim"])
    D = 270 if wide else 380
    r, sw = D / 2 - 22, 34
    nsize = U.fit_size("100" + p["suffix"], D - 2 * sw - 40, D * 0.4, 110, font="number", stretch=U.stretch_of(tok, "number"), line_h=1.0)
    words = (p["label"] or "x").split()
    half = min(range(1, len(words) + 1), key=lambda i: abs(len(" ".join(words[:i])) - len(" ".join(words[i:])))) if len(words) > 1 else 1
    two = " ".join(words[:half]) + "\n" + " ".join(words[half:]) if wide and len(words) > 1 else (p["label"] or "x")
    lsize = U.fit_size(two, (W - D - 140) if wide else (W - 80), 200 if wide else 70, 72 if wide else 54, font="title",
                       stretch=U.stretch_of(tok, "title"), lines=2 if "\n" in two else 1)
    ring = (f'<div id="{P("rg")}" style="position:relative;width:{D}px;height:{D}px;flex:none">'
            f'<svg width="{D}" height="{D}" viewBox="0 0 {D} {D}" style="position:absolute;inset:0;transform:rotate(-90deg)">'
            f'<circle cx="{D / 2}" cy="{D / 2}" r="{r}" fill="none" stroke="{c["line"]}" stroke-width="{sw}" opacity="0.6"/>'
            f'<circle id="{P("a")}" cx="{D / 2}" cy="{D / 2}" r="{r}" fill="none" stroke="{c["onCard"]}" stroke-width="{sw}" stroke-linecap="round" '
            f'pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>'
            f'<span id="{P("n")}" data-safe>0{U.esc(p["suffix"])}</span></div>')
    css = st["css"] + U.card_css(tok, f"#{P('c')}", pad="30px 50px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;{'flex-direction:row' if wide else 'flex-direction:column'};align-items:center;justify-content:center;gap:{40 if wide else 26}px}}"
        f"#{P('n')}{{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;"
        f"{U.font(tok, 'number', nsize, extra='line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;color:' + c['ink'])}}}"
        f"#{P('l')}{{{U.font(tok, 'title', lsize, extra='line-height:1.12;color:' + c['ink'] + (';white-space:pre;max-width:' + str(W - D - 140) + 'px' if wide else ';white-space:nowrap;text-align:center'))}}}")
    body = (st["open"] + f'<div id="{P("c")}">{ring}' + (f'<span id="{P("l")}" data-safe>{U.esc(two)}</span>' if p["label"] else "")
            + "</div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.35, exit=0.25)
    fill = min(1.2, max(0.5, (ctx.dur - 1.0) * 0.5))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{scale:0.85}}, {{scale:1, duration:{tm["enter"]:.3f}, ease:"back.out(2)"}}, 0.02);\n'
    js += f'tl.fromTo("#{P("a")}", {{attr:{{"stroke-dashoffset":100}}}}, {{attr:{{"stroke-dashoffset":{100 - p["value"]:.2f}}}, duration:{fill:.3f}, ease:"power2.out"}}, 0.15);\n'
    js += U.count_js(ctx, "n", 0, p["value"], 0 if p["value"] == int(p["value"]) else 1, "", p["suffix"], 0.15, fill)
    if p["label"]:
        js += f'tl.fromTo("#{P("l")}", {{opacity:0, x:{-20 if wide else 0}, y:{0 if wide else 14}}}, {{opacity:1, x:0, y:0, duration:0.3}}, {0.2 + fill * 0.5:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
