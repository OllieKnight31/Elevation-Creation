"""The one layout map for every reel (1080 x 1920). build.py places things with it, qc.py proves nothing collides.
Each element type owns a lane. Nothing may leave its lane, so two things can never sit on top of each other.

Head scene (face full frame)          Split scene (demo on top, face below)
  170 .. head top - 28   headline       0 .. 864      demo window (on a dark mat)
  head top .. +480       the face       872 .. 992    seam word plate (covers mat only)
  1002 .. 1158           captions       1002 .. 1158  captions
  1240 .. 1540           word card      head top .. +240  the face
"""
import subprocess

W, H = 1080, 1920
SPEED = 1.14                     # foundation speed-up of the footage and the demos
SAFE = (60, 150, 1020, 1580)     # x0, y0, x1, y1: nothing with text outside this (app chrome sits outside it)
CAP_POS = 0.5625                 # caption centre as a share of the height (y 1080)
CAP_FONT = 64                    # caption size: two lines of it fit the lane between the seam plate and the hair
CAP_HALF = 78                    # half height of a two line caption page, stroke included
CAP_LINE_CHARS = 20              # characters that fit on one caption line at CAP_FONT
CAPTION = (60, int(H * CAP_POS) - CAP_HALF, 1020, int(H * CAP_POS) + CAP_HALF)
# one look per version of a reel: "" is the first edit, "b" the second. Same lanes, same rules, different dress.
CAPTION_STYLE = {"": ("karaoke", CAP_FONT), "b": ("bold-box", 58)}   # preset, size: both keep two lines inside the caption lane
HEADLINE_TOP = 170
HEADLINE_GAP = 28                # clear air between the headline and the hair
SEAM = (872, 120)                # top, height of the seam word plate
CARD = (1240, 300)               # top, height of the word card
# the demo sits in a window inside the 1440 x 1280 screen source so the seam plate never covers demo content
CAP_SRC = (1440, 1280)
CAP_WIN = (86, 24, 1268, 1128)   # x, y, w, h inside the screen source
DEMO_BOTTOM = round((CAP_WIN[1] + CAP_WIN[3]) * 960 / CAP_SRC[1])   # 864 on the output
HEAD_CROP = {"x": 0.332, "y": 0.0, "w": 0.3164, "h": 1.0}
MAX_PAUSE = 0.3                  # longest silence allowed inside the finished cut, seconds
MAX_LEAD = 0.2                   # silence before the first word
MAX_TAIL = 0.8                   # hold after the last word


def _head_samples(proxy, crop=HEAD_CROP):
    """[(seconds, first hair row)] five times a second. In the column band behind the head the wall rows are bright and the
    first row that goes clearly darker is hair."""
    import numpy as np
    w, h = 320, 180
    c0, c1 = int((crop["x"] + crop["w"] * 0.36) * w), int((crop["x"] + crop["w"] * 0.64) * w)
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(proxy), "-vf", f"fps=5,scale={w}:{h},format=gray", "-f", "rawvideo", "-"], capture_output=True)
    n = len(r.stdout) // (w * h)
    frames = np.frombuffer(r.stdout[: n * w * h], dtype=np.uint8).reshape(n, h, w)
    out = []
    for i in range(n):
        g = frames[i][:, c0:c1].astype(float)
        base = float(np.median(g[:8]))               # the wall
        rows = [int(y) for y in np.where(g.min(axis=1) < base * 0.6)[0] if y > 6]
        if rows:
            out.append((i / 5, rows[0] / h))
    return out


def _highest(samples, spans):
    tops = sorted(r for t, r in samples if any(a <= t <= b for a, b in spans))
    return tops[min(1, len(tops) - 1)] if tops else None   # the highest the head gets, ignoring one stray frame


def head_top_row(proxy, spans, crop=HEAD_CROP):
    """Top of the hair as a share of the source height (0..1): the highest it gets anywhere in the kept footage."""
    return _highest(_head_samples(proxy, crop), spans)


def head_rows_by_scene(proxy, cuts, crop=HEAD_CROP):
    """(highest over the whole cut, {scene index: highest inside that scene}) from cuts [[in, out, beat, scene]].
    A headline is sized against its own scene, so sitting up in one scene cannot push the hair into that scene's headline."""
    smp = _head_samples(proxy, crop)
    whole = _highest(smp, [(a, b) for a, b, *_ in cuts])
    by = {}
    for si in sorted({c[3] for c in cuts}):
        v = _highest(smp, [(a, b) for a, b, _, s in cuts if s == si])
        by[si] = v if v is not None else whole
    return whole, by


def trim_lean(proxy, cuts, min_end, crop=HEAD_CROP, rise=0.02):
    """End the cut before the lean towards the camera to stop the recording: in the last second and a half, if the head
    rises and stays up to the end, the cut stops just before that (never before min_end, the end of the last word)."""
    import statistics
    smp = _head_samples(proxy, crop)
    si, end = cuts[-1][3], cuts[-1][1]
    scene = [(t, r) for t, r in smp if any(a <= t <= b for a, b, _, s in cuts if s == si)]
    if len(scene) < 6:
        return cuts, 0.0
    level = statistics.median(r for _, r in scene)
    t0 = None
    for t, r in reversed([x for x in scene if x[0] >= end - 1.5]):
        if r < level - rise:
            t0 = t
        else:
            break
    if t0 is None:
        return cuts, 0.0
    new_end = round(max(min_end, t0 - 0.15), 2)
    out = [list(c) for c in cuts if c[0] < new_end - 0.18]
    out[-1][1] = min(out[-1][1], new_end)
    return out, round(end - out[-1][1], 2)


def zones(kind, head_row):
    """Lanes for one scene kind as {name: (x0, y0, x1, y1)} in output pixels."""
    if kind == "head":
        top = int(head_row * H)
        return {"face": (300, top, 780, top + 480), "captions": CAPTION, "headline": (SAFE[0], HEADLINE_TOP, SAFE[2], top - HEADLINE_GAP),
                "card": (0, CARD[0], W, CARD[0] + CARD[1])}
    top = 960 + int(head_row * 960)
    return {"face": (400, top, 680, top + 240), "captions": CAPTION, "demo": (0, 0, W, DEMO_BOTTOM), "seam": (0, SEAM[0], W, SEAM[0] + SEAM[1])}


def hit(a, b, pad=0):
    return a[0] < b[2] - pad and b[0] < a[2] - pad and a[1] < b[3] - pad and b[1] < a[3] - pad


HOP = 0.02            # level window, seconds
QUIET_DB = 28         # this far under the speaking level counts as silence


def load_pcm(wav):
    import wave
    import numpy as np
    with wave.open(str(wav)) as wf:
        sr = wf.getframerate()
        return np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768, sr


def level_db(x, sr):
    import numpy as np
    hop = int(sr * HOP)
    n = len(x) // hop
    if n == 0:
        return np.zeros(0)
    return 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1)) + 1e-7)


def quiet_runs(db, floor):
    """[(start seconds, length seconds)] of every stretch under the floor."""
    runs, i, n = [], 0, len(db)
    while i < n:
        if db[i] < floor:
            j = i
            while j < n and db[j] < floor:
                j += 1
            runs.append((round(i * HOP, 2), round((j - i) * HOP, 2)))
            i = j
        else:
            i += 1
    return runs


def squeeze(cuts, pcm, sr, keep_pause=0.14, lead=0.05, tail=0.09, hold=0.6, words=None, breath_db=18, breath_min=0.2):
    """Take every pause and breath out of the cut list [[in, out, beat, scene]] (2026-11-22, Ollie: "remove any breaths and pauses so it
    flows together... fast pace"). Two passes per cut:
    1. silence (QUIET_DB under the speaking level) longer than keep_pause is cut down to tail + lead;
    2. a breath: a quieter stretch (breath_db under the speaking level) of at least breath_min s with no recognised word in it.
    The last cut keeps a short hold."""
    import numpy as np
    joined = np.concatenate([pcm[int(a * sr): int(b * sr)] for a, b, *_ in cuts])
    lv = level_db(joined, sr)
    floor = float(np.percentile(lv, 95)) - QUIET_DB
    bfloor = float(np.percentile(lv, 95)) - breath_db
    mids = sorted(w["start"] for w in (words or []) if w.get("text", w.get("word", "")).strip())   # starts: the recogniser stretches word ends over the pause after
    def wordless(s, e):
        if words is None:
            return False
        import bisect
        i = bisect.bisect_left(mids, s + 0.03)
        return i >= len(mids) or mids[i] > e - 0.06
    out = []
    for k, (a, b, beat, si) in enumerate(cuts):
        db = level_db(pcm[int(a * sr): int(b * sr)], sr)
        gaps = [(a + rs, a + rs + rd, rd > keep_pause) for rs, rd in quiet_runs(db, floor)]
        if words is not None:
            br = quiet_runs(db, bfloor)
            gaps += [(a + rs, a + rs + rd, True) for rs, rd in br if rd >= breath_min and wordless(a + rs, a + rs + rd)]
            # the head and tail of a cut: a breath before the first word or after the last is cut back. 2026-12-04: only when no
            # recognised word STARTS inside it (word ends are stretched, starts are not): reel 92 lost a softly spoken "Second,"
            gaps += [(a + rs, a + rs + rd, True) for rs, rd in br if (rs <= 0.021 or a + rs + rd >= b - 0.045) and wordless(a + rs, a + rs + rd)]
        gaps.sort()
        pieces, start, end = [], a, b
        for s, e, cut in gaps:
            if s < start:                                    # already inside a cut gap
                s = start
                if e <= s:
                    continue
            if s - a <= 0.021:                               # silence at the head of the cut
                start = max(start, e - lead)
            elif e >= b - 0.045:                             # silence at the tail
                end = min(end, s + (hold if k == len(cuts) - 1 else tail))
            elif cut and e - s > keep_pause:                 # a pause or breath in the middle
                if s + tail > start + 0.05:
                    pieces.append([start, s + tail])
                start = max(start, e - lead)
        pieces.append([start, end])
        out += [[round(p[0], 2), round(p[1], 2), beat, si] for p in pieces if p[1] - p[0] >= 0.18]
    return out


def caption_lines_risk(edl):
    """Word triples that would wrap to three lines on one caption page (so leave the lane). Empty when pages hold under three words."""
    import re
    if edl["captions"].get("maxWordsPerPage", 3) < 3:
        return []
    ov = edl["captions"].get("overrides", {})
    keep = [(s["in"], s["out"]) for s in edl["aroll"]]
    shown = [ov.get(w["id"], {}).get("text", w["text"]) for w in edl["words"]
             if any(a <= w["start"] < b for a, b in keep) and not ov.get(w["id"], {}).get("hidden")]
    cl = [len(re.sub(r"[^\w']", "", x)) for x in shown]
    return [" ".join(shown[i:i + 3]) for i in range(len(cl) - 2)
            if cl[i] + 1 + cl[i + 1] > CAP_LINE_CHARS and cl[i + 1] + 1 + cl[i + 2] > CAP_LINE_CHARS]
