#!/usr/bin/env python3
"""retime.py NN [--dry]: move every time-valued field of v5/reels/NN/sections/*/section.json and v1..v5.json onto a new cut.

Input: v5/reels/NN/timemap.json = [[old_t, new_t], ...] anchor pairs (one per surviving word, old words.json start to new
words.json start, plus [0, 0] and [old_end, new_end]), written by the cut stage. Times are mapped by piecewise-linear
interpolation on those anchors, so anything that sat on a word stays on that word and anything inside removed dead air is
squeezed with it.

Source: v5/reels/NN/sections.bak-cut1209 when it exists (the pre-cut specs), else the live sections folder (it is backed up
to sections.bak-cut1209 first). Reading from the backup makes the script safe to re-run: it never maps a time twice.

Which numbers are times (all in reel seconds):
  keys          at, until, t0, t1, t, time, tick, show, end (not inside an image sequence), and any key ending in At or Until
                (punchAt, dimAt, underlineAt, subAt, logoAt, showAt, enterAt, posterAt, markAt, blurUntil, ...)
  arrays        cues / sfx [[t, name, vol]], captions list [[t, text]], captions gaps [[t0, t1]], cam [[t, ...]],
                fill [[t, value]], fills [t, ...]
  never         dur and other durations, x/y/size and other geometry, seq start/end (frame numbers), punch "to" (scale),
                counter from/to
Section t0/t1: the section's first word (old words.json.bak-cut1209) is mapped and the edge goes on the start of the cut
piece (meta.json segments) that holds it (sections begin on a sentence and every sentence starts a piece); failing that, the
nearest new word start within 0.25 s, else the mapped value, so the sections tile
0..new end with no gap or overlap; any other value equal to an old section edge (face segments, captions) follows that edge exactly.
After mapping, an item time more than 0.05 s outside its section is clamped into it and listed.
"""
import bisect
import json
import re
import shutil
import sys
from pathlib import Path

V = Path(__file__).resolve().parents[1]
TIME_KEYS = {"at", "until", "t0", "t1", "t", "time", "tick", "show"}
FIRST_OF_ROW = {"cues", "sfx", "cam", "fill"}
UNSURE = []


def load_map(nn):
    pairs = json.loads((V / f"reels/{nn}/timemap.json").read_text())
    pairs = sorted(pairs)
    xs, ys = [], []
    for o, n in pairs:                       # keep it strictly increasing on both axes
        if xs and (o <= xs[-1] or n < ys[-1]):
            continue
        xs.append(o); ys.append(n)
    return xs, ys


def interp(xs, ys, t):
    if t <= xs[0]:
        return ys[0] + (t - xs[0])
    if t >= xs[-1]:
        return ys[-1] + (t - xs[-1])
    i = bisect.bisect_right(xs, t) - 1
    x0, x1, y0, y1 = xs[i], xs[i + 1], ys[i], ys[i + 1]
    return y0 + (y1 - y0) * (t - x0) / (x1 - x0)


def is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


class Mapper:
    def __init__(self, xs, ys, edges_old, edges_new, dur_old):
        self.xs, self.ys, self.eo, self.en, self.dur_old = xs, ys, edges_old, edges_new, dur_old
        self.count = 0

    def m(self, t):
        if not is_num(t) or t < -0.01 or t > self.dur_old + 0.05:
            return t
        self.count += 1
        for a, b in zip(self.eo, self.en):    # a value on an old section edge follows the edge exactly
            if abs(t - a) <= 0.011:
                return b
        return round(interp(self.xs, self.ys, t), 3)

    def walk(self, o, path, f):
        if isinstance(o, dict):
            seq = "n" in o and "speed" in o            # image sequence: start/end are frame numbers
            for k, v in list(o.items()):
                p = path + [k]
                if is_num(v):
                    if k in TIME_KEYS or re.search(r"(At|Until)$", k) or (k == "end" and not seq):
                        o[k] = self.m(v)
                    elif k == "start" and not seq:
                        UNSURE.append(f"{f}: {'/'.join(map(str, p))} = {v} (left as is)")
                elif isinstance(v, list) and v and k in FIRST_OF_ROW and all(isinstance(r, list) for r in v):
                    for r in v:
                        if r and is_num(r[0]):
                            r[0] = self.m(r[0])
                elif isinstance(v, list) and k == "fills":
                    o[k] = [self.m(x) if is_num(x) else x for x in v]
                elif isinstance(v, list) and k == "list" and path and path[-1] == "captions":
                    for r in v:
                        if isinstance(r, list) and r and is_num(r[0]):
                            r[0] = self.m(r[0])
                elif isinstance(v, list) and k == "gaps":
                    for r in v:
                        if isinstance(r, list):
                            for i, x in enumerate(r):
                                r[i] = self.m(x)
                elif isinstance(v, list) and v and all(isinstance(r, list) for r in v) and k not in ("origin",):
                    UNSURE.append(f"{f}: {'/'.join(map(str, p))} list of rows not mapped: {json.dumps(v)[:80]}")
                    self.walk(v, p, f)
                else:
                    self.walk(v, p, f)
        elif isinstance(o, list):
            for i, v in enumerate(o):
                self.walk(v, path + [i], f)


def clamp_items(o, t0, t1, f, fixes, path=()):
    """item 'at'/'until'/'end' more than 0.05 s outside [t0, t1] is clamped"""
    if isinstance(o, dict):
        for k in [x for x in o if x in ("at", "until", "end", "tick", "show", "t0", "t1") or re.search(r"(At|Until)$", x)]:
            v = o.get(k)
            if is_num(v) and not ("n" in o and "speed" in o and k == "end"):
                if v < t0 - 0.05 or v > t1 + 0.05:
                    nv = round(min(max(v, t0), t1), 3)
                    fixes.append(f"{f}: {'/'.join(map(str, path + (k,)))} {v} -> {nv} (section {t0}..{t1})")
                    o[k] = nv
        for k, v in o.items():
            if k in ("cues", "sfx", "cam", "fill", "list") and isinstance(v, list):
                for r in v:
                    if isinstance(r, list) and r and is_num(r[0]) and (r[0] < t0 - 0.05 or r[0] > t1 + 0.05):
                        nv = round(min(max(r[0], t0), t1), 3)
                        fixes.append(f"{f}: {'/'.join(map(str, path + (k,)))} row {r[0]} -> {nv}")
                        r[0] = nv
            elif k == "gaps" and isinstance(v, list):
                for r in v:
                    for i, x in enumerate(r if isinstance(r, list) else []):
                        if is_num(x) and (x < t0 - 0.05 or x > t1 + 0.05):
                            nv = round(min(max(x, t0), t1), 3)
                            fixes.append(f"{f}: {'/'.join(map(str, path + (k,)))} gap {x} -> {nv}"); r[i] = nv
            elif k == "fills" and isinstance(v, list):
                for i, x in enumerate(v):
                    if is_num(x) and (x < t0 - 0.05 or x > t1 + 0.05):
                        nv = round(min(max(x, t0), t1), 3)
                        fixes.append(f"{f}: {'/'.join(map(str, path + (k,)))} fill {x} -> {nv}"); v[i] = nv
            elif isinstance(v, (dict, list)):
                clamp_items(v, t0, t1, f, fixes, path + (k,))
    elif isinstance(o, list):
        for i, v in enumerate(o):
            clamp_items(v, t0, t1, f, fixes, path + (i,))


SHORT = []


def short_windows(o, f, path=()):
    """after mapping: windows (at..until/end, t0..t1, out.at) under 0.1 s that were longer before"""
    if isinstance(o, dict):
        for a, b in (("at", "until"), ("at", "end"), ("t0", "t1"), ("show", "tick")):
            if is_num(o.get(a)) and is_num(o.get(b)) and not ("n" in o and "speed" in o) and 0 <= o[b] - o[a] < 0.1:
                SHORT.append(f"{f}: {'/'.join(map(str, path))} {a}..{b} = {o[a]}..{o[b]}")
        if isinstance(o.get("out"), dict) and is_num(o["out"].get("at")) and is_num(o.get("at")) and o["out"]["at"] - o["at"] < 0.1:
            SHORT.append(f"{f}: {'/'.join(map(str, path))} at..out.at = {o['at']}..{o['out']['at']}")
        for k, v in o.items():
            short_windows(v, f, path + (k,))
    elif isinstance(o, list):
        for i, v in enumerate(o):
            short_windows(v, f, path + (i,))


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    nn = args[0].zfill(2)
    dry = "--dry" in args
    live = V / f"reels/{nn}/sections"
    bak = V / f"reels/{nn}/sections.bak-cut1209"
    if not bak.exists():
        shutil.copytree(live, bak)
        print(f"backed up {live} -> {bak}")
    xs, ys = load_map(nn)
    words = json.loads((V / f"public/reels/{nn}/words.json").read_text())
    ob = V / f"public/reels/{nn}/words.json.bak-cut1209"
    old_words = json.loads(ob.read_text()) if ob.exists() else []
    starts = [w["s"] for w in words]
    meta = json.loads((V / f"public/reels/{nn}/meta.json").read_text())
    new_end = meta["duration"]
    joins, o = [], 0.0
    for a, b in meta["segments"]:
        joins.append(round(o, 3)); o += b - a
    old_end = xs[-1]

    secs = {}
    for d in sorted(bak.iterdir()):
        if d.is_dir() and (d / "section.json").exists():
            secs[d.name] = json.loads((d / "section.json").read_text())
    order = sorted(secs, key=lambda k: secs[k]["t0"])
    edges_old = sorted({round(secs[k]["t0"], 3) for k in order} | {round(secs[k]["t1"], 3) for k in order})
    edges_new = []
    for e in edges_old:
        if e <= 0.001:
            edges_new.append(0.0); continue
        if abs(e - old_end) < 0.05:
            edges_new.append(round(new_end, 3)); continue
        t = interp(xs, ys, e)
        # the section's first word (old words.json), mapped; the edge goes on the start of the cut piece holding that word
        ow = next((w for w in old_words if w["s"] >= e - 0.05), None)
        tw = interp(xs, ys, ow["s"]) if ow else t
        pj = max([j for j in joins if j <= tw + 0.05], default=None)
        near = min(starts, key=lambda s: abs(s - t))
        if pj is not None and tw - pj <= 0.6:
            edges_new.append(round(pj, 3))
        else:
            edges_new.append(round(near if abs(near - t) <= 0.25 else t, 3))
    print("section edges:", " ".join(f"{a}->{b}" for a, b in zip(edges_old, edges_new)))

    mp = Mapper(xs, ys, edges_old, edges_new, old_end)
    fixes = []
    for k in order:
        src = bak / k
        for f in sorted(src.glob("*.json")):
            o = json.loads(f.read_text())
            mp.walk(o, [], f"{k}/{f.name}")
            if f.name == "section.json":
                pass
            else:
                s = secs[k]
                t0 = edges_new[edges_old.index(round(s["t0"], 3))]
                t1 = edges_new[edges_old.index(round(s["t1"], 3))]
                for key in ("items", "captions", "face", "sfx"):
                    if key in o and not isinstance(o[key], str):
                        clamp_items(o[key] if key != "sfx" else {"sfx": o[key]}, t0, t1, f"{k}/{f.name}", fixes, (key,))
                if "posterAt" in o and not (t0 <= o["posterAt"] <= t1):
                    nv = round(min(max(o["posterAt"], t0), t1 - 0.05), 3)
                    fixes.append(f"{k}/{f.name}: posterAt {o['posterAt']} -> {nv}"); o["posterAt"] = nv
            short_windows(o, f"{k}/{f.name}")
            if not dry:
                (live / k / f.name).write_text(json.dumps(o, indent=1, ensure_ascii=False) + "\n")
    print(f"mapped {mp.count} time values in {len(order)} sections")

    # ---- checks ----
    ok = True
    prev = None                               # first section may start after a locked opening (reel 92: 12.93)
    for k in order:
        s = json.loads(((bak if dry else live) / k / "section.json").read_text())
        if dry:
            s["t0"] = edges_new[edges_old.index(round(s["t0"], 3))]; s["t1"] = edges_new[edges_old.index(round(s["t1"], 3))]
        if not s["t0"] < s["t1"]:
            print(f"BAD {k}: t0 {s['t0']} >= t1 {s['t1']}"); ok = False
        if prev is None:
            prev = s["t0"]
        if abs(s["t0"] - prev) > 0.001:
            print(f"BAD {k}: starts at {s['t0']}, previous ends at {prev}"); ok = False
        prev = s["t1"]
        print(f"  {k:16s} {s['t0']:6.2f} {s['t1']:6.2f}")
    if abs(prev - new_end) > 0.01:
        print(f"BAD: sections end at {prev}, reel is {new_end}"); ok = False
    print(f"clamped {len(fixes)} item times:")
    for x in fixes:
        print("  " + x)
    if SHORT:
        print(f"windows now under 0.1 s (squeezed by removed audio, {len(SHORT)}; for the animation stage):")
        for x in SHORT:
            print("  " + x)
    if UNSURE:
        print("left for a human (not mapped):")
        for x in UNSURE:
            print("  " + x)
    print("OK" if ok else "FAILED")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
