"""Camera accent: shake on emphasis. The real move is an EDL zoom with shake (the editor renders it, see zooms() below); the
overlay is the CSS part that works today on its own: a dark vignette punch, brand impact ticks at the frame edges that judder,
and a thin frame jolt. Nothing ever sits over the face."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, wobble  # noqa: E402
import _tx  # noqa: E402

STRENGTH = {"soft": (1.04, 0.35, 10), "medium": (1.06, 0.5, 16), "hard": (1.09, 0.65, 24)}   # zoom scale, vignette peak, judder px

META = {
    "id": "shake_emphasis", "category": "camera", "name": "Shake on emphasis",
    "params": {"strength": {"type": "enum", "values": ["soft", "medium", "hard"], "default": "medium"},
               "color": {"type": "color", "default": "motif", "doc": "colour token of the impact ticks"},
               "ticks": {"type": "bool", "default": True, "doc": "draw the impact ticks at the frame edges"}},
    "regions": ["full"], "dur": [0.35, 1.2],
    "when_to_use": "A hard emphasis word or a punchline: never, stop, huge, the one thing, a shocking number, a strong no. "
                   "Starts on the stressed syllable, 0.4 to 0.7 s. At most once every 8 s, and never in the same second as a "
                   "transition or a punch-in.",
    "source": "original", "licence": "Original (Ainable)", "sfx": None, "text": False,
    "credit": "Built for Ainable; the EDL shake follows the editor's Zoom.shake (render/src/composition/footage.tsx zoomAt)",
    "example": {"strength": "medium"},
    "camera": True, "edl_zooms": True, "styles": ["a", "b"],
}


def zooms(ctx):
    """The EDL zoom that makes the real shake (shared/src/edl.ts Zoom: scale, ease snap, shake true), in reel seconds.
    build_style.anim_layer does not read this yet (see anims/transitions/README.md); until it does, the overlay is the effect."""
    s = STRENGTH[ctx.params["strength"]][0]
    return [{"anchor": None, "start": round(ctx.t0, 2), "end": round(ctx.t0 + min(ctx.dur, 0.45), 2), "scale": s, "focusX": 0.5,
             "focusY": _tx.face_focus_y(ctx), "ease": "snap", "shake": True, "reason": "shake on emphasis"}]


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    _, vig, amp = STRENGTH[p["strength"]]
    col = color(ctx.tok, p["color"])
    css = (f"#{P('v')}{{background:radial-gradient(ellipse 70% 60% at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,0,0,{vig}) 100%);opacity:0}}"
           f"#{P('fr')}{{box-shadow:inset 0 0 0 10px {rgba(col, 0.75)}, inset 0 0 60px {rgba(col, 0.35)};opacity:0}}"
           f".{P('t')}{{position:absolute;background:{col};border-radius:8px;opacity:0;box-shadow:0 0 18px {rgba(col, 0.7)}}}")
    ticks = ""
    if p["ticks"]:
        spots = [(40, 300, 90, 10), (30, 360, 60, 10), (950, 1500, 90, 10), (990, 1560, 60, 10), (980, 260, 10, 80), (90, 1600, 10, 80)]
        ticks = "".join(f'<div class="{P("t")}" id="{P(f"t{i}")}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"></div>'
                        for i, (x, y, w, h) in enumerate(spots))
    inner = f'<div class="{P("l")}" id="{P("v")}"></div><div class="{P("l")}" id="{P("fr")}"></div>' + ticks
    js = _tx.on_off(ctx) + (
        f'tl.fromTo("#{P("v")}", {{opacity:0}}, {{opacity:1, duration:0.06, ease:"power3.out"}}, 0);\n'
        f'tl.to("#{P("v")}", {{opacity:0, duration:{d * 0.85:.3f}, ease:"power2.out"}}, 0.08);\n'
        f'tl.fromTo("#{P("fr")}", {{opacity:0}}, {{opacity:1, duration:0.05}}, 0);\n'
        f'tl.to("#{P("fr")}", {{opacity:0, duration:{min(0.3, d * 0.5):.3f}, ease:"power2.out"}}, 0.06);\n')
    if ticks:
        js += f'tl.fromTo(".{P("t")}", {{opacity:0, scale:0.4}}, {{opacity:1, scale:1, duration:0.08, ease:"back.out(3)"}}, 0);\n'
        js += f'tl.to(".{P("t")}", {{opacity:0, duration:{d * 0.5:.3f}, ease:"power1.in"}}, {d * 0.45:.3f});\n'
    n = int(min(d, 0.45) * 30)
    for f in range(n):       # 30 fps judder of the frame line and ticks, decaying: the shake reads even without the EDL zoom
        k = 1 - f / max(1, n)
        jx, jy = wobble(2, 9.1 + f * 2.3, amp * k)
        js += f'tl.set(["#{P("fr")}", ".{P("t")}"], {{x:{jx:.1f}, y:{jy:.1f}}}, {round(f / 30, 3)});\n'
    js += f'tl.set(["#{P("fr")}", ".{P("t")}"], {{x:0, y:0}}, {round(n / 30, 3)});\n'
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
