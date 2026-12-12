#!/usr/bin/env python3
"""make_manifest.py NN [--render] [--only SID] [--keep-old] [--recut] [--push] [--hq] [--force] [--sections DIR] [--out DIR]
  --hq: full 1080x1920 best quality renders and current cuts; --force: re-render every variant

Collects reel NN's V5 animation options into brand/anim_variants/NN/manifest.json, the format the Reel Style Studio
"Animations" page reads (style_sync.py push-variants NN uploads it).

Input (written by the per-reel agent):
  v5/reels/NN/sections/<SID>/section.json   {"id": SID, "scene": 2, "t0": 8.39, "t1": 12.93, "line": "...", "explains": "..."}
                                            t0/t1 = OUTPUT seconds of the final cut (line defaults to the words spoken there,
                                            scene to the scene that contains t0)
  v5/reels/NN/sections/<SID>/v1.json .. v5.json   section specs (render template input) with "name" and "description";
                                            t0/t1/reel may be left out, they come from section.json
Output:
  brand/anim_variants/NN/<SID>/current.mp4 + current.jpg   the same time range cut from the existing reel (draft or delivered,
                                            see public/reels/NN/meta.json "current"), 540x960
  brand/anim_variants/NN/<SID>/vK.mp4 + vK.jpg            rendered with --render (missing or older than their spec), else must exist
  brand/anim_variants/NN/manifest.json      {reel, sections:[{id, scene, t0, t1, line, explains, current{clip,poster}, variants[...]}]}
An existing manifest that this tool did not write is kept as manifest.json.bak-<time>; --keep-old also carries its
sections (ids not rebuilt here) into the new one. --push runs style_sync.py push-variants NN at the end.
"""
import json
import subprocess
import sys
import time
from pathlib import Path

V = Path(__file__).resolve().parents[1]
B = V.parent
LIMIT = 4_300_000


def sh(cmd):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"failed: {' '.join(map(str, cmd))[:300]}\n{r.stderr[-1500:]}")
    return r.stdout


def cut_current(meta, t0, t1, out, hq=False):
    src = meta["current"]["path"]; off = meta["current"].get("offset") or 0.0
    a = max(0.0, t0 + off)
    sz, crf, pre = ("1080:1920", "17", "slow") if hq else ("540:960", "24", "fast")
    sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", src, "-t", f"{t1 - t0:.3f}", "-vf", f"scale={sz}:flags=lanczos,setsar=1",
        "-c:v", "libx264", "-crf", crf, "-preset", pre, "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out])
    if out.stat().st_size > LIMIT:
        sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", src, "-t", f"{t1 - t0:.3f}", "-vf", f"scale={sz},setsar=1",
            "-c:v", "libx264", "-crf", "26" if hq else "30", "-preset", "fast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", out])
    sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{a + (t1 - t0) / 2:.3f}", "-i", src, "-frames:v", "1", "-vf", f"scale={sz}", "-q:v", "2" if hq else "4", out.with_suffix(".jpg")])


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    nn = a[0].zfill(2)
    only = a[a.index("--only") + 1] if "--only" in a else None
    rd = V / f"public/reels/{nn}"
    meta = json.loads((rd / "meta.json").read_text())
    words = json.loads((rd / "words.json").read_text())
    scenes = json.loads((rd / "scenes.json").read_text())
    sd = Path(a[a.index("--sections") + 1]) if "--sections" in a else V / f"reels/{nn}/sections"
    od = Path(a[a.index("--out") + 1]) if "--out" in a else B / f"brand/anim_variants/{nn}"   # --out: test elsewhere
    od.mkdir(parents=True, exist_ok=True)
    mf = od / "manifest.json"
    old = json.loads(mf.read_text()) if mf.exists() else None
    if old and old.get("generator") != "v5/make_manifest.py":
        bak = od / f"manifest.json.bak-{time.strftime('%m%d%H%M')}"
        bak.write_text(json.dumps(old, indent=1)); print(f"kept the old manifest as {bak.name}")
    sections = []
    for sec_dir in sorted(p for p in sd.glob("*") if (p / "section.json").exists()) if sd.exists() else []:
        sec = json.loads((sec_dir / "section.json").read_text())
        sid = sec.get("id") or sec_dir.name
        t0, t1 = float(sec["t0"]), float(sec["t1"])
        scene = sec.get("scene") or next((s["scene"] for s in scenes if s["t0"] <= t0 < s["t1"]), 0)
        line = sec.get("line") or " ".join(w["w"] for w in words if t0 - 0.05 <= w["s"] < t1)
        out = od / sid; out.mkdir(exist_ok=True)
        if not only or only == sid:
            cur = out / "current.mp4"
            if not (meta.get("current") or {}).get("path"):
                pass   # no earlier reel to compare against (a first edit): the manifest still names current.mp4, the file is simply absent
            elif not cur.exists() or "--recut" in a:
                cut_current(meta, t0, t1, cur, "--hq" in a)
        specs = sorted(sec_dir.glob("v[0-9]*.json"), key=lambda p: int(p.stem[1:]) if p.stem[1:].isdigit() else 99)[:5]
        todo = []
        variants = []
        for sp in specs:
            s = json.loads(sp.read_text())
            vid = sp.stem
            clip = out / f"{vid}.mp4"
            if "--render" in a and (not only or only == sid) and (not clip.exists() or clip.stat().st_mtime < sp.stat().st_mtime or "--force" in a):
                todo.append((sp, clip))
            variants.append({"id": vid, "name": s.get("name", vid), "description": s.get("description", ""),
                             "clip": f"{sid}/{vid}.mp4", "poster": f"{sid}/{vid}.jpg"})
        if todo:
            pairs = [f"{p}:{c}" for p, c in todo]
            r = subprocess.run([sys.executable, str(V / "tools/render_section.py"), nn, "--many", *pairs] + (["--hq"] if "--hq" in a else []))
            if r.returncode:
                print(f"  render failed for {sid}")
        for v in variants:
            if not (od / v["clip"]).exists():
                print(f"  missing clip {v['clip']} (run with --render)")
        sections.append({"id": sid, "scene": scene, "t0": round(t0, 2), "t1": round(t1, 2), "line": line, "explains": sec.get("explains", ""),
                         "current": {"clip": f"{sid}/current.mp4", "poster": f"{sid}/current.jpg"}, "variants": variants})
    if "--keep-old" in a and old:
        have = {s["id"] for s in sections}
        sections += [s for s in old.get("sections", []) if s["id"] not in have]
    sections.sort(key=lambda s: s["t0"])
    m = {"reel": nn, "generator": "v5/make_manifest.py", "time_base": "t0/t1 are output seconds of the final cut",
         "built_at": time.strftime("%Y-%m-%dT%H:%M:%S"), "sections": sections}
    mf.write_text(json.dumps(m, indent=1))
    print(f"wrote {mf}: {len(sections)} sections, {sum(len(s['variants']) for s in sections)} variants")
    if "--push" in a:
        if not (B / "style_sync.py").exists(): sys.exit("--push needs style_sync.py (an uploader to a private review site), which is not part of this kit. The manifest and clips are in the output folder.")
        subprocess.run([sys.executable, str(B / "style_sync.py"), "push-variants", nn] + (["--dir", str(od)] if "--out" in a else []), cwd=B)


if __name__ == "__main__":
    main()
