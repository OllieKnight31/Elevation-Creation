#!/usr/bin/env python3
"""clawd_bounds.py NN K [--sections a,b] [--spec-suffix .bak-x] [--out dir]   (run from v5/; 2026-12-11, clawdled1211)

DETERMINISTIC bounds check for Clawd. Every frame of every section of reel NN version vK is run through Remotion with the
BoundsProbe (src/Section.tsx, spec.bounds = true), which logs the UNCLIPPED screen box (getBoundingClientRect, so an
overflow: hidden or clip-path can never hide an overreach) of every element tagged data-clawd: each Clawd sprite (body,
uniform, held prop, emote), his contact shadow, tick badges, carried cards, rides (browser wheels), cables, ropes and the
pixel props he works with. Each box must sit fully inside the CURRENT panel box, taken from the face segment at that frame:
  split  x 48..1032, y 240..830        out  x 48..1032, y 232..1014        full  no Clawd allowed at all
  screen x 35..1045, y 220..1470 (fix1211: face dropped, animation fills the Instagram safe area)
and outside Ollie's Instagram button column (x > 945 below y 1160). Boxes closer than 12 px to an edge are listed as
TIGHT (GRAMMAR rule 18 margin) but do not fail. Exit 1 on any violation.
Renders take the kit render lock (tools/locked.sh); scratch goes to v5/.scratch/bounds_NN unless --out is given.
"""
import json, subprocess, sys
from pathlib import Path

V = Path(__file__).resolve().parents[1]
a = sys.argv[1:]
nn, k = a[0].zfill(2), a[1]
only = a[a.index("--sections") + 1].split(",") if "--sections" in a else None
suffix = a[a.index("--spec-suffix") + 1] if "--spec-suffix" in a else ""
out = Path(a[a.index("--out") + 1]) if "--out" in a else V / ".scratch" / f"bounds_{nn}"
out.mkdir(parents=True, exist_ok=True)
# panel boxes per face mode (kit/core.ts PANELS): split and out x 48..1032 (as before); screen (fix1211) = the whole
# Instagram safe area x 35..1045, y 220..1470, plus the button column (nothing at x > 945 below y 1160)
XB = {"split": (48, 1032), "out": (48, 1032), "screen": (35, 1045)}
BOX = {"split": (240, 830), "out": (232, 1014), "screen": (220, 1470)}
MARGIN = 12
from phone import is_phone   # tools/phone.py: spec.layout == "phone", or meta.json "phone" (prep_phone.py), or a legacy phone reel
PHONE = is_phone(nn)   # 2026-12-12 phone layout (kit/core.ts applyLayout): split panel y 220..600
BOX_PHONE = {**BOX, "split": (220, 600)}

secs = sorted((json.loads(p.read_text()) for p in (V / "reels" / nn / "sections").glob("*/section.json")), key=lambda s: s["t0"])
jobs, specs = [], {}
for s in secs:
    if only and s["id"] not in only: continue
    sp = json.loads((V / "reels" / nn / "sections" / s["id"] / f"v{k}.json{suffix}").read_text())
    sp["t0"], sp["t1"], sp["reel"], sp["look"] = s["t0"], s["t1"], nn, "teal"
    sp["layout"] = "phone" if is_phone(nn, sp) else "default"       # explicit, so the render and this check agree
    p = out / f"v{k}_{s['id']}{suffix.replace('.', '_')}.json"; p.write_text(json.dumps(sp))
    jobs.append({"spec": str(p), "sid": s["id"]}); specs[s["id"]] = (sp, s)
boxes = out / f"boxes_v{k}{suffix.replace('.', '_')}.jsonl"
cfg = out / f"cfg_v{k}.json"; cfg.write_text(json.dumps({"out": str(boxes), "jobs": jobs}))
r = subprocess.run(["bash", str(V / "tools/locked.sh"), "node", "tools/clawd_bounds.mjs", str(cfg)], cwd=V)
if r.returncode: sys.exit("bounds render failed")


def mode(face, t):
    if face in (None, "auto"): return "split"
    for f in face:
        if f["t0"] <= t < f["t1"]: return f["mode"]
    return face[-1]["mode"]


bad, tight, frames, seen = [], [], 0, {}
for line in boxes.read_text().splitlines():
    d = json.loads(line); sid = d["sid"]; sp, s = specs[sid]
    nfr = round(s["t1"] * 30) - round(s["t0"] * 30)
    if d["f"] >= nfr: continue                      # pad frames past the join are trimmed by the assembler
    frames += 1; seen.setdefault(sid, set()).add(d["f"])
    m = mode(sp.get("face"), d["t"] + 1e-4)
    for kind, x0, y0, x1, y1, cid in d["b"]:
        who = f"{sid} f{d['f']} t={d['t']:.3f} {m} {kind}{'/' + cid if cid else ''} [{x0},{y0},{x1},{y1}]"
        if m == "full": bad.append(who + " : Clawd on a full face frame"); continue
        b0, b1 = (BOX_PHONE if sp["layout"] == "phone" else BOX)[m]; X0, X1 = XB[m]
        why = []
        if x0 < X0: why.append(f"left {X0 - x0}px out")
        if x1 > X1: why.append(f"right {x1 - X1}px out")
        if y0 < b0: why.append(f"top {b0 - y0}px out")
        if y1 > b1: why.append(f"bottom {y1 - b1}px out")
        if x1 > 945 and y1 > 1160: why.append("in the Instagram button column")
        if why: bad.append(who + " : " + ", ".join(why))
        elif min(x0 - X0, X1 - x1, y0 - b0, b1 - y1) < MARGIN: tight.append(who + f" : margin {min(x0 - X0, X1 - x1, y0 - b0, b1 - y1)}px")
for sid, (sp, s) in specs.items():
    nfr = round(s["t1"] * 30) - round(s["t0"] * 30)
    got = len(seen.get(sid, ()))
    if got < nfr: bad.append(f"{sid}: only {got} of {nfr} frames were measured")
rep = out / f"report_v{k}{suffix.replace('.', '_')}.txt"
rep.write_text("\n".join(["FAIL " + b for b in bad] + ["TIGHT " + x for x in tight]) + "\n")
print(f"clawd_bounds reel {nn} v{k}{suffix}: {frames} frames, {len(bad)} violations, {len(tight)} tight (< {MARGIN}px) boxes. Report: {rep}")
for b in bad[:25]: print("  FAIL", b)
if len(bad) > 25: print(f"  ... {len(bad) - 25} more in the report")
sys.exit(1 if bad else 0)
