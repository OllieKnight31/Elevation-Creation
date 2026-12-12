#!/usr/bin/env python3
"""adopt.py <video> --kw WORD --title "Title of the reel" [options]: take ANY talking-head video and make it a reel the pipeline
can edit. Phone or camera, vertical or wide, any resolution.

What it does:
  1. Reframes the video to the framing the styled builder is designed around: a 2304 x 1296 frame with the speaker's face at
     a set size and place (found with face detection), 30 fps. Space the video does not cover is filled with a soft blur
     of itself. HDR phone footage is tone mapped. The original file is never changed.
  2. Transcribes it with word times into tx/<CLIP>.json.
  3. Adds the reel to takes.json under the next free number, with the take window (first word to last word).
  4. Writes work/<NN>/adopt.json (framing facts, the sentences with their times) and prints a draft of the BEATS and SCENES
     entries to paste into beats.py and scenes.py and then improve.

Options:
  --kw WORD        the word viewers comment (the CTA lockup at the end). Required: the last scene always shows it.
  --title "..."    the reel's title (no apostrophes)
  --a S --b S      take window in seconds of the video (default: just before the first word to just after the last)
  --id NN          reel number to use (default: the next free one)
  --style X        look: a, b, custom, custom2 (default: the rotation)
  --script FILE    the script that was read, one sentence a line (helps the retake catcher pick the best take)
  --model NAME     faster-whisper model (default small; medium is slower and more exact)
  --lang CODE      spoken language (default en)
  --no-reframe     the video already has the pipeline's framing (2304 x 1296, speaker in the centre third)
Then: write BEATS and SCENES, ./ingest.sh NN, ./render_all.sh NN, ./render_styled.sh NN."""
import argparse
import json
import os
import statistics as st
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(HERE / "modes"))
import paths as P       # noqa: E402
import common as C      # noqa: E402

# the framing the styled builder expects, measured on the takes it was designed with (styles.SRC_CX, layout.HEAD_CROP)
SRC_W, SRC_H = 2304, 1296
REF_FACE_H = 0.21        # face height as a share of the frame height
REF_CX, REF_CY = 0.490, 0.40
COL = (0.332, 0.3164)    # the 9:16 column the face scenes show: x and width as shares of the frame width
HAIR = 0.22              # top of the hair sits about this share of the face height above the face box
MAX_UP = 3.0             # never enlarge the picture more than this


def ev(v):
    return int(round(v / 2) * 2)


def face_facts(src, info, a, b):
    """Median face of the main speaker over the take: {cx, cy, h} as shares of the video, or None."""
    import longform as LF
    dur = max(2.0, (b - a) if b else info["duration"])
    smp, engine = LF.sample_faces(src, a or 0.0, min(dur, 90.0), info, fps=2)
    f = [max(s["faces"], key=lambda x: x["h"]) for s in smp if s["faces"]]
    if len(f) < 3:
        return None, engine
    tops = sorted(x["cy"] - x["h"] / 2 for x in f)
    return {"cx": st.median(x["cx"] for x in f), "cy": st.median(x["cy"] for x in f), "h": st.median(x["h"] for x in f),
            "top": tops[max(0, len(tops) // 20)], "seen": round(len(f) / max(1, len(smp)), 2)}, engine


def plan_frame(info, face, fill=False):
    """Scale and offset that put the speaker where the builder expects. Returns (scale, ox, oy, facts)."""
    sw, sh = info["width"], info["height"]
    col_x0, col_w = COL[0] * SRC_W, COL[1] * SRC_W
    cover = max(col_w / sw, SRC_H / sh)                       # scale at which the video fills the face column
    notes = []
    if face:
        s = REF_FACE_H * SRC_H / (face["h"] * sh)
        if fill:                                              # --fill (2026-12-08, phone selfies): the picture always covers the face column, never a blurred strip
            s = cover
        elif s < cover:                                         # face is bigger than the reference (filmed close): let it be up to a quarter bigger before blur shows
            s = min(cover, s * 1.25)
        if s > MAX_UP:
            notes.append(f"the speaker is small in the frame: enlarged {MAX_UP:.1f}x (the limit), so the face will look a little small")
            s = MAX_UP
        elif s > 1.8:
            notes.append(f"the speaker is far from the camera: enlarged {s:.1f}x, so the picture will be softer")
        ox, oy = REF_CX * SRC_W - face["cx"] * sw * s, REF_CY * SRC_H - face["cy"] * sh * s
    else:
        s = cover
        ox, oy = col_x0 + col_w / 2 - sw * s / 2, (SRC_H - sh * s) / 3      # no face found: centre, a third of the spare height above
        notes.append("no face was found: centred the picture. Check the framing on the contact sheet")
    w2, h2 = sw * s, sh * s
    # keep the face column covered whenever the scaled video is big enough to cover it
    if w2 >= col_w:
        ox = min(col_x0, max(col_x0 + col_w - w2, ox))
    if h2 >= SRC_H:
        oy = min(0.0, max(SRC_H - h2, oy))
    covered = ox <= col_x0 + 1 and ox + w2 >= col_x0 + col_w - 1 and oy <= 1 and oy + h2 >= SRC_H - 1
    if not covered:
        notes.append("the video is framed tighter than the layout needs: the edges of the face scenes are filled with a soft blur")
    facts = {"scale": round(s, 4), "ox": round(ox), "oy": round(oy), "covered": covered}
    if face:
        fh = face["h"] * sh * s / SRC_H
        ftop = (oy + face["top"] * sh * s) / SRC_H
        facts.update({"faceH": round(fh, 4), "faceTop": round(ftop, 4), "head_row": round(max(0.02, ftop - HAIR * fh), 4),
                      "faceCx": round((ox + face["cx"] * sw * s) / SRC_W, 4)})
        if fh > REF_FACE_H * 1.32:
            notes.append("the face is large in the frame (filmed close up): captions may sit close to the chin. Film from the chest up with space above the head for the best result")
    return s, ox, oy, facts, notes


def is_hdr(src):
    r = C.sh(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=color_transfer", "-of", "csv=p=0", src], check=False)
    return r.stdout.strip() in ("arib-std-b67", "smpte2084")


def reframe(src, out, info, s, ox, oy):
    sw, sh = info["width"], info["height"]
    pre = ""
    if is_hdr(src):
        have = subprocess.run(["ffmpeg", "-hide_banner", "-filters"], capture_output=True, text=True).stdout
        if " zscale " in have and " tonemap " in have:
            pre = "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,"
        else:
            C.log("[adopt] HDR video and this ffmpeg has no zscale filter: colours may look washed out (brew install ffmpeg fixes it)")
    fc = (f"[0:v]{pre}fps=30,split[a][b];"
          f"[a]scale={SRC_W}:{SRC_H}:force_original_aspect_ratio=increase,crop={SRC_W}:{SRC_H},scale=288:162,boxblur=6:2,scale={SRC_W}:{SRC_H},eq=brightness=-0.06[bg];"
          f"[b]scale={ev(sw * s)}:{ev(sh * s)}:flags=lanczos[fg];"
          f"[bg][fg]overlay={round(ox)}:{round(oy)},format=yuv420p[v]")
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".part.mp4")
    C.sh(["ffmpeg", "-v", "error", "-y", "-i", src, "-filter_complex", fc, "-map", "[v]", "-map", "0:a:0", "-c:v", "libx264", "-preset", "fast", "-crf", "17",
          "-c:a", "aac", "-b:a", "256k", "-ac", "2", "-ar", "48000", "-movflags", "+faststart", tmp])
    tmp.replace(out)


WHISPER = r'''
import json, sys
from faster_whisper import WhisperModel
src, out, model, lang = sys.argv[1:5]
m = WhisperModel(model, device="cpu", compute_type="int8")
segs, info = m.transcribe(src, language=lang, word_timestamps=True, beam_size=5, vad_filter=True, vad_parameters={"min_silence_duration_ms": 400})
S = []
for s in segs:
    S.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
              "words": [{"start": round(w.start, 2), "end": round(w.end, 2), "word": w.word, "probability": round(w.probability, 3)} for w in (s.words or [])]})
json.dump({"metadata": {"model": model, "language": lang, "by": "adopt.py"}, "segments": S, "text": " ".join(x["text"] for x in S)}, open(out, "w"))
'''


def transcribe(src, out, model, lang):
    py = HERE / ".venv-upgrade/bin/python"
    if not py.exists():
        raise SystemExit("the pipeline's Python (.venv-upgrade) is missing: run ./doctor.sh --fix first")
    wav = out.with_suffix(".wav")
    C.sh(["ffmpeg", "-v", "error", "-y", "-i", src, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", wav])
    try:
        C.sh([py, "-c", WHISPER, wav, out, model, lang])
    finally:
        wav.unlink(missing_ok=True)
    return json.loads(out.read_text())


def draft(nn, tx, a, b, kw):
    """One beat per sentence, scenes of roughly 6 to 10 s. A starting point: the headlines need writing."""
    words = [w for s in tx["segments"] for w in s.get("words", []) if a <= w["start"] < b]
    sents, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        if nxt is None or w["word"].strip()[-1:] in ".!?" or nxt["start"] - w["end"] > 0.8 or len(cur) >= 28:
            sents.append(cur); cur = []
    beats = []
    for k, s in enumerate(sents):
        lo = round(max(a, s[0]["start"] - 0.05), 2)
        hi = round((sents[k + 1][0]["start"] - 0.05) if k + 1 < len(sents) else min(b, s[-1]["end"] + 0.4), 2)
        beats.append((k + 1, lo, hi, " ".join(w["word"].strip() for w in s)))
    scenes, group, t0 = [], [], None
    for bt in beats:
        t0 = bt[1] if t0 is None else t0
        group.append(bt)
        if bt[2] - t0 >= 6.0 or bt is beats[-1]:
            scenes.append(group); group, t0 = [], None
    if len(scenes) >= 2 and scenes[-1][-1][2] - scenes[-1][0][1] < 2.5:       # a very short last scene: the CTA joins the one before
        scenes[-2] += scenes.pop()
    lines = [f' "{nn}": [' + ",".join(f"({k},{lo},{hi})" for k, lo, hi, _ in beats) + "],"]
    sc = []
    for i, g in enumerate(scenes):
        said = " ".join(x[3] for x in g)
        heads = ['("LINE ONE", "line <em>two</em>")'] * len(g)        # one headline for each beat of the scene
        if i == len(scenes) - 1:
            heads[-1] = '("Comment", "<em>%s</em>")' % kw
        sc.append(f'        ({[x[0] for x in g]}, H, [{", ".join(heads)}], None),   # {said[:110]}')
    return beats, "\n".join(lines), f' "{nn}": [\n' + "\n".join(sc).replace("        (", "        (", 1) + "\n       ],"


def main():
    ap = argparse.ArgumentParser(description="Make any talking-head video a reel the pipeline can edit.")
    ap.add_argument("video"); ap.add_argument("--kw", required=True); ap.add_argument("--title", required=True)
    ap.add_argument("--a", type=float); ap.add_argument("--b", type=float); ap.add_argument("--id"); ap.add_argument("--style")
    ap.add_argument("--script"); ap.add_argument("--model", default="small"); ap.add_argument("--lang", default="en")
    ap.add_argument("--no-reframe", action="store_true")
    ap.add_argument("--fill", action="store_true", help="phone selfie filmed close: scale so the video always fills the face column")
    args = ap.parse_args()
    C.ensure_runtime()
    src = Path(args.video).expanduser().resolve()
    if not src.exists():
        raise SystemExit(f"no such video: {src}")
    info = C.probe(src)
    if not info["hasAudio"]:
        raise SystemExit("the video has no sound: a talking-head reel needs the voice")
    if info["duration"] > 600 and args.a is None:
        raise SystemExit("the video is over 10 minutes: cut it into clips first with python3 modes/longform.py <video>, or give --a and --b")
    takes_f = HERE / "takes.json"
    takes = json.loads(takes_f.read_text()) if takes_f.exists() else {}
    nn = args.id or next(f"{i:02d}" for i in range(1, 100) if f"{i:02d}" not in takes)
    if len(nn) not in (2, 3):  # 2026-12-08: reels passed 99
        raise SystemExit("--id must be two characters, like 07")
    kw = args.kw.upper().strip()
    title = args.title.replace("'", "").replace("’", "")
    clip = "V" + nn + "".join(ch for ch in src.stem if ch.isalnum())[:10]
    work = HERE / "work" / nn; work.mkdir(parents=True, exist_ok=True)

    if args.no_reframe:
        norm, facts, notes, engine = src, {}, [], "off"
    else:
        face, engine = face_facts(src, info, args.a, args.b)
        s, ox, oy, facts, notes = plan_frame(info, face, fill=args.fill)
        norm = P.RAW / "_src" / f"{clip}.mp4"
        C.log(f"[adopt] reframing {info['width']}x{info['height']} to the reel framing (scale {s:.2f}) ...")
        reframe(src, norm, info, s, ox, oy)

    (HERE / "tx").mkdir(exist_ok=True)
    C.log(f"[adopt] transcribing ({args.model}) ...")
    tx = transcribe(norm, HERE / "tx" / f"{clip}.json", args.model, args.lang)
    words = [w for s in tx["segments"] for w in s.get("words", [])]
    if len(words) < 5:
        raise SystemExit("almost no speech was found in the video: check the sound, or the language (--lang)")
    a = args.a if args.a is not None else round(max(0.0, words[0]["start"] - 0.4), 2)
    b = args.b if args.b is not None else round(min(info["duration"], words[-1]["end"] + 0.7), 2)

    style = (args.style or "").lower()
    if not style:
        import styles as ST
        rot = ST.BRAND["rotation"] if getattr(ST, "BRAND", None) else ["a", "b"]
        prev = [str(t.get("style", "")).lower() for t in takes.values()]
        style = next((x for x in rot if not prev or x != prev[-1]), rot[0])
    take = {"clip": clip, "src": str(norm), "a": a, "b": b, "kw": kw, "title": title, "style": style, "mode": "adopted", "grade": False, "orig": str(src)}
    if facts.get("head_row") is not None:
        take["head_row"] = facts["head_row"]
    if args.script:
        take["script"] = str(Path(args.script).expanduser().resolve())
    takes[nn] = take
    takes_f.write_text("{" + ",\n ".join(f"{json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in takes.items()) + "}\n")

    beats, beats_txt, scenes_txt = draft(nn, tx, a, b, kw)
    C.write_json(work / "adopt.json", {"reel": nn, "clip": clip, "source": str(src), "reframed": str(norm), "video": info, "faceEngine": engine, "framing": facts,
                                       "notes": notes, "a": a, "b": b, "sentences": [{"beat": k, "lo": lo, "hi": hi, "text": t} for k, lo, hi, t in beats]})
    print(f"\nReel {nn} adopted: {src.name} ({info['width']}x{info['height']}, {info['duration']:.0f} s), take {a} to {b} s, look {style}, keyword {kw}")
    for n in notes:
        print(f"  note: {n}")
    print(f"\nSentences (video seconds). A line said twice is a retake: keep the last good one, leave the other out of BEATS.")
    for k, lo, hi, t in beats:
        print(f"  {k:2d}  {lo:7.2f} to {hi:7.2f}  {t}")
    print(f"\nDraft for beats.py (inside BEATS):\n{beats_txt}\n\nDraft for scenes.py (inside SCENES). Write a real two line headline for every beat of every scene\n"
          f"(short, at most about 16 letters a line, <em> around the key word, no numbers written as digits or words):\n{scenes_txt}\n")
    print(f"Next: put both in, then ./ingest.sh {nn} && ./render_all.sh {nn} && ./render_styled.sh {nn}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
