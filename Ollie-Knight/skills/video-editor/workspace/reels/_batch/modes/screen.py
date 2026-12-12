#!/usr/bin/env python3
"""Screen recordings: a tutorial where the screen is the main picture, auto-zoomed and panned to the action in 9:16.

usage: modes/screen.py <screen.mp4> [--cam face.mp4] [--cam-offset S] [--audio cam|screen|<file>] [--start S] [--dur S]
                       [--out DIR] [--name NAME] [--quality draft|final] [--corner auto|bl|br|tl|tr] [--min-zoom 0.22] [--no-zoom]

Where the action is: the editor app's multicam screen analysis (vedit.features.multicam.screen: frame differences at 4 fps,
which include the mouse, typing and UI changes; a page change shows the whole width first). Its zoom_path gives a smooth
9:16 crop path. The face cam, when given, sits in a round corner bubble on the side away from the action; the face inside the
bubble is found with the app's face detector (YuNet / MediaPipe), centre square if none.
--no-zoom: a steady centre 9:16 crop (the old behaviour). Hands off like longform.py (see modes/README.md). No music."""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import common as C  # noqa: E402

C.ensure_runtime()


def screen_keys(src: Path, start: float, dur: float, info: dict, rect_aspect: float, min_w: float, out: Path, zoom: bool) -> tuple[list[dict], dict]:
    sa = info["width"] / info["height"]
    k = rect_aspect / sa
    full_w = min(1.0, k)
    if not zoom:
        return [{"t": 0.0, **C.fit_rect(0.5, 0.5, full_w, full_w / k)}], {"zoom": "off"}
    try:
        from vedit.features.multicam.screen import analyse_screen, load, zoom_path
        npz = out / "screen_analysis.npz"
        analyse_screen(src, npz)
        sc = load(npz)
        keys = zoom_path(sc, start, start + dur, rect_aspect, min_w, step=0.5)
        for kk in keys:
            kk["t"] = round(kk["t"] - start, 3)
        import numpy as np
        m = (sc["t"] >= start) & (sc["t"] < start + dur)
        stats = {"zoom": "on", "keys": len(keys), "activeShare": round(float((sc["frac"][m] > 0.00015).mean()) if m.any() else 0.0, 3),
                 "pageChanges": int((sc["frac"][m] > 0.2).sum()), "meanZoomW": round(float(np.mean([kk["w"] for kk in keys])), 3)}
        return keys, stats
    except Exception as e:  # noqa: BLE001
        C.log(f"[screen] action analysis failed ({e}): steady centre crop")
        return [{"t": 0.0, **C.fit_rect(0.5, 0.5, full_w, full_w / k)}], {"zoom": "failed", "error": str(e)[:200]}


def cam_square(cam: Path, t0: float, dur: float) -> tuple[list[dict], str]:
    """Square crop around the face in the cam (median over a few samples), normalised to the cam frame."""
    info = C.probe(cam)
    cw, ch = info["width"], info["height"]
    side_px = min(cw, ch)
    w = 640 if cw >= ch else 360
    h = int(round(w * ch / cw / 2) * 2)
    cx, cy, size, engine = 0.5, 0.45, side_px * 0.8, "none"
    try:
        from vedit.stages.analyse import _detector
        engine, find = _detector(w, h)
        import numpy as np
        pts = []
        for _t, img in C.read_frames(cam, t0, min(dur, 20), w, h, 1.0):
            fs = [f for f in find(img) if f[4] > 0.6]
            if fs:
                x, y, fw, fh, *_ = max(fs, key=lambda f: f[2])
                pts.append(((x + fw / 2) / w, (y + fh / 2) / h, fh / h))
        if pts:
            cx, cy, fh = (float(np.median([p[i] for p in pts])) for i in range(3))
            size = min(side_px, fh * ch * 2.4)
        else:
            engine += " (no face found: centre square)"
    except Exception as e:  # noqa: BLE001
        C.log(f"[screen] face detector unavailable ({e}): centre square")
    wn, hn = size / cw, size / ch
    return [{"t": 0.0, **C.fit_rect(cx, cy + hn * 0.08, wn, hn)}], engine


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("screen")
    ap.add_argument("--cam", type=Path)
    ap.add_argument("--cam-offset", type=float, default=0.0, help="cam time = screen time + offset")
    ap.add_argument("--audio", default="auto", help="cam | screen | <file> (auto: the cam if given, else the screen)")
    ap.add_argument("--start", type=float, default=0.0)
    ap.add_argument("--dur", type=float, default=0.0)
    ap.add_argument("--out", type=Path)
    ap.add_argument("--name", default="")
    ap.add_argument("--quality", choices=["draft", "final"], default="draft")
    ap.add_argument("--corner", default="auto")
    ap.add_argument("--min-zoom", type=float, default=0.22, help="narrowest crop as a share of the screen width")
    ap.add_argument("--no-zoom", action="store_true")
    ap.add_argument("--frame", choices=["panel", "full"], default="panel",
                    help="panel: a 4:5 zooming screen panel near the top on a dark ground (wide UI text stays readable); full: the crop fills 9:16")
    a = ap.parse_args()
    src = Path(a.screen).expanduser().resolve()
    info = C.probe(src)
    dur = a.dur or max(0.1, info["duration"] - a.start)
    name = a.name or src.stem
    out = (a.out or C.BATCH / "work/_upgrade/modes/screen" / name).resolve()
    out.mkdir(parents=True, exist_ok=True)
    W, H = (540, 960) if a.quality == "draft" else (1080, 1920)
    if a.frame == "panel":
        ph = int(round(W * 5 / 4 / 2) * 2)
        box = (0, int(round(H * 0.083 / 2) * 2), W, ph)
    else:
        box = (0, 0, W, H)
    keys, stats = screen_keys(src, a.start, dur, info, box[2] / box[3], a.min_zoom, out, not a.no_zoom)
    bubble, cam_engine, corner = None, None, None
    if a.cam:
        cam = a.cam.expanduser().resolve()
        ckeys, cam_engine = cam_square(cam, a.start + a.cam_offset, dur)
        r = int(W * 0.17)
        corner = a.corner
        if corner == "auto":       # away from where the action mostly sits inside the crop
            import numpy as np
            mid = float(np.mean([kk["x"] + kk["w"] / 2 for kk in keys]))
            corner = "bl" if mid >= 0.5 else "br"
        margin = int(W * 0.05)
        bcx = margin + r if corner[1] == "l" else W - margin - r
        if a.frame == "panel":     # straddles the bottom edge of the panel, clear of the zoomed text
            bcy = min(H - r - margin, box[1] + box[3]) if corner[0] == "b" else box[1] + r + margin
        else:
            bcy = int(H * 0.74) if corner[0] == "b" else int(H * 0.16) + r
        bubble = (cam, a.start + a.cam_offset, ckeys, (bcx, bcy, r))
    if a.audio == "auto":
        a_src, a_t0 = (a.cam.expanduser().resolve(), a.start + a.cam_offset) if a.cam else (src, a.start)
    elif a.audio == "cam" and a.cam:
        a_src, a_t0 = a.cam.expanduser().resolve(), a.start + a.cam_offset
    elif a.audio == "screen":
        a_src, a_t0 = src, a.start
    else:
        a_src, a_t0 = Path(a.audio).expanduser().resolve(), a.start
    clip = out / f"{name}_9x16.mp4"
    C.render_layout(src, a.start, dur, clip, (W, H), [(keys, box)], fps=30.0, audio_src=a_src, audio_t0=a_t0, bubble=bubble,
                    crf=28 if a.quality == "draft" else 18)
    cid = "SC" + "".join(ch for ch in name if ch.isalnum())[:10]
    entry = {"clip": cid, "src": str(src), "a": a.start, "b": round(a.start + dur, 3), "kw": "", "title": name, "style": "a", "mode": "screen",
             "music": False, "reframed": str(clip), "layout": f"screen-{a.frame}" + ("+bubble" if bubble else ""), "cropKeys": [keys],
             "cam": str(a.cam) if a.cam else None, "camOffset": a.cam_offset, "corner": corner, "camFace": cam_engine, "stats": stats,
             "audio": str(a_src)}
    C.write_json(out / "handoff/takes_add.json", {cid: entry})
    print(f"{cid}: {clip}  {stats}  bubble={corner} face={cam_engine}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
