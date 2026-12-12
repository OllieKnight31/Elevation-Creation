"""Transition (default): the house brand line runs round the frame edge, flares on the cut and runs off again.
A port of build_style.transition_html as a template, so the rotation can treat it like every other transition."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _base import color  # noqa: E402
import _tx  # noqa: E402

META = _tx.tx_meta(
    "line_run", "Brand line run (default)", (1.2, 2.0),
    "The default scene change: a calm brand line round the edge of the frame, hard cut underneath. Use it on most scene "
    "changes, and always when the next scene opens on his face mid sentence. It never covers the picture.",
    ["wz-whoosh-medium-soft", "wz-shimmer-medium-bright"], [0.0, 0.4],
    params={"direction": {"type": "enum", "values": ["cw", "ccw"], "default": "cw", "doc": "which way the line runs round"},
            "color": {"type": "color", "default": "frameLine", "doc": "colour token of the line"}},
    example={}, credit="Built for Ainable (build_style.transition_html), SVG stroke on a GSAP timeline", weight=3)

CW = "M540 24 H1012 A44 44 0 0 1 1056 68 V1852 A44 44 0 0 1 1012 1896 H68 A44 44 0 0 1 24 1852 V68 A44 44 0 0 1 68 24 Z"
CCW = "M540 24 H68 A44 44 0 0 0 24 68 V1852 A44 44 0 0 0 68 1896 H1012 A44 44 0 0 0 1056 1852 V68 A44 44 0 0 0 1012 24 Z"


def render(ctx):
    P, p, k = ctx.P, ctx.params, ctx.dur / 2.0
    w = 6 if ctx.style == "a" else 5
    col = color(ctx.tok, p["color"])
    d = CW if p["direction"] == "cw" else CCW
    css, body = _tx.stage(ctx, f'<svg class="{P("l")}" viewBox="0 0 1080 1920"><path id="{P("b")}" d="{d}" pathLength="1" '
                               f'stroke-dasharray="1" stroke-dashoffset="1"/><path id="{P("a")}" d="{d}" pathLength="1" '
                               f'stroke-dasharray="1" stroke-dashoffset="1"/></svg>',
                          f'#{P("a")},#{P("b")}{{fill:none;stroke:{col};stroke-linecap:round}}#{P("a")}{{stroke-width:{w}}}'
                          f'#{P("b")}{{stroke-width:{w * 4};opacity:0;filter:blur(14px)}}')
    js = _tx.on_off(ctx) + (
        f'tl.fromTo(["#{P("a")}", "#{P("b")}"], {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:{1.0 * k:.3f}, ease:"power2.in"}}, 0);\n'
        f'tl.fromTo("#{P("b")}", {{opacity:0}}, {{opacity:0.85, duration:{0.18 * k:.3f}, ease:"power2.out"}}, {0.86 * k:.3f});\n'
        f'tl.to("#{P("b")}", {{opacity:0.25, duration:{0.5 * k:.3f}, ease:"power2.out"}}, {1.06 * k:.3f});\n'
        f'tl.to(["#{P("a")}", "#{P("b")}"], {{attr:{{"stroke-dashoffset":-1}}, duration:{0.94 * k:.3f}, ease:"power2.out"}}, {1.02 * k:.3f});\n')
    return {"css": css, "body": body, "js": js}
