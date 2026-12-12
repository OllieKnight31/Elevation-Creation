"""halfword.py NN... [--fix]: find half words and stray sounds left in the cut of reel NN (2026-11-24, Ollie: "at 5 seconds i say half
a word ... make sure you are doing it for every single video so that the videos are seamless").

How (medium.en, word times):
  A. the whole reel as the viewer hears it (every kept piece of work/NN/cuts.json joined) is transcribed: the real line. Whisper
     smooths a half word away here, which is what makes it the reference.
  B. every kept piece is transcribed on its own: here a half word or false start does show ("include", "fe-", "so you know exac-").
  C. the words of B are lined up against A (difflib). A word of B with no counterpart in A (an extra word, not a different spelling
     of the same word), or any word cut off with a dash, is a fragment candidate.
  D. the candidate is located by B's word time and snapped to the speech burst around it (50 ms loudness frames); it is a FRAGMENT
     when that burst is short (0.6 s or less) and sits within 1.2 s of the piece's start or end (where joins leave them). Anything
     else is reported as CHECK for a human ear and never cut automatically.
--fix appends each fragment to work/NN/autocuts.json as [from, to, why] in take seconds; fixes.py adds those to TUNE[NN]["cut"] so
the next build.py NN cuts them. Exit 1 when a fragment was found (rebuild, then run again until it exits 0).
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HERE))
import paths as P  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402

SR, HOP = 16000, 800
_m = None


def model():
    global _m
    if _m is None:
        _m = WhisperModel("medium.en", device="cpu", compute_type="int8")
    return _m


def audio(raw, a, b):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(0, a):.3f}", "-to", f"{b:.3f}", "-i", str(raw), "-vn", "-ac", "1", "-ar", str(SR),
                        "-f", "s16le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.int16).astype(np.float32) / 32768.0


def words(x):
    segs, _ = model().transcribe(x, language="en", word_timestamps=True, condition_on_previous_text=False)
    return [(w.start, w.end, w.word.strip()) for s in segs for w in (s.words or [])]


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


def burst(x, t0, a, b, w0, w1):
    """The speech burst (take seconds) holding the word w0..w1 inside the piece a..b: grown out to the quiet on each side."""
    seg = x[int((a - t0) * SR): int((b - t0) * SR)]
    db = np.array([20 * np.log10(np.sqrt(np.mean(seg[i:i + HOP] ** 2)) + 1e-9) for i in range(0, max(1, len(seg) - HOP + 1), HOP)])
    if not len(db):
        return w0, w1
    quiet = db < max(db.max() - 22, np.percentile(db, 15) + 6)
    i0 = min(len(db) - 1, max(0, int((w0 - a) / 0.05))); i1 = min(len(db) - 1, max(i0, int((w1 - a) / 0.05)))
    while i0 > 0 and not quiet[i0 - 1]:
        i0 -= 1
    while i1 < len(db) - 1 and not quiet[i1 + 1]:
        i1 += 1
    return a + i0 * 0.05, a + (i1 + 1) * 0.05


def check(n):
    clip = json.loads((HERE / "takes.json").read_text())[n]["clip"]
    pid = json.loads((P.ROOT / "raw" / clip / "project.json").read_text())["id"]
    raw = P.APP / "data/projects" / pid / "source/raw.mp4"
    cuts = json.loads((HERE / f"work/{n}/cuts.json").read_text())["cuts"]
    pieces = [(a, b, beat, audio(raw, a, b)) for a, b, beat, _si in cuts]
    whole_t = words(np.concatenate([p[3] for p in pieces]))     # (start, end, text) in output seconds: the real line
    whole = [norm(w[2]) for w in whole_t]
    alone = []           # (take start, take end, text, piece index)
    for k, (a, b, beat, x) in enumerate(pieces):
        alone += [(a + w0, a + w1, t, k) for w0, w1, t in words(x)]
    sm = difflib.SequenceMatcher(None, [norm(w[2]) for w in alone], whole, autojunk=False)
    cand = set()
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "delete" or (op == "replace" and (i2 - i1) > (j2 - j1)):
            # extra words heard only piece by piece; in a replace keep the ones that do not sound like a word of A
            for i in range(i1, i2):
                if op == "delete" or not any(difflib.SequenceMatcher(None, norm(alone[i][2]), whole[j]).ratio() > 0.6 for j in range(j1, j2)):
                    cand.add(i)
    cand |= {i for i, w in enumerate(alone) if w[2].endswith("-")}
    # output time of each piece start, to cut a test window out of the joined audio
    starts, t = [], 0.0
    for a, b, beat, x in pieces:
        starts.append(t); t += len(x) / SR
    joined = np.concatenate([p[3] for p in pieces])
    try:
        editor = [e for e in json.loads((HERE / f"work/{n}/edl.json").read_text()).get("words", []) if e.get("start") is not None]
    except (OSError, ValueError):
        editor = []
    found, seen = [], set()
    for i in sorted(cand):
        w0, w1, txt, k = alone[i]
        a, b, beat, x = pieces[k]
        r0, r1 = burst(x, a, a, b, w0, w1)
        key = (k, round(r0, 2), round(r1, 2))
        if key in seen:
            continue
        seen.add(key)
        item = {"beat": beat, "heard": txt, "burst": [round(r0, 2), round(r1, 2)], "piece": [a, b]}
        c0, c1 = round(max(a, r0 - 0.03), 2), round(min(b, r1 + 0.03), 2)
        if r1 - r0 > 0.6 or min(r0 - a, b - r1) > 1.2 or c1 - c0 < 0.08:
            item.update(kind="CHECK", why="long or far from a join")
            found.append(item); continue
        # 2026-11-24 second reference (reel 75 nearly lost "Ogilvy"): the editor's own transcript of the cut (the captions' words,
        # work/NN/edl.json). A word it has at that moment, spelt alike, is a real word, never cut
        # (edl.json words are in take seconds, like the pieces)
        t_mid = (w0 + w1) / 2
        if any(abs((float(e["start"]) + float(e.get("end", e["start"]))) / 2 - t_mid) <= 0.6
               and difflib.SequenceMatcher(None, norm(e["text"]), norm(txt)).ratio() >= 0.5 for e in editor):
            item.update(kind="CHECK", why="the editor transcript has this word")
            found.append(item); continue
        # 2026-11-24 safety test (the first sweep would have cut real words like "Claude" and "date picker"): the window of the
        # joined audio around it, transcribed with and without the sound, must give exactly the same words
        o0, o1 = starts[k] + (c0 - a), starts[k] + (c1 - a)
        w_a, w_b = max(0.0, o0 - 4.0), min(len(joined) / SR, o1 + 4.0)
        without = np.concatenate([joined[int(w_a * SR): int(o0 * SR)], joined[int(o1 * SR): int(w_b * SR)]])
        # every word of the real line inside the window (one word of slack at each edge) must still be heard without it
        ref = [norm(w[2]) for w in whole_t if w_a + 0.3 <= (w[0] + w[1]) / 2 <= w_b - 0.3][1:-1]
        heard = [norm(w[2]) for w in words(without)]
        lost = 0       # a word of the line that is gone (a different spelling of the same word, claude/claw, is not lost)
        for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, ref, heard, autojunk=False).get_opcodes():
            if op == "delete":
                lost += i2 - i1
            elif op == "replace":
                lost += max(0, (i2 - i1) - (j2 - j1))
                lost += sum(1 for r, h in zip(ref[i1:i2], heard[j1:j2]) if difflib.SequenceMatcher(None, r, h).ratio() < 0.5)
        if "--debug" in sys.argv:
            print("   ref", ref, "\n   heard", heard, "\n   lost", lost)
        if ref and lost == 0:
            item.update(kind="FRAGMENT", cut=[c0, c1])
        else:
            item.update(kind="CHECK", why="taking it out loses a word of the line")
        found.append(item)
    return found


def main():
    fix = "--fix" in sys.argv
    bad = False
    for n in [a for a in sys.argv[1:] if not a.startswith("--")]:
        f = check(n)
        frags = [x for x in f if x["kind"] == "FRAGMENT"]
        print(f"== {n}: {len(frags)} fragment(s), {len(f) - len(frags)} to check by ear", flush=True)
        for x in f:
            print(f"  {x['kind']:8s} beat {x['beat']:>2}  heard '{x['heard']}'  burst {x['burst']} in piece {x['piece']}"
                  + (f"  -> cut {x['cut']}" if "cut" in x else ""), flush=True)
        if fix and frags:
            p = HERE / f"work/{n}/autocuts.json"
            old = json.loads(p.read_text()) if p.exists() else []
            have = {(c[0], c[1]) for c in old}
            old += [[x["cut"][0], x["cut"][1], f"half word '{x['heard']}' (halfword.py)"] for x in frags if tuple(x["cut"]) not in have]
            p.write_text(json.dumps(old, indent=1))
            print(f"  work/{n}/autocuts.json: {len(old)} cut(s)", flush=True)
        bad |= bool(frags)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
