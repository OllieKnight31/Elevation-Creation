#!/usr/bin/env python3
"""Transitions pass for any v5 reel (generalised from reels/95/apply_transitions.py, 2026-12-09).
Re-runnable: reads reels/NN/<bak> (the animation pass output; made from reels/NN/sections on first run), writes reels/NN/sections. Adds "tin"/"tout" (see src/Section.tsx, TxWrap) to every beat change, fills empty panel frames by
holding the outgoing beat, and carries the previous section's last beat into the next section so section joins move as one.

Families per version (beats inside a section / section joins):
  v1 slide / push      v2 wipe + pen line / lift      v3 push / iris + pen ring
  v4 lift / wipe down + pen line                       v5 iris + pen ring / slide
Joins honour out/v5_versions/_work/substitutes.json (the clip that really precedes); a join into a spec that is used in more
than one version slot with different predecessors gets a self contained settle instead of a carry.
Usage: python3 tools/apply_transitions.py NN [--bak sections.bak-trans1209] [--dry]
  The log is also written to reels/NN/transitions_log.txt.
"""
import copy, glob, json, shutil, sys
from pathlib import Path

V = Path(__file__).resolve().parents[1]
_a = sys.argv[1:]
if not _a or not _a[0].isdigit(): sys.exit(__doc__)
NN = _a[0].zfill(2)
BAK = _a[_a.index("--bak") + 1] if "--bak" in _a else "sections.bak-trans1209"
DST = V / f"reels/{NN}/sections"
SRC = V / f"reels/{NN}/{BAK}"
SUBS = V.parent / "out/v5_versions/_work/substitutes.json"
D = 0.3
FAM = {
    "v1": ({"kind": "slide", "dir": "left"}, {"kind": "push"}),
    "v2": ({"kind": "wipe", "dir": "right", "line": True}, {"kind": "lift", "dir": "up"}),
    "v3": ({"kind": "push"}, {"kind": "iris", "line": True}),
    "v4": ({"kind": "lift", "dir": "up"}, {"kind": "wipe", "dir": "down", "line": True}),
    "v5": ({"kind": "iris", "line": True}, {"kind": "slide", "dir": "left"}),
}
BIG = {"group", "custom", "card", "unblurlist", "hookword", "checklist"}
log = []
r3 = lambda x: round(x, 3)


def first(it, t0):
    if "showAt" in it: return it["showAt"]
    if it["type"] == "typeon" and "logoAt" in it: return min(it["logoAt"], it.get("at", 1e9))
    return it.get("enterAt", it.get("at", t0))


def last(it, t1):
    b = it.get("until", t1)
    if it["type"] == "custom" and "out" in it.get("props", {}): b = min(b, it["props"]["out"])
    o = it.get("out")
    if o and o["at"] < b: b = min(b, o["at"] + o.get("dur", 0.1))
    return min(b, t1)


def mode(face, t):
    if face in (None, "auto"): return "s"
    for f in face:
        if f["t0"] <= t < f["t1"]: return f["mode"][0]
    return face[-1]["mode"][0]


def big(it):
    return it["type"] in BIG or (it["type"] == "img" and it.get("w", 0) >= 500)


def hold(it, B, upto):
    """keep `it` (and everything inside it that ended at B) on screen until `upto`"""
    if "until" in it and it["until"] < upto: it["until"] = r3(upto)
    o = it.get("out")
    if o and B - 0.45 <= o["at"] <= B + 0.05: del it["out"]
    if it["type"] == "custom" and "out" in it.get("props", {}) and it["props"]["out"] < upto + 0.3:
        it["props"]["out"] = r3(upto + 0.4)
    for ch in it.get("items", []):
        if "until" in ch and B - 0.08 <= ch["until"] < upto: ch["until"] = r3(upto)
        if ch["type"] == "custom" and "out" in ch.get("props", {}) and B - 0.2 <= ch["props"]["out"] < upto + 0.3:
            ch["props"]["out"] = r3(upto + 0.4)
        co = ch.get("out")
        if co and B - 0.45 <= co["at"] <= B + 0.05 and ch.get("until", 1e9) >= upto: del ch["out"]
        if ch.get("items") and ch.get("until", 1e9) >= B - 0.08: hold(ch, B, upto)   # never revive a sub beat that ended earlier


def calm_entry(it, B):
    """the transition is the entrance now: drop a duplicate spring entrance landing on the same word"""
    e = it.get("enter")
    if isinstance(e, dict) and abs(e.get("at", it.get("at", B)) - B) < 0.08: del it["enter"]
    if it["type"] == "custom" and it.get("props", {}).get("pop") and abs(it["props"].get("at", B) - B) < 0.08:
        it["props"]["pop"] = False
    for ch in it.get("items", []):
        if abs(first(ch, B) - B) < 0.08: calm_entry(ch, B)


def tx(f, B, **kw):
    d = dict(f); d.update({"at": r3(B), "dur": D}); d.update(kw); return d


def gaps_fill(sp, t0, t1, sid, v):
    """hold the outgoing beat when the panel would go empty (face not full) before the next beat or the section end"""
    face = sp.get("face")
    its = sp["items"]
    for it in its:
        b = last(it, t1)
        if b >= t1 - 0.02 or mode(face, b + 0.005) == "f": continue
        others = [x for x in its if x is not it and first(x, t0) <= b + 0.02 and last(x, t1) > b + 0.04 and x["type"] not in ("label",)]
        if others: continue
        nxt = [first(x, t0) for x in its if first(x, t0) > b + 0.02]
        ff = [f["t0"] for f in (face if isinstance(face, list) else []) if f["t0"] > b and f["mode"] == "full"]
        upto = min(nxt + ff + [t1])
        if upto - b > 0.02:
            hold(it, b, upto)
            log.append(f"{v} {sid}: GAP {b:.2f}..{upto:.2f} filled by holding {it['type']} {it.get('name', it.get('text', ''))}")


def plan(sp, t0, t1, sid, v):
    beat, _ = FAM[v]
    face = sp.get("face")
    its = sp["items"]
    F = {id(x): first(x, t0) for x in its}; L = {id(x): last(x, t1) for x in its}     # frozen before any change
    starts = sorted({r3(F[id(x)]) for x in its if F[id(x)] > t0 + 0.03})
    done = set()
    for B in starts:
        if any(abs(B - d) < 0.07 for d in done): continue
        IN = [x for x in its if abs(F[id(x)] - B) < 0.07]
        OUT = [x for x in its if abs(L[id(x)] - B) < 0.07 and F[id(x)] < B - 0.07]
        persist = [x for x in its if F[id(x)] < B - 0.07 and L[id(x)] > B + 0.07 and big(x)]
        if not any(big(x) for x in IN + OUT) or persist:
            continue                                   # overlay change on a held panel (word slam, stamp): the beat itself
        if mode(face, B + 0.01) == "f":
            continue                                   # cut to full face on purpose
        done.add(B)
        cl = mode(face, B + 0.01) == "s"
        if OUT and mode(face, B - 0.01) != "f":
            for x in OUT:
                hold(x, B, B + D); x["tout"] = tx(beat, B, clip=cl)
            for x in IN:
                calm_entry(x, B); x["tin"] = tx(beat, B, clip=cl)
            log.append(f"{v} {sid}: {B:.2f} {beat['kind']} {len(OUT)} out -> {len(IN)} in")
        else:
            for x in IN:
                calm_entry(x, B); x["tin"] = tx(beat, B, clip=cl, dur=0.25, p0=0.35)
            log.append(f"{v} {sid}: {B:.2f} {beat['kind']} entry (after full face, starts part way in)")


def main():
    if not SRC.exists():
        if "--dry" in sys.argv: sys.exit(f"no backup at {SRC}: run without --dry once to make it")
        shutil.copytree(DST, SRC); print(f"backed up {DST} -> {SRC}")
    subs = json.loads(SUBS.read_text()) if SUBS.exists() else {}
    secs = sorted((json.loads((Path(d) / "section.json").read_text()) for d in glob.glob(str(SRC / "*"))), key=lambda s: s["t0"])
    specs = {(s["id"], v): json.loads((SRC / s["id"] / f"{v}.json").read_text()) for s in secs for v in FAM}
    for s in secs:
        for v in FAM:
            sp = specs[(s["id"], v)]
            gaps_fill(sp, s["t0"], s["t1"], s["id"], v)
            plan(sp, s["t0"], s["t1"], s["id"], v)
    # opening join (2026-12-09, reel 92): when the first section starts after 0, a separately rendered opening clip plays
    # before it (out/v5_versions/_work/relook.py). Nothing can be carried across, and nothing may start before t0, so the
    # first section's panel enters with the version's join family as a settle: opaque on frame 0 (p0) and landed by the
    # end of the first spoken word.
    A0 = secs[0]
    if A0["t0"] > 0.05:
        t0 = A0["t0"]
        wp = V / f"public/reels/{NN}/words.json"
        ws = [w for w in (json.loads(wp.read_text()) if wp.exists() else []) if w["s"] >= t0 - 0.02]
        land = min(max(ws[0]["e"] if ws else t0 + 0.17, t0 + 0.12), t0 + 0.22)
        for v in FAM:
            sp = specs[(A0["id"], v)]
            IN = [x for x in sp["items"] if first(x, t0) <= t0 + 0.07]
            if not IN or mode(sp.get("face"), t0 + 0.01) == "f": continue
            _, join = FAM[v]
            cl = mode(sp.get("face"), t0 + 0.01) == "s"
            for x in IN:
                calm_entry(x, t0); x["tin"] = tx(join, t0, dur=r3(land - t0), p0=0.5, clip=cl)
            log.append(f"{v} {A0['id']}: OPEN JOIN {t0:.2f} {join['kind']} settle, lands {land:.2f} (first word {ws[0]['w'] if ws else '?'})")
    # section joins
    res = lambda sid, k: subs.get(f"{NN}/{sid}/v{k}", f"v{k}")
    for i in range(1, len(secs)):
        A, B = secs[i - 1], secs[i]
        for v in FAM:
            k = v[1:]
            slots = [kk for kk in "12345" if res(B["id"], kk) == v] or [k]   # version slots whose reel uses this spec file
            preds = {res(A["id"], kk) for kk in slots}
            sp = specs[(B["id"], v)]
            _, join = FAM[v]
            t0 = B["t0"]
            IN = [x for x in sp["items"] if first(x, t0) <= t0 + 0.07]
            if not slots or not IN or mode(sp.get("face"), t0 + 0.01) == "f":
                continue
            cl = mode(sp.get("face"), t0 + 0.01) == "s"
            if len(preds) != 1:
                for x in IN:
                    calm_entry(x, t0); x["tin"] = tx(join, t0, dur=0.22, p0=0.55, clip=cl)
                log.append(f"{v} {B['id']}: JOIN {t0:.2f} settle only ({join['kind']}), predecessors {sorted(preds)} differ by slot")
                continue
            pv = preds.pop()
            pa = specs[(A["id"], pv)]
            if mode(pa.get("face"), A["t1"] - 0.01) == "f":
                for x in IN:
                    calm_entry(x, t0); x["tin"] = tx(join, t0, clip=cl, dur=0.25, p0=0.35)
                log.append(f"{v} {B['id']}: JOIN {t0:.2f} {join['kind']} entry (previous section ends on full face, starts part way in)")
                continue
            vis = [x for x in pa["items"] if first(x, A["t0"]) <= A["t1"] - 0.02 and last(x, A["t1"]) >= A["t1"] - 0.02 and not x.get("carry")]
            if not vis:
                for x in IN:
                    calm_entry(x, t0); x["tin"] = tx(join, t0, clip=cl, dur=0.25, p0=0.35)
                log.append(f"{v} {B['id']}: JOIN {t0:.2f} {join['kind']} entry (previous panel empty)")
                continue
            carry = {"type": "group", "carry": True, "sfx": False, "items": copy.deepcopy(vis), "until": r3(t0 + D), "tout": tx(join, t0, clip=cl)}
            for x in carry["items"]:
                x.pop("tin", None); x.pop("tout", None); hold(x, A["t1"], t0 + D)
            for x in IN:
                calm_entry(x, t0); x["tin"] = tx(join, t0, clip=cl)
            sp["items"].insert(0, carry)
            log.append(f"{v} {B['id']}: JOIN {t0:.2f} {join['kind']} carry {len(vis)} item(s) from {A['id']} {pv}")
    print("\n".join(log))
    if "--dry" in sys.argv: return
    (V / f"reels/{NN}/transitions_log.txt").write_text("\n".join(log) + "\n")
    for (sid, v), sp in specs.items():
        (DST / sid / f"{v}.json").write_text(json.dumps(sp, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    main()
