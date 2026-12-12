"""Progress bar: a label and a slim track; the fill slides to the value with a shine sweep and the percent counts up."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "progress_bar",
    "category": "data",
    "name": "Progress bar",
    "params": {
        "value": {"type": "float", "required": True, "min": 0, "max": 100, "doc": "how full (0 to 100)"},
        "label": {"type": "str", "default": "", "max": 30, "doc": "what is loading or done (Building your tasks)"},
        "show_value": {"type": "bool", "default": True, "doc": "show the percent at the right"},
        "dim": {"type": "bool", "default": False},
    },
    "regions": ["lower", "upper", "card", "full"],
    "dur": [1.4, 5.0],
    "when_to_use": "Something is running or nearly done (it builds the tasks, the upload finishes, we are 90 percent there). "
                   "A slim bar fills while he says it. Thin enough for the lower strip under the caption, or upper.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline",
    "text": True,
    "example": {"value": 100, "label": "Turning the call into tasks"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    W, H = 900, 140
    st = U.stage(ctx, W, H, dim=p["dim"], fill=0.97)
    lsize = U.fit_size(p["label"] or "x", W - (240 if p["show_value"] else 80), 52, 44, font="sans", min_size=26)
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["chip"], pad="16px 32px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:14px}}"
        f"#{P('h')}{{display:flex;justify-content:space-between;align-items:baseline}}"
        f"#{P('l')}{{{U.font(tok, 'sans', lsize, 700, 'white-space:nowrap;color:' + c['ink'])}}}"
        f"#{P('v')}{{{U.font(tok, 'number', 50, extra='white-space:nowrap;line-height:1;font-variant-numeric:tabular-nums;color:' + c['onCard'])}}}"
        f"#{P('k')}{{position:relative;height:22px;border-radius:11px;background:{U.rgba(c['line'], 0.55) if c['line'].startswith('#') else c['line']};overflow:hidden}}"
        f"#{P('f')}{{position:absolute;left:0;top:0;bottom:0;width:{p['value']:.2f}%;border-radius:13px;background:{c['brand']};transform-origin:0 50%}}"
        f"#{P('sh')}{{position:absolute;top:0;bottom:0;width:120px;left:-140px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.45),rgba(255,255,255,0))}}")
    body = (st["open"] + f'<div id="{P("c")}"><div id="{P("h")}">'
            + (f'<span id="{P("l")}" data-safe>{U.esc(p["label"])}</span>' if p["label"] else "<span></span>")
            + (f'<span id="{P("v")}" data-safe>0%</span>' if p["show_value"] else "")
            + f'</div><div id="{P("k")}"><div id="{P("f")}"></div><div id="{P("sh")}"></div></div></div>' + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    fill = max(0.5, min(1.6, tm["out"] - 0.6))
    js = U.stage_in(ctx, st, 0, 0.25)
    js += f'tl.fromTo("#{P("c")}", {{y:24}}, {{y:0, duration:0.3, ease:"power3.out"}}, 0);\n'
    js += f'tl.fromTo("#{P("f")}", {{scaleX:0}}, {{scaleX:1, duration:{fill:.3f}, ease:"power2.inOut"}}, 0.2);\n'
    js += f'tl.fromTo("#{P("sh")}", {{x:0}}, {{x:{W + 100}, duration:{fill:.3f}, ease:"none"}}, 0.25);\n'
    if p["show_value"]:
        js += U.count_js(ctx, "v", 0, p["value"], 0, "", "%", 0.2, fill, "power2.inOut")
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
