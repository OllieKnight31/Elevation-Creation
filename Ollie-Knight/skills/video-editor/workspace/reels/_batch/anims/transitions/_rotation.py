#!/usr/bin/env python3
"""Transition rotation for the scene change loop in build_style.py (see README.md here).

  python3 anims/transitions/_rotation.py --list               every registered transition with its two sounds
  python3 anims/transitions/_rotation.py --check              exit 1 unless every transition has exactly 2 catalog sfx ids
  python3 anims/transitions/_rotation.py --plan 6 --style b   which transition each of 6 scene changes would get (rotate mode)

In Python (what build_style's transition loop would call; it does not yet, that file belongs to another unit):
  import _rotation as TX
  tid = TX.pick(n, style, mode="rotate", hints=next_scene_words)     # "default" mode always gives line_run
  got = TX.build(tid, oid, style, kind, head_row)                     # {"css","body","js","dur","cut","sounds":[(sfx_id, seconds from cut), (..)]}
  add(oid, c - got["cut"], c - got["cut"] + got["dur"], frag(oid, ..., got["css"], got["body"], got["js"]), ...)
  for tag, (sid, off) in zip("ab", got["sounds"]): put(oid, tag, sid, c + off)
Fail safe: build() raises AnimError on any problem; the caller falls back to line_run, then to transition_html."""
import os
import re
import sys
from pathlib import Path

ANIMS = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ANIMS))
sys.path.insert(0, str(ANIMS / "camera"))
import registry as R  # noqa: E402
import _tx  # noqa: E402

DEFAULT = "line_run"
# words in the next scene that suit a transition better than the plain rotation (first match wins)
HINTS = [(r"\b(ai|software|app|tool|automat|bug|error|broke|fail)", "glitch_split"),
         (r"\b(result|reveal|secret|finally|here is what|outcome)", "zoom_blur"),
         (r"\b(flip|other side|before|after|myth|truth|instead)", "card_flip"),
         (r"\b(first|second|third|next|step|then)\b", "shape_wipe"),
         (r"\b(idea|creative|fresh|imagine)", "ink_reveal"),
         (r"\b(story|years?|ago|back then|used to)", "light_leak"),
         (r"\b(changed everything|turning point|fast forward)", "film_burn"),
         (r"\b(anyway|so|but|quick)\b", "whip_pan")]


def transitions(style=None):
    """{id: template} of every valid transition (META transition True), optionally only those that suit a style."""
    found, _ = R.discover()
    # glitch_split blanks the picture for 3 frames and ink_reveal covers it in one flat colour: the after-render gate reads those
    # as a black frame and a frozen frame (reel 13, 2026-11-19). Out of the rotation until reworked; REEL_TX_SKIP="" brings them back.
    skip = {x.strip() for x in os.environ.get("REEL_TX_SKIP", "glitch_split,ink_reveal").split(",") if x.strip()}
    return {k: t for k, t in found.items() if k not in skip and t.meta.get("transition") and (style is None or style in t.meta.get("styles", ["a", "b"]))}


def order(style):
    """The rotation: the default first, then every other transition by id, with the default woven back in so it comes up
    weight times per cycle (line_run has weight 3: the calm house look stays the most common, bold ones never run back to back)."""
    tx = transitions(style)
    if DEFAULT not in tx:
        return sorted(tx)
    others = sorted(k for k in tx if k != DEFAULT)
    w = max(1, int(tx[DEFAULT].meta.get("weight", 1)))
    step = max(1, -(-len(others) // w))
    seq = [DEFAULT]
    for i, k in enumerate(others, 1):
        seq.append(k)
        if i % step == 0 and i < len(others):
            seq.append(DEFAULT)
    return seq


def pick(n, style, mode="default", hints="", last=None):
    """Transition id for scene change n (1 based). mode "default": always line_run (today's look). mode "rotate": a hint from the
    next scene's words if one matches and is not the same as the last change, else the next in the rotation, never the same
    id twice in a row. Deterministic: the same reel always gets the same transitions."""
    tx = transitions(style)
    if mode != "rotate" or not tx:
        return DEFAULT
    text = str(hints or "").lower()
    for pat, tid in HINTS:
        if tid in tx and tid != last and re.search(pat, text):
            return tid
    seq = order(style)
    tid = seq[(n - 1) % len(seq)]
    if tid == last:
        tid = seq[n % len(seq)]
    return tid


def build(tid, oid, style, kind="caption", head_row=0.2611, dur=None, params=None, cap_y=None, reel=""):
    """One transition, built through the registry, with its cut point and its two sounds (catalog id, seconds from the cut)."""
    t = transitions().get(tid)
    if not t:
        raise R.AnimError(f"no transition {tid!r} (have: {', '.join(sorted(transitions()))})")
    m = t.meta
    bad = _tx.check_pair(m)
    if bad:
        raise R.AnimError("; ".join(bad))
    lo, hi = m["dur"]
    got = R.build({"id": tid, "t0": 0, "dur": dur or round((lo + hi) / 2, 2), "params": params or {}, "region": "full"},
                  style, oid, kind, head_row, cap_y, reel=reel)
    got["cut"] = round(got["dur"] * float(m.get("cut_at", 0.5)), 3)
    got["sounds"] = list(zip(m["sfx_pair"], m["sfx_pair_at"]))
    return got


def main(a):
    style = a[a.index("--style") + 1] if "--style" in a else "b"
    tx = transitions()
    if "--check" in a:
        probs = [p for t in tx.values() for p in _tx.check_pair(t.meta)]
        print(f"{len(tx)} transitions: {', '.join(sorted(tx))}")
        for p in probs:
            print("  BAD", p)
        if len(tx) < 8:
            print("  BAD fewer than 8 transitions")
        return 1 if probs or len(tx) < 8 else 0
    if "--plan" in a:
        n, last = int(a[a.index("--plan") + 1]), None
        for i in range(1, n + 1):
            last = pick(i, style, "rotate", last=last)
            print(f"change {i}: {last}  sounds {transitions()[last].meta['sfx_pair']}")
        return 0
    for k in sorted(tx):
        m = tx[k].meta
        print(f"{k:14} {m['dur']}  cut at {m['cut_at']}  sounds {m['sfx_pair']} at {m['sfx_pair_at']} s from the cut")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
