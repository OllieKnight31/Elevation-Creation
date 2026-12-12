"""Chat / DM bubble thread: a header with a name, then bubbles pop in one by one, each after a short typing indicator."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "chat_thread",
    "category": "data",
    "name": "Chat bubble thread",
    "params": {
        "messages": {"type": "list", "required": True, "max": 4, "doc": "2 to 4 short messages in order (34 characters each at most)"},
        "first_from": {"type": "enum", "default": "them", "values": ["them", "me"], "doc": "who sends the first message; they then alternate"},
        "name": {"type": "str", "default": "", "max": 18, "doc": "contact name in the header; empty hides the header"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "full"],
    "dur": [2.2, 7.0],
    "when_to_use": "He talks about a DM, a text, a WhatsApp or a reply from a lead or client (they message you, the AI replies "
                   "for you). Messages pop in as he quotes them. Over the demo card (too tall for the strip above his head).",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "pop",
    "sfx_at": 0.25,
    "credit": "Built for Ainable, GSAP timeline, generic chat layout, no platform marks",
    "text": True,
    "example": {"messages": ["Hey, is this still available?", "Yes! Want me to book you in?", "Thursday works"], "name": "New lead"},
}


def _lines(s, per=19):
    words, n, cur = s.split(), 1, 0
    for w in words:
        if cur and cur + 1 + len(w) > per:
            n, cur = n + 1, len(w)
        else:
            cur = cur + (1 if cur else 0) + len(w)
    return n


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    msgs = [U.clean(x)[:34] for x in p["messages"] if U.clean(x)][:4]
    if len(msgs) < 1:
        raise U.AnimErr("chat_thread: needs at least 1 message")
    fs, lh, pad, gap = 44, 54, 26, 22
    head = 110 if p["name"] else 30
    heights = [_lines(m) * lh + 2 * pad for m in msgs]
    W = 860
    H = head + sum(heights) + gap * (len(msgs) - 1) + 40
    st = U.stage(ctx, W, H, dim=p["dim"])
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0;overflow:hidden}}"
        f"#{P('hd')}{{position:absolute;left:0;right:0;top:0;height:{head - 20}px;display:flex;align-items:center;gap:20px;padding:0 34px;"
        f"border-bottom:2px solid {c['line']}}}"
        f"#{P('av')}{{width:56px;height:56px;border-radius:50%;flex:none;background:{c['brand']};display:flex;align-items:center;justify-content:center;"
        f"{U.font(tok, 'number', 30, extra='line-height:1;color:' + c['brandInk'])}}}"
        f"#{P('nm')}{{{U.font(tok, 'title', 40, extra='white-space:nowrap;color:' + c['ink'])}}}"
        f".{P('b')}{{position:absolute;max-width:600px;padding:{pad}px 32px;border-radius:36px;{U.font(tok, 'sans', fs, 600, 'line-height:' + str(lh) + 'px')}}}"
        f".{P('th')}{{left:34px;background:{c['sub']};color:{c['subInk']};border-bottom-left-radius:10px}}"
        f".{P('me')}{{right:34px;background:{c['brand']};color:{c['brandInk']};border-bottom-right-radius:10px}}"
        f".{P('ty')}{{position:absolute;left:34px;height:70px;width:130px;border-radius:35px;display:flex;align-items:center;justify-content:center;gap:12px;"
        f"background:{c['sub']}}}"
        f".{P('td')}{{width:16px;height:16px;border-radius:50%;background:{c['muted']}}}")
    html, y = "", head + 10
    ys = []
    for i, m in enumerate(msgs):
        mine = (i % 2 == 0) == (p["first_from"] == "me")
        ys.append((y, mine))
        html += f'<span id="{P("b" + str(i))}" class="{P("b")} {P("me" if mine else "th")}" data-safe style="top:{y}px">{U.esc(m)}</span>'
        if not mine:
            html += (f'<div id="{P("ty" + str(i))}" class="{P("ty")}" style="top:{y}px"><span class="{P("td")}"></span>'
                     f'<span class="{P("td")}"></span><span class="{P("td")}"></span></div>')
        y += heights[i] + gap
    hdr = (f'<div id="{P("hd")}"><span id="{P("av")}" data-safe>{U.esc(p["name"][:1].upper())}</span>'
           f'<span id="{P("nm")}" data-safe>{U.esc(p["name"])}</span></div>') if p["name"] else ""
    body = st["open"] + f'<div id="{P("c")}">{hdr}{html}</div>' + st["close"]
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    step = max(0.35, (tm["out"] - 0.4) / len(msgs))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{y:40}}, {{y:0, duration:0.35, ease:"power3.out"}}, 0);\n'
    for i, (yy, mine) in enumerate(ys):
        a = 0.25 + i * step
        if not mine and i > 0:
            ty = min(0.45, step * 0.45)
            js += f'tl.fromTo("#{P("ty" + str(i))}", {{opacity:0}}, {{opacity:1, duration:0.1}}, {a - ty:.3f});\n'
            js += f'tl.fromTo("#{P("ty" + str(i))} .{P("td")}", {{y:0}}, {{y:-8, duration:0.15, stagger:0.06, yoyo:true, repeat:1}}, {a - ty:.3f});\n'
            js += f'tl.to("#{P("ty" + str(i))}", {{opacity:0, duration:0.06}}, {a:.3f});\n'
        elif not mine:
            js += f'tl.set("#{P("ty" + str(i))}", {{opacity:0}}, 0);\n'
        js += (f'tl.fromTo("#{P("b" + str(i))}", {{opacity:0, scale:0.6, transformOrigin:"{"100% 100%" if mine else "0% 100%"}"}}, '
               f'{{opacity:1, scale:1, duration:0.3, ease:"back.out(2.4)"}}, {a:.3f});\n')
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
