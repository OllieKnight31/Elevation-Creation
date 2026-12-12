"""Helpers shared by build_style.py and qc_style.py: the output timeline, the caption words and the skin measure."""
import re
import subprocess

import styles as ST

FILLERS = {"uh", "um", "erm"}
NUMBER_WORDS = {"zero": 0, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10, "eleven": 11, "twelve": 12,
                "twenty": 20, "thirty": 30, "forty": 40, "fifty": 50, "hundred": 100, "thousand": 1000, "million": 1000000}


def r2(x):
    return round(x + 0.0, 2)


def placed(edl, cuts):
    """[(segment, output start, output end, scene index, beat)] in play order; the same sums build.py makes."""
    out, t = [], 0.0
    for seg, (a, b, beat, si) in zip(edl["aroll"], cuts["cuts"]):
        if abs(seg["in"] - a) > 1e-6 or abs(seg["out"] - b) > 1e-6:
            raise SystemExit("work/<NN>/edl.json and cuts.json are from different builds: run build.py again")
        d = r2(b - a)
        out.append((seg, t, r2(t + d), si, beat))
        t = r2(t + d)
    return out


def norm(text):
    return re.sub(r"[^\w']", "", text.lower())


def caption_words(edl, cuts, fixes):
    """Every kept word in output time: [{id, text, t0, t1, scene, said}]. Numbers are shown as said (allowed since 2026-11-17);
    fillers stay hidden and the per reel fixes in fixes.py still apply. text None = hidden."""
    out, seen = [], {}
    for seg, t0, _t1, si, _beat in placed(edl, cuts):
        for w in sorted(edl["words"], key=lambda w: (round(w["start"], 1), w["id"])):   # transcript order when two words share a moment
            if not seg["in"] <= w["start"] < seg["out"]:
                continue
            key = norm(w["text"])
            tail = w["text"][-1] if w["text"][-1:] in "?!" else ""
            seen[key] = seen.get(key, 0) + 1
            is_number = key in NUMBER_WORDS or bool(re.search(r"\d", w["text"]))     # a fix that only hid a number no longer applies
            at = f"{key}@{seen[key]}"
            v = fixes[at] if at in fixes else (fixes.get(key, "=") if key in fixes and not is_number else "=")   # an exact @occurrence fix applies to a number too
            if key in FILLERS or not key:
                v = None
            elif v == "=":
                v = re.sub(r"[,.;:]+$", "", w["text"].strip())
                tail = ""
            out.append({"id": w["id"], "said": w["text"], "text": None if v is None else v + tail, "scene": si,
                        "t0": round(t0 + w["start"] - seg["in"], 3), "t1": round(t0 + min(w["end"], seg["out"]) - seg["in"], 3)})
    return out


def spoken_numbers(words):
    """The numbers said in a list of caption words (numerals and number words)."""
    got = set()
    for w in words:
        k = norm(w["said"])
        if k in NUMBER_WORDS:
            got.add(NUMBER_WORDS[k])
        for d in re.findall(r"\d+", w["said"]):
            got.add(int(d))
    return got


def skin_frames(src, kind, head_row, spans, fps=5):
    """What the camera shows in a scene with no cut out, as a stack of skin masks at a quarter of the output size
    (n, 480, 270), sampled fps times a second over the take ranges in spans. Skin = face, hands and forearms."""
    import numpy as np
    k, x, y = ST.person_xy(kind, head_row)
    sw, sh, sx, sy = ST.W / k, ST.H / k, -x / k, -y / k
    frames = []
    for a, b in spans:
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{a:.3f}", "-t", f"{max(0.2, b - a):.3f}", "-i", str(src), "-vf",
                            (f"fps={fps},crop={sw:.0f}:{min(sh + sy, ST.SRC_H):.0f}:{sx:.0f}:0,pad={sw:.0f}:{sh:.0f}:0:{-sy:.0f}:black,scale=270:480" if sy < 0 else
                             f"fps={fps},crop={sw:.0f}:{sh:.0f}:{sx:.0f}:{sy:.0f},scale=270:480"), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True)
        n = len(r.stdout) // (270 * 480 * 3)
        if n:
            frames.append(np.frombuffer(r.stdout[: n * 270 * 480 * 3], dtype=np.uint8).reshape(n, 480, 270, 3))
    if not frames:
        return np.zeros((0, 480, 270), dtype=bool)
    f = np.concatenate(frames).astype(np.int16)
    R, G, B = f[..., 0], f[..., 1], f[..., 2]
    return (R > 95) & (G > 40) & (B > 20) & (R - G > 14) & (R - B > 28) & (R - B < 150) & (G >= B - 4)


def skin_share(mask, rect, hand=0.25):
    """(average share, worst frame share, share of the time the box is more than `hand` skin) for a box of output pixels."""
    if not len(mask):
        return 0.0, 0.0, 0.0
    x0, y0, x1, y1 = [int(v / 4) for v in rect]
    box = mask[:, max(0, y0):max(1, y1), max(0, x0):max(1, x1)]
    if not box.size:
        return 0.0, 0.0, 0.0
    per = box.reshape(box.shape[0], -1).mean(axis=1)
    return float(per.mean()), float(per.max()), float((per > hand).mean())


def source_spans(cuts, si, t0=None, t1=None):
    """Source time ranges of scene si as it plays, limited to the output window [t0, t1) when given."""
    out, t = [], 0.0
    for a, b, _beat, s in cuts["cuts"]:
        d = r2(b - a)
        if s == si:
            lo, hi = t, t + d
            if t0 is not None:
                lo = max(lo, t0)
            if t1 is not None:
                hi = min(hi, t1)
            if hi - lo > 0.05:
                out.append((a + (lo - t), a + (hi - t)))
        t = r2(t + d)
    return out
