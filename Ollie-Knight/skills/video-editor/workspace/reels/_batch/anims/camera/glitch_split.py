"""Transition: digital glitch. Horizontal slices jump sideways with a brand RGB split and scanlines; a slice wall hides the cut."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color, rgba, wobble  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "glitch_split", "Glitch RGB slices", (0.3, 1.0),
    "A techy scene change: into an AI or software demo, a problem or error (it breaks, it fails, the old way), or a pattern "
    "interrupt. Short, about 0.5 s. Not more than once or twice a reel.",
    ["px-glitch-short", "wz-digital-glitch-subtle"], [-0.04, 0.12],
    params={"color": {"type": "color", "default": "brand", "doc": "colour token of the left split channel"},
            "color2": {"type": "color", "default": "accent1", "doc": "colour token of the right split channel"},
            "base": {"type": "color", "default": "dark", "doc": "colour token of the slice wall on the cut"}},
    example={})

FPS = 30


def render(ctx):
    P, p, d = ctx.P, ctx.params, ctx.dur
    c = round(d * META["cut_at"], 3)
    c1, c2, base = color(ctx.tok, p["color"]), color(ctx.tok, p["color2"]), color(ctx.tok, p["base"])
    n = 12
    hs = [abs(x) for x in wobble(n, 2.2, 1.0)]
    tot = sum(0.4 + h for h in hs)
    y, inner = 0.0, ""
    rows = []
    for i in range(n):
        h = 1920 * (0.4 + hs[i]) / tot
        rows.append((y, h))
        inner += (f'<div class="{P("sl")}" id="{P(f"k{i}")}" style="top:{y:.1f}px;height:{h + 1:.1f}px;background:{base};'
                  f'box-shadow:-14px 0 0 {rgba(c1, 0.85)}, 14px 0 0 {rgba(c2, 0.85)}"></div>')
        y += h
    inner += f'<div class="{P("l")}" id="{P("scan")}"></div>'
    css = (f".{P('sl')}{{position:absolute;left:0;width:1080px;opacity:0}}"
           f"#{P('scan')}{{background:repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 6px);opacity:0}}")
    js = _tx.on_off(ctx)
    frames = max(4, int(d * FPS))
    for f in range(frames):     # stepped, frame by frame: a glitch never eases
        t = round(f / FPS, 3)
        if t >= d - 0.02:
            break
        k = 1 - abs(t - c) / max(c, d - c)            # 0 at the ends, 1 on the cut
        jit = wobble(n, 11.0 + f * 1.37, 1.0)
        for i in range(n):
            on = k > 0.82 or (abs(jit[i]) < k * 0.9)
            x = 0 if k > 0.82 else int(jit[i] * 160 * k)
            js += f'tl.set("#{P(f"k{i}")}", {{opacity:{(1 if k > 0.82 else round(0.55 + 0.4 * k, 2)) if on else 0}, x:{x}}}, {t});\n'
        js += f'tl.set("#{P("scan")}", {{opacity:{round(0.3 + 0.7 * k, 2)}, y:{(f * 2) % 6}}}, {t});\n'
    js += f'tl.set([".{P("sl")}", "#{P("scan")}"], {{opacity:0}}, {max(0.0, d - 0.02):.3f});\n'
    css, body = _tx.stage(ctx, inner, css)
    return {"css": css, "body": body, "js": js}
