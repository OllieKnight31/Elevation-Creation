"""Shared helpers for the shapes templates (not a template: the leading _ keeps registry.py from loading it as one).
A shapes template does:  sys.path.insert(0, str(Path(__file__).parent)); from _kit import ...
Everything here is deterministic (no randomness): the same params always draw the same frame."""
import math
import re
from pathlib import Path

from _base import AnimError, color, rgba

LIB = Path(__file__).resolve().parents[4] / "ai-video-editor" / "app" / "library"
LUCIDE = LIB / "icons" / "lucide"
LUCIDE_SRC = "https://github.com/lucide-icons/lucide"

# flat line icons from the editor library (Lucide, ISC) that make good "emoji" and icon pops. No emoji glyphs, no 3D emoji
# (Ollie, brief "Later answers"); each is recoloured to the brand tokens.
ICONS = ["flame", "rocket", "lightbulb", "heart", "thumbs-up", "thumbs-down", "star", "zap", "trophy", "party-popper", "sparkles",
         "gem", "crown", "target", "brain", "coins", "pound-sterling", "alarm-clock", "clock", "hourglass", "triangle-alert", "check",
         "circle-check", "x", "smile", "laugh", "frown", "megaphone", "eye", "gift", "handshake", "piggy-bank", "medal", "siren",
         "bell", "lock", "mail", "message-circle", "calendar-check", "trending-up", "chart-column-increasing", "bot", "brain-circuit",
         "wand-sparkles", "mic", "camera", "search", "send", "workflow", "users", "user", "skull", "ghost", "coffee", "goal"]


def pt(box, x, y):
    """A point given as fractions (0..1) of the region box, in page pixels."""
    x0, y0, x1, y1 = box
    return x0 + (x1 - x0) * x, y0 + (y1 - y0) * y


def local(box, x, y):
    """A point given as fractions of the region box, in box-local pixels (for an svg that fills the box)."""
    x0, y0, x1, y1 = box
    return (x1 - x0) * x, (y1 - y0) * y


def fit_r(box, cx, cy, r, pad):
    """Shrink a radius so a circle at box-local (cx, cy) stays pad px inside the box; never under 12 px."""
    w, h = box[2] - box[0], box[3] - box[1]
    return max(12.0, min(r, cx - pad, w - cx - pad, cy - pad, h - cy - pad))


def clamp_pt(box, cx, cy, half_w, half_h):
    """Move a box-local centre so an item of half size (half_w, half_h) stays inside the box."""
    w, h = box[2] - box[0], box[3] - box[1]
    return min(max(cx, half_w), max(half_w, w - half_w)), min(max(cy, half_h), max(half_h, h - half_h))


def glow_css(col, on=True, k=1.0):
    return f"filter:drop-shadow(0 0 {10 * k:.0f}px {rgba(col, 0.7)}) drop-shadow(0 0 {24 * k:.0f}px {rgba(col, 0.35)});" if on else ""


def hashf(i, seed=1.0):
    """A deterministic value in 0..1 for index i (sine hash; no Math.random)."""
    v = math.sin(i * 12.9898 + seed * 78.233) * 43758.5453
    return v - math.floor(v)


def rough_line(ax, ay, bx, by, seed=1.0, amp=3.0, n=6):
    """A slightly uneven hand drawn line from a to b as an SVG path (quadratic segments, deterministic)."""
    pts = []
    dx, dy = bx - ax, by - ay
    ln = math.hypot(dx, dy) or 1
    nx, ny = -dy / ln, dx / ln
    for i in range(n + 1):
        t = i / n
        o = 0 if i in (0, n) else (hashf(i, seed) - 0.5) * 2 * amp
        pts.append((ax + dx * t + nx * o, ay + dy * t + ny * o))
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for (px, py), (qx, qy) in zip(pts[1:], pts[2:] + [pts[-1]]):
        d += f" Q{px:.1f} {py:.1f} {(px + qx) / 2:.1f} {(py + qy) / 2:.1f}"
    return d


def loop_path(cx, cy, rx, ry, loops=1.12, seed=1.0, start_deg=-120):
    """A hand drawn loop round (cx, cy), always inside rx/ry, going a little past its start like a pen."""
    n = 48
    pts = []
    for i in range(int(n * loops) + 1):
        a = math.radians(start_deg) + 2 * math.pi * i / n
        k = 1 - 0.035 - 0.025 * (hashf(i % 6, seed) - 0.5) * 2 * math.sin(3 * a) - 0.02 * (i / (n * loops))
        pts.append((cx + rx * k * math.cos(a), cy + ry * k * math.sin(a)))
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for (ax, ay), (bx, by) in zip(pts[1::2], pts[2::2]):
        d += f" Q{ax:.1f} {ay:.1f} {bx:.1f} {by:.1f}"
    return d


_SVG_INNER = re.compile(r"<svg[^>]*>(.*)</svg>", re.S)


def lucide(name):
    """The inner SVG markup (paths, circles ...) of a Lucide icon from the editor library, 24 x 24 viewBox, stroke currentColor.
    Raises AnimError when the library or the icon is missing (the build then skips the entry)."""
    if name not in ICONS:
        raise AnimError(f"icon {name!r} is not in the curated list ({', '.join(ICONS)})")
    f = LUCIDE / f"{name}.svg"
    try:
        src = f.read_text()
    except OSError as e:
        raise AnimError(f"icon file {f} cannot be read ({e})") from e
    m = _SVG_INNER.search(src)
    if not m:
        raise AnimError(f"icon file {f} has no <svg> body")
    inner = m.group(1)
    if re.search(r"https?://", inner) or "<script" in inner.lower():
        raise AnimError(f"icon file {f} holds a URL or a script")
    return inner


def icon_svg(name, el_id, col, stroke=2.0, size=None):
    """A Lucide icon as an inline <svg> in colour col (stroke currentColor inside). size None means 100 % of its parent."""
    s = f'width="{size}" height="{size}"' if size else 'width="100%" height="100%"'
    return (f'<svg id="{el_id}" viewBox="0 0 24 24" {s} style="color:{col};overflow:visible" fill="none" stroke="currentColor" '
            f'stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round">{inner_draw(lucide(name))}</svg>')


def inner_draw(inner):
    """Give every drawable element pathLength=1 so a GSAP dashoffset tween can draw the icon in."""
    return re.sub(r"<(path|circle|rect|line|polyline|polygon|ellipse)\b", r'<\1 pathLength="1"', inner)


__all__ = ["AnimError", "color", "rgba", "pt", "local", "fit_r", "clamp_pt", "glow_css", "hashf", "rough_line", "loop_path",
           "lucide", "icon_svg", "inner_draw", "ICONS", "LUCIDE_SRC"]
