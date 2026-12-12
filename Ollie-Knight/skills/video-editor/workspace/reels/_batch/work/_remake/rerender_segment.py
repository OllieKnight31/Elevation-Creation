#!/usr/bin/env python3
"""rerender_segment.py NN t0 t1 [--video path] [--edl path] [--snap auto|scene|gop] [--audio keep|remix] [--replace] [--force]
                                 [--keep-temp]
Re-render ONLY seconds t0..t1 of a finished styled reel and splice them into the existing render, so a verifier finding
(verify_safe.py, verify_motion.py) fixes just that section (2026-12-04).

How the final render works: render_styled.sh PUTs work/NN/edl.style.json as variant 2 of the editor project and the server's
renderEdl (ai-video-editor/app/render/src/service/render.ts) renders it with Remotion: the styled plate (sources/style/reel-NN-s.mp4,
built by build_style.py: backdrops, showcase, his cut out) plus the HTML overlays (titles, captions, transitions; each rendered to a
webm by HyperFrames) and an offline audio mix. The server API has no range, but Remotion's renderMedia takes a frameRange, so
render_range.mts calls it directly with the editor's own bundle, overlay preparation and EXACTLY the final render's encoder settings
(h264 hardware encoder, 14M, jpeg 92), and only the overlays that touch the range are prepared.

The splice is lossless: the window is widened to the original's keyframes (every 12 frames = 0.4 s), the new frames start on a
keyframe, and the original's packets before and after are stream copied (ffmpeg concat with inpoint/outpoint). The audio stream is
copied whole from the original (--audio keep, default: continuous, no click, bit identical) or remixed from the EDL with the
editor's own mixer (--audio remix, when the fix changed sounds: the whole audio track is re-encoded once).

Window snapping: --snap auto (default) moves an end onto a scene change when one is within 0.6 s (a fix rarely stops mid scene);
--snap scene widens to whole scenes; --snap gop only aligns to keyframes. Scene changes come from the EDL's sty overlays.

Output: out/_render/reel-NN-splice.mp4 and work/NN/rerender_segment.json (window, frames, proof: per frame hashes identical
outside the window, audio identical, frame count and timing, join step energy). --replace moves it into out/styled/ and keeps the
old file in out/styled/_presplice/. A file with the cover on (cover_styled.sh) is spliced from its out/styled/_nocover/ master;
run cover_styled.sh NN again after --replace.

LIMITS: the plate is NOT rebuilt here. A fix in the showcase or the layout (caps/NN/f<k>.mp4, styles.py) needs build_style.py NN
first (it rebuilds the plate; --keep-pieces reuses unchanged segments); a fix in an overlay or caption only needs the EDL. The EDL must
still describe the same cut (same length in frames) as the render, or the splice is refused (--force to override). Remotion and the
hardware encoder are not bit-deterministic, so the re-rendered window itself is a new encode (visually equal, PSNR in the report).
"""
import hashlib, json, os, shutil, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import vframes as VF  # noqa: E402

B = VF.B
HERE = Path(__file__).resolve().parent


def sh(cmd, **kw):
    return subprocess.run([str(c) for c in cmd], capture_output=True, text=True, **kw)


def env():
    r = sh(["python3", B / "paths.py"])
    d = {}
    for part in r.stdout.replace("\n", ";").split(";"):
        if "=" in part:
            k, v = part.strip().split("=", 1)
            d[k] = v.strip().strip('"')
    return d


def keyframes(video):
    r = sh(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "packet=pts,flags", "-of", "csv=p=0", video])
    pts = []
    for line in r.stdout.split():
        p, fl = line.split(",")[:2]
        pts.append((int(p), "K" in fl))
    pts.sort()
    return [i for i, (_, k) in enumerate(pts) if k], len(pts)


def framemd5(video, extra=()):
    r = sh(["ffmpeg", "-v", "error", "-i", video, *extra, "-map", "0:v:0", "-f", "framemd5", "-"])
    return [l.split(",")[-1].strip() for l in r.stdout.splitlines() if l and not l.startswith("#")]


def audio_md5(video):
    r = sh(["ffmpeg", "-v", "error", "-i", video, "-map", "0:a:0", "-c", "copy", "-f", "md5", "-"])
    return r.stdout.strip()


def frame_at(video, i, fps, w=270, h=480):
    import numpy as np
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vf", f"select=eq(n\\,{i}),scale={w}:{h}", "-vsync", "0", "-frames:v", "1",
                        "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"], capture_output=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(h, w).astype(float)


def psnr(a, b, f0, f1):
    r = sh(["ffmpeg", "-v", "info", "-i", a, "-i", b, "-filter_complex",
            f"[0:v]trim=start_frame={f0}:end_frame={f1},setpts=PTS-STARTPTS[x];[1:v]trim=start_frame={f0}:end_frame={f1},setpts=PTS-STARTPTS[y];[x][y]psnr",
            "-f", "null", "-"])
    for l in r.stderr.splitlines():
        if "PSNR" in l and "average:" in l:
            return l.split("average:")[1].split()[0]
    return None


def main():
    a = sys.argv[1:]
    if len(a) < 3:
        raise SystemExit(__doc__)
    nn, t0, t1 = __import__('re').match(r'\d+', a[0].zfill(2)).group(), float(a[1]), float(a[2])
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    snap, audio = opt("--snap", "auto"), opt("--audio", "keep")
    E = env()
    APP = Path(E["A"])
    VF.need_libs()
    # ---- the render to splice into
    video = VF.resolve_video(nn, opt("--video"))
    off, inset = VF.cover_state(video)
    base = video
    if off:
        base = video.parent / "_nocover" / video.name
        print(f"  the cover is on {video.name}: splicing its master {base.relative_to(B)}; run cover_styled.sh {nn} after --replace")
    info = VF.probe(base)
    fps = info["fps"]
    kf, nfr = keyframes(base)
    # ---- the EDL
    edl_f = Path(opt("--edl") or (B / "work" / nn / "edl.style.json"))
    edl = json.loads(edl_f.read_text())
    pid = edl["projectId"]
    P = APP / "data/projects" / pid
    media = f"http://localhost:{E.get('VEDIT_PORT', '4310')}/media/projects/{pid}/"
    tsx = APP / "node_modules/.bin/tsx"
    renv = {**os.environ, "VEDIT_APP": str(APP)}
    probe = sh([tsx, HERE / "render_range.mts", edl_f, P, media, -1, 0, "-"], env=renv, cwd=str(APP / "render"))
    try:
        comp = json.loads(probe.stdout.strip().splitlines()[-1])
    except Exception:
        raise SystemExit("could not read the composition: " + (probe.stderr or probe.stdout)[-400:])
    if comp["durationInFrames"] != nfr and "--force" not in a:
        raise SystemExit(f"the EDL is {comp['durationInFrames']} frames, the render is {nfr}: the cut changed since that render "
                         f"(render the whole reel, or pass --force)")
    if (comp["width"], comp["height"]) != (info["w"], info["h"]):
        raise SystemExit(f"the render is {info['w']} x {info['h']}, the EDL is {comp['width']} x {comp['height']} (a draft? use --video on the final)")
    # the picture file (plate) must be the one the render was made from, or the window shows a different picture than its neighbours
    plates = [P / x["path"] for x in edl["sources"] if "style" in str(x.get("path", ""))]
    newer = [p.name for p in plates if p.exists() and p.stat().st_mtime > base.stat().st_mtime + 1]
    if newer and "--force" not in a:
        raise SystemExit(f"{', '.join(newer)} was rebuilt after this render: the window would not match its neighbours. Re-render the "
                         f"whole reel, or pass --force when the rebuild only changed this window")
        # ---- the window: scene snap, then the original's keyframes
    bounds = sorted({0.0, *(round(o["start"], 3) for o in edl["overlays"] if o["id"].startswith("sty")), info["dur"]})
    w0, w1 = max(0.0, t0 - off), min(info["dur"], t1 - off)
    if snap == "scene":
        w0 = max(b for b in bounds if b <= w0 + 1e-6); w1 = min(b for b in bounds if b >= w1 - 1e-6)
    elif snap == "auto":
        near = lambda t: min(bounds, key=lambda b: abs(b - t))
        b0, b1 = near(w0), near(w1)
        if abs(b0 - w0) <= 0.6 and b0 <= w0: w0 = b0          # only ever widened, so the asked range is always covered
        if abs(b1 - w1) <= 0.6 and b1 >= w1: w1 = b1
    f0, f1 = int(w0 * fps + 1e-6), min(nfr, int(-(-w1 * fps // 1)))
    k0 = max(k for k in kf if k <= f0)
    k1 = min([k for k in kf if k >= f1] or [nfr])
    print(f"  window {t0:.2f}..{t1:.2f} s -> frames {k0}..{k1 - 1} ({k0 / fps:.3f}..{k1 / fps:.3f} s, {k1 - k0} frames, snap {snap})")
    tmp = B / "out/_render" / f"splice-{nn}"
    tmp.mkdir(parents=True, exist_ok=True)
    seg = tmp / "segment.mp4"
    before = {p.name for p in (P / "cache").glob("hf_*.webm")}
    r = sh([tsx, HERE / "render_range.mts", edl_f, P, media, k0, k1 - 1, seg, "final"], env=renv, cwd=str(APP / "render"))
    if r.returncode or not seg.exists():
        raise SystemExit("range render failed: " + (r.stderr or r.stdout)[-600:])
    made_cache = [p for p in (P / "cache").glob("hf_*.webm") if p.name not in before]
    skf, sn = keyframes(seg)
    if sn != k1 - k0 or 0 not in skf:
        raise SystemExit(f"the segment has {sn} frames (wanted {k1 - k0}), first frame keyframe: {0 in skf}")
    # ---- lossless splice: original packets before k0 and from k1, the new segment between
    vonly = tmp / "orig_v.mp4"
    sh(["ffmpeg", "-v", "error", "-y", "-i", base, "-map", "0:v:0", "-c", "copy", vonly])
    lst = tmp / "concat.txt"
    parts = []
    if k0 > 0:
        parts.append(f"file '{vonly}'\noutpoint {k0 / fps:.6f}")
    parts.append(f"file '{seg}'")
    if k1 < nfr:
        parts.append(f"file '{vonly}'\ninpoint {k1 / fps:.6f}")
    lst.write_text("ffconcat version 1.0\n" + "\n".join(parts) + "\n")
    spv = tmp / "spliced_v.mp4"
    r = sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-video_track_timescale", "90000", spv])
    if r.returncode:
        raise SystemExit("concat failed: " + r.stderr[-400:])
    out = B / "out/_render" / f"reel-{nn}-splice.mp4"
    if audio == "remix":
        wav = tmp / "mix.wav"
        js = (f"const svc=await import('{(APP / 'render/src/service/audio-mix.ts').as_uri()}');const sv=await import('{(APP / 'render/src/service/render.ts').as_uri()}');"
              f"const e=sv.loadEdl({json.dumps(str(edl_f))});svc.mixAudio(e,{json.dumps(str(P))},{json.dumps(str(wav))});"
              f"svc.muxAudio({json.dumps(str(spv))},{json.dumps(str(wav))},{json.dumps(str(out))},e.audio.targetLufs);")
        (tmp / "remix.mts").write_text(js)
        r = sh([tsx, tmp / "remix.mts"], env=renv, cwd=str(APP / "render"))
        if r.returncode:
            raise SystemExit("audio remix failed: " + r.stderr[-400:])
    else:
        r = sh(["ffmpeg", "-v", "error", "-y", "-i", spv, "-i", base, "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-movflags", "+faststart", out])
        if r.returncode:
            raise SystemExit("mux failed: " + r.stderr[-400:])
    # ---- proof
    ho, hs = framemd5(base), framemd5(out)
    outside = [i for i in range(min(len(ho), len(hs))) if not (k0 <= i < k1)]
    diff_out = [i for i in outside if ho[i] != hs[i]]
    inside_changed = sum(1 for i in range(k0, k1) if i < len(hs) and ho[i] != hs[i])
    pr = sh(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "frame=pts", "-of", "csv=p=0", out]).stdout.split()
    pr = [x.strip(",") for x in pr if x.strip(",").lstrip("-").isdigit()]
    steps = {int(b) - int(a_) for a_, b in zip(pr, pr[1:])}
    dec_err = sh(["ffmpeg", "-v", "error", "-i", out, "-f", "null", "-"]).stderr.strip()
    joins = {}
    for name, j in (("start", k0), ("end", k1)):
        if 0 < j < nfr:
            so = float(abs(frame_at(base, j, fps) - frame_at(base, j - 1, fps)).mean())
            ss = float(abs(frame_at(out, j, fps) - frame_at(out, j - 1, fps)).mean())
            joins[name] = {"frame": j, "t": round(j / fps, 3), "stepOriginal": round(so, 2), "stepSpliced": round(ss, 2)}
    rep = {"reel": nn, "video": str(base), "out": str(out), "edl": str(edl_f), "requested": [t0, t1], "snap": snap,
           "window": {"frames": [k0, k1 - 1], "sec": [round(k0 / fps, 3), round(k1 / fps, 3)]}, "audio": audio,
           "proof": {"framesOriginal": len(ho), "framesSpliced": len(hs), "outsideFramesCompared": len(outside),
                     "outsideFramesDifferent": len(diff_out), "insideFramesReencoded": inside_changed,
                     "insidePsnrVsOriginal": psnr(base, out, k0, k1), "audioIdentical": audio_md5(base) == audio_md5(out) if audio == "keep" else None,
                     "ptsStepsTicks": sorted(steps), "decodeErrors": dec_err[:300] or None, "joins": joins},
           "cacheMade": [p.name for p in made_cache]}
    ok = len(ho) == len(hs) and not diff_out and len(steps) == 1 and not dec_err and (audio != "keep" or rep["proof"]["audioIdentical"])
    rep["verdict"] = "pass" if ok else "fail"
    (B / "work" / nn / "rerender_segment.json").write_text(json.dumps(rep, indent=1))
    if "--keep-temp" not in a:
        shutil.rmtree(tmp, ignore_errors=True)
    print(json.dumps(rep["proof"], indent=1))
    if ok and "--replace" in a:
        keep = video.parent / "_presplice"; keep.mkdir(exist_ok=True)
        shutil.move(str(video), keep / video.name)
        shutil.move(str(out), video)
        print(f"  replaced {video.relative_to(B)} (old one in {keep.relative_to(B)}/)" + (f"; now run ./cover_styled.sh {nn}" if off else ""))
    print(f"{nn} SEGMENT RE-RENDER {'PASS' if ok else 'FAIL'}: frames {k0}..{k1 - 1} re-rendered, {len(diff_out)} of {len(outside)} frames "
          f"outside differ (work/{nn}/rerender_segment.json)")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
