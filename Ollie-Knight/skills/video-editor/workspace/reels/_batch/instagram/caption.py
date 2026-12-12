#!/usr/bin/env python3
"""Draft an Instagram caption for a reel from its transcript and its CTA keyword.

  python3 instagram/caption.py <NN> [--mp4 path] [--out file] [--no-hashtags] [--print]

Reads takes.json (clip, take window a..b, kw, title) and tx/<clip>.json (card time, same as a..b).
Writes the draft to work/<NN>/ig-caption.txt by default, or next to --mp4 as <stem>.caption.txt
when that mp4 is outside out/ (out/ is never written to). The draft is extractive and deterministic;
the agent running the skill should read it and tighten it before posting.
Copy rules applied: UK spelling, no em or en dashes, 2,200 characters max.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

BATCH = Path(__file__).resolve().parent.parent
HASHTAGS = "#ai #claudecode #aiautomation #aitools #businessautomation"
CTA = "Comment {kw} and I'll send it to you for free."

UK = {  # US -> UK, whole words, case kept for the first letter
    "organize": "organise", "organized": "organised", "organizing": "organising", "organization": "organisation",
    "optimize": "optimise", "optimized": "optimised", "optimizing": "optimising", "optimization": "optimisation",
    "automize": "automise", "prioritize": "prioritise", "prioritized": "prioritised", "summarize": "summarise",
    "summarized": "summarised", "realize": "realise", "realized": "realised", "recognize": "recognise",
    "analyze": "analyse", "analyzed": "analysed", "analyzing": "analysing", "customize": "customise",
    "customized": "customised", "personalize": "personalise", "personalized": "personalised",
    "color": "colour", "colors": "colours", "favorite": "favourite", "favorites": "favourites",
    "behavior": "behaviour", "center": "centre", "centers": "centres", "program": "programme",
    "catalog": "catalogue", "minimize": "minimise", "maximize": "maximise", "utilize": "utilise",
    "categorize": "categorise", "categorized": "categorised", "standardize": "standardise",
    "labeled": "labelled", "labeling": "labelling", "canceled": "cancelled", "traveling": "travelling",
    "modeling": "modelling", "while": "whilst",
}
_uk_re = re.compile(r"\b(" + "|".join(sorted(UK, key=len, reverse=True)) + r")\b", re.I)


def uk(text: str) -> str:
    def rep(m):
        w = m.group(0)
        r = UK[w.lower()]
        if w.lower() == "while":  # keep "a while", "for a while"
            before = text[max(0, m.start() - 2):m.start()]
            if before.endswith("a "):
                return w
        return r.capitalize() if w[0].isupper() else r
    return _uk_re.sub(rep, text)


def clean(text: str) -> str:
    text = text.replace("—", ", ").replace("–", ", ").replace(" - ", ", ")
    text = re.sub(r"\s+,", ",", text)
    text = re.sub(r",\s*,", ",", text)
    text = re.sub(r"[ \t]+", " ", text)
    return uk(text).strip()


def sentences(segs, a, b):
    words = []
    for s in segs:
        for w in s.get("words") or [{"start": s["start"], "end": s["end"], "word": " " + s["text"]}]:
            if w["start"] >= a - 0.05 and w["end"] <= b + 0.3:
                words.append(w["word"])
    text = re.sub(r"\s+", " ", "".join(words)).strip()
    parts = re.split(r"(?<=[.!?])\s+", text)
    return [p.strip() for p in parts if len(p.strip()) > 3]


def draft(nn: str, hashtags=True) -> str:
    takes = json.loads((BATCH / "takes.json").read_text())
    if nn not in takes:
        sys.exit(f"reel {nn} not in takes.json")
    t = takes[nn]
    kw = (t.get("kw") or "").upper()
    tx = json.loads((BATCH / "tx" / f"{t['clip']}.json").read_text())
    sents = sentences(tx["segments"], float(t.get("a", 0)), float(t.get("b", 1e9)))
    kw_re = re.compile(rf"\b{re.escape(kw)}\b") if kw else None  # spoken CTA says the keyword in capitals
    body = [s for s in sents if not (kw_re and kw_re.search(s.upper()) and "comment" in s.lower())
            and not re.search(r"\bcomment\b", s, re.I)]
    # opening line: the reel title; then the first spoken lines (the hook and setup), capped around 450 chars
    hook = t.get("title") or (body[0] if body else "")
    picked, n = [], 0
    for s in body:
        if s.rstrip(".!?").lower() == hook.rstrip(".!?").lower():
            continue
        if n + len(s) > 450 or len(picked) >= 4:
            break
        picked.append(s)
        n += len(s)
    lines = [hook, "", " ".join(picked)]
    if kw:
        lines += ["", CTA.format(kw=kw)]
    if hashtags:
        lines += ["", HASHTAGS]
    cap = clean("\n".join(lines))
    cap = "\n".join(clean(l) for l in cap.split("\n"))
    return cap[:2200]


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("nn")
    p.add_argument("--mp4")
    p.add_argument("--out")
    p.add_argument("--no-hashtags", action="store_true")
    p.add_argument("--print", action="store_true", help="print only, write nothing")
    a = p.parse_args()
    cap = draft(a.nn, hashtags=not a.no_hashtags)
    if a.print:
        print(cap)
        return
    if a.out:
        out = Path(a.out)
    elif a.mp4 and (BATCH / "out") not in Path(a.mp4).resolve().parents:
        out = Path(a.mp4).with_suffix(".caption.txt")
    else:
        out = BATCH / "work" / a.nn / "ig-caption.txt"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(cap + "\n")
    print(f"caption ({len(cap)} chars) -> {out}\n\n{cap}")


if __name__ == "__main__":
    main()
