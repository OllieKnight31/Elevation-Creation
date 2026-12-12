"""Checklist ticking off: 2 to 5 items slide in, then each box fills and ticks one after another as he says them."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "checklist",
    "category": "data",
    "name": "Checklist ticking off",
    "params": {
        "items": {"type": "list", "required": True, "max": 5, "doc": "2 to 5 short items in the order he says them (24 characters each at most)"},
        "title": {"type": "str", "default": "", "max": 26, "doc": "optional heading (What it does)"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "upper", "full"],
    "dur": [2.0, 7.0],
    "when_to_use": "He lists things (three steps, what it handles, what you get, jobs it takes off your plate). Each item ticks "
                   "as he says it, so time t0 to his first item. Over the demo card; upper only for 2 or 3 short items.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "click",
    "sfx_at": 0.6,
    "credit": "Built for Ainable, GSAP timeline, original tick icon (assets/icons/ui-check.svg)",
    "text": True,
    "example": {"items": ["Records the call", "Writes the notes", "Makes the tasks", "Books the follow up"], "title": "After every call"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    items = [U.clean(x)[:24] for x in p["items"] if U.clean(x)][:5]
    if len(items) < 2:
        raise U.AnimErr("checklist: needs at least 2 items")
    n = len(items)
    row = 108
    top = 110 if p["title"] else 40
    W, H = 860, top + n * row + 30
    st = U.stage(ctx, W, H, dim=p["dim"])
    isize = U.fit_size(max(items, key=len), W - 230, 70, 56, font="sans", min_size=28)
    tsize = U.fit_size(p["title"] or "x", W - 100, 60, 50, font="title", stretch=U.stretch_of(tok, "title"))
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0}}"
        f"#{P('t')}{{position:absolute;left:50px;top:34px;{U.font(tok, 'title', tsize, extra='white-space:nowrap;color:' + c['ink'])}}}"
        f".{P('r')}{{position:absolute;left:50px;right:50px;height:{row - 20}px;display:flex;align-items:center;gap:30px}}"
        f".{P('bx')}{{position:relative;width:72px;height:72px;flex:none;border-radius:{tok['radius']['box'] * 1.6:.0f}px;border:5px solid {c['line'] if c['line'].startswith('#') else c['muted']}}}"
        f".{P('fl')}{{position:absolute;inset:-5px;border-radius:{tok['radius']['box'] * 1.6:.0f}px;background:{c['brand']};display:flex;align-items:center;justify-content:center;transform:scale(0)}}"
        f".{P('i')}{{{U.font(tok, 'sans', isize, 700, 'white-space:nowrap;color:' + c['ink'])}}}")
    rows = ""
    for i, it in enumerate(items):
        rows += (f'<div id="{P("r" + str(i))}" class="{P("r")}" style="top:{top + i * row}px"><div class="{P("bx")}">'
                 f'<div id="{P("f" + str(i))}" class="{P("fl")}">{U.icon("check", 52, c["brandInk"], "stroke-width:3")}</div></div>'
                 f'<span id="{P("i" + str(i))}" class="{P("i")}" data-safe>{U.esc(it)}</span></div>')
    body = (st["open"] + f'<div id="{P("c")}">' + (f'<span id="{P("t")}" data-safe>{U.esc(p["title"])}</span>' if p["title"] else "")
            + rows + "</div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    first = 0.6 if tm["out"] > 1.2 else 0.4
    step = max(0.18, (tm["out"] - first - 0.35) / n)
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{y:30}}, {{y:0, duration:0.35, ease:"power3.out"}}, 0);\n'
    for i in range(n):
        js += f'tl.fromTo("#{P("r" + str(i))}", {{opacity:0, x:-30}}, {{opacity:1, x:0, duration:0.3, ease:"power2.out"}}, {0.08 + i * 0.07:.3f});\n'
        a = first + i * step
        js += f'tl.fromTo("#{P("f" + str(i))}", {{scale:0}}, {{scale:1, duration:0.28, ease:"back.out(3)"}}, {a:.3f});\n'
        js += f'tl.fromTo("#{P("i" + str(i))}", {{opacity:0.55}}, {{opacity:1, duration:0.2}}, {a:.3f});\n'
    js = js.replace(f'tl.fromTo("#{P("i0")}", {{opacity:0.55}}', f'tl.fromTo("#{P("i0")}", {{opacity:0.55}}')
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
