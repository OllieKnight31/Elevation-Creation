"""Caption contrast measured on the picture file (plate): how readable the caption ink is against what is really behind it.
Used by build_style.py (to switch a scene's captions to the dark pill) and qc_style.py (the gate).

  measure(plate, placed, items, ink, zoom=None) -> {key: {"samples", "low45", "low3", "p10", "median", "bgLum"}}
items: [{"key", "t0", "t1", "box": (x0, y0, x1, y1)}] in output seconds and output pixels. Every 0.1 s of each item is sampled
(at least 3 samples); the plate is decoded once at a quarter size. The background of a sample is the 85th percentile of the
relative luminance under the box (the bright parts are what wash out light ink; dark ink is judged the same way with the 15th).
Contrast is the WCAG ratio (L1 + 0.05) / (L2 + 0.05). low45 / low3 = share of samples under 4.5:1 and 3:1.
zoom(t) -> (scale, focus x px, focus y px) or None: the editor's zoom at output time t; the box is mapped back onto the plate.
The cut out has no mask left after the plate is built, so the whole box is measured (on a cut out scene the caption sits on
the designed backdrop, which is what this measures)."""
import subprocess
import numpy as np

STEP = 3           # every third plate frame (0.1 s at 30 fps)
Q = 4              # quarter size


def lum_hex(h):
    h = h.lstrip("#")
    c = np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float64) / 255
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return float(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2])


_LUT = None


def _lin(rgb):
    global _LUT
    if _LUT is None:
        c = np.arange(256) / 255
        _LUT = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4).astype(np.float32)
    x = _LUT[rgb]
    return 0.2126 * x[..., 0] + 0.7152 * x[..., 1] + 0.0722 * x[..., 2]


def out_to_take(placed, t):
    for seg, o0, o1, _si, _beat in placed:
        if o0 <= t < o1:
            return seg["in"] + (t - o0)
    seg, o0, _o1, _si, _beat = placed[-1]
    return min(seg["out"] - 0.04, seg["in"] + (t - o0))


def measure(plate, placed, items, ink, zoom=None, fps=30, w=1080, h=1920):
    li = lum_hex(ink)
    light_ink = li > 0.4
    want = {}            # plate frame (multiple of STEP) -> [(item index, output t)]
    for k, it in enumerate(items):
        t0, t1 = it["t0"], max(it["t1"], it["t0"] + 0.05)
        n = max(3, int((t1 - t0) / 0.1))
        for j in range(n):
            t = t0 + (t1 - t0) * (j + 0.5) / n
            f = int(round(out_to_take(placed, t) * fps / STEP)) * STEP
            want.setdefault(f, []).append((k, t))
    got = [[] for _ in items]
    if want:
        ww, hh = w // Q, h // Q
        last = max(want)
        p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(plate), "-vf", f"select=not(mod(n\\,{STEP})),scale={ww}:{hh}:flags=area,format=rgb24",
                              "-fps_mode", "passthrough", "-frames:v", str(last // STEP + 1), "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
        size = ww * hh * 3
        i = 0
        try:
            while True:
                buf = p.stdout.read(size)
                if len(buf) < size:
                    break
                f = i * STEP
                if f in want:
                    fr = np.frombuffer(buf, np.uint8).reshape(hh, ww, 3)
                    for k, t in want[f]:
                        x0, y0, x1, y1 = items[k]["box"]
                        z = zoom(t) if zoom else None
                        if z and z[0] > 1.0001:
                            s, fx, fy = z
                            x0, x1 = fx + (x0 - fx) / s, fx + (x1 - fx) / s
                            y0, y1 = fy + (y0 - fy) / s, fy + (y1 - fy) / s
                        a, b = max(0, int(x0 / Q)), min(ww, int(np.ceil(x1 / Q)))
                        c, d = max(0, int(y0 / Q)), min(hh, int(np.ceil(y1 / Q)))
                        if b - a < 2 or d - c < 2:
                            continue
                        L = _lin(fr[c:d, a:b])
                        bg = float(np.percentile(L, 85 if light_ink else 15))
                        hi, lo = max(li, bg), min(li, bg)
                        got[k].append(((hi + 0.05) / (lo + 0.05), bg))
                i += 1
                if f >= last:
                    break
        finally:
            p.stdout.close()
            p.wait()
    out = {}
    for it, g in zip(items, got):
        if not g:
            out[it["key"]] = {"samples": 0}
            continue
        cr = np.array([x[0] for x in g])
        out[it["key"]] = {"samples": len(g), "low45": round(float((cr < 4.5).mean()), 3), "low3": round(float((cr < 3.0).mean()), 3),
                          "p10": round(float(np.percentile(cr, 10)), 2), "median": round(float(np.median(cr)), 2),
                          "bgLum": round(float(np.median([x[1] for x in g])), 3)}
    return out


def zoom_fn(zooms):
    """The editor's zoomAt (render/src/composition/footage.tsx) in Python: (scale, focus x px, focus y px) at output time t."""
    def ease_ioc(x):
        x = min(1.0, max(0.0, x))
        return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2

    def ease_oc(x):
        x = min(1.0, max(0.0, x))
        return 1 - (1 - x) ** 3

    def at(t, W=1080, H=1920):
        best = (1.0, 0.5, 0.4)
        for z in zooms:
            if t < z["start"] or t >= z["end"] + 0.25:
                continue
            local, dur = t - z["start"], max(0.01, z["end"] - z["start"])
            e = z.get("ease", "smooth")
            if e == "snap":
                k = 1.0 if t < z["end"] else 0.0
            elif e == "push":
                k = ease_ioc(local / dur) if t < z["end"] else 0.0
            else:
                k = min(ease_oc(local / 0.25), 1.0 if t < z["end"] else 1 - ease_ioc((t - z["end"]) / 0.22))
            s = 1 + (z["scale"] - 1) * k
            if s >= best[0]:
                best = (s, z.get("focusX", 0.5), z.get("focusY", 0.4))
        return best[0], best[1] * W, best[2] * H
    return at
