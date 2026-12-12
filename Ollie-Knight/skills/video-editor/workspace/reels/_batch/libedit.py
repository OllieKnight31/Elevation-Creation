#!/usr/bin/env python3
"""libedit.py <NN>: a creative library pass over a built reel. Reads work/<NN>/edl.json (never changes it) and writes
work/<NN>/edl.lib.json as variant 1: library sounds matched to what each scene shows, a library music bed, a colour look,
soft footage transitions on the face to face scene changes and one light accent on the payoff.
The reel rules stay: 2 s transitions, exactly two sounds each, same lanes, same cuts, same captions.
Run with the editor's Python:  cd ai-video-editor/app/pipeline && uv run python ../../../reels/_batch/libedit.py 02"""
import json, re, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = ROOT / "ai-video-editor/app"
sys.path.insert(0, str(APP / "pipeline")); sys.path.insert(0, str(HERE))
from vedit.libplan import Library, SoundDesk  # noqa: E402
from scenes import SCENES  # noqa: E402

N = sys.argv[1]
W = HERE / "work" / N
edl = json.loads((W / "edl.json").read_text())
cuts = json.loads((W / "cuts.json").read_text())
PDIR = APP / "data/projects" / edl["projectId"]
STYLE = "clean"
MUSIC = "holizna-dear-mr-super-computer"

# what the incoming scene shows -> the second sound of the transition into it (first match wins)
ARRIVE = [(r"voice note|whatsapp.*sent|message", "wz-notification-message-out-soft"), (r"asks|question|texts", "kn-interface-question-1"),
          (r"ranked|tasks|list|sorted", "px-tick-soft"), (r"booked|calendar|done|paid|filed|linked", "wz-notification-success-clear"),
          (r"click|cursor|opens", "px-click-mouse")]
FIRST = {"T8": ("riser", "end-on"), "T1": ("wz-whoosh-medium-soft", "on"), "T4": ("wz-swipe-medium-soft", "on"), "T2": ("px-ui-swipe", "on"),
         "T5": ("wz-whoosh-medium-soft", "on"), "T7": ("camera-shutter", "on")}

import paths as _P  # noqa: E402
lib = Library(_P.brand()["slug"], STYLE, 3.0)
# output time of every kept word, so a sound that lands on speech is lowered
out_words, t = [], 0.0
for seg in edl["aroll"]:
    for w in edl["words"]:
        if seg["in"] <= w["start"] < seg["out"]:
            out_words.append({"outStart": t + w["start"] - seg["in"], "outEnd": t + min(w["end"], seg["out"]) - seg["in"], "text": w["text"]})
    t += round(seg["out"] - seg["in"], 2)
desk = SoundDesk(lib, PDIR, voice_lufs=-14.0, words=out_words, total=t)
span = {int(k): v for k, v in cuts["scene_span"].items()}
sc = SCENES[N]
notes, sfx = [], []


def put(oid, tag, item_id, when, sync="on", room=None):
    it = lib.get("sfx", item_id)
    r = desk.place(it, when, sync=sync, room=room) if it else None
    if not r:
        raise SystemExit(f"{oid}: could not place {item_id}")
    sfx.append({"id": f"s_{oid}_{tag}", "anchor": None, "start": r["start"], "path": r["path"], "name": r["name"], "gainDb": r["gainDb"], "linkedTo": oid})
    notes.append(f"{oid} {tag}: {r['name']} at {r['start']:.2f} s, {r['gainDb']} dB {r['_note']}".rstrip())


for o in [o for o in edl["overlays"] if o["id"].startswith("tr")]:
    n = int(o["id"].split("_")[1]); tid = o["id"].split("_")[2]
    c = span[n - 1][1]                                    # the scene change
    nxt = sc[n]
    first, sync = FIRST[tid]
    put(o["id"], "a", first, c, sync, room=1.6 if sync == "end-on" else None)
    if nxt[1] == "head":
        last = n == len(sc) - 1
        second = "px-deep-impact-soft" if tid == "T8" else "wz-shimmer-medium-bright"
        put(o["id"], "b", second, c if tid == "T8" else c + 0.4)
        _ = last
    else:
        what = (" ".join(nxt[2]) + " " + (nxt[3] or "")).lower()
        second = next((sid for pat, sid in ARRIVE if re.search(pat, " ".join(nxt[2]).lower())), None) or next((sid for pat, sid in ARRIVE if re.search(pat, what)), "pop")
        put(o["id"], "b", second, c + (0.45 if tid in ("T4", "T7") else 0.12))
sfx.sort(key=lambda s: (s["start"], s["id"]))
edl["sfx"] = sfx

# music bed from the library (levelled like the approved bed)
bed = lib.get("music", MUSIC)
dst = PDIR / "cache/lib/music" / Path(bed["path"]).name
dst.parent.mkdir(parents=True, exist_ok=True)
if not dst.exists():
    shutil.copy(APP / "library" / bed["path"], dst)
edl["music"][0].update({"path": f"cache/lib/music/{dst.name}", "mood": bed.get("mood") or bed["category"], "license": bed["license"]})

# one look for the whole reel
look = lib.style["look"]
edl["grade"].update({"look": look["default"], "lookStrength": look["strength"]})

# footage transitions: only where face meets face (the split scenes keep their hard cut under the 2 s graphic)
for tr, o in zip(edl["transitions"], [o for o in edl["overlays"] if o["id"].startswith("tr")]):
    n = int(o["id"].split("_")[1])
    if sc[n - 1][1] == "head" and sc[n][1] == "head":
        tr.update({"kind": "blur-dissolve", "durationSec": 0.4, "engine": "remotion"})
        notes.append(f"{tr['id']}: blur-dissolve 0.4 s under {o['id']}")

# one accent: a glint of light as the payoff headline lands
pay = max(i for i, s in enumerate(sc[:-1]) if s[1] == "head")
if pay > 0:
    a = span[pay][0] + 0.55
    edl["fx"] = [{"id": "fx_payoff", "anchor": None, "kind": "light-sweep", "start": round(a, 2), "end": round(a + 0.8, 2), "params": {"intensity": 0.45, "width": 0.3}, "target": "aroll",
                  "reason": "a glint across the frame as the payoff line lands"}]
    notes.append(f"fx light-sweep {a:.2f} to {a + 0.8:.2f} s")

edl["id"] = edl["id"][:-1] + "1"
edl["variant"]["index"] = 1
edl["variant"]["label"] += " library pass"
edl["variant"]["recipe"].update({"music": MUSIC, "libraryStyle": STYLE, "library": {"notes": notes + lib.notes}})
edl["locks"] = [x["id"] for x in edl["transitions"]] + [o["id"] for o in edl["overlays"]] + [s["id"] for s in sfx] + ["m_bed"]
(W / "edl.lib.json").write_text(json.dumps(edl, indent=1) + "\n")
print("\n".join(notes + lib.notes))
print(f"wrote {W / 'edl.lib.json'}: {len(sfx)} sounds, bed {MUSIC}, look {look['default']}")
