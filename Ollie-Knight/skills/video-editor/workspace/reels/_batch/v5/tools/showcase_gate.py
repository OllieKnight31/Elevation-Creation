#!/usr/bin/env python3
"""Showcase gate extractor.

Usage: python3 tools/showcase_gate.py NN VERSION [--video path] [--out dir]
                                        [--scenes | --windows file.json]

For every top panel showcase window of reel NN at spec VERSION (v2, v3 ...)
it pulls 3 to 9 frames cropped to the top panel, shrinks them to PHONE size
(the full 1080 frame shown 390 px wide, so the panel is 390 x 249), lays them
out 3 per row so no viewer shrinks them further, and writes:

  OUT/manifest.json   full detail for the orchestrator (sections, spec names)
  OUT/judge/wNN.png   neutral phone-size contact strips, all the judge sees first
  OUT/judge/lines.json  id -> {line, word_at_frame}: the spoken line and the
                      word being said at each frame, opened only in Step B
  OUT/judge/measures.json  id -> machine measures (fill, blank, character),
                      opened by the judge only in Step B

Machine measures per frame:
  fill_w / fill_h   content bounding box (the window, not the brown backdrop)
                    as a share of the top panel width / height
  blank             share of the content box that is flat (no text, no image)
  char              the pixel Claude character (Clawd orange blob): centre x/y
                    as a share of the top panel, or null; "below_panel" when it
                    sits under the panel, on the presenter
Window flags (hard fails, the judge must carry them):
  FILL      at least two "window" frames (a light app or page card, not a title
            card or the presenter) and half or more of them fill under 60% of
            the panel width
  CHAR_FACE the character sits under the top panel, over the presenter

--windows takes a JSON list of {"id"?, "t0", "t1"} (calibration sets).

The judge itself is a fresh agent. See the video-editor skill:
references/showcase_gate.md (rubric) and references/showcase_gate_prompt.md.

Windows come from the section specs (top level items and groups with at and
until). Holes over 0.8 s become "gap" windows so every second is covered.
--scenes uses detected scene changes in the render instead (no specs needed).
"""
import argparse, glob, io, json, os, re, subprocess, sys

import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CROP_Y0, CROP_Y1 = 190, 880      # top panel; captions start near y 900
PHONE_W = 390                    # full 1080 frame width on a phone, in px
FRAME_W = PHONE_W                # each strip frame is the panel at phone size
COLS = 3                         # frames per strip row; keeps strips < 1200 px wide
OVERLAY_TYPES = {"block", "word", "label", "step", "tick", "caption", "chip", "stamp"}
FILL_MIN = 0.60                  # content must span this share of the panel width
CLAWD_RGB = (212, 122, 90)       # the pixel Claude character body colour
MIN_GAP = 0.8
MAX_SPAN = 8.0                   # longer windows are split so no act is skipped
MAX_FRAMES = 9


def spec_windows(nn, ver):
    secs = []
    for sj in glob.glob(os.path.join(ROOT, "reels", nn, "sections", "*", "section.json")):
        sec = json.load(open(sj))
        vf = os.path.join(os.path.dirname(sj), f"{ver}.json")
        if not os.path.exists(vf):
            continue
        sec["spec"] = json.load(open(vf))
        secs.append(sec)
    secs.sort(key=lambda s: s["t0"])
    wins = []
    for sec in secs:
        items = []
        for it in sec["spec"].get("items", []):
            if it.get("at") is None:
                continue  # carry over hold from the previous section
            if it.get("type") in OVERLAY_TYPES:
                continue
            if it.get("until") is None:   # open ended: runs to the section end
                it = dict(it, until=sec["t1"])
            items.append(it)
        items.sort(key=lambda i: i["at"])
        for k, it in enumerate(items):
            nxt = items[k + 1]["at"] if k + 1 < len(items) else None
            vis_end = min(it["until"], nxt + 0.3) if nxt is not None else it["until"]
            wins.append({"section": sec["id"], "kind": "showcase",
                         "spec_name": sec["spec"].get("name"),
                         "item": it.get("name") or it.get("type"),
                         "t0": round(it["at"], 3), "t1": round(vis_end, 3)})
    wins.sort(key=lambda w: w["t0"])
    # the same item carried across sections (same name, same start) is one window
    merged = []
    for w in wins:
        m = next((x for x in merged if x["item"] == w["item"] and abs(x["t0"] - w["t0"]) < 0.01), None)
        if m:
            m["t1"] = max(m["t1"], w["t1"]); m["section"] += "+" + w["section"]
        else:
            merged.append(w)
    wins = merged
    # gap windows (top panel holes)
    out, cur = [], 0.1
    end = max(s["t1"] for s in secs) if secs else 0
    for w in wins:
        if w["t0"] - cur > MIN_GAP:
            out.append({"section": "-", "kind": "gap", "item": None,
                        "t0": round(cur, 3), "t1": round(w["t0"], 3)})
        out.append(w)
        cur = max(cur, w["t1"])
    if end - cur > MIN_GAP:
        out.append({"section": "-", "kind": "gap", "item": None, "t0": round(cur, 3), "t1": round(end, 3)})
    return split_long(out)


def split_long(wins):
    out = []
    for w in wins:
        span = w["t1"] - w["t0"]
        k = int(span // MAX_SPAN) + 1 if span > MAX_SPAN else 1
        for j in range(k):
            a = w["t0"] + span * j / k; b = w["t0"] + span * (j + 1) / k
            out.append(dict(w, t0=round(a, 3), t1=round(b, 3), part=f"{j+1}/{k}") if k > 1 else w)
    return out


def scene_windows(video, dur):
    cmd = ["ffmpeg", "-v", "info", "-i", video, "-vf",
           f"crop=1080:{CROP_Y1-CROP_Y0}:0:{CROP_Y0},scale=270:-1,select='gt(scene,0.25)',showinfo",
           "-an", "-f", "null", "-"]
    err = subprocess.run(cmd, capture_output=True, text=True).stderr
    cuts = [float(m) for m in re.findall(r"pts_time:([\d.]+)", err)]
    pts = [0.1] + [c for c in cuts if c > 0.4] + [dur]
    wins = []
    for a, b in zip(pts, pts[1:]):
        if b - a >= 0.5:
            wins.append({"section": "-", "kind": "scene", "item": None, "t0": round(a, 3), "t1": round(b, 3)})
    return wins


def word_at(words, t):
    ws = [w["w"] for w in words if w["s"] - 0.12 <= t <= w["e"] + 0.12]
    return " ".join(ws) or "(pause)"


def line_for(words, t0, t1):
    ws = [w["w"] for w in words if w["e"] > t0 + 0.05 and w["s"] < t1 - 0.05]
    return " ".join(ws)


def grab(video, t):
    """Full frame at 540 x 960 (half size, enough to measure), as an RGB image."""
    png = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1",
                          "-vf", "scale=540:960", "-f", "image2pipe", "-vcodec", "png", "-"],
                         capture_output=True, check=True).stdout
    return Image.open(io.BytesIO(png)).convert("RGB")


def find_char(full):
    """Biggest Clawd-orange blob on a 4 px cell grid of a 540 x 960 frame.
    Returns (cx, cy) as a share of the full frame, or None. Small marks such as
    the Claude logo in a header stay under the size floor."""
    a = np.asarray(full.resize((270, 480))).astype(np.int16)
    m = np.abs(a - np.array(CLAWD_RGB)).max(-1) < 22
    cs = 4
    g = m[:480 // cs * cs, :270 // cs * cs].reshape(480 // cs, cs, 270 // cs, cs).mean((1, 3)) > 0.35
    seen = np.zeros_like(g); best = None
    for y, x in zip(*np.nonzero(g)):
        if seen[y, x]:
            continue
        st, cells = [(y, x)], []; seen[y, x] = True
        while st:
            cy, cx = st.pop(); cells.append((cy, cx))
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    ny, nx = cy + dy, cx + dx
                    if 0 <= ny < g.shape[0] and 0 <= nx < g.shape[1] and g[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True; st.append((ny, nx))
        if len(cells) >= 12 and (best is None or len(cells) > len(best)):
            best = cells
    if not best:
        return None
    ys = [c[0] for c in best]; xs = [c[1] for c in best]
    return ((min(xs) + max(xs) + 1) / 2 * cs / 270, (min(ys) + max(ys) + 1) / 2 * cs / 480)


def measure(full):
    """Fill and blank of the top panel content, plus where the character is."""
    y0, y1 = CROP_Y0 // 2, CROP_Y1 // 2
    L = np.asarray(full.crop((0, y0, 540, y1)).convert("L")).astype(np.float32)
    cs = 6
    hh, ww = L.shape[0] // cs, L.shape[1] // cs
    blk = L[:hh * cs, :ww * cs].reshape(hh, cs, ww, cs).swapaxes(1, 2).reshape(hh, ww, -1)
    mean, std = blk.mean(-1), blk.std(-1)
    content = (mean > 95) | (std > 12)          # bright window or detailed image vs dark backdrop
    cols, rows = content.mean(0) > 0.25, content.mean(1) > 0.25
    if cols.any() and rows.any():
        cx0, cx1 = np.where(cols)[0][[0, -1]]; ry0, ry1 = np.where(rows)[0][[0, -1]]
        fw, fh = (cx1 - cx0 + 1) / ww, (ry1 - ry0 + 1) / hh
        blank = float((std[ry0:ry1 + 1, cx0:cx1 + 1] < 3).mean())
        bright = float((mean[ry0:ry1 + 1, cx0:cx1 + 1] > 150).mean())
    else:
        fw = fh = blank = bright = 0.0
    c = find_char(full)
    ch = None
    if c:
        py = (c[1] * 1920 - CROP_Y0) / (CROP_Y1 - CROP_Y0)
        ch = {"x": round(float(c[0]), 2), "y": round(float(py), 2), "below_panel": bool(py > 1.0)}
    # "window": a light app or page card; "dark": title card, graphic or presenter
    kind = "window" if bright >= 0.45 and fh >= 0.2 else "dark"
    return {"kind": kind, "fill_w": round(float(fw), 2), "fill_h": round(float(fh), 2),
            "blank": round(blank, 2), "char": ch}


def phone_panel(full):
    """Top panel at phone size: the 1080 frame shown 390 px wide."""
    pw = FRAME_W
    ph = round((CROP_Y1 - CROP_Y0) * pw / 1080)
    return full.crop((0, CROP_Y0 // 2, 540, CROP_Y1 // 2)).resize((pw, ph), Image.LANCZOS)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("nn"); ap.add_argument("version")
    ap.add_argument("--video"); ap.add_argument("--out")
    ap.add_argument("--scenes", action="store_true", help="use detected scene changes, not specs")
    ap.add_argument("--windows", help="JSON list of {id?, t0, t1}: judge exactly these windows")
    ap.add_argument("--verbs", action="store_true", help="final1210: also sample a frame just after every spoken action verb inside a window "
                    "(clicks, types, scrolls, hops, pulls, drops, plugs, sees, ...), so a short action between uniform samples is not missed")
    a = ap.parse_args()
    nn, ver = a.nn, a.version
    video = a.video or os.path.join(ROOT, "..", "out", "v5_versions", nn, "looks", f"reel-{nn}-{ver}.mp4")
    video = os.path.abspath(video)
    if not os.path.exists(video):
        sys.exit(f"no render at {video}")
    out = a.out or os.path.join("/tmp", f"showcase_gate_{nn}_{ver}")
    jd = os.path.join(out, "judge"); os.makedirs(jd, exist_ok=True)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                "-of", "csv=p=0", video], capture_output=True, text=True).stdout)
    words = json.load(open(os.path.join(ROOT, "public", "reels", nn, "words.json")))
    if a.windows:
        wins = [{"section": "-", "kind": "given", "item": None, "id": w.get("id"), "t0": w["t0"], "t1": w["t1"]}
                for w in json.load(open(a.windows))]
    else:
        wins = scene_windows(video, dur) if a.scenes else spec_windows(nn, ver)
    lines, measures = {}, {}
    for i, w in enumerate(wins, 1):
        wid = w.get("id") or f"w{i:02d}"
        w["id"] = wid
        span = w["t1"] - w["t0"]
        n = max(3, min(MAX_FRAMES, int(span / 0.6) + 1))
        lo, hi = w["t0"] + min(0.2, span * 0.15), w["t1"] - min(0.2, span * 0.15)
        ts = [round(lo + (hi - lo) * k / (n - 1), 2) for k in range(n)]
        if a.verbs:
            VERBS = {"clicks", "types", "forms", "scrolls", "hops", "pulls", "drops", "plugs", "see", "tabs", "opened", "look", "search", "writes",
                     "sources", "address", "pages", "price", "reviews", "send", "comment", "jobs", "else", "motion", "watching", "browser", "drive"}
            vt = [round(x["s"] + 0.12, 2) for x in words if w["t0"] + 0.05 <= x["s"] < w["t1"] - 0.1 and x["w"].lower().strip(".,!?") in VERBS]
            for t in vt:
                if len(ts) >= MAX_FRAMES:
                    k = min(range(len(ts)), key=lambda i: abs(ts[i] - t))
                    if abs(ts[k] - t) > 0.12 and not any(abs(ts[k] - u) < 0.01 for u in vt): ts[k] = t
                elif all(abs(u - t) > 0.15 for u in ts): ts.append(t)
            ts = sorted(ts)
        ts = [min(max(t, 0.1), dur - 0.05) for t in ts]  # frame 0 is the cover
        ims, ms = [], []
        for t in ts:
            full = grab(video, t)
            ims.append(phone_panel(full)); ms.append(measure(full))
            del full
        fh, lab, gap = ims[0].height, 18, 8
        cols = min(COLS, len(ims)); rws = (len(ims) + cols - 1) // cols
        strip = Image.new("RGB", (FRAME_W * cols + gap * (cols - 1), (fh + lab) * rws + gap * (rws - 1)), (20, 20, 20))
        d = ImageDraw.Draw(strip)
        for k, im in enumerate(ims):
            x = (k % cols) * (FRAME_W + gap); y = (k // cols) * (fh + lab + gap)
            strip.paste(im, (x, y + lab))
            d.text((x + 4, y + 4), f"{wid}  frame {k+1}/{len(ims)}  +{ts[k]-w['t0']:.1f}s", fill=(230, 230, 230))
        sp = os.path.join(jd, f"{wid}.png"); strip.save(sp)
        del ims, strip
        flags = []
        wm = [m for m in ms if m["kind"] == "window"]
        if len(wm) >= 2 and sum(m["fill_w"] < FILL_MIN for m in wm) * 2 >= len(wm):
            flags.append("FILL")
        if any(m["char"] and m["char"]["below_panel"] for m in ms):
            flags.append("CHAR_FACE")
        w["frames_t"] = ts; w["strip"] = sp; w["measures"] = ms; w["flags"] = flags
        w["line"] = line_for(words, w["t0"], w["t1"])
        lines[wid] = {"line": w["line"], "word_at_frame": [word_at(words, t) for t in ts]}
        measures[wid] = {"frames": [dict(m, frame=k + 1) for k, m in enumerate(ms)], "flags": flags}
    json.dump({"reel": nn, "version": ver, "video": video, "crop_y": [CROP_Y0, CROP_Y1],
               "phone_w": PHONE_W, "windows": wins}, open(os.path.join(out, "manifest.json"), "w"), indent=1)
    json.dump(lines, open(os.path.join(jd, "lines.json"), "w"), indent=1)
    json.dump(measures, open(os.path.join(jd, "measures.json"), "w"), indent=1)
    print(f"{len(wins)} windows -> {out}")
    for w in wins:
        chars = sum(1 for m in w["measures"] if m["char"])
        fills = "/".join(f"{m['fill_w']:.2f}" for m in w["measures"])
        print(f"{w['id']} {w['t0']:6.2f}-{w['t1']:6.2f} {w['kind']:8} {w['section'][:22]:22} fill {fills} "
              f"char {chars} {','.join(w['flags']) or '-'} | {w['line'][:50]}")


if __name__ == "__main__":
    main()
