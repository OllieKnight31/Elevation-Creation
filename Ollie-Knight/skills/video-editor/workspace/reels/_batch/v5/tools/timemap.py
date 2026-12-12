#!/usr/bin/env python3
"""timemap.py NN [--tag cut1209] [--pair OLD:NEW ...]: write v5/reels/NN/timemap.json after a re-cut, for tools/retime.py.

Old cut: work/NN/edl.style.json.bak-TAG (aroll) + v5/public/reels/NN/words.json.bak-TAG (old output seconds).
New cut: work/NN/edl.style.json (aroll) + v5/public/reels/NN/words.json (written by prep.py for the new cut).

Pairs = one per surviving word: the old words are lined up with the new words by difflib on lowercased words, and each match
is checked against the exact mapping old output t -> source t (old aroll) -> new output t (new aroll). A match more than
0.25 s from the exact value is replaced by the exact value (Whisper put the new word in the wrong place; under 0.25 s the
old word time is the likelier error, checked on 'Then' and 'Comment'); when the exact value does not exist (the old
source moment was removed or trimmed) the word match is kept. Pairs that would break monotonic order are dropped.
Adds [0, 0] and [old_end, new_end]. --pair OLD:NEW (repeatable) adds a hand anchor in output seconds and drops word
pairs that would cross it (for a word the ASR heard differently in the two cuts, e.g. reel 94 '129' -> '529'). Prints a summary and the dropped / corrected pairs.
--lock T (optional, 2026-12-09 for reel 92's approved opening): times before T are identical in both cuts, so pairs with
an old or new time under T are replaced by the identity [T, T] and nothing before T moves.
"""
import difflib
import json
import re
import sys
from pathlib import Path

B = Path(__file__).resolve().parents[2]
V = B / "v5"


def segs(edl):
    out, o = [], 0.0
    for s in edl["aroll"]:
        out.append((o, s["in"], s["out"])); o += s["out"] - s["in"]
    return out, o


def to_src(t, S):
    for o, a, b in S:
        if o - 1e-6 <= t < o + (b - a) - 1e-6:
            return a + (t - o)
    return None


def to_out(src, S, tol=0.0):
    for o, a, b in S:
        if a - tol <= src <= b + tol:
            return o + min(max(src, a), b) - a
    return None


def main():
    nn = sys.argv[1].zfill(2)
    tag = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else "cut1209"
    old_edl = json.loads((B / f"work/{nn}/edl.style.json.bak-{tag}").read_text())
    new_edl = json.loads((B / f"work/{nn}/edl.style.json").read_text())
    ow = json.loads((V / f"public/reels/{nn}/words.json.bak-{tag}").read_text())
    nw = json.loads((V / f"public/reels/{nn}/words.json").read_text())
    So, old_end = segs(old_edl)
    Sn, new_end = segs(new_edl)
    norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
    sm = difflib.SequenceMatcher(None, [norm(w["w"]) for w in ow], [norm(w["w"]) for w in nw], autojunk=False)
    pairs, notes = [[0.0, 0.0]], []
    matched = set()
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            i, j = blk.a + k, blk.b + k
            matched.add(i)
            o, n = ow[i]["s"], nw[j]["s"]
            src = to_src(o, So)
            ex = to_out(src, Sn) if src is not None else None
            jn = [x[0] for x in So if 0 < x[0] - o <= 0.1]      # Whisper put the old word just before its piece's join
            if jn and ex is not None and abs(ex - n) > 0.25:       # (2026-12-09, reel 92 'Right,'): map from the join, only
                src = to_src(jn[0], So)                            # ever to cancel a correction
                ex = to_out(src, Sn) if src is not None else None
            if ex is not None and abs(ex - n) > 0.25:
                notes.append(f"corrected '{ow[i]['w']}' old {o:.2f}: word match {n:.2f}, exact {ex:.2f}")
                n = ex
            pairs.append([round(o, 3), round(n, 3)])
    dropped = [f"'{ow[i]['w']}' old {ow[i]['s']:.2f}" for i in range(len(ow)) if i not in matched]
    pairs.append([round(old_end, 3), round(new_end, 3)])
    if "--lock" in sys.argv:
        T = float(sys.argv[sys.argv.index("--lock") + 1])
        pairs = [p for p in pairs if p[0] > T + 1e-6 and p[1] > T + 1e-6] + [[0.0, 0.0], [T, T]]
    for i, a in enumerate(sys.argv):              # --pair OLD:NEW hand anchors (reel 94 '129' -> '529')
        if a != "--pair":
            continue
        ho, hn = (float(x) for x in sys.argv[i + 1].split(":"))
        keep = [p for p in pairs if (p[0] < ho and p[1] < hn) or (p[0] > ho and p[1] > hn)]
        notes += [f"dropped pair {p}: crosses hand anchor {ho}:{hn}" for p in pairs if p not in keep]
        pairs = keep + [[round(ho, 3), round(hn, 3)]]
        notes.append(f"hand anchor {ho} -> {hn}")
    pairs.sort()
    clean = []
    for p in pairs:
        if clean and (p[0] <= clean[-1][0] or p[1] < clean[-1][1]):
            notes.append(f"dropped non-monotonic pair {p}")
            continue
        clean.append(p)
    (V / f"reels/{nn}/timemap.json").write_text(json.dumps(clean))
    print(f"timemap: {len(clean)} pairs, old end {old_end:.3f} -> new end {new_end:.3f}")
    print(f"old words with no match in the new cut ({len(dropped)}): " + ", ".join(dropped))
    for x in notes:
        print("  " + x)


if __name__ == "__main__":
    main()
