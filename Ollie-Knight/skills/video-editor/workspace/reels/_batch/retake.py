#!/usr/bin/env python3
"""Automatic retake and false start catcher.

usage: retake.py <NN> [--no-gemini] [--model small.en] [--quiet]
Writes work/<NN>/retakes.json and prints every proposed cut in take seconds (after the 10% speed-up),
with the words removed, the words kept and a score, so a doubtful cut can be undone with
TUNE[N]["keep"] = [(from, to)] in fixes.py. TUNE[N]["retake"] = False switches the catcher off for a reel.

How it works:
 1. silero VAD (the MIT ONNX model shipped inside faster-whisper) finds the speech islands in the take audio.
 2. Each island is transcribed on its own with faster-whisper and word timestamps, so a re-read line
    can never be merged into its neighbour.
 3. Islands whose words cover their speech poorly are flagged.
 4. Each island is compared with the next ones and with the reel's script (RapidFuzz):
      repeat       the island is said again straight after (near duplicate, or a fragment then the full line)
      cut-off      the later island is a shorter copy of the start of the earlier one: the later one goes
      false start  a short island that matches no script line, right before an island that opens a script line
    The LAST complete take is kept; cut edges sit in the middle of the silences around the island.
 5. Optional: a Gemini listening pass on the doubtful (false start) cuts only. No key or no credits: skipped.
Runs in .venv-upgrade (faster-whisper MIT, rapidfuzz MIT). Island transcripts are cached in work/<NN>/retake_cache.json.
"""
import base64, hashlib, io, json, os, re, sys, time, urllib.request, wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import paths as P  # noqa: E402
ROOT, SCRIPTS, APP, ENV = P.ROOT, P.SCRIPTS, P.APP, P.HOME_ENV
FILLERS = {"uh", "um", "erm", "er", "ah", "hmm", "mm", "uhm"}
SR = 16000
VERSION = 3


def norm_tokens(text):
    t = re.sub(r"[^\w' ]", " ", text.lower().replace("-", " "))
    return [w for w in (re.sub(r"'(d|ll|ve|s|re|m)$", "", x).strip("'") for x in t.split()) if w and w not in FILLERS]


def script_sentences(n):
    take = json.loads((HERE / "takes.json").read_text()).get(n, {})
    if take.get("script"):                      # a take with its own script file: one sentence a line
        f = Path(take["script"])
        return [x for line in (f.read_text().splitlines() if f.exists() else []) for x in re.split(r"(?<=[.!?])\s+", line.strip().strip('"')) if norm_tokens(x)]
    if take.get("src"):                         # someone's own video with no script: never match it to one of the numbered scripts
        return []
    f = SCRIPTS / f"script-{n}.md"
    if not f.exists():
        return []
    out = []
    for line in f.read_text().splitlines():
        if not re.match(r"^(\d+\.|CTA:)", line.strip()):
            continue
        for q in re.findall(r'"([^"]+)"', line):
            out += [s for s in re.split(r"(?<=[.!?])\s+", q) if norm_tokens(s)]
    return out


def paths(n):
    take = json.loads((HERE / "takes.json").read_text())[n]
    pid = json.loads((ROOT / "raw" / take["clip"] / "project.json").read_text())["id"]
    pdir = APP / "data/projects" / pid
    sp = float(json.loads((pdir / "work/speed.json").read_text())["speed"])
    return take, pdir, sp


def audio_key(wav):
    st = wav.stat()
    return f"{st.st_size}:{int(st.st_mtime)}"


def islands(audio):
    from faster_whisper.vad import get_speech_timestamps, VadOptions
    ts = get_speech_timestamps(audio, VadOptions(threshold=0.5, min_silence_duration_ms=250, speech_pad_ms=60, min_speech_duration_ms=150))
    return [(t["start"] / SR, t["end"] / SR) for t in ts]


def transcribe(audio, isl, model_name, cache):
    from faster_whisper import WhisperModel
    model = None
    out = []
    for s, e in isl:
        key = f"{model_name}:{s:.3f}:{e:.3f}"
        if key not in cache:
            if model is None:
                model = WhisperModel(model_name, device="cpu", compute_type="int8")
            segs, _ = model.transcribe(audio[int(s * SR):int(e * SR)], language="en", word_timestamps=True, beam_size=5,
                                       condition_on_previous_text=False, temperature=0, vad_filter=False)
            cache[key] = [[w.word.strip(), round(s + w.start, 3), round(s + w.end, 3), round(w.probability, 3)] for sg in segs for w in sg.words]
        words = cache[key]
        text = " ".join(w[0] for w in words)
        speech = sum(min(w[2], e) - max(w[1], s) for w in words if w[2] > w[1])
        out.append({"start": round(s, 3), "end": round(e, 3), "text": text, "tokens": norm_tokens(text), "words": words,
                    "coverage": round(speech / max(0.01, e - s), 2), "flag": not words or speech / max(0.01, e - s) < 0.35})
    return out


def prefix_score(a, b):
    """How well token list a matches the start of token list b (0 to 100)."""
    from rapidfuzz import fuzz
    if not a or not b:
        return 0.0
    sa = " ".join(a)
    hi = min(len(b), len(a) + 2)
    return max(fuzz.ratio(sa, " ".join(b[:k])) for k in range(min(hi, max(1, len(a) - 1)), hi + 1))


def script_match(tokens, sents):
    """(best partial match of the tokens inside any script sentence, best match of the tokens as the opening of a script sentence)."""
    from rapidfuzz import fuzz
    if not tokens or not sents:
        return 0.0, 0.0
    s, n, inside = " ".join(tokens), len(tokens), 0.0
    for x in sents:                       # word windows, so a short fragment cannot score on a few shared letters
        tx = norm_tokens(x)
        for L in range(max(1, n - 1), n + 2):
            for k in range(0, max(1, len(tx) - L + 1)):
                inside = max(inside, fuzz.ratio(s, " ".join(tx[k:k + L])))
    opens = max(prefix_score(tokens[:6], norm_tokens(x)) for x in sents)
    return inside, opens


def detect(isl, sents, lo, hi):
    """Retake candidates over the islands that sit in the kept span [lo, hi] of the take."""
    cuts = []
    idx = [i for i, x in enumerate(isl) if x["end"] > lo and x["start"] < hi]
    for p, i in enumerate(idx):
        a = isl[i]
        ta = a["tokens"]
        if not ta or a["flag"]:
            continue
        for j in idx[p + 1:p + 3]:
            b = isl[j]
            if b["start"] - a["end"] > 3.0:
                break
            tb = b["tokens"]
            if not tb:
                continue
            # a near duplicate, or a fragment of the line followed by the full line: drop the earlier one
            if len(ta) >= 2:
                sc = prefix_score(ta, tb)
                if sc >= 72:
                    if len(tb) < len(ta) and prefix_score(tb, ta) >= 80 and b["end"] - b["start"] < a["end"] - a["start"]:
                        cuts.append({"rule": "cut-off", "score": round(sc), "cut": j, "keep": i})
                    else:
                        cuts.append({"rule": "repeat", "score": round(sc), "cut": i, "keep": j, "drop_between": list(range(i + 1, j))})
                    break
            if j != i + 1:
                continue
            # a short unscripted fragment straight before an island that opens a script line
            dur = a["end"] - a["start"]
            if sents and len(ta) <= 4 and dur <= 1.3 and b["start"] - a["end"] <= 1.5:
                inside, _ = script_match(ta, sents)
                _, opens = script_match(tb, sents)
                if inside < 70 and opens >= 75:
                    cuts.append({"rule": "false start", "score": round(min(opens, 100 - inside)), "cut": i, "keep": j, "doubt": True})
            break
    # one decision per island, earliest rule wins
    seen, out = set(), []
    for c in cuts:
        if c["cut"] in seen:
            continue
        seen.add(c["cut"])
        out.append(c)
    return out


def edges(isl, i, take_dur):
    """Cut edges for island i: the middle of the silence before and after it."""
    a = isl[i]
    prev_end = isl[i - 1]["end"] if i else max(0.0, a["start"] - 0.3)
    next_start = isl[i + 1]["start"] if i + 1 < len(isl) else min(take_dur, a["end"] + 0.3)
    x = max(prev_end, a["start"] - 0.3, (prev_end + a["start"]) / 2)
    y = min(next_start, a["end"] + 0.3, (a["end"] + next_start) / 2)
    return round(x, 2), round(y, 2)


def gemini_key():
    if os.environ.get("GEMINI_API_KEY"):
        return os.environ["GEMINI_API_KEY"]
    if ENV.exists():
        for line in ENV.read_text().splitlines():
            if line.startswith("GEMINI_API_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return None


def gemini_check(audio, x, y, kept_text):
    """Ask Gemini whether [x, y] is a false start before the kept line. True, False, or None when unavailable."""
    key = gemini_key()
    if not key:
        return None, "no GEMINI_API_KEY"
    import numpy as np
    seg = audio[int(max(0, x - 0.3) * SR):int((y + 3.0) * SR)]
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(seg, -1, 1) * 32767).astype("<i2").tobytes())
    prompt = (f"This clip is from a scripted talking-head video. The intended line is: \"{kept_text}\". "
              f"Listen to the first {y - x + 0.3:.1f} seconds. Is that opening a false start, stumble or abandoned attempt that the speaker "
              "then restarts, so an editor would cut it? Answer with one word: YES or NO.")
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/wav", "data": base64.b64encode(buf.getvalue()).decode()}}, {"text": prompt}]}],
            "generationConfig": {"temperature": 0}}
    req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
                                 data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            txt = json.loads(r.read())["candidates"][0]["content"]["parts"][0]["text"].strip().upper()
        return txt.startswith("YES"), txt[:20]
    except Exception as e:  # no credits, quota, network: skip cleanly
        return None, f"skipped ({type(e).__name__}: {str(e)[:80]})"


def run(n, use_gemini=True, model_name="small.en", quiet=False):
    from faster_whisper import decode_audio
    take, pdir, sp = paths(n)
    wav = pdir / "work/audio.wav"
    W = HERE / "work" / n
    W.mkdir(parents=True, exist_ok=True)
    cfile = W / "retake_cache.json"
    akey = audio_key(wav)
    cache = {}
    if cfile.exists():
        c = json.loads(cfile.read_text())
        if c.get("audio") == akey:
            cache = c.get("islands", {})
    audio = decode_audio(str(wav), SR)
    take_dur = len(audio) / SR
    sys.path.insert(0, str(HERE))
    from beats import BEATS
    bb = [((lo - take["a"]) / sp, (hi - take["a"]) / sp) for _b, lo, hi in BEATS[n]]
    lo, hi = max(0.0, min(b[0] for b in bb) - 1.0), min(take_dur, max(b[1] for b in bb) + 1.0)
    t0 = time.time()
    isl = [x for x in islands(audio)]
    isl = transcribe(audio, isl, model_name, cache)
    cfile.write_text(json.dumps({"audio": akey, "islands": cache}))
    sents = script_sentences(n)
    found = detect(isl, sents, lo, hi)
    cuts = []
    for c in found:
        i, k = c["cut"], c["keep"]
        x, y = edges(isl, i, take_dur)
        for m in c.get("drop_between", []):        # filler islands between the two takes go too
            if not isl[m]["tokens"]:
                y = edges(isl, m, take_dur)[1]
        entry = {"from": x, "to": y, "rule": c["rule"], "score": c["score"], "removed": isl[i]["text"], "kept": isl[k]["text"],
                 "kept_at": [isl[k]["start"], isl[k]["end"]], "doubtful": bool(c.get("doubt"))}
        if c.get("doubt") and use_gemini:
            ok, why = gemini_check(audio, x, y, isl[k]["text"])
            entry["gemini"] = why
            if ok is False:
                entry["skipped"] = "Gemini heard no false start"
        cuts.append(entry)
    res = {"version": VERSION, "reel": n, "audio": akey, "model": model_name, "unit": "take seconds after the speed-up",
           "span": [round(lo, 2), round(hi, 2)], "cuts": [c for c in cuts if "skipped" not in c], "skipped": [c for c in cuts if "skipped" in c],
           "flagged": [{"from": x["start"], "to": x["end"], "text": x["text"], "coverage": x["coverage"]} for x in isl if x["flag"] and lo < x["end"] and x["start"] < hi],
           "islands": [{k: x[k] for k in ("start", "end", "text", "coverage")} for x in isl], "seconds": round(time.time() - t0, 1)}
    (W / "retakes.json").write_text(json.dumps(res, indent=1) + "\n")
    if not quiet:
        print(f"reel {n}: {len(isl)} speech islands, {len(res['cuts'])} retake cuts, {len(res['flagged'])} flagged islands ({res['seconds']} s)")
        for c in res["cuts"]:
            print(f"  cut {c['from']:6.2f} to {c['to']:6.2f} s  [{c['rule']}, score {c['score']}{', doubtful' if c['doubtful'] else ''}]"
                  f"  removed: \"{c['removed']}\"  kept: \"{c['kept']}\"" + (f"  gemini: {c['gemini']}" if 'gemini' in c else ""))
        for c in res["skipped"]:
            print(f"  not cut {c['from']:6.2f} to {c['to']:6.2f} s: {c['skipped']} (\"{c['removed']}\")")
        for f in res["flagged"]:
            print(f"  flagged {f['from']:6.2f} to {f['to']:6.2f} s: poor word coverage {f['coverage']} \"{f['text']}\"")
        if res["cuts"]:
            print(f"  undo one with TUNE[\"{n}\"][\"keep\"] = [(from, to)] in fixes.py; switch off with TUNE[\"{n}\"][\"retake\"] = False")
    return res


if __name__ == "__main__":
    a = sys.argv[1:]
    model = a[a.index("--model") + 1] if "--model" in a else "small.en"
    run(__import__('re').match(r'\d+', a[0]).group(), use_gemini="--no-gemini" not in a, model_name=model, quiet="--quiet" in a)
