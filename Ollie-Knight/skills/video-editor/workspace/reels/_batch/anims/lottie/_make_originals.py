#!/usr/bin/env python3
"""Writes the three original Ainable line icon Lottie files (fire, rocket, lightbulb) into assets/lottie/.
Same look as the useAnimations set (black line icons on a square canvas, recoloured at render time by _play.py).
Run: python3 anims/lottie/_make_originals.py  (deterministic: the same files every time)."""
import json
import math
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "assets" / "lottie"
W = 100
FR, OP = 30, 60
SW = 6.0          # stroke width on the 100 px canvas


def kf(pairs, ease=(0.4, 0.6)):
    """[(frame, value), ...] -> an animated Lottie property. value is a number or a list."""
    k = []
    for n, (t, v) in enumerate(pairs):
        s = v if isinstance(v, list) else [v]
        d = len(s)
        e = {"t": t, "s": s}
        if n < len(pairs) - 1:
            e["i"] = {"x": [ease[1]] * d, "y": [1] * d}
            e["o"] = {"x": [ease[0]] * d, "y": [0] * d}
        k.append(e)
    return {"a": 1, "k": k}


def st(v):
    return {"a": 0, "k": v}


def path(verts, ins=None, outs=None, closed=False):
    n = len(verts)
    return {"ty": "sh", "ks": st({"i": ins or [[0, 0]] * n, "o": outs or [[0, 0]] * n, "v": verts, "c": closed})}


def stroke():
    return {"ty": "st", "c": st([0, 0, 0, 1]), "o": st(100), "w": st(SW), "lc": 2, "lj": 2, "bm": 0}


def trim(end):
    return {"ty": "tm", "s": st(0), "e": end, "o": st(0), "m": 1}


def tr(p=(0, 0), a=(0, 0), s=None, o=None, r=None):
    return {"ty": "tr", "p": st(list(p)), "a": st(list(a)), "s": s or st([100, 100]), "r": r or st(0), "o": o or st(100),
            "sk": st(0), "sa": st(0)}


def group(items, name, **t):
    return {"ty": "gr", "nm": name, "it": items + [tr(**t)], "bm": 0}


def layer(ind, name, shapes, p=(50, 50), a=(50, 50), s=None, r=None, o=None):
    return {"ddd": 0, "ind": ind, "ty": 4, "nm": name, "sr": 1, "ao": 0, "ip": 0, "op": OP, "st": 0, "bm": 0,
            "ks": {"o": o or st(100), "r": r or st(0), "p": p if isinstance(p, dict) else st([p[0], p[1], 0]),
                   "a": st([a[0], a[1], 0]), "s": s or st([100, 100, 100])}, "shapes": shapes}


def comp(name, layers):
    return {"nm": name, "v": "5.7.1", "fr": FR, "ip": 0, "op": OP, "w": W, "h": W, "ddd": 0, "assets": [], "layers": layers, "markers": []}


def draw(f0, f1):
    return kf([(f0, 0), (f1, 100)], ease=(0.3, 0.3))


def fire():
    outer = path([[50, 90], [24, 64], [50, 10], [76, 64]], ins=[[14, 0], [0, 14], [-10, 22], [0, -18]],
                 outs=[[-14, 0], [0, -18], [10, 22], [0, 14]], closed=True)
    inner = path([[50, 86], [38, 72], [50, 46], [62, 72]], ins=[[7, 0], [0, 7], [-5, 11], [0, -9]],
                 outs=[[-7, 0], [0, -9], [5, 11], [0, 7]], closed=True)
    flick = kf([(0, [100, 100, 100]), (10, [94, 108, 100]), (20, [104, 96, 100]), (30, [96, 106, 100]), (40, [103, 97, 100]),
                (50, [95, 105, 100]), (60, [100, 100, 100])], ease=(0.45, 0.55))
    flick2 = kf([(0, [100, 100, 100]), (8, [108, 92, 100]), (18, [92, 110, 100]), (28, [106, 94, 100]), (38, [94, 108, 100]),
                 (50, [104, 96, 100]), (60, [100, 100, 100])], ease=(0.45, 0.55))
    return comp("fire", [
        layer(1, "inner", [group([inner, stroke(), trim(draw(6, 22))], "inner")], p=(50, 90), a=(50, 90), s=flick2),
        layer(2, "outer", [group([outer, stroke(), trim(draw(0, 18))], "outer")], p=(50, 90), a=(50, 90), s=flick),
    ])


def rocket():
    body = path([[50, 12], [64, 40], [64, 66], [36, 66], [36, 40]], ins=[[-6, 0], [0, -14], [0, 0], [0, 0], [0, 10]],
                outs=[[6, 0], [0, 10], [0, 0], [0, 0], [0, -14]], closed=True)
    win = {"ty": "el", "p": st([50, 40]), "s": st([14, 14]), "d": 1}
    finl = path([[36, 54], [26, 70], [36, 68]])
    finr = path([[64, 54], [74, 70], [64, 68]])
    ex = [path([[44, 74], [42, 86]]), path([[50, 74], [50, 92]]), path([[56, 74], [58, 86]])]
    flame_end = kf([(0, 0), (10, 100), (20, 30), (30, 100), (40, 30), (50, 100), (60, 0)])
    rise = kf([(0, [50, 62, 0]), (16, [50, 46, 0]), (28, [50, 52, 0]), (40, [50, 47, 0]), (52, [50, 51, 0]), (60, [50, 50, 0])])
    shake = kf([(0, 0), (16, -4), (24, 3), (32, -2), (40, 2), (48, -1), (60, 0)])
    return comp("rocket", [
        layer(1, "rocket", [group([body, stroke(), trim(draw(0, 16))], "body"),
                            group([win, stroke(), trim(draw(10, 20))], "window"),
                            group([finl, finr, stroke(), trim(draw(12, 22))], "fins"),
                            group(ex + [stroke(), trim(flame_end)], "exhaust")], p=rise, r=shake),
    ])


def lightbulb():
    cx, cy = 50, 38
    bulb = path([[50, 14], [72, 38], [60, 62], [40, 62], [28, 38]], ins=[[-12, 0], [0, -13], [2, -6], [0, 0], [-2, 8]],
                outs=[[12, 0], [0, 8], [0, 0], [-2, -6], [0, -13]], closed=True)
    base = [path([[40, 70], [60, 70]]), path([[42, 78], [58, 78]]), path([[46, 86], [54, 86]])]
    rays = []
    for deg in (-160, -125, -90, -55, -20):
        a = math.radians(deg)
        rays.append(path([[round(cx + 32 * math.cos(a), 1), round(cy + 32 * math.sin(a), 1)],
                          [round(cx + 42 * math.cos(a), 1), round(cy + 42 * math.sin(a), 1)]]))
    glow = kf([(22, 0), (30, 100), (40, 45), (50, 100), (60, 60)], ease=(0.4, 0.6))
    return comp("lightbulb", [
        layer(1, "rays", [group(rays + [stroke(), trim(draw(22, 32))], "rays", o=glow)]),
        layer(2, "bulb", [group([bulb, stroke(), trim(draw(0, 20))], "bulb"),
                          group(base + [stroke(), trim(draw(12, 26))], "base")],
              s=kf([(26, [100, 100, 100]), (31, [108, 108, 100]), (38, [100, 100, 100])])),
    ])


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in (("ainable-fire", fire), ("ainable-rocket", rocket), ("ainable-lightbulb", lightbulb)):
        (OUT / f"{name}.json").write_text(json.dumps(fn(), separators=(",", ":")))
        print("wrote", OUT / f"{name}.json")
