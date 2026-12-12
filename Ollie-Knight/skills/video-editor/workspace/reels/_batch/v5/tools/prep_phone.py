#!/usr/bin/env python3
"""prep_phone.py NN [--force] [--head 300]   (2026-12-12)

For reels shot on a phone in 9:16 (adopted takes, takes.json "orig" + "a", speed 1.14). The stock prep.py cuts the face from
the 2304x1296 reframed copy where he is only 0.675 size. This builds the face plate from the ORIGINAL 1080x1920 file instead so
he can fill far more of the frame (Ollie, 2026-12-12: "utilising my face and where I'm positioned ... so I fill up more of
the screen").

  1. runs prep.py NN --skip-matte when voice/words/scenes/meta are missing (those stay exactly as stock)
  2. original file -> 1.14x, 30 fps, cut by the same edl segments (raw t = (orig t - a) / 1.14)
  3. Apple Vision person matte, head top measured from the matte, the whole plate shifted so the head top sits on row --head
  4. side edges feathered (his shoulders touch the frame edge), alpha VP9 -> public/reels/NN/face.webm (1080x1920)
  5. meta.json gets "phone": {"headTop": row, "srcHeadTop": measured, "bottom": lowest opaque row}
The kit reads the plate with the phone layout in kit/core.ts (applyLayout). The layout is switched on per reel by a spec field:
every render tool sets spec.layout = "phone" when this reel's meta.json has "phone" (written here), and a spec may set
"layout": "phone" (or "default" to switch it off) itself. Footage is never touched.
"""
import json, os, shutil, subprocess, sys, time
from pathlib import Path

B = Path(__file__).resolve().parents[2]; V = B / "v5"
APP = Path(os.environ.get("VEDIT_ROOT") or B.parent.parent) / "ai-video-editor/app"   # ROOT (the folder holding reels/) / ai-video-editor/app, as paths.py
MATTE = APP / "pipeline/tools/person-matte/person-matte"
PY = B / ".venv-upgrade/bin/python3"
FPS = 30; SPEED = 1.14


def run(cmd, **kw):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, **kw)
    if r.returncode: sys.exit(f"failed: {' '.join(map(str, cmd))[:400]}\n{r.stderr[-2000:]}")
    return r.stdout


def main():
    a = sys.argv[1:]; nn = a[0]; force = "--force" in a
    head = int(a[a.index("--head") + 1]) if "--head" in a else 300
    out = V / f"public/reels/{nn}"; t0 = time.time()
    if force or not (out / "words.json").exists():
        r = subprocess.run([PY, V / "tools/prep.py", nn, "--skip-matte", "--force"], cwd=V)
        if r.returncode: sys.exit("prep.py failed")
    take = json.loads((B / "takes.json").read_text())[nn]
    src = Path(take["orig"]); ta = float(take["a"])
    meta = json.loads((out / "meta.json").read_text()); segs = meta["segments"]
    sc = V / f".scratch/phone_{nn}"; shutil.rmtree(sc, ignore_errors=True); sc.mkdir(parents=True)
    sped = sc / "sped.mp4"
    run(["ffmpeg", "-v", "error", "-y", "-ss", ta, "-i", src, "-an", "-vf", f"setpts=PTS/{SPEED},fps={FPS},scale=1080:1920,format=yuv420p",
         "-c:v", "libx264", "-crf", "14", "-preset", "fast", sped])
    fc = [f"[0:v]trim=start={s}:end={e},setpts=PTS-STARTPTS[v{i}]" for i, (s, e) in enumerate(segs)]
    fc.append("".join(f"[v{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=1:a=0[v]")
    cut = sc / "cut.mp4"
    run(["ffmpeg", "-v", "error", "-y", "-i", sped, "-filter_complex", ";".join(fc), "-map", "[v]", "-c:v", "libx264", "-crf", "14",
         "-preset", "fast", "-r", FPS, cut])
    sped.unlink()
    d = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", cut]).strip())
    print(f"[{nn}] cut {len(segs)} segments {d:.2f} s (meta {meta['duration']}) ({time.time() - t0:.0f} s)", flush=True)
    md = sc / "matte"
    run([MATTE, "--input", cut, "--start", 0, "--duration", f"{d + 0.2:.2f}", "--out", md, "--mask-only", "--max-width", 1080, "--quality", "accurate"])
    frames = sorted(md.glob("f_*.png"))
    print(f"[{nn}] matte {len(frames)} frames ({time.time() - t0:.0f} s)", flush=True)
    code = ("import sys,json,numpy as np\nfrom PIL import Image\ntops=[];bots=[]\n"
            "for p in sys.argv[2:]:\n"
            "    m=np.asarray(Image.open(p).convert('L'));h=m.shape[0];rows=np.where((m>128).sum(1)>40)[0]\n"
            "    if len(rows): tops.append(int(rows[0])*1920/h); bots.append(int(rows[-1])*1920/h)\n"
            "print(json.dumps({'top':float(np.median(tops)),'topMin':float(np.min(tops)),'topMax':float(np.max(tops)),'bot':float(np.min(bots))}))\n")
    grad = sc / "grad.png"
    m = json.loads(run([PY, "-c", code, grad] + frames[::10]).strip().splitlines()[-1])
    dy = round(m["top"] - head)       # > 0: move the picture up
    bot = round(min(1919, m["bot"]) - dy)
    # feather: 70 px on each side edge (shoulders touch the frame) and the last 120 rows above the plate's lowest row
    run([PY, "-c", "import sys,numpy as np\nfrom PIL import Image\nb=int(sys.argv[2])\n"
         "gx=np.clip(np.minimum(np.arange(1080),1079-np.arange(1080))/70.0,0,1);gy=np.clip((b-np.arange(1920))/120.0,0,1)\n"
         "Image.fromarray((np.outer(gy,gx)*255).astype('uint8')).save(sys.argv[1])\n", grad, bot])
    mv = (f"crop=1080:{1920 - dy}:0:{dy},pad=1080:1920:0:0:black" if dy >= 0 else f"crop=1080:{1920 + dy}:0:0,pad=1080:1920:0:{-dy}:black")
    run(["ffmpeg", "-v", "error", "-y", "-i", cut, "-framerate", FPS, "-i", md / "f_%05d.png", "-loop", "1", "-i", grad, "-filter_complex",
         f"[0:v]eq=contrast=1.06:saturation=1.08:gamma=0.98,colorbalance=rs=0.03:bs=-0.03:rh=0.02,{mv},format=rgba[c];"
         f"[1:v]scale=1080:1920,format=gray,erosion,erosion,gblur=sigma=1.2,{mv}[m0];[2:v]format=gray[g];"
         f"[m0][g]blend=all_mode=multiply:shortest=1[m];[c][m]alphamerge,format=yuva420p[v]",
         "-map", "[v]", "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "7M", "-deadline", "realtime", "-cpu-used", "8", "-row-mt", "1",
         "-auto-alt-ref", "0", "-r", FPS, out / "face.webm"])
    meta["phone"] = {"headTop": head, "srcHeadTop": round(m["top"]), "srcHeadTopRange": [round(m["topMin"]), round(m["topMax"])],
                     "bottom": round(min(1919, m["bot"]) - dy), "src": str(src), "a": ta, "speed": SPEED}
    (out / "meta.json").write_text(json.dumps(meta, indent=1))
    shutil.rmtree(sc, ignore_errors=True)
    print(f"[{nn}] phone plate done ({time.time() - t0:.0f} s): {meta['phone']}", flush=True)


if __name__ == "__main__":
    main()
