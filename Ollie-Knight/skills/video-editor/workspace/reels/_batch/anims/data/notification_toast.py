"""Phone notification toast: a rounded banner drops in from the top with a bounce: app tile, app name, time, bold title and a line."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

META = {
    "id": "notification_toast",
    "category": "data",
    "name": "Phone notification",
    "params": {
        "app": {"type": "str", "default": "Ainable", "max": 16, "doc": "the tool's name as text (no logo; the tile shows its first letter)"},
        "title": {"type": "str", "required": True, "max": 30, "doc": "the bold line (New booking, Payment received)"},
        "message": {"type": "str", "default": "", "max": 40, "doc": "the second line"},
        "time": {"type": "str", "default": "now", "max": 8},
        "icon": {"type": "enum", "default": "letter", "values": ["letter", "bell", "chat", "calendar", "pound", "check"],
                 "doc": "what is in the tile: the app's first letter or a generic icon"},
        "dim": {"type": "bool", "default": False},
    },
    "regions": ["upper", "card", "full"],
    "dur": [1.6, 5.0],
    "when_to_use": "He mentions something arriving or happening by itself (you get a ping, a booking comes in, the client gets a "
                   "message, payment lands). Drops in as he says it. Upper above his head, or over the top of the demo card.",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "ding",
    "credit": "Built for Ainable, GSAP timeline, original generic icons; app shown by name in brand type only, no third-party logos",
    "text": True,
    "example": {"app": "Calendar", "title": "New call booked", "message": "Sarah, Thursday at 2pm", "icon": "calendar"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    W, H = 900, 230 if p["message"] else 180
    st = U.stage(ctx, W, H, dim=p["dim"], align="top")
    tsize = U.fit_size(p["title"], W - 260, 56, 46, font="title", stretch=U.stretch_of(tok, "title"), min_size=26)
    msize = U.fit_size(p["message"] or "x", W - 260, 48, 38, font="sans", min_size=22)
    tile = (f'<span id="{P("lt")}" data-safe>{U.esc((U.clean(p["app"]) or "A")[0].upper())}</span>' if p["icon"] == "letter"
            else U.icon(p["icon"], 70, c["brandInk"]))
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=56, pad="0 36px") + (
        f"#{P('c')}{{position:absolute;inset:0;display:flex;align-items:center;gap:30px}}"
        f"#{P('ti')}{{width:124px;height:124px;flex:none;border-radius:30px;background:{c['brand']};display:flex;align-items:center;justify-content:center}}"
        f"#{P('lt')}{{{U.font(tok, 'number', 74, extra='line-height:1;color:' + c['brandInk'])}}}"
        f"#{P('x')}{{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}}"
        f"#{P('h')}{{display:flex;justify-content:space-between;gap:20px}}"
        f"#{P('a')},#{P('tm')}{{{U.font(tok, 'label', 28, 700, 'letter-spacing:0.08em;text-transform:uppercase;white-space:nowrap;color:' + c['muted'])}}}"
        f"#{P('t')}{{{U.font(tok, 'title', tsize, extra='white-space:nowrap;color:' + c['ink'])}}}"
        f"#{P('m')}{{{U.font(tok, 'sans', msize, 500, 'white-space:nowrap;color:' + c['muted'])}}}")
    body = (st["open"] + f'<div id="{P("c")}"><div id="{P("ti")}">{tile}</div><div id="{P("x")}"><div id="{P("h")}">'
            f'<span id="{P("a")}" data-safe>{U.esc(p["app"])}</span><span id="{P("tm")}" data-safe>{U.esc(p["time"])}</span></div>'
            f'<span id="{P("t")}" data-safe>{U.esc(p["title"])}</span>'
            + (f'<span id="{P("m")}" data-safe>{U.esc(p["message"])}</span>' if p["message"] else "") + "</div></div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.4, exit=0.3)
    js = U.stage_in(ctx, st, 0, 0.12)
    dy = -max(0, min(110, st["room"]["top"] - 8))
    js += f'tl.fromTo("#{P("c")}", {{y:{dy:.0f}, scale:0.92}}, {{y:0, scale:1, duration:{tm["enter"] + 0.1:.3f}, ease:"back.out(1.8)"}}, 0);\n'
    js += f'tl.fromTo("#{P("ti")}", {{scale:0.5, rotation:-12}}, {{scale:1, rotation:0, duration:0.4, ease:"back.out(3)"}}, 0.12);\n'
    js += f'tl.to("#{P("c")}", {{y:{dy / 2:.0f}, duration:{tm["exit"]:.3f}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
