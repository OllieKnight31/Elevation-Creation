#!/usr/bin/env python3
"""B-roll cutaways over the talking head.

usage: modes/broll.py --reel NN [--out DIR] [--folder DIR] [--no-user] [--no-caps] [--no-pexels] [--no-claude] [--gemini]
                      [--max-share 0.30] [--min-len 1.5] [--max-len 3.0] [--hook-guard 1.5] [--pexels-quality small|full]
       modes/broll.py --transcript tx.json [--a 0] [--b END] [--speed 1.0] ...      (any take, no reel data)

Sources, in order of preference:
  (a) your own folder (default ROOT/broll/), indexed once with a description per clip. The describer is
      the editor app's (vedit.providers.broll.describe_file): Claude looks at three keyframes via `claude -p`, filename tags if
      Claude is not reachable. Gemini is skipped unless --gemini (it may be out of credit). Cached in <folder>/.index.json.
  (b) screen demo recordings in _batch/caps/<NN>/s<beat>.mp4, described by that beat's capture brief in scenes.py
      (the reel's own captures are left out: they already play in its split scenes).
  (c) Pexels free video API, portrait, through the app's pexels_search/pexels_rank. Downloads are cached in <folder>/_pexels/
      with licence and credit in <folder>/_pexels/credits.json.
Claude matches transcript lines to clips; the rules are then enforced in code: never over the hook's first 1.5 s or the CTA scene,
never over a split (demo) scene of the reel, each cutaway 1.5 to 3 s, at most 30% of the runtime, at least 1 s between cutaways.
Output: placements.json (start, end, file, in, crop) in take seconds after the speed-up, the timebase build_style.py uses for
PLACED segments. The integration patch for build_style.py is work/_upgrade/modes/build_style_broll.patch.txt (a suggestion; not applied)."""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import common as C  # noqa: E402

C.ensure_runtime()

DEFAULT_FOLDER = C.CLIENT / "broll"
VIDEO_EXT = {".mp4", ".mov", ".m4v", ".webm", ".mkv"}

SYSTEM = """You are a short-form video editor placing b-roll cutaways over a talking-head Instagram reel.
A cutaway covers the speaker's face for 1.5 to 3 seconds while his voice continues. Place one only where a line names something
concrete and filmable (an object, place, action, app or result) and the picture makes it land harder; never for abstract filler.
Prefer the creator's own clips and screen demos when one fits the exact words; otherwise give a short literal Pexels search query
(2 to 4 words, filmable, no cliche handshakes or office smiles); avoid shots built on visible numbers, clock faces or readable text, which the quality gate rejects). Only place cutaways inside the ALLOWED windows. Rank by priority
(1 = most important). Use UK spelling. Never use em or en dashes."""

SCHEMA = {"type": "object", "properties": {"cutaways": {"type": "array", "items": {"type": "object", "properties": {
    "start": {"type": "number"}, "end": {"type": "number"}, "source": {"type": "string"}, "query": {"type": "string"},
    "line": {"type": "string"}, "why": {"type": "string"}, "priority": {"type": "integer"}}}}}}


# ------------------------------------------------------------------ the take

def reel_take(nn: str) -> dict:
    """Words in take seconds, runtime, protected windows and the scene layout for one reel of the batch."""
    sys.path.insert(0, str(C.BATCH))
    takes = json.loads((C.BATCH / "takes.json").read_text())
    t = takes[nn]
    clip, a, b = t["clip"], float(t["a"]), float(t["b"])
    sp = 1.0
    try:
        pid = json.loads((C.CLIENT / "raw" / clip / "project.json").read_text())["id"]
        sp = float(json.loads((C.APP / "data/projects" / pid / "work/speed.json").read_text())["speed"])
    except Exception as e:  # noqa: BLE001
        C.log(f"[broll] no speed.json for {clip} ({e}): assuming 1.0")
    tx = json.loads((C.BATCH / "tx" / f"{clip}.json").read_text())
    words = [{"t": w["t"], "s": (w["s"] - a) / sp, "e": (w["e"] - a) / sp} for w in C.words_of(tx) if a <= w["s"] < b]
    dur = (b - a) / sp
    scenes, beats = None, None
    try:
        from beats import BEATS
        from scenes import SCENES
        scenes, beats = SCENES.get(nn), {bn: ((lo - a) / sp, (hi - a) / sp) for bn, lo, hi in BEATS.get(nn, [])}
    except Exception as e:  # noqa: BLE001
        C.log(f"[broll] no scene data ({e})")
    runtime = dur
    cuts = C.BATCH / "work" / nn / "cuts.json"
    if cuts.exists():
        runtime = float(json.loads(cuts.read_text()).get("runtime") or dur)
    return {"reel": nn, "clip": clip, "a": a, "b": b, "speed": sp, "words": words, "dur": dur, "runtime": runtime, "scenes": scenes, "beats": beats}


def plain_take(path: Path, a: float, b: float | None, sp: float) -> dict:
    tx = json.loads(path.read_text())
    ws = C.words_of(tx)
    b = b if b is not None else (ws[-1]["e"] + 0.5 if ws else 0)
    words = [{"t": w["t"], "s": (w["s"] - a) / sp, "e": (w["e"] - a) / sp} for w in ws if a <= w["s"] < b]
    return {"reel": None, "clip": path.stem, "a": a, "b": b, "speed": sp, "words": words, "dur": (b - a) / sp, "runtime": (b - a) / sp,
            "scenes": None, "beats": None}


def windows(take: dict, hook_guard: float) -> tuple[list[tuple[float, float]], list[dict]]:
    """Allowed spans for cutaways and the protected spans with their reasons."""
    dur, words = take["dur"], take["words"]
    first = words[0]["s"] if words else 0.0
    prot = [{"from": 0.0, "to": round(first + hook_guard, 2), "why": "hook: first 1.5 s of speech"}]
    scenes, beats = take["scenes"], take["beats"]
    if scenes and beats:
        for i, (bl, kind, _text, _brief) in enumerate(scenes):
            lo = min(beats[x][0] for x in bl if x in beats)
            hi = max(beats[x][1] for x in bl if x in beats)
            if i == len(scenes) - 1:
                prot.append({"from": round(lo - 0.3, 2), "to": round(dur, 2), "why": "CTA scene"})
            elif kind != "head":
                prot.append({"from": round(lo - 0.3, 2), "to": round(hi + 0.3, 2), "why": f"split scene {i + 1}: demo already on screen"})
    else:   # no scene data: the CTA starts at the last "comment", else the last sentence
        com = [w for w in words if re.sub(r"[^a-z]", "", w["t"].lower()) == "comment" and w["s"] > dur * 0.6]
        sents = C.sentences(words)
        cta = com[-1]["s"] if com else (sents[-1]["start"] if sents else dur)
        prot.append({"from": round(cta - 0.3, 2), "to": round(dur, 2), "why": "CTA"})
    prot.sort(key=lambda p: p["from"])
    allowed, cur = [], 0.0
    for p in prot:
        if p["from"] > cur + 0.01:
            allowed.append((round(cur, 2), round(p["from"], 2)))
        cur = max(cur, p["to"])
    if cur < dur:
        allowed.append((round(cur, 2), round(dur, 2)))
    return [w for w in allowed if w[1] - w[0] >= 1.5], prot


# ------------------------------------------------------------------ library

def crop_916(w: int, h: int) -> dict:
    if not w or not h:
        return {"x": 0.0, "y": 0.0, "w": 1.0, "h": 1.0}
    sa, oa = w / h, 9 / 16
    if abs(sa - oa) < 0.02:
        return {"x": 0.0, "y": 0.0, "w": 1.0, "h": 1.0}
    if sa > oa:
        cw = oa / sa
        return {"x": round((1 - cw) / 2, 4), "y": 0.0, "w": round(cw, 4), "h": 1.0}
    ch = sa / oa
    return {"x": 0.0, "y": round((1 - ch) / 2, 4), "w": 1.0, "h": round(ch, 4)}


def index_user(folder: Path, use_gemini: bool) -> list[dict]:
    if not folder.exists():
        return []
    from vedit.providers import broll as BR
    if not use_gemini:
        BR.has = lambda k, _h=BR.has: False if k == "GEMINI_API_KEY" else _h(k)
    cache_p = folder / ".index.json"
    cache = json.loads(cache_p.read_text()) if cache_p.exists() else {}
    out, changed = [], False
    for p in sorted(folder.rglob("*")):
        rel = p.relative_to(folder)
        if p.suffix.lower() not in VIDEO_EXT or any(part.startswith((".", "_")) for part in rel.parts):
            continue
        st = p.stat()
        k = f"{rel}:{st.st_size}:{int(st.st_mtime)}"
        if k not in cache:
            C.log(f"[broll] describing {rel}")
            cache[k] = BR.describe_file(p)
            changed = True
        d = cache[k]
        out.append({"id": f"user:{rel}", "file": str(p), "desc": d.get("description", ""), "tags": d.get("tags", []), "by": d.get("by"),
                    "dur": d.get("durationSec") or 0, "w": d.get("width"), "h": d.get("height"), "license": "Ollie's own footage", "credit": ""})
    if changed:
        C.write_json(cache_p, cache)
    return out


def index_caps(skip_reel: str | None) -> list[dict]:
    out = []
    try:
        sys.path.insert(0, str(C.BATCH))
        from scenes import SCENES
    except Exception:  # noqa: BLE001
        SCENES = {}
    for f in sorted((C.BATCH / "caps").glob("*/s*.mp4")):
        nn = f.parent.name
        if nn == skip_reel:
            continue
        m = re.match(r"s(\d+)\.mp4$", f.name)
        if not m:
            continue
        beat = int(m.group(1))
        brief = next((sc[3] for sc in SCENES.get(nn, []) if beat in sc[0] and sc[3]), None)
        if not brief:
            continue
        info = C.probe(f)
        out.append({"id": f"caps:{nn}/{f.name}", "file": str(f), "desc": f"screen demo: {brief}", "tags": [], "by": "scenes.py brief",
                    "dur": info["duration"], "w": info["width"], "h": info["height"], "license": "Ollie's own screen demo", "credit": ""})
    return out


# ------------------------------------------------------------------ matching

def llm_match(take: dict, allowed, lib: list[dict], args) -> list[dict] | None:
    sents = C.sentences(take["words"])
    lines = [f"[{s['start']:.2f} to {s['end']:.2f}] {s['text']}" for s in sents]
    libtxt = "\n".join(f"{x['id']} ({x['dur']:.1f} s): {x['desc'][:160]}" for x in lib) or "(none)"
    budget = args.max_share * take["runtime"]
    user = (f"Reel runtime after cuts: {take['runtime']:.1f} s (take timeline {take['dur']:.1f} s). Budget for all cutaways together: "
            f"at most {budget:.1f} s. Each cutaway {args.min_len} to {args.max_len} s, at least 1 s apart.\n"
            f"ALLOWED windows (take seconds): {', '.join(f'{a:.2f} to {b:.2f}' for a, b in allowed)}\n\n"
            f"TRANSCRIPT (take seconds):\n" + "\n".join(lines) + "\n\n"
            "LIBRARY (use the id as source; otherwise source = \"pexels\" with a query):\n" + libtxt +
            "\n\nReturn the cutaways, start and end in take seconds, starting on the word the picture illustrates.")

    def validate(d):
        errs = []
        for c in d.get("cutaways", []):
            if not any(a - 0.01 <= c.get("start", -1) and c.get("end", 0) <= b + 0.01 for a, b in allowed):
                errs.append(f"cutaway {c.get('start')}..{c.get('end')} is not inside an allowed window")
            if not args.min_len - 0.01 <= c.get("end", 0) - c.get("start", 0) <= args.max_len + 0.01:
                errs.append(f"cutaway {c.get('start')}..{c.get('end')} must be {args.min_len} to {args.max_len} s long")
        return errs
    d = C.claude_json(SYSTEM, user, SCHEMA, "modes:broll-match", validate=validate)
    return None if d is None else d.get("cutaways", [])


def heuristic_match(take: dict, allowed) -> list[dict]:
    from vedit.providers.broll import toks
    out = []
    for s in C.sentences(take["words"]):
        q = sorted(toks(s["text"]), key=len, reverse=True)[:3]
        if q:
            out.append({"start": s["start"] + 0.1, "end": s["start"] + 2.5, "source": "pexels", "query": " ".join(q), "line": s["text"],
                        "why": "keyword fallback (no Claude)", "priority": 5})
    return out


def enforce(cands: list[dict], allowed, take: dict, args) -> list[dict]:
    budget = args.max_share * take["runtime"]
    kept, used = [], 0.0
    for c in sorted(cands, key=lambda c: (c.get("priority", 9), c.get("start", 0))):
        s, e = float(c.get("start", 0)), float(c.get("end", 0))
        win = next(((a, b) for a, b in allowed if a - 0.01 <= s < b), None)
        if not win:
            continue
        s = max(s, win[0])
        e = min(max(e, s + args.min_len), s + args.max_len, win[1])
        if e - s < args.min_len - 1e-6:
            s = max(win[0], e - args.min_len)
            if e - s < args.min_len - 1e-6:
                continue
        if any(not (e + 1.0 <= k["start"] or s >= k["end"] + 1.0) for k in kept):
            continue
        if used + (e - s) > budget + 1e-6:
            continue
        kept.append({**c, "start": round(s, 2), "end": round(e, 2)})
        used += e - s
    return sorted(kept, key=lambda k: k["start"])


# ------------------------------------------------------------------ resolving files

def resolve(kept: list[dict], lib: list[dict], folder: Path, args) -> list[dict]:
    by = {x["id"]: x for x in lib}
    from vedit.providers import broll as BR
    pex_dir = folder / "_pexels"
    credits_p = pex_dir / "credits.json"
    credits = json.loads(credits_p.read_text()) if credits_p.exists() else {}
    used_pex: set[str] = set()
    out = []
    for i, c in enumerate(kept):
        L = c["end"] - c["start"]
        src = by.get(c.get("source", ""))
        p = {"id": f"br_{i + 1}", "start": c["start"], "end": c["end"], "line": c.get("line", ""), "why": c.get("why", ""), "query": c.get("query", "")}
        if src:
            dur = float(src["dur"] or 0)
            p.update({"source": src["id"].split(":")[0], "file": src["file"], "in": round(0.5 if dur > L + 1.0 else 0.0, 2),
                      "crop": crop_916(src["w"], src["h"]), "license": src["license"], "credit": src["credit"], "desc": src["desc"][:160]})
            out.append(p)
            continue
        if args.no_pexels:
            continue
        q = c.get("query") or c.get("line", "")[:40]
        try:
            ranked = BR.pexels_rank(BR.pexels_search(q, "portrait"), q, c.get("line", ""), L, 1080, 1920, used_pex)
        except Exception as e:  # noqa: BLE001
            C.log(f"[broll] pexels search failed for '{q}': {e}")
            ranked = []
        if not ranked:
            C.log(f"[broll] no Pexels result for '{q}': cutaway dropped")
            continue
        best = ranked[0]
        used_pex.add(best["id"])
        try:
            asset = BR.pexels_asset(pex_dir, best, small=args.pexels_quality == "small", slot_len=L)
        except Exception as e:  # noqa: BLE001
            C.log(f"[broll] pexels download failed: {e}")
            continue
        f = pex_dir / asset["path"]
        credits[f.name] = {"pexelsId": asset["providerId"], "license": asset["license"], "credit": asset["attribution"], "query": q,
                           "url": best["video"].get("url"), "width": asset["width"], "height": asset["height"], "durationSec": asset["durationSec"]}
        p.update({"source": "pexels", "file": str(f), "in": asset["in"], "crop": crop_916(asset["width"], asset["height"]),
                  "license": asset["license"], "credit": asset["attribution"], "desc": best["slug"]})
        out.append(p)
    if credits:
        C.write_json(credits_p, credits)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--reel")
    ap.add_argument("--transcript", type=Path)
    ap.add_argument("--a", type=float, default=0.0)
    ap.add_argument("--b", type=float)
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--out", type=Path)
    ap.add_argument("--folder", type=Path, default=DEFAULT_FOLDER)
    ap.add_argument("--no-user", action="store_true")
    ap.add_argument("--no-caps", action="store_true")
    ap.add_argument("--no-pexels", action="store_true")
    ap.add_argument("--no-claude", action="store_true")
    ap.add_argument("--gemini", action="store_true", help="try Gemini Vision first when describing Ollie's folder")
    ap.add_argument("--max-share", type=float, default=0.30)
    ap.add_argument("--min-len", type=float, default=1.5)
    ap.add_argument("--max-len", type=float, default=3.0)
    ap.add_argument("--hook-guard", type=float, default=1.5)
    ap.add_argument("--pexels-quality", choices=["small", "full"], default="full")
    args = ap.parse_args()
    if not args.reel and not args.transcript:
        ap.error("give --reel NN or --transcript FILE")
    args.folder = args.folder.expanduser().resolve()
    take = reel_take(args.reel) if args.reel else plain_take(args.transcript, args.a, args.b, args.speed)
    out = (args.out or C.BATCH / "work/_upgrade/modes/broll" / (args.reel or take["clip"])).resolve()
    out.mkdir(parents=True, exist_ok=True)
    allowed, prot = windows(take, args.hook_guard)
    lib = ([] if args.no_user else index_user(args.folder, args.gemini)) + ([] if args.no_caps else index_caps(args.reel))
    C.log(f"[broll] library: {sum(1 for x in lib if x['id'].startswith('user:'))} own clips, {sum(1 for x in lib if x['id'].startswith('caps:'))} screen demos")
    cands = None if args.no_claude else llm_match(take, allowed, lib, args)
    how = "claude"
    if cands is None:
        cands, how = heuristic_match(take, allowed), "keyword heuristic"
    kept = enforce(cands, allowed, take, args)
    placements = resolve(kept, lib, args.folder, args)
    total = sum(p["end"] - p["start"] for p in placements)
    res = {"reel": take["reel"], "clip": take["clip"], "timebase": "take seconds after the speed-up (build_style.py PLACED seg in/out)",
           "speed": take["speed"], "takeWindowCard": [take["a"], take["b"]], "runtime": round(take["runtime"], 2), "takeDur": round(take["dur"], 2),
           "matchedBy": how, "allowed": allowed, "protected": prot, "coverSec": round(total, 2), "coverShare": round(total / max(0.1, take["runtime"]), 3),
           "candidates": len(cands), "placements": placements}
    C.write_json(out / "placements.json", res)
    for p in placements:
        print(f"{p['id']}  {p['start']:6.2f}-{p['end']:6.2f}  {p['source']:6}  {Path(p['file']).name:34}  \"{p['line'][:60]}\"")
    print(f"cover {total:.1f} s of {take['runtime']:.1f} s ({100 * res['coverShare']:.0f}%), matched by {how}; {out / 'placements.json'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
