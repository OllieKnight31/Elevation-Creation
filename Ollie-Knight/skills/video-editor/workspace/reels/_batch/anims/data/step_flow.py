"""Step flow: numbered boxes (1, 2, 3 ...) appear one after another joined by arrows that draw between them."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "step_flow",
    "category": "data",
    "name": "Step flow",
    "params": {
        "steps": {"type": "list", "required": True, "max": 4, "doc": "2 to 4 short steps in order (16 characters each at most)"},
        "layout": {"type": "enum", "default": "auto", "values": ["auto", "row", "column"], "doc": "auto: a row in a wide region, a column in a tall one"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "upper", "full"],
    "dur": [2.0, 7.0],
    "when_to_use": "He describes a process or a sequence (first it records, then it summarises, then it sends; call to notes to "
                   "tasks). Each box lands as he names the step. Card for 3 or 4 steps, upper for 2 or 3 short ones.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": None,
    "credit": "Built for Ainable, GSAP timeline, original arrow icon",
    "text": True,
    "example": {"steps": ["Call ends", "Notes written", "Tasks in Notion"]},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    steps = [U.clean(x)[:16] for x in p["steps"] if U.clean(x)][:4]
    if len(steps) < 2:
        raise U.AnimErr("step_flow: needs at least 2 steps")
    n = len(steps)
    bw, bh = ctx.box[2] - ctx.box[0], ctx.box[3] - ctx.box[1]
    row = p["layout"] == "row" or (p["layout"] == "auto" and bw / max(1, bh) > 1.6)
    aw = 70   # arrow gap
    if row:
        box_w, box_h = 300, 250
        W, H = n * box_w + (n - 1) * aw, box_h
    else:
        box_w, box_h = 720, 140
        W, H = box_w, n * box_h + (n - 1) * 56
    st = U.stage(ctx, W, H, dim=p["dim"])
    if row:
        steps = [U.two_lines(s) if len(s) > 9 else s for s in steps]
    tsz = U.fit_size(max(steps, key=lambda s: max(len(x) for x in s.split("\n"))), box_w - (50 if row else 200), box_h * (0.45 if row else 0.6), 54 if row else 58, font="title",
                     stretch=U.stretch_of(tok, "title"), lines=2 if row else 1, min_size=26)
    tsz = min(tsz, 54 if row else 58)
    css = st["css"] + (
        f".{P('b')}{{position:absolute;width:{box_w}px;height:{box_h}px;background:{c['bg']};border:{tok['border']}px solid {c['line']};"
        f"border-radius:{tok['radius']['chip']}px;display:flex;{'flex-direction:column;justify-content:center' if row else 'flex-direction:row;justify-content:flex-start;padding-left:34px'};"
        f"align-items:center;gap:{16 if row else 30}px;box-shadow:0 24px 60px rgba(0,0,0,0.5)}}"
        f".{P('n')}{{width:76px;height:76px;flex:none;border-radius:50%;background:{c['brand']};display:flex;align-items:center;justify-content:center;"
        f"{U.font(tok, 'number', 44, extra='line-height:1;color:' + c['brandInk'])}}}"
        f".{P('t')}{{{U.font(tok, 'title', tsz, extra='line-height:1.1;color:' + c['ink'] + (';text-align:center;padding:0 18px;white-space:pre' if row else ';white-space:nowrap'))}}}"
        f".{P('a')}{{position:absolute;display:flex;align-items:center;justify-content:center}}")
    html = ""
    for i, s in enumerate(steps):
        x, y = (i * (box_w + aw), 0) if row else (0, i * (box_h + 56))
        html += (f'<div id="{P("b" + str(i))}" class="{P("b")}" style="left:{x}px;top:{y}px"><span id="{P("n" + str(i))}" class="{P("n")}" data-safe>{i + 1}</span>'
                 f'<span id="{P("t" + str(i))}" class="{P("t")}" data-safe>{U.esc(s)}</span></div>')
        if i < n - 1:
            if row:
                html += f'<div id="{P("a" + str(i))}" class="{P("a")}" style="left:{x + box_w}px;top:0;width:{aw}px;height:{box_h}px">{U.icon("arrow", 60, c["hot"])}</div>'
            else:
                html += (f'<div id="{P("a" + str(i))}" class="{P("a")}" style="left:0;top:{y + box_h}px;width:{box_w}px;height:56px">'
                         f'{U.icon("arrow", 50, c["hot"], "transform:rotate(90deg)")}</div>')
    body = st["open"] + html + st["close"]
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    step = max(0.25, (tm["out"] - 0.5) / n)
    js = U.stage_in(ctx, st, 0, 0.15)
    for i in range(n):
        a = 0.05 + i * step
        # the box slides in along the axis its chip and label share (x in a row, where the chip sits above the label; y in a
        # column, where it sits beside it) with no scale, so the number never travels over its own label; the chip pops in place
        js += f'tl.fromTo("#{P("b" + str(i))}", {{opacity:0, {"x" if row else "y"}:30}}, {{opacity:1, {"x" if row else "y"}:0, duration:0.35, ease:"back.out(2)"}}, {a:.3f});\n'
        js += f'tl.fromTo("#{P("n" + str(i))}", {{scale:0.4}}, {{scale:1, duration:0.32, ease:"back.out(2.4)"}}, {a + 0.08:.3f});\n'
        if i < n - 1:
            js += f'tl.fromTo("#{P("a" + str(i))}", {{opacity:0, {"x" if row else "y"}:-20}}, {{opacity:1, {"x" if row else "y"}:0, duration:0.25, ease:"power2.out"}}, {a + step * 0.65:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
