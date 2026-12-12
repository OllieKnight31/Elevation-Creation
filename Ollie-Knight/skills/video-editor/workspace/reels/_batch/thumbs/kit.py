"""Drawing kit for reel thumbnails: the Claude mascot and simple props, all as SVG strings.
Colours: Claude orange for the mascot only, everything else ink and bone so the mascot is what the eye lands on."""
ORANGE, INK, BONE, MIST, GRAPHITE = "#D97757", "#0E0E10", "#F5F5F7", "#A8A8B0", "#45454A"


def g(inner, x=0, y=0, rot=0, scale=1):
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({scale})">{inner}</g>'


def mascot(u=24, arms="down", look=0):
    """The blocky Claude mascot on a 16 x 12 grid of u pixels, origin at its top left. arms: down, up, out. look: -1 left, 0, 1 right."""
    r = lambda x, y, w, h, c=ORANGE: f'<rect x="{x * u}" y="{y * u}" width="{w * u}" height="{h * u}" fill="{c}"/>'
    body = r(2, 1, 12, 7)
    arm = {"down": r(0, 4, 2, 2) + r(14, 4, 2, 2), "up": r(0, 0, 2, 4) + r(14, 0, 2, 4), "out": r(-1, 3, 3, 2) + r(14, 3, 3, 2),
           "left-up": r(0, 0, 2, 4) + r(14, 4, 2, 2), "right-up": r(0, 4, 2, 2) + r(14, 0, 2, 4)}[arms]
    eyes = r(5 + look * 0.5, 3, 1, 2, INK) + r(10 + look * 0.5, 3, 1, 2, INK)
    legs = "".join(r(x, 8, 1, 3) for x in (3, 5, 10, 12))
    return body + arm + eyes + legs


def envelope(w=220, fill=BONE, line=INK, open_=False, mark=None):
    """An envelope w wide (ratio 3:2), origin top left. open_ lifts the flap; mark is a short tab word above it (URGENT, PAID)."""
    h = w * 0.66
    s = f'<rect x="0" y="0" width="{w}" height="{h}" rx="{w * 0.04}" fill="{fill}" stroke="{line}" stroke-width="{w * 0.025}"/>'
    if open_:
        s = f'<path d="M0 {h * 0.08} L{w / 2} {-h * 0.42} L{w} {h * 0.08}" fill="{fill}" stroke="{line}" stroke-width="{w * 0.025}" stroke-linejoin="round"/>' + s
    else:
        s += f'<path d="M{w * 0.03} {h * 0.06} L{w / 2} {h * 0.56} L{w * 0.97} {h * 0.06}" fill="none" stroke="{line}" stroke-width="{w * 0.025}" stroke-linejoin="round"/>'
    if mark:
        fs = h * 0.24
        tw = len(mark) * fs * 0.78 + fs * 1.4          # wide enough for the word at this size, whatever its length
        s += (f'<rect x="{(w - tw) / 2}" y="{-h * 0.34}" width="{tw}" height="{h * 0.4}" rx="{h * 0.2}" fill="{ORANGE}"/>'
              f'<text x="{w / 2}" y="{-h * 0.06}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="{fs}" letter-spacing="1.5" fill="{INK}">{mark}</text>')
    return s


def pile(n=6, w=190, seed=3):
    """A messy heap of n envelopes, origin at the heap's bottom centre."""
    import random
    rnd = random.Random(seed)
    out = ""
    for i in range(n):
        out += g(envelope(w, fill=BONE if i % 2 else "#E4E4E0"), rnd.randint(-70, 40) - w / 2, -40 - i * 26 - w * 0.66 + rnd.randint(-8, 8), rnd.randint(-24, 24))
    return out


def stack(n=3, w=190, mark="SORTED"):
    """A tidy stack, origin bottom centre. The top one carries the tab word."""
    out = ""
    for i in range(n):
        out += g(envelope(w, mark=mark if i == n - 1 else None), -w / 2, -i * 34 - w * 0.66)
    return out


def postbox(h=330):
    """A pillar postbox, origin bottom centre, bone with an ink slot."""
    w = h * 0.5
    return (f'<rect x="{-w / 2}" y="{-h}" width="{w}" height="{h}" rx="{w * 0.16}" fill="{BONE}"/>'
            f'<rect x="{-w * 0.58}" y="{-h * 1.02}" width="{w * 1.16}" height="{h * 0.12}" rx="{h * 0.05}" fill="{BONE}"/>'
            f'<rect x="{-w * 0.32}" y="{-h * 0.74}" width="{w * 0.64}" height="{h * 0.07}" rx="{h * 0.02}" fill="{INK}"/>'
            f'<rect x="{-w * 0.6}" y="{-h * 0.08}" width="{w * 1.2}" height="{h * 0.08}" fill="{MIST}"/>')


def phone(h=260):
    """A phone taking a photo, origin top left."""
    w = h * 0.5
    return (f'<rect x="0" y="0" width="{w}" height="{h}" rx="{w * 0.16}" fill="{INK}" stroke="{BONE}" stroke-width="{w * 0.06}"/>'
            f'<circle cx="{w / 2}" cy="{h * 0.42}" r="{w * 0.26}" fill="none" stroke="{BONE}" stroke-width="{w * 0.06}"/><circle cx="{w / 2}" cy="{h * 0.86}" r="{w * 0.09}" fill="{BONE}"/>')


def spark(r=22, c=ORANGE):
    """A small burst used in the Claude tag, centred on the origin."""
    import math
    rays = ""
    for i, k in enumerate((1, .72, .94, .66, 1, .78, .9, .7, 1, .74, .92, .68)):
        a = math.radians(i * 30 - 90)
        rays += f'<line x1="{math.cos(a) * r * .18:.1f}" y1="{math.sin(a) * r * .18:.1f}" x2="{math.cos(a) * r * k:.1f}" y2="{math.sin(a) * r * k:.1f}" stroke="{c}" stroke-width="{r * .2:.1f}" stroke-linecap="round"/>'
    return rays


# ---------------- the title card style (after studying creator covers: bold condensed capitals, a tilted label, pixel mascot, real screens)
DEEP, LIGHT, CREAM, NIGHT = "#B9583A", "#EC9A7B", "#F3EEE3", "#070A1C"


def pixel_mascot(u=22, arms="down"):
    """The mascot with pixel shading (a lighter top row, a darker underside), so it reads as an object, not a flat shape."""
    r = lambda x, y, w, h, c=ORANGE: f'<rect x="{x * u}" y="{y * u}" width="{w * u + 0.5}" height="{h * u + 0.5}" fill="{c}"/>'
    arm = {"down": r(0, 4, 2, 2) + r(14, 4, 2, 2) + r(0, 5.5, 2, .5, DEEP) + r(14, 5.5, 2, .5, DEEP),
           "up": r(0, 0, 2, 5) + r(14, 0, 2, 5), "wave": r(0, 4, 2, 2) + r(14, 0, 2, 5)}[arms]
    return (r(2, 1, 12, 7) + r(2, 1, 12, .6, LIGHT) + r(2, 7.3, 12, .7, DEEP) + arm
            + r(5, 3, 1.2, 2.2, INK) + r(9.8, 3, 1.2, 2.2, INK) + "".join(r(x, 8, 1.2, 3) + r(x, 10.5, 1.2, .5, DEEP) for x in (3, 5.2, 9.6, 11.8)))


def confetti(w, h, keep_out, n=70, seed=5, colours=(ORANGE, INK, "#D8402E", MIST)):
    """Scattered pixel squares, none inside the keep_out boxes [(x0, y0, x1, y1)]."""
    import random
    rnd, out = random.Random(seed), ""
    for _ in range(n * 4):
        if out.count("<rect") >= n:
            break
        x, y, s = rnd.uniform(0, w), rnd.uniform(0, h), rnd.choice((8, 10, 12, 16, 20))
        if any(a - 20 < x < c + 20 and b - 20 < y < d + 20 for a, b, c, d in keep_out):
            continue
        out += f'<rect x="{x:.0f}" y="{y:.0f}" width="{s}" height="{s}" fill="{rnd.choice(colours)}" transform="rotate({rnd.choice((0, 0, 45, 12))} {x:.0f} {y:.0f})"/>'
    return out


def stars(w, h, n=110, seed=2):
    import random
    rnd = random.Random(seed)
    return "".join(f'<rect x="{rnd.uniform(0, w):.0f}" y="{rnd.uniform(0, h):.0f}" width="{(s := rnd.choice((3, 3, 4, 6)))}" height="{s}" fill="#FFFFFF" opacity="{rnd.uniform(.15, .8):.2f}"/>' for _ in range(n))
