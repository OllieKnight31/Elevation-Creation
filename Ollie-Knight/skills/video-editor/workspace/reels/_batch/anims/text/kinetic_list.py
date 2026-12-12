"""Kinetic text: a short list of 2 to 4 items. Each item slides in on its beat with a brand number marker; the newest item is
full strength and the earlier ones dim a little, so the eye follows what he is saying. Silent (text); for ticks use data/checklist."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import _kt as K  # noqa: E402
from _base import box_css, color, esc, fit_size, rgba, timing  # noqa: E402

META = {
    "id": "kinetic_list",
    "category": "text",
    "name": "Kinetic list (3 short items)",
    "params": {
        "items": {"type": "list", "required": True, "max": 4, "doc": "2 to 4 short items, each up to about 22 characters"},
        "title": {"type": "str", "default": "", "max": 24, "doc": "optional small heading over the list"},
        "marker": {"type": "enum", "values": ["number", "dot", "bar"], "default": "number", "doc": "number chips, dots or short bars"},
        "ink": {"type": "color", "default": "darkInk", "doc": "colour token of the items"},
        "accent": {"type": "color", "default": "brand", "doc": "colour token of the markers"},
        "plate": {"type": "bool", "default": True, "doc": "dark rounded panel behind the list (keep on over a light demo card)"},
        "beats": {"type": "list", "default": [], "max": 4, "doc": "optional start of each item in seconds from the anim start (match his words)"},
    },
    "regions": ["card", "upper", "full"],
    "dur": [2.0, 8.0],
    "when_to_use": "He lists two to four things in a row ('three things: record, transcribe, assign', 'first... second... third...'). "
                   "Each item lands as he says it (give beats from the word times). Needs height: over the demo card or a tall upper band.",
    "source": "https://github.com/tobiasahlin/moving-letters",
    "licence": "MIT",
    "sfx": None,
    "credit": "Slide and stagger timing after Moving Letters by Tobias Ahlin (MIT); layout and markers built for Ainable on GSAP",
    "text": True,
    "example": {"items": ["Record the call", "AI writes the notes", "Tasks land in Notion"], "title": "The system"},
}


def render(ctx):
    p, tok, P = ctx.params, ctx.tok, ctx.P
    box = K.text_box(ctx)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    items = [str(x).strip() for x in p["items"] if str(x).strip()][:4] or ["..."]
    n = len(items)
    fcss, em, st = K.face(tok, "title")
    lcss, lem, lst = K.face(tok, "label")
    has_t = bool(p["title"].strip())
    tsize = K.layout(p["title"], w * 0.8, 40, 34, lem, lst, max_lines=1, line_h=1.2, min_size=20)[1] if has_t else 0
    pad = 40 if p["plate"] else 0
    avail = h - 30 - pad * 1.6 - (tsize * 1.8 if has_t else 0)
    row = avail / n
    longest = max(items, key=len)
    # text width = room left after the panel padding, the marker (1.15 em) and the gap (0.4 em)
    by_w = (w - 2 * pad - 40) / (K.EM.get(em, 0.6) * st * len(longest) / 0.9 + 1.55)
    size = int(max(24, min(by_w, fit_size(longest, w, row * 0.62, 84, font=em, stretch=st, line_h=1.1, min_size=24))))
    mk = int(size * 1.15)
    ink, acc = color(tok, p["ink"]), color(tok, p["accent"])
    acc_ink = color(tok, "brandInk")
    marker_css = {
        "number": f"width:{mk}px;height:{mk}px;border-radius:{max(8, mk // 4)}px;background:{acc};color:{acc_ink};{fcss}font-size:{int(size * 0.62)}px;"
                  f"display:flex;align-items:center;justify-content:center;line-height:1",
        "dot": f"width:{int(size * 0.36)}px;height:{int(size * 0.36)}px;border-radius:50%;background:{acc}",
        "bar": f"width:{int(size * 0.6)}px;height:{max(6, size // 9)}px;border-radius:4px;background:{acc}",
    }[p["marker"]]
    gl = rgba(acc, 0.5) if acc.startswith("#") else "rgba(0,0,0,0)"
    css = (f"#{P('w')}{{position:absolute;{box_css(box)};display:flex;justify-content:center;align-items:center}}"
           f"#{P('g')}{{display:flex;flex-direction:column;align-items:flex-start;max-width:{w}px;padding:{int(pad * 0.8)}px {pad}px;"
           + (f"background:rgba(8,8,10,0.9);border:{tok['border']}px solid {color(tok, 'cardBorder')};border-radius:{tok['radius']['card']}px;"
              f"box-shadow:0 24px 70px rgba(0,0,0,0.5);opacity:0" if p["plate"] else "opacity:1") + "}"
           f"#{P('h')}{{display:block;{lcss}font-size:{tsize}px;line-height:1.2;color:{color(tok, 'keyOnDark')};margin-bottom:{int(tsize * 0.6)}px;"
           f"text-shadow:{K.SHADOW};opacity:0;white-space:nowrap}}"
           f".{P('r')}{{display:flex;align-items:center;gap:{int(size * 0.4)}px;margin:{int(row * 0.1)}px 0;opacity:0}}"
           f".{P('k')}{{flex:none;{marker_css};box-shadow:0 0 18px {gl}}}"
           f".{P('t')}{{{fcss}font-size:{size}px;line-height:1.1;color:{ink};white-space:nowrap;text-shadow:{K.SHADOW}}}")
    rows = []
    for i, it in enumerate(items):
        mtxt = str(i + 1) if p["marker"] == "number" else ""
        rows.append(f'<div id="{P("r" + str(i))}" class="{P("r")}" data-anim-box><span class="{P("k")}">{mtxt}</span>'
                    f'<span id="{P("t" + str(i))}" class="{P("t")}" data-safe>{esc(it)}</span></div>')
    body = (f'<div id="{P("w")}"><div id="{P("g")}"{" data-anim-box" if p["plate"] else ""}>'
            + (f'<span id="{P("h")}" data-safe>{esc(p["title"])}</span>' if has_t else "") + "".join(rows) + "</div></div>")
    tm = timing(ctx.dur, enter=0.3, exit=0.3)
    first = 0.25 if has_t else 0.02
    last_ok = max(first, tm["out"] - 0.5)
    beats = []
    for i in range(n):
        try:
            b = float(p["beats"][i])
        except (IndexError, TypeError, ValueError):
            b = first + i * min(0.7, (last_ok - first) / max(1, n - 1) if n > 1 else 0)
        beats.append(round(min(max(first, b), last_ok), 3))
    js = f'tl.fromTo("#{P("g")}", {{opacity:0, scale:0.95}}, {{opacity:1, scale:1, duration:0.25, ease:"power3.out"}}, 0);\n' if p["plate"] else ""
    js += f'tl.fromTo("#{P("h")}", {{opacity:0, y:-10}}, {{opacity:1, y:0, duration:0.25}}, 0.02);\n' if has_t else ""
    for i, b in enumerate(beats):
        js += (f'tl.fromTo("#{P("r" + str(i))}", {{opacity:0, x:-24}}, {{opacity:1, x:0, duration:0.34, ease:"expo.out"}}, {b:.3f});\n'
               f'tl.fromTo("#{P("r" + str(i))} .{P("k")}", {{scale:0, rotation:-30}}, {{scale:1, rotation:0, duration:0.3, ease:"back.out(3)"}}, {b + 0.04:.3f});\n')
        if i:
            js += f'tl.to("#{P("r" + str(i - 1))}", {{opacity:0.6, duration:0.2}}, {b:.3f});\n'
    js += f'tl.to("#{P("w")}", {{opacity:0, x:-20, duration:{tm["exit"]}, ease:"power2.in"}}, {tm["out"]:.3f});\n'
    return {"css": css, "body": body, "js": js}
