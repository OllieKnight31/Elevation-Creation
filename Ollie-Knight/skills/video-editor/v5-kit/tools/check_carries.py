#!/usr/bin/env python3
"""check_carries.py NN [--fix] [--v K]  (run from v5/)

Every section join in every version: the section's opening carry (a group with "carry": true, the previous section's last
beat held 0.3 s while the new beat transitions in) must equal what the PREVIOUS section of the SAME version (respecting
out/v5_versions/_work/substitutes.json) really shows at its end. Rules (as tools/apply_transitions.py builds them):
  expected = the previous spec's top level items (carries excluded) visible at its t1 (first <= t1 - 0.02, last >= t1 - 0.02)
  no carry is expected when the previous section ends on a full face, or nothing is visible at its end, or the section
  itself opens on a full face.
Items are compared with timing-only keys stripped (until, tin, tout, out, props.out). Exit 1 on any mismatch.
--fix rebuilds stale or missing carries (deep copy, held 0.3 s, the version's join transition as tout) and drops carries
that should not be there. Back up the specs first.
"""
import copy, glob, json, sys
from pathlib import Path

V = Path(__file__).resolve().parents[1]
SUBS = V.parent / "out/v5_versions/_work/substitutes.json"
JOIN = {"1": {"kind": "push"}, "2": {"kind": "lift", "dir": "up"}, "3": {"kind": "iris", "line": True},
        "4": {"kind": "wipe", "dir": "down", "line": True}, "5": {"kind": "slide", "dir": "left"}}
D = 0.3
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


def norm(x):
    if isinstance(x, dict):
        return {k: norm(v) for k, v in x.items() if k not in ("until", "tin", "tout", "out", "sfx") and not (k == "props" and False)}
    if isinstance(x, list): return [norm(v) for v in x]
    return x


def norm_item(it):
    j = copy.deepcopy(it)
    if isinstance(j.get("props"), dict): j["props"].pop("out", None)
    return norm(j)


def hold(it, upto):
    if "until" in it and it["until"] < upto: it["until"] = r3(upto)
    if it["type"] == "custom" and "out" in it.get("props", {}) and it["props"]["out"] < upto + 0.3: it["props"]["out"] = r3(upto + 0.4)
    it.pop("out", None)
    for ch in it.get("items", []): hold(ch, upto)


def main():
    a = sys.argv[1:]
    nn = a[0].zfill(2); fix = "--fix" in a
    only = a[a.index("--v") + 1] if "--v" in a else None
    subs = json.loads(SUBS.read_text()) if SUBS.exists() else {}
    R = V / "reels" / nn / "sections"
    secs = sorted((json.loads(p.read_text()) for p in R.glob("*/section.json")), key=lambda s: s["t0"])
    bad = 0
    for k in (only or "12345"):
        res = lambda sid: subs.get(f"{nn}/{sid}/v{k}", f"v{k}")
        for i in range(1, len(secs)):
            A, B = secs[i - 1], secs[i]
            pa = json.loads((R / A["id"] / f"{res(A['id'])}.json").read_text())
            fb = R / B["id"] / f"{res(B['id'])}.json"
            sb = json.loads(fb.read_text())
            t1 = A["t1"]
            vis = []
            if mode(pa.get("face"), t1 - 0.01) != "f" and mode(sb.get("face"), B["t0"] + 0.01) != "f":
                vis = [x for x in pa["items"] if not x.get("carry") and first(x, A["t0"]) <= t1 - 0.02 and last(x, t1) >= t1 - 0.02]
            cars = [x for x in sb["items"] if x.get("carry")]
            have = [norm_item(x) for c in cars for x in c.get("items", []) if x["type"] != "label"]
            want = [norm_item(x) for x in vis if x["type"] != "label"]   # small provenance labels need not ride the carry
            body = [norm_item(x) for x in sb["items"] if not x.get("carry")]
            cont = bool(want) and not cars and all(w in body for w in want)   # the same item simply plays on across the join
            ok = have == want or cont
            tag = f"v{k} {B['id']} <- {A['id']} {res(A['id'])}"
            if ok:
                print(f"OK    {tag}: {'continues across the join' if cont else 'carry of ' + str(len(want)) + ' item(s)' if want else 'no carry (none expected)'}")
                continue
            bad += 1
            why = "missing carry" if want and not cars else "carry should not be there" if cars and not want else "STALE carry (differs from the previous ending)"
            print(f"BAD   {tag}: {why}")
            if fix:
                sb["items"] = [x for x in sb["items"] if not x.get("carry")]
                if want:
                    cl = mode(sb.get("face"), B["t0"] + 0.01) == "s"
                    items = copy.deepcopy(vis)
                    for x in items:
                        x.pop("tin", None); x.pop("tout", None); hold(x, B["t0"] + D)
                    tout = dict(JOIN[k]); tout.update({"at": r3(B["t0"]), "dur": D, "clip": cl})
                    sb["items"].insert(0, {"type": "group", "carry": True, "sfx": False, "items": items, "until": r3(B["t0"] + D), "tout": tout})
                    for x in sb["items"][1:]:   # the section's opening beat comes in with the same join transition
                        if not x.get("carry") and first(x, B["t0"]) <= B["t0"] + 0.07 and x["type"] != "label":
                            x["tin"] = dict(tout)
                fb.write_text(json.dumps(sb, indent=1, ensure_ascii=False) + "\n")
                print(f"      fixed {fb.relative_to(V)}")
    print("PROBLEMS:", bad, "(fixed)" if fix and bad else "")
    sys.exit(1 if bad and not fix else 0)


if __name__ == "__main__":
    main()
