#!/usr/bin/env python3
"""icon_align_check.py NN K [--sections a,b] [--per-set 3] [--tol 2] [--out dir] [--no-render]   (run from v5/; fix1211)

Proves every icon tile in reel NN version vK is formatted right. Works for any reel whose components draw tiles with
custom/_shared/icon.tsx (IconTile / SvgIconTile tag data-icontile="<set>" on the plate and data-icon on the glyph).

Pass 1, DOM, EVERY frame (src/Section.tsx IconProbe): the screen box of every visible tile plate.
  SIZE     in every frame, all tiles of one set at rest have the same size (max spread <= 0.6 px).
  GRID     tiles of one set that share a row (same centre y within 1 px) are equally spaced (gap spread <= 1 px).
  At rest = opacity >= 0.95, size within 1 px of the set's modal size in that section, and the same size in the frames
  before and after (pops, scale-ins, squash and 30% silhouettes are animation, not layout; the report counts them).
  2026-12-11 (fix1211, hf_): a tile whose centre moves more than 0.3 px against the frame before or after is MOVING (a
  Clawd mid-hop or mid-jump carries his badge with him) and is not at rest. Only at-rest tiles must align, so in a frame
  where any tile of a set is moving, that set's GRID check is skipped for the frame (the moving tile would otherwise leave
  a hole in its row); SIZE is still checked on the at-rest tiles. Idle breathing moves a badge well under 0.3 px a frame.
Pass 2, PIXELS, at-rest stills at full scale (1080 x 1920): each chosen frame is rendered twice, normally and with every
  glyph hidden (spec.hideIcons). Inside each tile rect the glyph is |normal - hidden| > 30 (sum of RGB); its bounding box
  centre is compared with the tile centre.
  CENTRE   |dx| and |dy| <= tol (default 2 px).
  WEIGHT   glyph long side / tile side is listed per set so mismatched visual weight shows up.
Frames for pass 2: per section and set, up to --per-set at-rest frames spread across the time the set is on screen.
Renders take the kit render lock (tools/locked.sh), so do NOT wrap this script in locked.sh. Scratch: v5/.scratch/icons_NN unless --out.
Exit 1 on any failure. Report: <out>/icon_report_vK.txt and icon_report_vK.json.
"""
import json, subprocess, sys
from collections import defaultdict
from pathlib import Path
import numpy as np
from PIL import Image

V = Path(__file__).resolve().parents[1]
a = sys.argv[1:]
nn, k = a[0].zfill(2), a[1]
opt = lambda key, d=None: a[a.index(key) + 1] if key in a else d
only = opt("--sections").split(",") if "--sections" in a else None
PER = int(opt("--per-set", 3)); TOL = float(opt("--tol", 2))
out = Path(opt("--out", str(V / ".scratch" / f"icons_{nn}")))
out.mkdir(parents=True, exist_ok=True)
LOCK = V / "tools/locked.sh"

secs = sorted((json.loads(p.read_text()) for p in (V / "reels" / nn / "sections").glob("*/section.json")), key=lambda s: s["t0"])
jobs = []
for s in secs:
    if only and s["id"] not in only: continue
    sp = json.loads((V / "reels" / nn / "sections" / s["id"] / f"v{k}.json").read_text())
    sp["t0"], sp["t1"], sp["reel"], sp["look"] = s["t0"], s["t1"], nn, {"1": "teal", "2": "ember", "3": "rust", "4": "night", "5": "graphite"}.get(k, "teal")
    p = out / f"spec_v{k}_{s['id']}.json"; p.write_text(json.dumps(sp))
    jobs.append({"spec": str(p), "sid": s["id"], "nfr": round(s["t1"] * 30) - round(s["t0"] * 30)})


def node(cfg):
    c = out / f"cfg_{cfg['mode']}.json"; c.write_text(json.dumps(cfg))
    r = subprocess.run(["bash", str(LOCK), "node", "tools/icon_probe.mjs", str(c)], cwd=V)
    if r.returncode: sys.exit(f"icon {cfg['mode']} render failed")


if "--no-render" not in a:
    node({"mode": "probe", "out": str(out), "concurrency": 1, "jobs": [{"spec": j["spec"], "sid": j["sid"]} for j in jobs]})

fails, notes, rep = [], [], {"sections": {}}
pick = {}
for j in jobs:
    sid = j["sid"]
    rows = [json.loads(l) for l in (out / f"tiles_{sid}.jsonl").read_text().splitlines() if l.strip()]
    rows = [r for r in rows if r["f"] < j["nfr"]]
    sizes = defaultdict(list)
    for r in rows:
        for set_, x, y, w, h, op, gx, gy in r["b"]:
            if op >= 0.95: sizes[set_].append(round(max(w, h) * 2) / 2)
    modal = {s: max(set(v), key=v.count) for s, v in sizes.items()}
    rest_frames = defaultdict(list); excl = defaultdict(int); size_bad = 0; grid_bad = 0; nchk = 0
    byf = {r["f"]: r for r in rows}
    def steady(f, set_, x, y, w, h):
        # the same tile (same set, centre within 40 px) has the same size in the frames before and after: not animating
        for g in (f - 1, f + 1):
            if g not in byf: continue
            if not any(s2 == set_ and abs(w2 - w) < 0.05 and abs(h2 - h) < 0.05 and abs(x2 + w2 / 2 - x - w / 2) < 40 and abs(y2 + h2 / 2 - y - h / 2) < 40
                       for s2, x2, y2, w2, h2, *_ in byf[g]["b"]): return False
        return True
    def moving(f, set_, x, y, w, h):
        # the same tile (same set, same size, centre within 40 px) in the frame before or after has its centre > 0.3 px away
        for g in (f - 1, f + 1):
            if g not in byf: continue
            near = [(x2 + w2 / 2, y2 + h2 / 2) for s2, x2, y2, w2, h2, *_ in byf[g]["b"]
                    if s2 == set_ and abs(w2 - w) < 0.05 and abs(x2 + w2 / 2 - x - w / 2) < 40 and abs(y2 + h2 / 2 - y - h / 2) < 40]
            if near and min(np.hypot(cx - x - w / 2, cy - y - h / 2) for cx, cy in near) > 0.3: return True
        return False
    for r in rows:
        by = defaultdict(list); mov = set()
        for set_, x, y, w, h, op, gx, gy in r["b"]:
            if op < 0.95 or abs(max(w, h) - modal.get(set_, -9)) > 1.0 or not steady(r["f"], set_, x, y, w, h): excl[set_] += 1; continue
            if moving(r["f"], set_, x, y, w, h): excl[set_] += 1; mov.add(set_); continue
            by[set_].append((x, y, w, h))
        for set_, ts in by.items():
            nchk += 1
            ws = [t[2] for t in ts] + [t[3] for t in ts]
            if max(ws) - min(ws) > 0.6:
                size_bad += 1; fails.append(f"SIZE {sid} f{r['f']} set {set_}: tile sizes {sorted(set(round(v, 1) for v in ws))}")
            rowsy = defaultdict(list)
            for x, y, w, h in ts:
                if set_ not in mov: rowsy[round((y + h / 2) / 2)].append(x + w / 2)
            for cy, xs in rowsy.items():
                xs = sorted(xs)
                if len(xs) >= 3:
                    gaps = np.diff(xs)
                    if gaps.max() - gaps.min() > 1.0:
                        grid_bad += 1; fails.append(f"GRID {sid} f{r['f']} set {set_}: centre gaps {[round(g, 1) for g in gaps]}")
            rest_frames[set_].append(r["f"])
    chosen = set()
    for set_, fs in rest_frames.items():
        fs = sorted(set(fs))
        for i in np.linspace(0, len(fs) - 1, min(PER, len(fs))).round().astype(int): chosen.add(int(fs[i]))
    pick[sid] = sorted(chosen)
    rep["sections"][sid] = {"frames_probed": len(rows), "set_checks": nchk, "size_fail": size_bad, "grid_fail": grid_bad,
                            "modal_size": modal, "excluded_animating_tiles": dict(excl), "still_frames": pick[sid]}

still_jobs = [{"spec": j["spec"], "sid": j["sid"], "frames": pick[j["sid"]]} for j in jobs if pick.get(j["sid"])]
if "--no-render" not in a:
    sl = out / "still_tiles.jsonl"
    if sl.exists(): sl.unlink()
    if still_jobs: node({"mode": "stills", "out": str(out), "scale": 1, "jobs": still_jobs})

meas = []
# tile boxes for each still come from the DOM probe of that same frame (layout is a pure function of the frame)
probe = {}
for j in jobs:
    for l in (out / f"tiles_{j['sid']}.jsonl").read_text().splitlines():
        if l.strip(): r = json.loads(l); probe[(j["sid"], r["f"])] = r
for sid, fs in pick.items():
  for f in fs:
    d = probe[(sid, f)]
    if not (out / f"{sid}_f{f:04d}.png").exists(): notes.append(f"MISSING still {sid} f{f}"); continue
    A = np.asarray(Image.open(out / f"{sid}_f{f:04d}.png").convert("RGB")).astype(np.int32)
    B = np.asarray(Image.open(out / f"{sid}_f{f:04d}_noicon.png").convert("RGB")).astype(np.int32)
    diff = np.abs(A - B).sum(-1) > 30
    for set_, x, y, w, h, op, gx, gy in d["b"]:
        if op < 0.95 or abs(max(w, h) - rep["sections"][sid]["modal_size"].get(set_, -9)) > 1.0: continue
        x0, y0, x1, y1 = int(np.floor(x)), int(np.floor(y)), int(np.ceil(x + w)), int(np.ceil(y + h))
        x0, y0, x1, y1 = max(0, x0), max(0, y0), min(1080, x1), min(1920, y1)
        m = diff[y0:y1, x0:x1]
        if not m.any(): notes.append(f"NOGLYPH {sid} f{f} set {set_} at {x:.0f},{y:.0f} (glyph identical to the plate?)"); continue
        ys, xs = np.where(m)
        bx0, bx1, by0, by1 = xs.min() + x0, xs.max() + 1 + x0, ys.min() + y0, ys.max() + 1 + y0
        dx = (bx0 + bx1) / 2 - (x + w / 2); dy = (by0 + by1) / 2 - (y + h / 2)
        wt = max(bx1 - bx0, by1 - by0) / max(w, h)
        meas.append({"sid": sid, "f": f, "set": set_, "tile": [round(x, 1), round(y, 1), round(w, 1), round(h, 1)], "dx": round(float(dx), 2), "dy": round(float(dy), 2), "weight": round(float(wt), 3)})
        if abs(dx) > TOL or abs(dy) > TOL: fails.append(f"CENTRE {sid} f{f} set {set_} tile {w:.1f}x{h:.1f} at {x:.0f},{y:.0f}: glyph centre off by dx {dx:+.2f} dy {dy:+.2f} px")

rep["stills"] = meas
lines = []
for sid, r in rep["sections"].items():
    lines.append(f"{sid}: {r['frames_probed']} frames probed, {r['set_checks']} set checks, size fails {r['size_fail']}, grid fails {r['grid_fail']}, "
                 f"sets {r['modal_size']}, stills {r['still_frames']}")
bys = defaultdict(list)
for m in meas: bys[m["set"]].append(m)
for s, ms in sorted(bys.items()):
    dxs = [abs(m["dx"]) for m in ms]; dys = [abs(m["dy"]) for m in ms]; wts = [m["weight"] for m in ms]
    lines.append(f"set {s:10s}: {len(ms)} tiles measured, max |dx| {max(dxs):.2f} px, max |dy| {max(dys):.2f} px, glyph weight {min(wts):.2f} to {max(wts):.2f}")
lines += ["FAIL " + f for f in fails] + ["NOTE " + n for n in notes]
txt = f"icon_align_check reel {nn} v{k}: {len(meas)} tiles measured on {sum(len(v) for v in pick.values())} stills, {len(fails)} failures\n" + "\n".join(lines) + "\n"
(out / f"icon_report_v{k}.txt").write_text(txt); (out / f"icon_report_v{k}.json").write_text(json.dumps(rep, indent=1))
print(txt[:6000])
sys.exit(1 if fails else 0)
