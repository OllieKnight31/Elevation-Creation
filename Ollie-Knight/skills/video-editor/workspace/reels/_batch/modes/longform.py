#!/usr/bin/env python3
"""Long-form to clips: a podcast, call or YouTube-length video becomes several 9:16 reels.

usage: modes/longform.py <video> [--count 3-5] [--min 30] [--max 60] [--out DIR] [--quality draft|final]
                         [--no-claude] [--no-face] [--layout auto|single|stacked] [--pick-only]

1. transcribe (faster-whisper small.en via the transcript skill, cached in the out folder)
2. Claude (subscription, `claude -p` through the editor app's adapter) picks the strongest self-contained moments, each with a hook;
   scoring and the pronoun-start penalty follow app/pipeline/vedit/shorts.py. No Claude: a timing heuristic picks instead.
3. faces at 4 fps (YuNet, then MediaPipe, both through the app's analyse._detector); one speaker = a smoothed 9:16 crop that
   follows the face, two speakers on screen together = stacked layout (one person per half). No faces / no models = centre crop.
4. each clip is rendered (draft 540x960 by default) and handed off as a takes.json style entry (see modes/README.md).
No music is added anywhere."""
from __future__ import annotations

import argparse
import hashlib
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import common as C  # noqa: E402

C.ensure_runtime()

PRONOUN_START = {"this", "that", "these", "those", "he", "she", "it", "they", "him", "her", "them", "which", "and", "but", "so", "also", "because"}

SYSTEM = """You are a short-form producer cutting a long-form video into standalone Instagram reels.
Propose self-contained segments. Each must: start at the beginning of a sentence with a strong hook that needs no earlier context
(no dangling "this", "he", "that" without a referent), deliver one clear idea or story with its payoff, and end on a complete sentence.
Score each 0 to 25 on Hook (the first 3 s stop the scroll), Flow (coherent, nothing missing), Value (insight, emotion or story payoff)
and Trend (topic appeal on social). Segments must not overlap. Give an on-screen hook_text of at most 7 words and a short title.
Use UK spelling. Never use em or en dashes."""

SCHEMA = {"type": "object", "properties": {"clips": {"type": "array", "items": {"type": "object", "properties": {
    "start_sentence": {"type": "string"}, "end_sentence": {"type": "string"}, "title": {"type": "string"}, "hook_text": {"type": "string"},
    "hook": {"type": "integer"}, "flow": {"type": "integer"}, "value": {"type": "integer"}, "trend": {"type": "integer"}, "why": {"type": "string"}}}}}}


def parse_count(s: str) -> tuple[int, int]:
    if "-" in str(s):
        a, b = str(s).split("-", 1)
        return max(1, int(a)), max(int(a), int(b))
    n = max(1, int(s))
    return n, n


# ------------------------------------------------------------------ picking

def pick_moments(sents: list[dict], lo: int, hi: int, mn: float, mx: float, use_claude: bool) -> tuple[list[dict], str]:
    ids = [s["id"] for s in sents]
    by = {s["id"]: i for i, s in enumerate(sents)}

    def span(a, b):
        return sents[by[b]]["end"] - sents[by[a]]["start"]

    def validate(d):
        errs = []
        for c in d.get("clips", []):
            a, b = c.get("start_sentence"), c.get("end_sentence")
            if a not in by or b not in by or by[b] < by[a]:
                errs.append(f"clip {a}..{b}: unknown or reversed sentence ids")
            elif not mn - 2 <= span(a, b) <= mx + 2:
                errs.append(f"clip {a}..{b} is {span(a, b):.0f} s; it must be {mn:.0f} to {mx:.0f} s")
        return errs

    raw, how = None, "heuristic"
    if use_claude:
        lines = [f"{s['id']} [{s['start']:.1f}s, {s['end'] - s['start']:.1f}s long]: {s['text']}" for s in sents]
        raw = C.claude_json(SYSTEM, f"Find the {hi * 2} best clips of {mn:.0f} to {mx:.0f} seconds (we keep the best {lo} to {hi}).\n\n"
                                    "SENTENCES (id [start, length]: text):\n" + "\n".join(lines), SCHEMA, "modes:longform-pick", validate=validate)
        if raw is not None:
            how = "claude"
    cands = []
    if raw:
        for c in raw.get("clips", []):
            a, b = c.get("start_sentence"), c.get("end_sentence")
            if a not in by or b not in by or by[b] < by[a]:
                continue
            L = span(a, b)
            if not mn - 5 <= L <= mx + 5:
                continue
            score = sum(int(c.get(k, 0) or 0) for k in ("hook", "flow", "value", "trend"))
            cands.append({**c, "i": by[a], "j": by[b], "score": score})
    else:  # heuristic: sentence windows inside the length range, dense speech, no pronoun start
        for i in range(len(sents)):
            for j in range(i, len(sents)):
                L = sents[j]["end"] - sents[i]["start"]
                if L > mx:
                    break
                if L >= mn:
                    words = sum(len(s["text"].split()) for s in sents[i:j + 1])
                    cands.append({"i": i, "j": j, "score": round(words / L * 20, 1), "title": sents[i]["text"][:60],
                                  "hook_text": " ".join(sents[i]["text"].split()[:7]), "why": "dense speech window (no Claude)"})
                    break
    for c in cands:
        first = sents[c["i"]]["text"].split()[0].lower().strip(",.?!\"'") if sents[c["i"]]["text"] else ""
        if first in PRONOUN_START:
            c["score"] -= 12
        if not C.END.search(sents[c["j"]]["text"]):
            c["score"] -= 6
    cands.sort(key=lambda c: -c["score"])
    chosen = []
    for c in cands:
        if all(c["j"] < x["i"] or c["i"] > x["j"] for x in chosen):
            if len(chosen) >= lo and chosen and c["score"] < 0.8 * chosen[0]["score"]:
                break                              # past the minimum count, keep only clips close to the best one
            chosen.append(c)
        if len(chosen) >= hi:
            break
    out = []
    chosen.sort(key=lambda c: c["i"])
    for n, c in enumerate(chosen):
        a = max(0.0, sents[c["i"]]["start"] - 0.2, out[-1]["out"] if out else 0.0)        # padding never overlaps the clip before
        b = sents[c["j"]]["end"] + 0.35
        if n + 1 < len(chosen):
            b = min(b, (sents[c["j"]]["end"] + sents[chosen[n + 1]["i"]]["start"]) / 2)
        out.append({"in": round(a, 3), "out": round(b, 3), "len": round(b - a, 1), "score": c["score"], "title": c.get("title", ""),
                    "hook_text": c.get("hook_text", ""), "why": c.get("why", ""), "first": sents[c["i"]]["text"], "last": sents[c["j"]]["text"],
                    "scores": {k: c.get(k) for k in ("hook", "flow", "value", "trend") if k in c}})
    return out, how


# ------------------------------------------------------------------ faces

def sample_faces(src: Path, t0: float, dur: float, info: dict, fps: float = 4.0) -> tuple[list[dict], str]:
    w = 640 if info["width"] >= info["height"] else 360
    h = int(round(w * info["height"] / info["width"] / 2) * 2)
    try:
        from vedit.stages.analyse import _detector
        engine, find = _detector(w, h)
    except Exception as e:  # noqa: BLE001
        C.log(f"[longform] no face detector ({e}): centre crop")
        return [], "none"
    import numpy as np
    out, prev = [], None
    for t, img in C.read_frames(src, t0, dur, w, h, fps):
        gray = img.mean(axis=2).astype(np.float32)
        faces = []
        for x, y, fw, fh, sc, mb in find(img):
            if sc < 0.6 or fw / w < 0.03:
                continue
            a0, b0, a1, b1 = [int(round(v)) for v in mb]
            a0, b0, a1, b1 = max(0, a0), max(0, b0), min(w, a1), min(h, b1)
            m = float(np.abs(gray[b0:b1, a0:a1] - prev[b0:b1, a0:a1]).mean()) if prev is not None and a1 > a0 + 1 and b1 > b0 + 1 else 0.0
            faces.append({"cx": (x + fw / 2) / w, "cy": (y + fh / 2) / h, "w": fw / w, "h": fh / h, "eyeY": (y + fh * 0.38) / h, "m": m})
        prev = gray
        out.append({"t": t, "faces": faces})
    return out, engine


def two_speakers(samples: list[dict]) -> tuple[float, float] | None:
    """Two people side by side for most of the clip: returns their x centres."""
    import numpy as np
    xs = np.array([f["cx"] for s in samples for f in s["faces"]])
    if len(samples) < 4 or len(xs) < 4:
        return None
    c = np.array([xs.min(), xs.max()])
    for _ in range(12):
        lab = np.abs(xs[:, None] - c[None, :]).argmin(axis=1)
        c = np.array([xs[lab == k].mean() if (lab == k).any() else c[k] for k in (0, 1)])
    if abs(c[1] - c[0]) < 0.22:
        return None
    both = sum(1 for s in samples if any(abs(f["cx"] - c[0]) < 0.12 for f in s["faces"]) and any(abs(f["cx"] - c[1]) < 0.12 for f in s["faces"]))
    return (float(c[0]), float(c[1])) if both / len(samples) >= 0.4 else None


def follow_path(samples: list[dict], pick, rect_w: float, rect_h: float, eye_frac: float, default=(0.5, 0.4), dead: float = 0.05) -> list[dict]:
    """Smoothed crop path: median of 5 samples, a dead zone so small head moves do not pan, 0.6 s eased moves."""
    import numpy as np
    pts = []
    for s in samples:
        f = pick(s["faces"])
        pts.append((s["t"], f["cx"], f["eyeY"]) if f else (s["t"], None, None))
    known = [(t, x, y) for t, x, y in pts if x is not None]
    if not known:
        r = C.fit_rect(default[0], default[1], rect_w, rect_h)
        return [{"t": 0.0, **r}]
    # fill gaps with the last known position
    filled, last = [], known[0]
    for t, x, y in pts:
        if x is not None:
            last = (t, x, y)
        filled.append((t, last[1], last[2]))
    xs = np.array([p[1] for p in filled]); ys = np.array([p[2] for p in filled])
    k = 5
    xm = np.array([np.median(xs[max(0, i - k // 2): i + k // 2 + 1]) for i in range(len(xs))])
    ym = np.array([np.median(ys[max(0, i - k // 2): i + k // 2 + 1]) for i in range(len(ys))])
    hold_x, hold_y = float(xm[0]), float(ym[0])
    keys = [{"t": 0.0, **C.fit_rect(hold_x, hold_y - rect_h * (eye_frac - 0.5), rect_w, rect_h)}]
    for (t, _, _), x, y in zip(filled, xm, ym):
        if abs(x - hold_x) > dead * 1.0 or abs(y - hold_y) > dead * 1.6:
            hold_x, hold_y = float(x), float(y)
            r = C.fit_rect(hold_x, hold_y - rect_h * (eye_frac - 0.5), rect_w, rect_h)
            if t > keys[-1]["t"] + 0.05:
                keys.append({"t": round(t, 3), **{f: keys[-1][f] for f in "xywh"}})
            keys.append({"t": round(t + 0.6, 3), **r})
    return keys


def plan_layout(samples: list[dict], info: dict, want: str, size: tuple[int, int]) -> dict:
    W, H = size
    sa = info["width"] / info["height"]
    pair = two_speakers(samples) if want in ("auto", "stacked") else None
    if want == "stacked" and not pair:
        C.log("[longform] stacked asked for but two speakers were not found together: single layout")
    if pair:
        ph = H // 2
        k = (W / ph) / sa                     # normalised w / h for a panel of W x ph pixels
        sizes = [f["h"] for s in samples for f in s["faces"]] or [0.2]
        import numpy as np
        rh = float(min(1.0, max(0.45, np.median(sizes) * 3.4)))
        rw = min(1.0, rh * k)
        rh = rw / k
        panels = []
        for j, cx in enumerate(sorted(pair)):
            def pick(faces, cx=cx):
                near = [f for f in faces if abs(f["cx"] - cx) < 0.15]
                return max(near, key=lambda f: f["w"]) if near else None
            panels.append((follow_path(samples, pick, rw, rh, 0.42, default=(cx, 0.4)), (0, j * ph, W, ph)))
        return {"layout": "stacked", "panels": panels, "speakers": [round(x, 3) for x in sorted(pair)]}
    rw = min(1.0, (W / H) / sa)
    rh = min(1.0, rw * sa / (W / H))

    def main_face(faces):
        return max(faces, key=lambda f: f["w"] * (1 + min(f["m"], 10) / 10)) if faces else None
    keys = follow_path(samples, main_face, rw, rh, 0.38)
    return {"layout": "single", "panels": [(keys, (0, 0, W, H))]}


# ------------------------------------------------------------------ main

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video")
    ap.add_argument("--count", default="3-5", help="clips to keep: N or LO-HI (default 3-5, the best ones only)")
    ap.add_argument("--min", type=float, default=30.0)
    ap.add_argument("--max", type=float, default=60.0)
    ap.add_argument("--out", type=Path)
    ap.add_argument("--quality", choices=["draft", "final"], default="draft")
    ap.add_argument("--layout", choices=["auto", "single", "stacked"], default="auto")
    ap.add_argument("--whisper-model", default="small")
    ap.add_argument("--no-claude", action="store_true", help="pick with the timing heuristic")
    ap.add_argument("--no-face", action="store_true", help="centre crop, no face tracking")
    ap.add_argument("--pick-only", action="store_true", help="transcribe and pick, render nothing")
    ap.add_argument("--limit-render", type=int, default=0, help="render only the first N picked clips (tests)")
    a = ap.parse_args()
    src = Path(a.video).expanduser().resolve()
    info = C.probe(src)
    tag = hashlib.sha1(str(src).encode()).hexdigest()[:6]
    out = (a.out or C.BATCH / "work/_upgrade/modes/longform" / f"{src.stem[:24]}_{tag}").resolve()
    out.mkdir(parents=True, exist_ok=True)
    C.log(f"[longform] {src.name}: {info['duration']:.0f} s {info['width']}x{info['height']} -> {out}")

    tx = C.transcribe(src, out, a.whisper_model)
    sents = C.sentences(C.words_of(tx))
    lo, hi = parse_count(a.count)
    moments, how = pick_moments(sents, lo, hi, a.min, a.max, not a.no_claude)
    C.log(f"[longform] picked {len(moments)} moments with {how}")
    size = (540, 960) if a.quality == "draft" else (1080, 1920)
    crf = 28 if a.quality == "draft" else 18
    takes, results = {}, []
    tx_dir = out / "handoff/tx"
    tx_dir.mkdir(parents=True, exist_ok=True)
    for k, m in enumerate(moments):
        cid = f"LF{tag}{k}"
        entry = {"clip": cid, "src": str(src), "a": m["in"], "b": m["out"], "kw": "", "title": m["title"], "hook_text": m["hook_text"],
                 "style": "a", "mode": "longform", "music": False, "score": m["score"], "why": m["why"], "picked_by": how}
        if not a.pick_only and (not a.limit_render or k < a.limit_render):
            samples, engine = ([], "off") if a.no_face else sample_faces(src, m["in"], m["out"] - m["in"], info)
            plan = plan_layout(samples, info, a.layout, size)
            clip = out / f"clip_{k}.mp4"
            C.render_layout(src, m["in"], m["out"] - m["in"], clip, size, plan["panels"], fps=30.0, crf=crf)
            keys0 = plan["panels"][0][0]
            import numpy as np
            entry.update({"reframed": str(clip), "layout": plan["layout"], "faceEngine": engine,
                          "faceCoverage": round(sum(1 for s in samples if s["faces"]) / max(1, len(samples)), 3),
                          "cropKeys": [p[0] for p in plan["panels"]]})
            if plan["layout"] == "single":   # the static head crop the reel builder takes as TUNE[NN]["head_crop"]
                entry["head_crop"] = {f: round(float(np.median([kk[f] for kk in keys0])), 4) for f in "xywh"}
            if plan.get("speakers"):
                entry["speakers"] = plan["speakers"]
        takes[cid] = entry
        results.append({"id": cid, **{k2: entry.get(k2) for k2 in ("a", "b", "title", "hook_text", "score", "layout", "reframed", "faceCoverage")},
                        "len": m["len"], "first": m["first"], "last": m["last"]})
    for cid in takes:      # build.py reads tx/<clip>.json in source time, the take window is a..b: same as the card takes
        shutil.copy(out / "transcript.json", tx_dir / f"{cid}.json")
    C.write_json(out / "handoff/takes_add.json", takes)
    C.write_json(out / "clips.json", {"source": str(src), "duration": info["duration"], "pickedBy": how, "count": [lo, hi],
                                      "range": [a.min, a.max], "clips": results})
    for r in results:
        print(f"{r['id']}  {r['a']:7.1f}-{r['b']:7.1f}  ({r['len']:.0f} s, score {r['score']})  {r.get('layout') or '-'}  {r['title']}")
    print(f"handoff: {out / 'handoff/takes_add.json'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
