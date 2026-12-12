#!/usr/bin/env python3
"""Sound pass for any reel (generalised from reels/95/apply_sfx.py, 2026-12-09). Re-runnable: reads
reels/NN/sections.bak-sfx1209 (the transitions / animation pass output; copy sections there first), writes reels/NN/sections. Visuals and timing are untouched: only top-level "autoSfx" (false), "bed" (false) and "sfx" change.

Every visible action is read from the spec (the same beats autoCues in src/Section.tsx reads, the custom beats' own cue
times, the cam marks, tin/tout transitions and face swaps), then scored from the reel's palette in reels/NN/sfx_palette.json (tools/build_sfx_palette.py NN):
typing keys for typed text, clicks for clicks, a different whoosh family per transition kind, pops for chips, pen ticks and
rings for marks, count ticks for numbers, shimmer / reverse whoosh into reveals, paper for cards, an impact for the payoff.
Cue time = visual hit - the file's syncAt, so the transient lands on the frame. No sound plays twice in a row along what each
version actually plays (substitutes.json), and the rotation is offset per version so versions differ.

Levels: files are matched to -20 LUFS at their loudest 150 ms (build_sfx_palette.py). LEVEL below is the target at that
same 150 ms measure against the -14 LUFS voice; a loud cue that lands inside a word (not on its onset) drops 3 dB.
Reel themed beats (CUSTOM below, e.g. reel 94's TV beats) map their own cue names to kinds; theme kinds (remote, power,
channel, toggle, chime ...) only use sounds that are in that reel's palette, so reel 95 scores exactly as before.
Usage: python3 tools/apply_sfx.py NN [--dry]
"""
import copy, glob, json, sys
from collections import Counter, defaultdict
from pathlib import Path

V = Path(__file__).resolve().parents[1]
NN = next((a.zfill(2) for a in sys.argv[1:] if not a.startswith("--")), None) or sys.exit(__doc__)
SRC = V / f"reels/{NN}/sections.bak-sfx1209"
DST = V / f"reels/{NN}/sections"
PAL = json.load(open(V / f"reels/{NN}/sfx_palette.json"))
WORDS = json.load(open(V / f"public/reels/{NN}/words.json"))
SUBS = json.load(open(V.parent / "out/v5_versions/_work/substitutes.json"))

# kind: (sound options, target LUFS at the loudest 150 ms, priority)
K = {
    "key":      (["key-press-a", "key-press-b", "key-letter-firm"], -31, 1),
    "return":   (["key-return-medium", "ui-click-kenney"], -29, 5),
    "click":    (["mouse-click-kenney", "ui-click-kenney"], -27, 7),
    "slide":    (["swish-slide-light", "whoosh-slide-soft"], -28, 6),
    "push":     (["whoosh-push-soft", "whoosh-push-fast", "whoosh-push-airy"], -28, 6),
    "wipe":     (["swipe-wipe-firm", "swipe-wipe-fast"], -28, 6),
    "lift":     (["zip-lift-soft", "revwhoosh-lift", "swish-lift-medium"], -28, 6),
    "iris":     (["zip-iris-out", "flip-iris-slow", "zip-iris-medium"], -28, 6),
    "cam":      (["whoosh-cam-medium", "swipe-cam-slow"], -30, 3),
    "enter":    (["zip-enter-medium", "whoosh-slide-soft", "swish-slide-light"], -28, 4),
    "face":     (["whoosh-face-deep", "whoosh-cam-medium"], -29, 5),
    "pop":      (["pop-chip-in", "pluck-chip", "pop-chip-bubble", "drop-chip"], -27, 4),
    "line":     (["pen-tick-marker", "pen-highlighter", "chalk-tick", "pen-tick-fine"], -28, 4),
    "ring":     (["marker-ring-draw", "pen-highlighter"], -28, 4),
    "penlayer": (["pen-tick-fine", "chalk-tick"], -31, 2),
    "count":    (["count-up-short", "count-tick"], -29, 5),
    "ctick":    (["count-tick", "tick-kenney"], -28, 5),
    "tick":     (["tick-wood", "tick-kenney"], -27, 4),
    "bar":      (["count-up-short", "shimmer-bright-short"], -29, 4),
    "reveal":   (["shimmer-sparkle-short", "shimmer-bright-short"], -28, 6),
    "build":    (["revwhoosh-reveal"], -30, 2),
    "card":     (["paper-slide-a", "paper-slide-b"], -28, 4),
    "punch":    (["impact-light", "impact-soft"], -25.5, 7),
    "stamp":    (["impact-heavy-soft", "stamp-thump", "impact-deep-soft", "lock-heavy"], -24, 9),
    "success":  (["success-soft", "tick-wood"], -27, 6),
    # theme kinds (used only when the reel's palette has the sounds)
    "remote":   (["remote-click-a", "remote-click-b"], -27, 7),
    "tile":     (["remote-select", "pop-chip-in", "pluck-chip"], -28, 4),
    "power":    (["tv-power-on", "tv-power-blip"], -28, 7),          # payoff power-on (a beat where the TV lights up)
    "tvon":     (["tv-power-blip", "tv-power-on"], -28, 7),          # the real TV photo appears: power-on the first time only
    "tvappear": (["remote-click-b", "ping-found", "channel-static-short", "blip-tick"], -31, 7),   # later appearances, quieter
    "channel":  (["channel-static-short", "channel-static-burst"], -29, 6),
    "toggle":   (["toggle-off", "toggle-slide-off"], -29, 5),
    "toggleon": (["toggle-on", "toggle-slide-on"], -29, 5),
    "chime":    (["chime-stars"], -26, 8),
    "ping":     (["ping-found", "notify-in"], -27, 6),
    "notify":   (["notify-in", "ping-found"], -27, 6),
    "loading":  (["loading-soft", "blip-tick"], -31, 3),
    "blip":     (["blip-tick", "tick-kenney"], -29, 4),
    "rewind":   (["rewind-undo"], -28, 7),
    "drag":     (["swipe-cam-slow", "swish-slide-light"], -29, 4),
    # reel 92 security theme (2026-12-09)
    "scan":     (["scan-sweep", "radar-sweep", "scan-digital"], -30, 4),
    "lock":     (["lock-click-a", "latch-secure", "lock-click-b"], -27, 6),
    "unlock":   (["unlock-key", "unlock-soft"], -28, 6),
    "alert":    (["alert-ping", "alert-clear"], -27, 6),
    "radar":    (["radar-blip", "radar-bong"], -28, 5),
    "alarm":    (["alarm-soft", "alarm-minimal", "breach-glitch"], -28, 7),
    "denied":   (["denied-soft", "denied-digital"], -28, 5),
}
# reel signature sounds: at most SIG_MAX plays per version (falls back to the kind's base sounds after that)
SIGNATURE = {"scan-sweep", "scan-digital", "radar-sweep", "lock-click-a", "lock-click-b", "latch-secure", "lock-heavy", "unlock-key",
             "unlock-soft", "alert-ping", "alert-clear", "radar-blip", "radar-bong", "stamp-thump", "alarm-soft", "alarm-minimal",
             "denied-soft", "denied-digital", "breach-glitch"}
SIG_MAX = 2
# drop sounds the reel's palette does not have; a kind left empty falls back to the nearest base kind
_FALL = {"remote": "click", "tile": "pop", "power": "reveal", "tvon": "reveal", "tvappear": "tick", "channel": "cam", "toggle": "tick", "toggleon": "tick",
         "chime": "success", "ping": "pop", "notify": "pop", "loading": "ctick", "blip": "tick", "rewind": "build", "drag": "cam",
         "scan": "cam", "lock": "click", "unlock": "reveal", "alert": "pop", "radar": "tick", "alarm": "punch", "denied": "tick"}
_BASE_OF = dict(_FALL)
for _k, (_o, _l, _p) in list(K.items()):
    K[_k] = ([n for n in _o if n in PAL], _l, _p)
for _k, _b in _FALL.items():
    if not K[_k][0]: K[_k] = (K[_b][0], K[_k][1], K[_k][2])

# reel themed custom beats: cue name -> kind (None drops the cue); "name:mode" keys use props.mode
CUSTOM = {
    "94/x_undo":     {"click-soft": "remote", "revwhoosh-reveal": "rewind", "pen-tick-marker": "line", "punch-thud": "stamp"},
    "94/x_toggles":  {"count-up-short": None, "pop-chip-in": "pop", "pop-high": "tile", "pen-tick-marker": "success", "punch-thud": "stamp"},
    "94/x_ping":     {"whoosh-push-soft": "enter", "pop-chip-in": "ping", "pop-high": "power", "punch-thud": "stamp"},
    "94/x_adtime":   {"pop-chip-in": "notify", "tick-1": "loading", "swipe-wipe-fast": "channel", "pop-high": "remote"},
    "94/x_queue":    {"pop-chip-in": "notify", "riser-1s": "loading", "pop-high": "remote", "marker-draw-short": "line"},
    "94/x_stars":    {"whoosh-push-soft": "enter", "count-up-short": "count", "data-number-land": "chime"},
    "94/x_bloat":    {"drop-chip": "pop", "punch-thud": "stamp", "pop-chip-in": "pop", "whoosh-fast-airy": "loading", "pen-tick-marker": "line"},
    "94/x_speed:slow": {"drop-chip": "pop", "pop-chip-in": "pop", "whoosh-fast-airy": "loading", "pen-tick-marker": "line"},
    "94/x_speed:fast": {"whoosh-push-soft": "enter", "pop-chip-in": "power", "whoosh-fast-airy": "cam", "pen-tick-marker": "success"},
    "94/x_tvwall":   {"count-up-short": "count", "pop-chip-in": "power", "pen-tick-marker": "tick"},
    "94/x_brands":   {"count-up-short": "count", "punch-thud": "stamp"},
    "94/x_tvapps":   {"whoosh-push-soft": "enter", "revwhoosh-reveal": "rewind", "count-up-short": "count", "pop-chip-in": "tile"},
    "94/x_dm":       {"pop-chip-bubble": "notify", "punch-thud": "stamp", "whoosh-push-soft": "enter", "paper-flip": "ping",
                      "paper-slide-a": "card", "paper-slide-b": "card", "pen-tick-marker": "tick"},
    "94/x_onething": {"pop-chip-in": "pop", "pop-high": "tile", "whoosh-push-soft": "enter", "pen-tick-marker": "line"},
    "94/x_label":    {"paper-slide-a": "card", "marker-circle": "ring", "pop-chip-in": "pop", "whoosh-push-fast": "enter", "pen-tick-marker": "line"},
    "94/x_steps":    {"pop-chip-in": "pop", "pen-tick-marker": "blip"},
    "94/x_free":     {"whoosh-push-soft": "enter", "pop-chip-in": "pop", "punch-thud": "stamp"},
    "94/x_words":    {"pop-chip-bubble": "pop", "pop-chip-in": "tile"},
    "94/wipe":       {"swish-medium": "channel"},
    "94/flip":       {"paper-flip": "channel", "swish-medium": None},
    "94/frames":     {"swish-medium": "drag", "click-mouse": "click"},
    "94/tile":       {"pop-high": "tile"},
    "94/tiles":      {"whoosh-fast-airy": "enter", "swish-quick": "channel"},
    "94/loupe":      {"pop-large-in": "reveal", "whoosh-fast-airy": "cam"},
    # reel 92 (security scan): read from each beat's header in custom/92/
    "92/x_shield":   {"whoosh-push-soft": "scan", "marker-circle": "lock", "punch-thud": "alert"},
    "92/x_probe":    {"click-1": "radar", "punch-thud": "stamp"},
    "92/x_radar":    {"whoosh-push-soft": "scan", "pop-chip-in": "radar", "pop-high": "radar", "punch-thud": "alert"},
    "92/x_keyhole":  {"key-press-a": "lock", "key-press-b": "lock", "error-2": "denied"},
    "92/x_lockpick": {"key-press-a": "lock", "punch-thud": "stamp", "pop-high": "unlock"},
    "92/x_doors":    {"click-1": "lock", "swipe-wipe-fast": "unlock", "pop-high": "denied"},
    "92/x_flood":    {"drop-chip": "pop", "punch-thud": "alarm"},
    "92/x_haystack": {"whoosh-push-soft": "scan", "pop-high": "alert", "click-1": "click"},
    "92/x_hunters":  {"click-1": "radar", "punch-thud": "alert", "pop-high": "pop"},
    "92/x_torch":    {"whoosh-push-soft": "scan", "marker-draw-short": "line", "punch-thud": "alert"},
    "92/x_triage":   {"swish-quick": "cam", "punch-thud": "stamp"},
    "92/x_pins":     {"punch-thud": "stamp", "impact-heavy-soft": "stamp", "pop-high": "success"},
    "92/x_gauntlet": {"punch-thud": "denied", "pop-high": "success"},
    "92/x_hammer":   {"impact-light": "punch", "impact-heavy-soft": "stamp", "punch-thud": "alarm"},
    "92/x_sieve":    {"punch-thud": "stamp", "pen-tick-marker": "success", "pop-high": "pop"},
    "92/x_sign":     {"punch-thud": "stamp", "pen-highlighter": "line", "paper-slide-a": "card"},
    "92/x_meter":    {"tick-1": "scan", "pop-chip-in": "alert"},
    "92/x_pipeline": {"tick-1": "tick", "pen-tick-marker": "lock"},
    "92/x_maze":     {"punch-thud": "denied", "marker-draw-short": "line"},
    "92/x_pages":    {"punch-thud": "alarm"},
}
TV_PHOTOS = ("stock-home", "new-home", "stock-vs-new")   # reel 94: a camcard of the real TV switches on with a power blip
TRANS = {"slide", "push", "wipe", "lift", "iris"}
MIN_GAP = 0.12            # seconds between two non-key cues
WINDOW, MAX_IN_WINDOW = 1.0, 3


def walk(items, fn, carry=False):
    for it in items:
        c = carry or bool(it.get("carry"))
        fn(it, c)
        walk(it.get("items", []), fn, c)


def old_kind(name, it):
    """the custom beats' own cue names say what the hit is; refine with the beat's props"""
    p = it.get("props", {})
    m = CUSTOM.get(f"{it.get('name')}:{p.get('mode')}") or CUSTOM.get(it.get("name"), {})
    if name in m: return m[name]
    if name in ("keyboard-letter-soft",): return "key"
    if name == "key-return": return "return"
    if name in ("click-mouse", "click-1"): return "click"
    if name == "marker-circle": return "ring"
    if name == "marker-draw-short": return "line"
    if name in ("punch-thud",): return "stamp"
    if name == "pop-large-in": return "punch"
    if name == "pop-high": return "card" if it.get("name") == "95/cam" else "pop"
    if name == "data-bar-grow": return "bar"
    if name == "tick-1": return "tick"
    if name in ("whoosh-fast-medium", "whoosh-fast-airy", "swish-quick"): return "cam"
    if name in ("swish-medium", "whoosh-push-soft", "whoosh-push-fast", "swipe-wipe-fast"): return "cam"
    if name in ("paper-flip", "paper-slide-a", "paper-slide-b"): return "card"
    if name == "click-soft": return "click"
    if name in ("pen-tick-marker",): return "line"
    if name in ("count-up-short",): return "count"
    if name in ("revwhoosh-reveal", "data-number-land", "riser-1s"): return "reveal"
    return "pop"


def events(spec, t0, t1):
    ev = []   # (hit, kind, extra)
    def add(hit, kind, **x):
        if hit is not None and t0 - 0.05 <= hit < t1: ev.append([round(hit, 3), kind, x])
    tr, tvseen = {}, set()
    def fn(it, carry):
        if carry or it.get("sfx") is False: return
        ty = it["type"]
        for key in ("tin", "tout"):
            x = it.get(key)
            if x: tr.setdefault(round(x["at"], 2), x)
        if ty == "group":
            if it.get("enter"): add((it["enter"].get("at", it.get("at", t0))) + 0.08, "enter")
            if it.get("grow"): add(it["grow"]["at"], "cam")
        elif ty == "card":
            add(it.get("at"), "card", soft=not it.get("enterSfx"))
        elif ty == "img":
            if it.get("pop"): add(it.get("at"), "pop")
            if "punchAt" in it: add(it["punchAt"], "punch", word=True)
        elif ty == "word":
            if "punchAt" in it: add(it["punchAt"], "punch", word=True)
            if it.get("enter") == "slam": add(it["at"], "punch", word=True)
            elif it.get("enter") == "pop": add(it["at"], "pop")
        elif ty == "block": add(it.get("at"), "pop")
        elif ty == "stamp": add(it["at"], "stamp")
        elif ty in ("underline", "strike", "arrow", "sweep"): add(it["at"] + 0.06, "line")
        elif ty == "circle": add(it["at"], "ring")
        elif ty == "typeon":
            if it.get("logo"): add(it.get("logoAt", it["at"]), "pop")
            add(it["at"], "typing", end=it.get("end", it["at"] + 0.6))
        elif ty == "count":
            add(it["at"], "count"); add(it["at"] + it.get("dur", 0.6), "reveal")
        elif ty == "tick": add(it["at"], "tick")
        elif ty == "checklist":
            rows = it.get("rows", [])
            for i, r in enumerate(rows): add(r.get("tick"), "success" if i == len(rows) - 1 else "tick")
        elif ty == "unblurlist":
            add(it.get("enterAt"), "reveal")
            for r in it.get("rows", []): add(r["at"], "ctick")
        elif ty == "bignum":
            add(it["at"], "reveal")
            for f in it.get("fills", []): add(f, "ctick")
        elif ty == "step": add(it["at"], "pop"); add(it["at"] + 0.1, "tick")
        elif ty == "hookword":
            if "punchAt" in it: add(it["punchAt"], "punch", word=True)
            if "underlineAt" in it: add(it["underlineAt"] + 0.02, "line")
            if "subAt" in it: add(it["subAt"], "pop")
        elif ty == "custom":
            p = it.get("props", {})
            marks = {round(m["at"], 2): m.get("type", m.get("k")) for m in p.get("marks", [])}
            cues = sorted(it.get("cues", []))
            if it.get("name") == "94/camcard" and any(s in str(p.get("src", "")) for s in TV_PHOTOS) and p["src"] not in tvseen:
                tvseen.add(p["src"])                                   # once per photo per section
                add(it["at"] + 0.26, "tvon")                      # as the photo lands, after the transition that carries it
            if it.get("name") == "94/x_toggles":                    # 5 hops of switches flip across flipDur
                fd = p.get("flipDur", 1.0)
                for h in range(5): add(p["flipAt"] + h * fd / 5 + 0.04, "toggle" if p.get("mode") == "off" else "toggleon")
            if it.get("name") == "94/tiles":
                for tl in p.get("tiles", []):
                    add(tl.get("in"), "tile")
                    if tl.get("drop") is not None: add(tl["drop"], "pop")
            for i, c in enumerate(cues):
                k = old_kind(c[1], it)
                if k is None: continue
                if round(c[0], 2) in marks: k = "ring" if marks[round(c[0], 2)] == "circle" else "line"
                if k == "key" and it.get("name") == "95/x_keys":      # one old key cue = the typing run up to the next beat
                    nxt = cues[i + 1][0] if i + 1 < len(cues) else c[0] + 0.4
                    add(c[0], "typing", end=min(nxt - 0.05, c[0] + 0.5)); continue
                add(c[0] + (0.08 if k == "cam" else 0.35 if k == "scan" else 0), k)   # a scan sweeps once the panel has landed
            if p.get("tickAt"): add(p["tickAt"], "success")
        for c in it.get("cues", []) if ty != "custom" else []:
            k = old_kind(c[1], it)
            if k: add(c[0], k)
    walk(spec["items"], fn)
    for c in spec.get("sfx", []):
        add(c[0], old_kind(c[1], {}))
    for at, x in tr.items():
        add(x["at"] + x.get("dur", 0.3) * 0.45, x["kind"], trans=True)
        if x.get("line"): add(x["at"] + x.get("dur", 0.3) * 0.8, "penlayer")
    face = spec.get("face")
    if isinstance(face, list):
        for a, b in zip(face, face[1:]):
            if a["mode"] != b["mode"]: add(b["t0"] + 0.02, "face")
    # expand typing runs into keys
    out = []
    for hit, k, x in ev:
        if k == "typing":
            t, n = hit + 0.02, 0
            steps = [0.11, 0.14, 0.09, 0.13, 0.12, 0.1]
            while t < x["end"] - 0.02 and t < t1 - 0.05:
                out.append([round(t, 3), "key", {}]); t += steps[n % len(steps)]; n += 1
        else:
            out.append([hit, k, x])
    return out


def thin(ev):
    """one sound per moment, transitions win over the beat they carry, leave space"""
    ev.sort(key=lambda e: (e[0], -K[e[1]][2]))
    keep = []
    for e in sorted(ev, key=lambda e: (-K[e[1]][2], e[0])):
        pr = K[e[1]][2]
        clash = False
        for f in keep:
            gap = abs(f[0] - e[0])
            if e[1] == "key" and f[1] == "key": clash = gap < 0.06
            elif e[1] == "key" or f[1] == "key": clash = gap < 0.07
            elif e[1] == "card" and e[2].get("soft"): clash = gap < 0.3
            elif e[1] == "punch" and f[1] in ("punch", "stamp"): clash = gap < 0.9   # emphasis stays rare
            else: clash = gap < MIN_GAP
            if clash: break
        if clash: continue
        if e[1] != "key":
            near = [f for f in keep if f[1] != "key" and abs(f[0] - e[0]) < WINDOW / 2]
            if len(near) >= MAX_IN_WINDOW - 1 and pr < 8: continue
        keep.append(e)
    return sorted(keep, key=lambda e: e[0])


def in_word(t):
    for w in WORDS:
        if w["s"] + 0.06 < t < w["e"] - 0.02: return True
    return False


def score(spec, t0, t1, vi, state):
    """state: per kind rotation counters + last sound name, carried along the version's play order"""
    ev = thin(events(spec, t0, t1))
    # a soft reverse whoosh builds into each section's payoff stamp, when there is room
    for e in [e for e in ev if e[1] == "stamp"][:1]:
        s = e[0] - PAL["revwhoosh-reveal"]["syncAt"]
        if s >= t0 and not any(f[1] != "key" and s - 0.05 < f[0] < e[0] - 0.05 for f in ev):
            ev.append([e[0], "build", {}])
    ev.sort(key=lambda e: e[0])
    # power-on at most twice per version: the first time the TV appears and one payoff; later appearances get a quieter
    # TV sound, or stay silent when a transition sound already covers the moment
    for e in ev:
        if e[1] not in ("tvon", "power"): continue
        pw = state.setdefault("pw", set())
        if e[1] in pw or len(pw) >= 2:
            if any(f[1] in TRANS and abs(f[0] - e[0]) < 0.35 for f in ev): e[1] = "drop"
            else: e[1] = "tvappear"
        else: pw.add(e[1])
    ev = [e for e in ev if e[1] != "drop"]
    cues = []
    for hit, k, x in ev:
        opts, lvl, pr = K[k]
        n = len(opts)
        start_i = state["rot"][k] + vi
        chosen = None
        for j in range(n * 2):
            nm = opts[(start_i + j) % n]
            P = PAL[nm]
            st = hit - P["syncAt"]
            if st < t0 - 0.04: continue                      # would be dropped by SfxTrack
            if st + P["durationSec"] > t1 + 0.01 and P["durationSec"] > 0.15: continue   # tail would be cut at the join
            if nm == state["last"]: continue
            if nm in SIGNATURE and state["sig"][nm] >= SIG_MAX: continue
            chosen = nm; break
        if chosen is None and k in _BASE_OF and any(n in SIGNATURE for n in opts):
            # signature sounds used up for this version: the kind's base sounds
            for nm in K[_BASE_OF[k]][0]:
                P = PAL[nm]; st = hit - P["syncAt"]
                if st < t0 - 0.04 or nm == state["last"] or (nm in SIGNATURE and state["sig"][nm] >= SIG_MAX): continue
                if st + P["durationSec"] > t1 + 0.01 and P["durationSec"] > 0.15: continue
                chosen = nm; break
        if chosen is None and k in TRANS and any(PAL[n]["syncAt"] < 0.12 for n in opts):
            # transition on a section's first frame: its family's quickest-onset sound, clamped to t0 (lands <= 0.08 s late)
            quick = [n for n in sorted(opts, key=lambda n: PAL[n]["syncAt"]) if n != state["last"]]
            if quick and PAL[quick[0]]["syncAt"] < 0.12: chosen = quick[0]
        if chosen is None:
            if k in ("build",): continue
            for alt in (["pluck-chip", "pop-chip-bubble", "tick-kenney"] if pr < 8 else ["impact-light", "impact-deep-soft"]):
                if alt != state["last"] and hit - PAL[alt]["syncAt"] >= t0 - 0.04: chosen = alt; break
            if chosen is None: continue
        state["rot"][k] += 1
        state["sig"][chosen] += 1
        P = PAL[chosen]
        tgt = lvl
        if pr >= 4 and k != "key" and in_word(hit) and not x.get("word"): tgt -= 3
        if x.get("word") and in_word(hit): tgt -= 2       # punch lands inside the word, not on its onset
        if k == "card" and x.get("soft"): tgt -= 2
        vol = min(1.0, 10 ** ((tgt - P["p150"]) / 20))
        cues.append([round(max(t0, hit - P["syncAt"]), 3), chosen, round(vol, 3)])
        state["last"] = chosen
    return cues


def main():
    dry = "--dry" in sys.argv
    secs = sorted((json.load(open(f))["t0"], json.load(open(f))["t1"], Path(f).parent.name) for f in glob.glob(str(SRC / "*/section.json")))
    done = {}
    plays = {}
    for v in range(1, 6):
        state = {"rot": defaultdict(int), "sig": defaultdict(int), "last": None}
        order = []
        for t0, t1, sid in secs:
            src = SUBS.get(f"{NN}/{sid}/v{v}", f"v{v}")
            key = (sid, src)
            if key not in done:
                spec = json.load(open(SRC / sid / f"{src}.json"))
                done[key] = score(spec, t0, t1, int(src[1]) - 1, state)
            elif done[key]:
                state["last"] = done[key][-1][1]
            order.append(key)
        plays[v] = order
    # fix repeats across section joins along each version's play order
    for v, order in plays.items():
        for a, b in zip(order, order[1:]):
            A, B = done[a], done[b]
            if A and B and A[-1][1] == B[0][1]:
                nm = B[0][1]
                kind = next(k for k, o in K.items() if nm in o[0])
                nxt = B[1][1] if len(B) > 1 else None
                for alt in K[kind][0] + ["pop-chip-in", "tick-kenney"]:
                    if alt not in (nm, nxt, A[-1][1]):
                        B[0][1] = alt; break
    for (sid, src), cues in done.items():
        p = DST / sid / f"{src}.json"
        spec = json.load(open(SRC / sid / f"{src}.json"))
        spec["autoSfx"] = False
        spec["bed"] = False
        spec["sfx"] = cues
        if not dry: p.write_text(json.dumps(spec, indent=1))
    # specs not played by any version still get the same treatment so all specs load the same way
    for f in glob.glob(str(SRC / "*/v*.json")):
        sid, src = Path(f).parent.name, Path(f).stem
        if (sid, src) in done: continue
        t0, t1 = next((a, b) for a, b, s in secs if s == sid)
        cues = score(json.load(open(f)), t0, t1, int(src[1]) - 1, {"rot": defaultdict(int), "sig": defaultdict(int), "last": None})
        spec = json.load(open(f)); spec["autoSfx"] = False; spec["bed"] = False; spec["sfx"] = cues
        if not dry: (DST / sid / f"{src}.json").write_text(json.dumps(spec, indent=1))
        done[(sid, src)] = cues
    # report
    for v, order in plays.items():
        seq = [c for key in order for c in done[key]]
        names = Counter(c[1] for c in seq)
        rep = sum(1 for a, b in zip(seq, seq[1:]) if a[1] == b[1])
        top = names.most_common(1)[0]
        print(f"v{v}: {len(seq)} cues, {len(names)} distinct, back-to-back repeats {rep}, top {top[0]} {top[1] / len(seq):.0%}")
    if dry:
        return {f"{k[0]}/{k[1]}": v for k, v in done.items()}
    json.dump({f"{k[0]}/{k[1]}": v for k, v in done.items()}, open(V / f"reels/{NN}/sfx_log.json", "w"), indent=0)


if __name__ == "__main__":
    main()
