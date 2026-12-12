"""Cursor click with a ripple: a button sits on a small panel, the cursor glides in, presses it, a ripple rings out and the button turns done."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import _dataui as U  # noqa: E402

CLICK_AT = 0.8  # seconds after the start the click lands (META sfx_at matches it)

META = {
    "id": "cursor_click",
    "category": "data",
    "name": "Cursor click with ripple",
    "params": {
        "button": {"type": "str", "required": True, "max": 18, "doc": "the button's words (Generate, Book a call, Send)"},
        "done": {"type": "str", "default": "", "max": 18, "doc": "what the button says after the click (Done, Sent); empty keeps it"},
        "hint": {"type": "str", "default": "", "max": 30, "doc": "optional line above the button"},
        "dim": {"type": "bool", "default": True},
    },
    "regions": ["card", "upper", "full"],
    "dur": [1.6, 4.5],
    "when_to_use": "He says click, press, hit the button, one click, or it is that easy. The click lands 0.8 s after the start, so "
                   "set t0 0.8 s before the word. Over the demo card, or above his head (upper).",
    "source": "original",
    "licence": "Original (Ainable)",
    "sfx": "click",
    "sfx_at": CLICK_AT,
    "credit": "Built for Ainable, GSAP timeline, original cursor and tick icons",
    "text": True,
    "example": {"button": "Send the notes", "done": "Sent", "hint": "One click after the call"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    c = U.pal(tok)
    W, H = 860, 330 if p["hint"] else 260
    st = U.stage(ctx, W, H, dim=p["dim"])
    longest = max(p["button"], p["done"] or "", key=len)
    bsize = U.fit_size(longest + "  ", 520, 70, 54, font="title", stretch=U.stretch_of(tok, "title"))
    hsize = U.fit_size(p["hint"] or "x", W - 100, 50, 38, font="sans", min_size=24)
    by = 150 if p["hint"] else 80      # button centre line in design px (top of button)
    bh = 120
    cx, cy = W / 2 + 60, by + bh / 2 + 10   # where the click lands
    css = st["css"] + U.card_css(tok, f"#{P('c')}", radius=tok["radius"]["card"]) + (
        f"#{P('c')}{{position:absolute;inset:0;overflow:hidden}}"
        f"#{P('h')}{{position:absolute;left:0;right:0;top:48px;text-align:center;{U.font(tok, 'sans', hsize, 600, 'white-space:nowrap;color:' + c['muted'])}}}"
        f"#{P('b')}{{position:absolute;left:50%;top:{by}px;height:{bh}px;transform:translateX(-50%);padding:0 56px;border-radius:{bh / 2:.0f}px;"
        f"background:{c['brand']};display:flex;align-items:center;justify-content:center;gap:18px;box-shadow:0 10px 0 rgba(0,0,0,0.22)}}"
        f".{P('bt')}{{{U.font(tok, 'title', bsize, extra='white-space:nowrap;line-height:1;color:' + c['brandInk'])}}}"
        f"#{P('bd')}{{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:16px;opacity:0}}"
        f"#{P('rp')}{{position:absolute;left:{cx - 60:.0f}px;top:{cy - 60:.0f}px;width:120px;height:120px;border-radius:50%;border:8px solid {c['hot']};opacity:0}}"
        f"#{P('cu')}{{position:absolute;left:{cx - 6:.0f}px;top:{cy - 6:.0f}px;filter:drop-shadow(0 6px 10px rgba(0,0,0,0.45))}}")
    done = (f'<div id="{P("bd")}">{U.icon("check", 56, c["brandInk"], "stroke-width:3")}<span id="{P("dt")}" class="{P("bt")}" data-safe>{U.esc(p["done"])}</span></div>'
            if p["done"] else "")
    body = (st["open"] + f'<div id="{P("c")}">' + (f'<span id="{P("h")}" data-safe>{U.esc(p["hint"])}</span>' if p["hint"] else "")
            + f'<div id="{P("b")}"><span id="{P("bl")}" class="{P("bt")}" data-safe>{U.esc(p["button"])}</span>{done}</div>'
            + f'<div id="{P("rp")}"></div><div id="{P("cu")}">{U.icon("cursor", 92, c["darkInk"] if tok["style"] == "b" else c["lightInk"])}</div>'
            + "</div>" + st["close"])
    tm = U.timing(ctx.dur, enter=0.3, exit=0.25)
    click = min(CLICK_AT, max(0.45, tm["out"] - 0.5))
    js = U.stage_in(ctx, st, 0, 0.2)
    js += f'tl.fromTo("#{P("c")}", {{y:30}}, {{y:0, duration:0.3, ease:"power3.out"}}, 0);\n'
    js += f'tl.fromTo("#{P("cu")}", {{x:{W - cx - 40:.0f}, y:{H - cy - 20:.0f}, opacity:0}}, {{x:0, y:0, opacity:1, duration:{click - 0.15:.3f}, ease:"power2.out"}}, 0.1);\n'
    js += f'tl.to("#{P("cu")}", {{scale:0.85, duration:0.07, yoyo:true, repeat:1, transformOrigin:"10% 10%"}}, {click - 0.04:.3f});\n'
    js += f'tl.to("#{P("b")}", {{y:6, boxShadow:"0 4px 0 rgba(0,0,0,0.22)", duration:0.07, yoyo:true, repeat:1}}, {click - 0.04:.3f});\n'
    js += f'tl.fromTo("#{P("rp")}", {{scale:0.2, opacity:0.95}}, {{scale:1.6, opacity:0, duration:0.55, ease:"power2.out"}}, {click:.3f});\n'
    if p["done"]:
        js += f'tl.to("#{P("bl")}", {{opacity:0, y:-20, duration:0.18}}, {click + 0.1:.3f});\n'
        js += f'tl.fromTo("#{P("bd")}", {{opacity:0, y:20}}, {{opacity:1, y:0, duration:0.25, ease:"back.out(2.5)"}}, {click + 0.15:.3f});\n'
    js += U.stage_out(ctx, st, tm)
    return {"css": css, "body": body, "js": js}
