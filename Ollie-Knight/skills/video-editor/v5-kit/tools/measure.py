#!/usr/bin/env python3
"""measure.py clip.mp4 [clip2.mp4 ...] [--t0 S] [--t1 S] [--panel 0.47]

Top-panel change rate (the density measure behind V5). Reads frames at 270x480 grey, 30 fps, and looks at the top
`panel` share of the frame (default 0 to 47%, the graphics panel of the split layout).

  visible change  % of frames whose mean abs diff to the previous frame is > 3 (out of 255)
  near still      % of frames with diff < 1
  events/s (>3)   how often a new visible change STARTS per second (the "something new every 0.5 to 2 s" number)

V5 targets for a section (the approved sample scored 1.70 events/s, 25% visible change, 49% near still; the old draft 0.54,
5%, 84%):  events/s (>3) >= 1.2  and  near still <= 60%.  PASS/FAIL is printed per clip.
"""
import subprocess
import sys

import numpy as np


def frames(p, t0=None, t1=None):
    cmd = ["ffmpeg", "-v", "error"] + (["-ss", str(t0)] if t0 else []) + ["-i", p] + (["-t", str(t1 - (t0 or 0))] if t1 else [])
    cmd += ["-vf", "scale=270:480,format=gray", "-r", "30", "-f", "rawvideo", "-"]
    r = subprocess.run(cmd, capture_output=True).stdout
    return np.frombuffer(r, np.uint8).reshape(-1, 480, 270).astype(np.float32)


def measure(p, t0=None, t1=None, panel=0.47):
    a = frames(p, t0, t1)[:, : int(480 * panel), :]
    d = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2)); dur = len(a) / 30
    ev = lambda th: int(np.sum((d > th)[1:] & ~(d > th)[:-1]) + (d[0] > th)) / dur
    m = {"frames": len(a), "visible_change_pct": round(float(np.mean(d > 3)) * 100, 1), "big_change_pct": round(float(np.mean(d > 6)) * 100, 1),
         "near_still_pct": round(float(np.mean(d < 1)) * 100, 1), "events_per_s": round(ev(3), 2), "events_per_s_big": round(ev(6), 2),
         "mean_diff": round(float(d.mean()), 2)}
    m["pass"] = m["events_per_s"] >= 1.2 and m["near_still_pct"] <= 60
    return m


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    g = lambda k: float(a[a.index(k) + 1]) if k in a else None
    skip = {a.index(k) + 1 for k in ("--t0", "--t1", "--panel") if k in a}
    clips = [x for i, x in enumerate(a) if not x.startswith("--") and i not in skip]
    for c in clips:
        m = measure(c, g("--t0"), g("--t1"), g("--panel") or 0.47)
        print(f"{'PASS' if m['pass'] else 'FAIL'} {c}: events/s {m['events_per_s']} (big {m['events_per_s_big']}), visible change {m['visible_change_pct']}%, "
              f"near still {m['near_still_pct']}%, mean diff {m['mean_diff']}, frames {m['frames']}")
