"""Shared helpers for the data and UI templates in anims/data/ (not a template: the leading _ keeps the registry off it).

Every data/UI template lays out in a fixed design space (W x H px) and the stage is scaled to fit its region box with one
static CSS transform on an outer wrapper. GSAP only animates elements inside the stage, so the scale never fights the
timeline and getBoundingClientRect (what qc measures) sees the real, scaled boxes.

Load from a template with: sys.path.insert(0, str(Path(__file__).parent)); import _dataui as U"""
import json
import re
from pathlib import Path

from _base import AnimError as AnimErr, box_css, color, esc, fit_size, rgba, stretch_of, timing  # noqa: F401  (re-exported for templates)

ICONS = Path(__file__).resolve().parents[2] / "assets" / "icons"
_ICON_CACHE = {}


def icon(name, size, col, extra=""):
    """An original UI icon from assets/icons/ui-<name>.svg, inlined (no fetch) and recoloured to a brand colour value."""
    if name not in _ICON_CACHE:
        _ICON_CACHE[name] = (ICONS / f"ui-{name}.svg").read_text().strip()
    svg = _ICON_CACHE[name]
    return svg.replace("<svg ", f'<svg width="{size}" height="{size}" style="color:{col};display:block;flex:none{";" + extra if extra else ""}" ', 1)


def font(tok, part, size, weight=None, extra=""):
    """font CSS for a brand family: part is title, serif, sans, number or label."""
    w = weight if weight is not None else (tok["number"]["weight"] if part in ("number", "title") else 600)
    st = tok["number"]["stretch"] if part in ("number", "title") else "100%"
    return f'font-family:"{tok["f"][part]}",sans-serif;font-size:{size}px;font-weight:{w};font-stretch:{st};line-height:1.15;{extra}'


def pal(tok):
    """The palette every data/UI card uses, all from brand tokens."""
    c = lambda n: color(tok, n)  # noqa: E731
    return {"bg": c("chipBg"), "ink": c("chipInk"), "muted": c("chipLabel"), "line": c("chipBorder"), "accent": c("numberInk"),
            "brand": c("brand"), "brandInk": c("brandInk"), "hot": c("keyOnDark"), "motif": c("motif"), "glow": c("glow"),
            "dark": c("dark"), "dark2": c("dark2"), "darkInk": c("darkInk"), "darkMuted": c("darkMuted"), "panel": c("panelFill"),
            "panelLine": c("panelBorder"), "light": c("light"), "light2": c("light2"), "lightInk": c("lightInk"),
            # a quieter surface inside a card (URL bar, their chat bubble): darker teal on b, warm sand on a
            "sub": c("dark2") if tok["style"] == "b" else c("light2"), "subInk": c("darkInk") if tok["style"] == "b" else c("lightInk"),
            # an accent that reads on the card surface: rust on the cream card (a), hot ember on the teal card (b)
            "onCard": c("brand") if tok["style"] == "a" else c("keyOnDark")}


def card_css(tok, sel, radius=None, pad="0"):
    p = pal(tok)
    r = tok["radius"]["chip"] if radius is None else radius
    return (f"{sel}{{background:{p['bg']};border:{tok['border']}px solid {p['line']};border-radius:{r}px;padding:{pad};color:{p['ink']};"
            f"box-shadow:0 0 {round(tok['glow']['size'] * 0.9)}px {rgba(p['glow'], min(1, tok['glow']['strength'] * 0.75))}, 0 30px 80px rgba(0,0,0,0.55)}}")


def stage(ctx, W, H, dim=True, fill=0.94, align="center"):
    """The scaled stage. Returns dict(css, open, close, k, js_in, js_out, tm-free helpers). The stage div itself is the
    data-anim-box (its scaled box is what qc unions over time)."""
    P = ctx.P
    x0, y0, x1, y1 = ctx.box
    bw, bh = x1 - x0, y1 - y0
    k = round(min(bw * fill / W, bh * fill / H, 1.6), 4)
    sw, sh = W * k, H * k
    left = (bw - sw) / 2
    top = {"top": (bh - sh) * 0.15, "bottom": (bh - sh) * 0.85}.get(align, (bh - sh) / 2)
    css = ""
    if dim:
        css += f"#{P('d')}{{position:absolute;{box_css(ctx.box)};border-radius:{ctx.tok['radius']['card']}px;background:rgba(8,8,10,0.6);opacity:0}}"
    css += (f"#{P('w')}{{position:absolute;{box_css(ctx.box)};pointer-events:none}}"
            f"#{P('s')}{{position:absolute;left:{left:.1f}px;top:{top:.1f}px;width:{W}px;height:{H}px;transform:scale({k});transform-origin:0 0;opacity:0}}")
    op = (f'<div id="{P("d")}" data-anim-box></div>' if dim else "") + f'<div id="{P("w")}"><div id="{P("s")}" data-anim-box>'
    # room (design px) between the stage and the region edge: how far an inner element may travel out without leaving the region
    room = {"top": top / k, "bottom": (bh - sh - top) / k, "side": left / k}
    return {"css": css, "open": op, "close": "</div></div>", "k": k, "dim": dim, "room": room}


def stage_in(ctx, st, at=0.0, dur=0.3):
    P = ctx.P
    js = f'tl.fromTo("#{P("d")}", {{opacity:0}}, {{opacity:1, duration:0.2}}, {at:.3f});\n' if st["dim"] else ""
    js += f'tl.fromTo("#{P("s")}", {{opacity:0}}, {{opacity:1, duration:{dur:.3f}, ease:"power2.out"}}, {at:.3f});\n'
    return js


def stage_out(ctx, st, tm):
    P = ctx.P
    tg = [f'"#{P("s")}"'] + ([f'"#{P("d")}"'] if st["dim"] else [])
    return f'tl.to([{", ".join(tg)}], {{opacity:0, duration:{tm["exit"]:.3f}, ease:"power2.in"}}, {tm["out"]:.3f});\n'


def count_js(ctx, el, start, end, dec, prefix, suffix, at, dur, ease="power2.out"):
    """Count a number from start to end into element id el (deterministic: it is a tween on the timeline)."""
    v = ctx.P(el + "v")
    return (f'var {v} = {{v:{start}}}; tl.fromTo({v}, {{v:{start}}}, {{v:{end}, duration:{dur:.3f}, ease:"{ease}", onUpdate:function(){{ '
            f'document.getElementById("{ctx.P(el)}").textContent = {json.dumps(prefix)} + {v}.v.toLocaleString("en-GB", '
            f'{{minimumFractionDigits:{dec}, maximumFractionDigits:{dec}}}) + {json.dumps(suffix)}; }}}}, {at:.3f});\n')


def fmt(v, dec=0):
    return f"{v:,.{dec}f}"


def typed_js(ctx, el, text, at, dur):
    """Type text into element id el character by character (a timeline tween, so seeking is exact)."""
    v = ctx.P(el + "t")
    return (f'var {v} = {{n:0}}; tl.fromTo({v}, {{n:0}}, {{n:{len(text)}, duration:{dur:.3f}, ease:"none", onUpdate:function(){{ '
            f'document.getElementById("{ctx.P(el)}").textContent = {json.dumps(text)}.slice(0, Math.round({v}.n)); }}}}, {at:.3f});\n')


def clean(s):
    return re.sub(r"\s+", " ", str(s)).strip()


def two_lines(text):
    """Split a short label into two balanced lines at a space (one line when it is a single word)."""
    words = clean(text).split()
    if len(words) < 2:
        return clean(text)
    i = min(range(1, len(words)), key=lambda k: abs(len(" ".join(words[:k])) - len(" ".join(words[k:]))))
    return " ".join(words[:i]) + "\n" + " ".join(words[i:])
