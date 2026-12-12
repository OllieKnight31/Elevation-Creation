#!/usr/bin/env python3
"""AI animation planner: work/<NN>/anims.json from what he says (anims/CONTRACT.md, "work/<NN>/anims.json").

  python3 anims/plan.py <NN>               plan (Claude, then the rules fill any gap), validate, write work/<NN>/anims.json
  python3 anims/plan.py <NN> --rules       rules only, no Claude call
  python3 anims/plan.py <NN> --force       replan even when nothing changed, and replace a hand made anims.json
  python3 anims/plan.py <NN> --dry         print the plan, write nothing
  python3 anims/plan.py <NN> --check       validate the existing work/<NN>/anims.json against the rules below, exit 1 on a problem
  python3 anims/plan.py <NN> --after-build replan only if the build moved a caption line or a number pop (exit 10: build again)

Inputs: the word timed transcript in output time (stylelib.caption_words, exactly as build_style uses it), scenes.py, KEYS and
POPS from style_copy.py, the scene geometry and regions (styles.py, with the caption line where the last build put it,
style.json capY) and the registry (every template's when_to_use, params, regions, durations).

Claude (headless `claude -p`, CLAUDE_BILLING=subscription, as the vedit providers do) proposes the plan. If it is not
available or fails, the rules do it: numbers to a counter, lists to a checklist, tool names to an app card, things he names
to an icon, emphasis words to a text accent, scene changes to a rotating transition. Either way every entry is then checked
in code and the rules fill any gap so something new moves every 2 to 3 seconds:
  no two anims in the same region at once; nothing over the face (the face region only takes outline shapes that list it;
  no "full" region); no clash with the caption line, title, labels or a number pop chip; number anims only on a number he
  says inside that moment; camera transitions only at scene changes (listed under "transitions", never placed as anims);
  camera accents (zoom_punch on a key line, shake_emphasis on a hard word) only in full face caption scenes, clear of the
  cuts, one every 6 s at most, never while a text anim would touch the zoomed face (listed under "camera"; the build adds
  their EDL zooms) and never if they pull the median gap under 2 s; switch off with REEL_CAMERA=0 or TUNE[NN]["camera"] = False;
  at most one anim with text at a time; nothing in the first 0.3 s; nothing in the CTA scene; gaps between anim starts at
  least 1.0 s, median 2.0 to 3.5 s, none over 4.6 s.
Switches: REEL_ANIMS=0 or TUNE[NN]["anims"] = False (nothing planned, nothing built), REEL_PLAN_AI=0 (rules only).
A hand made anims.json (no "planner" block) is never replaced without --force. Reuse: the plan is kept while its inputs are
unchanged (planner.sig), and Claude's answer is reused while the words and the catalogue are unchanged (planner.aiSig).
"""
import hashlib
import json
import os
import re
import shutil
import statistics
import subprocess
import sys
import tempfile
from pathlib import Path

ANIMS = Path(__file__).resolve().parent
BATCH = ANIMS.parent
for p in (str(ANIMS / "transitions"), str(ANIMS), str(BATCH)):
    if p not in sys.path:
        sys.path.insert(0, p)
import styles as ST  # noqa: E402
import stylelib as SL  # noqa: E402
import registry as R  # noqa: E402
from scenes import SCENES  # noqa: E402
from style_copy import POPS, KEYS, FIXES  # noqa: E402
try:
    from fixes import CAPTION_FIX, TUNE
except ImportError:  # noqa: BLE001
    CAPTION_FIX, TUNE = {}, {}

VERSION = "plan/1"
FIRST = 0.3                  # nothing starts before this
GAP_MIN, GAP_LO, GAP_HI, GAP_MAX, GAP_HARD = 1.0, 2.0, 3.5, 4.6, 6.0
TARGET = 2.6                 # what the gap filler aims for
SCENE_IN, SCENE_OUT = 0.25, 0.12     # an anim starts this long after its cut and ends this long before the next
MODEL = os.environ.get("REEL_PLAN_MODEL", "claude-sonnet-5-5")
# templates whose params carry a number: it must be one he says in that moment
NUMBER_IDS = {"counter": ["value"], "counter_money": ["value"], "counter_time": ["value"], "progress_ring": ["value"], "progress_bar": ["value"],
              "number_punch": ["big"], "stat_line": ["big"], "bar_chart": ["values"], "line_chart": ["values"],
              "clock_tick": ["start", "end"]}
# bare kinetic text has no plate of its own: over the busy demo card it cannot be read (seen in the reel 13 and 02 previews)
NO_CARD_TEXT = {"slam_word", "split_reveal", "word_stagger", "scramble_decode", "highlight_sweep", "stack_drop", "strike_replace",
                "type_on", "word_rotate", "number_punch", "stat_line"}
TOOLS = [(r"fathom", "Fathom"), (r"notion", "Notion"), (r"whatsapp", "WhatsApp"), (r"discord", "Discord"), (r"slack", "Slack"),
         (r"claude", "Claude"), (r"chatgpt|chat gpt", "ChatGPT"), (r"zapier", "Zapier"), (r"gmail", "Gmail"), (r"outlook", "Outlook"),
         (r"google meet", "Google Meet"), (r"zoom", "Zoom"), (r"calendly", "Calendly"), (r"skool", "Skool"), (r"instagram", "Instagram"),
         (r"stripe", "Stripe"), (r"gohighlevel|go high level", "GoHighLevel"), (r"airtable", "Airtable"), (r"manychat", "ManyChat"),
         (r"\bmeta\b", "Meta"), (r"youtube", "YouTube"), (r"linkedin", "LinkedIn"), (r"\bcalendar\b", "Calendar")]
# what he names -> (template, params). First match in a clause wins. Shapes stay silent (sfx muted) unless they are a pop or a check.
CONCEPTS = [
    (r"\bping(ed|s)?\b|notification|\btexts? me\b", "notification_toast", "title"),
    (r"\brecord(s|ing)?\b", "pulse_ring", {}),
    (r"\blink(s|ed)?\b", "arrow_draw", {}),
    (r"automatic|automat", "lottie_zap", {}),
    (r"\bmoney\b|paid|revenue|cash", "lottie_money", {}),
    (r"\bfirst\b|\branks?\b|priority", "icon_pop", {"icon": "chart-column-increasing"}),
    (r"calendar|booked|\bbooks\b|meetings?", "icon_pop", {"icon": "calendar-check"}),
    (r"\btasks?\b|\bboard\b", "lottie_check_circle", {}),
    (r"voice note|\btalk\b|\bramble|rambling", "icon_pop", {"icon": "mic"}),
    (r"transcript|briefing|summary|notes?\b", "icon_pop", {"icon": "workflow"}),
    (r"question|unclear|guess", "emoji_pop", {"icon": "message-circle"}),
    (r"\blost\b|forgotten|forgets|never", "lottie_warning", {}),
    (r"morning|wake|sleep|night|tomorrow|hours|time", "emoji_pop", {"icon": "alarm-clock"}),
    (r"planned|done|sorted|itself", "lottie_check_pop", {}),
    (r"\bai\b|claude", "icon_pop", {"icon": "bot"}),
    (r"client|person|owner|whoever|team", "icon_pop", {"icon": "users"}),
    (r"deciding|decided|working out", "emoji_pop", {"icon": "brain"}),
    (r"\bsend|\bsent\b|follow-up", "lottie_send", {}),
    (r"watch|happens", "emoji_pop", {"icon": "eye"}),
]
TEXT_ACCENTS = ["slam_word", "highlight_sweep", "word_stagger", "tag_pop", "split_reveal", "scramble_decode", "sticker_slap"]
LOUD = {"counter", "counter_money", "counter_time", "checklist", "app_card", "notification_toast", "progress_ring", "lottie_check_pop",
        "lottie_check_circle", "cursor_click"}     # these keep their sound; every other template plays silent in a planned reel


def r2(x):
    return round(float(x) + 0.0, 2)


def hit(a, b, pad=0):
    return a[0] < b[2] - pad and b[0] < a[2] - pad and a[1] < b[3] - pad and b[1] < a[3] - pad


def clean(s):
    s = re.sub(r"[–—]", " ", str(s))
    s = re.sub(r"\s+", " ", s).strip(" ,.;:")
    return s


def clip(s, n):
    """s cut on a word boundary to at most n characters."""
    s = clean(s)
    if len(s) <= n:
        return s
    out = ""
    for w in s.split():
        if len((out + " " + w).strip()) > n:
            break
        out = (out + " " + w).strip()
    return out or s[:n]


def cap1(s):
    return s[:1].upper() + s[1:] if s else s


# ------------------------------------------------------------------ the reel as the planner sees it
def load(n):
    takes = json.loads((BATCH / "takes.json").read_text())
    style = ST.style_for(n, takes)
    wd = BATCH / "work" / n
    base = json.loads((wd / "edl.json").read_text())
    cuts = json.loads((wd / "cuts.json").read_text())
    kinds = ST.kinds_for(cuts["kinds"])
    rows = cuts["head_rows"]
    runtime = cuts["runtime"]
    span = {int(k): v for k, v in cuts["scene_span"].items()}
    spans = [(span[i][0], runtime if i == len(kinds) - 1 else span[i][1]) for i in range(len(kinds))]
    words = [w for w in SL.caption_words(base, cuts, {**CAPTION_FIX.get(n, {}), **FIXES.get(n, {})}) if w["said"]]
    # the caption line and number pop of each scene where the last build put them (the build moves the line off his skin)
    built = {}
    sj = wd / "style.json"
    if sj.exists():
        try:
            d = json.loads(sj.read_text())
            if d.get("style") == style and d.get("kinds") == kinds:
                built = {s["scene"] - 1: s for s in d.get("scenes", [])}
        except Exception:  # noqa: BLE001
            built = {}
    scenes = []
    keys = {SL.norm(k) for k in KEYS.get(n, [])}
    for si, kind in enumerate(kinds):
        sc = SCENES[n][si] if si < len(SCENES[n]) else None
        if sc and sc[1] == "head":
            keys |= {SL.norm(m) for m in re.findall(r"<em>(.*?)</em>", " ".join(" ".join(t) for t in sc[2]))}
        cap_y = built.get(si, {}).get("capY", ST.GEO[kind].get("cap_y"))
        pop = built.get(si, {}).get("pop")
        popwin = (pop["at"], pop["until"]) if pop else ((spans[si][0], spans[si][1]) if (si + 1) in POPS.get(n, {}) else None)
        label = " ".join(re.sub(r"<[^>]+>", "", " ".join(t) if isinstance(t, (list, tuple)) else t) for t in sc[2]) if sc else ""
        z = ST.zones(kind, rows[si])
        avoid = [z[k] for k in ("title", "label", "cta") if k in z] + ([z["captions"]] if "captions" in z and cap_y is None else [])
        if cap_y is not None and kind != "cta":
            avoid.append((ST.SAFE[0], cap_y - ST.CAP_HALF - 8, ST.SAFE[2], cap_y + ST.CAP_HALF + 8))
        scenes.append({"i": si, "kind": kind, "a": spans[si][0], "b": spans[si][1], "row": rows[si], "capY": cap_y, "pop": popwin,
                       "regions": {} if kind == "full" else {k: v for k, v in ST.regions(kind, rows[si], cap_y).items()
                                                               if not (kind == "hook" and k == "card" and any((BATCH / "caps" / str(n)).glob("f*.mp4")))}, "face": z.get("face"), "avoid": avoid, "label": label,
                       "brief": (sc[3] or "") if sc else ""})
    found, problems = R.discover()
    broll = []      # cutaways where the last build put them (output seconds): a camera accent there would zoom nothing
    es = read_json(wd / "edl.style.json") if (wd / "edl.style.json").exists() else None
    if isinstance(es, dict):
        broll = [(float(b["start"]), float(b["end"])) for b in es.get("broll", []) if "start" in b and "end" in b]
    return {"_broll": broll, "n": n, "style": style, "wd": wd, "kinds": kinds, "scenes": scenes, "runtime": runtime, "words": words, "keys": keys,
            "templates": found, "registryProblems": problems, "ctaStart": spans[-1][0] if kinds[-1] == "cta" else runtime}


def scene_at(ctx, t):
    return next((s for s in ctx["scenes"] if s["a"] <= t < s["b"]), None)


def regions_for(ctx, meta, sc):
    """The regions a template may use in a scene, best first: never full for an overlay anim, face only for an outline
    shape that lists it, no text on the lower band of a face scene (his hands and chest are there)."""
    out = []
    for r in meta["regions"]:
        if r not in sc["regions"] or r == "full":
            continue
        if r == "face" and (meta["text"] or meta["category"] != "shapes"):
            continue
        if r == "lower" and meta["text"] and sc["kind"] in ("caption", "cta"):
            continue
        if r == "card" and meta["id"] in NO_CARD_TEXT:
            continue
        if r == "card" and sc["kind"] in ("demo", "split") and (meta["id"] in ("icon_pop", "emoji_pop") or meta["id"].startswith("lottie_")):
            continue      # a bare icon has no plate: over a demo card it lands on the card's own text
        out.append(r)
    pref = {"caption": ["upper", "face", "lower"], "demo": ["card", "upper", "lower"], "split": ["card", "face"], "hook": ["card", "face"]}.get(sc["kind"], [])
    return sorted(out, key=lambda r: pref.index(r) if r in pref else 9)


def numbers_in(meta_id, params):
    got = []
    for k in NUMBER_IDS.get(meta_id, []):
        v = params.get(k)
        vals = v if isinstance(v, list) else [v]
        for x in vals:
            if isinstance(x, (int, float)) and not isinstance(x, bool):
                got.append(float(x))
            else:
                got += [float(d) for d in re.findall(r"\d+(?:\.\d+)?", str(x))]
    return got


# ------------------------------------------------------------------ the rules, in code
def check(e, kept, ctx, min_gap=GAP_MIN):
    """None when entry e can join the plan next to kept, else the reason it cannot. e is normalised in place: region filled,
    dur clamped to the template and trimmed to its scene, params checked against the template spec."""
    t = ctx["templates"].get(e.get("id"))
    if not t:
        return f"no template {e.get('id')!r}"
    m = t.meta
    if m["category"] == "camera" or m.get("transition") or m.get("camera"):
        return "camera templates go at scene changes (transitions), never as an overlay anim"
    try:
        t0 = float(e["t0"])
    except (KeyError, TypeError, ValueError):
        return "no t0"
    if t0 < FIRST:
        return f"starts at {t0:.2f} s, nothing before {FIRST} s"
    sc = scene_at(ctx, t0)
    if sc is None:
        return f"t0 {t0:.2f} is outside the reel"
    if sc["kind"] == "cta" or t0 >= ctx["ctaStart"] - 0.2:
        return "the CTA scene stays clean"
    if t0 < sc["a"] + (SCENE_IN if sc["i"] else 0):
        return f"starts {t0 - sc['a']:.2f} s after the cut, at least {SCENE_IN} s"
    lo, hi = m["dur"]
    dur = float(e.get("dur") or lo)
    dur = min(hi, max(lo, dur), sc["b"] - SCENE_OUT - t0)
    if dur < lo - 1e-6:
        return f"only {sc['b'] - SCENE_OUT - t0:.2f} s left in scene {sc['i'] + 1}, {m['id']} needs {lo} s"
    ok = regions_for(ctx, m, sc)
    region = e.get("region") or (ok[0] if ok else None)
    if region not in ok:
        return f"region {region!r} is not usable for {m['id']} in a {sc['kind']} scene (usable: {ok})"
    box = sc["regions"][region]
    if region != "face" and sc["face"] and hit(box, sc["face"]):
        return "the region would sit over the face"
    if any(hit(box, a, 2) for a in sc["avoid"]):
        return f"region {region} clashes with the caption line, title or a label"
    try:
        params = R.coerce(m, e.get("params") or {})
    except R.AnimError as ex:
        return str(ex)
    for k, v in params.items():
        if isinstance(v, str) and re.search(r"[–—]", v):
            return f"param {k} has a long dash"
    bad = unspoken(m, params, ctx)
    if bad:
        return f"words he never says: {', '.join(bad[:4])} (params come from his real words)"
    a, b = t0, t0 + dur
    if region == "card" and sc["pop"] and a < sc["pop"][1] + 0.1 and b > sc["pop"][0] - 0.1:
        return "the card holds the number pop chip then"
    nums = numbers_in(m["id"], params)
    if nums:
        said = SL.spoken_numbers([w for w in ctx["words"] if w["scene"] == sc["i"] and a - 2.5 <= w["t0"] <= b])
        miss = [x for x in nums if x not in {float(v) for v in said}]
        if miss:
            return f"number {miss[0]:g} is not spoken in that moment (spoken: {sorted(said) or 'none'})"
    for k in kept:
        ka, kb = k["t0"], k["t0"] + k["dur"]
        overlap = a < kb + 0.05 and ka < b + 0.05
        if abs(k["t0"] - a) < min_gap:
            return f"starts {abs(k['t0'] - a):.2f} s from {k['id']} at {k['t0']:.2f} s (at least {min_gap} s)"
        if overlap and k["region"] == region and scene_at(ctx, ka)["i"] == sc["i"]:
            return f"region {region} is taken by {k['id']} until {kb:.2f} s"
        if overlap and m["text"] and ctx["templates"][k["id"]].meta["text"]:
            return f"text anim {k['id']} is on screen until {kb:.2f} s (one text anim at a time)"
    e.update({"t0": r2(t0), "dur": r2(dur), "region": region, "params": {k: v for k, v in (e.get("params") or {}).items()}})
    return None


SPOKEN_OK = {"the", "and", "you", "your", "for", "with", "new", "now", "done", "step"}


def unspoken(meta, params, ctx):
    """Content words (3+ letters) in the text params that he never says in the reel. A kinetic text template may have none;
    a data or shape template that shows text may have under half (a card needs a word like 'New' or 'saved')."""
    if not meta["text"]:
        return []
    said = ctx.get("_said")
    if said is None:
        said = ctx["_said"] = {SL.norm(x) for w in ctx["words"] for x in re.split(r"[\s-]+", w["said"])} | {SL.norm(n) for _p, n in TOOLS}
    words = []
    for k, v in params.items():
        sp = meta["params"].get(k, {})
        if sp.get("type") not in ("str", "list") or k in ("icon", "mono", "prefix", "suffix", "currency", "unit", "time", "app", "handle", "url"):
            continue
        for x in (v if isinstance(v, list) else [v]):
            words += [SL.norm(y) for y in re.split(r"[\s/-]+", str(x)) if len(SL.norm(y)) >= 3 and not re.search(r"\d", y)]
    stem = lambda x: re.sub(r"('s|'ve|'ll|'re|s)$", "", x)      # noqa: E731  plurals only: an invented word never passes as a stem
    said_st = {stem(x) for x in said}
    miss = [x for x in words if x not in said and stem(x) not in said_st and x not in SPOKEN_OK]
    if meta["category"] == "text":
        return miss
    return miss if words and len(miss) * 2 >= len(words) else []


def thin(kept, ctx):
    """Too busy (median gap under 2.2 s): drop the lowest priority anim whose removal leaves no gap over GAP_MAX."""
    while len(kept) > 3:
        d = density([k["t0"] for k in kept], ctx)
        if d["median"] >= GAP_LO + 0.2:
            break
        best = None
        for i, k in enumerate(kept):
            rest = [x["t0"] for j, x in enumerate(kept) if j != i]
            dd = density(rest, ctx)
            if dd["max"] > max(GAP_MAX, d["max"]) or dd["first"] > FIRST + GAP_HI or dd["toCta"] > GAP_MAX + 1.0:
                continue
            key = (k.get("_pri", 20), min(abs(k["t0"] - x) for x in rest))
            if best is None or key < best[0]:
                best = (key, i)
        if best is None:
            break
        kept.pop(best[1])
    return kept


def density(starts, ctx):
    s = sorted(starts)
    if len(s) < 2:
        return {"count": len(s), "median": None, "max": None, "min": None, "gaps": []}
    gaps = [r2(b - a) for a, b in zip(s, s[1:])]
    edge = [r2(s[0] - FIRST), r2(ctx["ctaStart"] - s[-1])]
    return {"count": len(s), "median": r2(statistics.median(gaps)), "max": max(gaps), "min": min(gaps), "first": s[0], "toCta": edge[1], "gaps": gaps}


def validate(entries, ctx):
    """Every rule over a finished plan: ([kept entries], [problems]). Problems with a single entry drop it; density problems stay."""
    kept, problems, warnings = [], [], []
    for e in sorted((dict(x) for x in entries), key=lambda x: float(x.get("t0", 0))):
        why = check(e, kept, ctx)
        if why:
            problems.append(f"{e.get('id')} at {e.get('t0')}: {why}")
        else:
            kept.append(e)
    d = density([k["t0"] for k in kept], ctx)
    if d["count"] >= 2:
        if not GAP_LO <= d["median"] <= GAP_HI:
            problems.append(f"density: median gap {d['median']} s, it must be {GAP_LO} to {GAP_HI} s")
        if d["max"] > GAP_HARD:
            problems.append(f"density: a gap of {d['max']} s, at most {GAP_HARD} s")
        elif d["max"] > GAP_MAX:
            warnings.append(f"density: a gap of {d['max']} s (aim {GAP_MAX} s at most; nothing fitted there)")
        if d["first"] > FIRST + GAP_HI or d["toCta"] > GAP_MAX + 1.0:
            problems.append(f"density: first anim at {d['first']} s, last one {d['toCta']} s before the CTA")
    else:
        problems.append("density: fewer than two anims")
    d["warnings"] = warnings
    return kept, problems, d


# ------------------------------------------------------------------ rules: what he says -> candidates
STRIP = re.compile(r"^(and|or|but|then|so|the|a|an|just)\s+", re.I)


def clauses(ctx):
    """The transcript cut at commas and full stops: [{words, text, t0, t1, scene, sentence}]."""
    out, cur, sent = [], [], 0
    for w in ctx["words"]:
        if cur and w["scene"] != cur[-1]["scene"]:
            out.append(cur); cur = []
        cur.append(w)
        if w["said"].rstrip()[-1:] in ",.?!":
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    res = []
    for ws in out:
        res.append({"words": ws, "text": clean(" ".join(w["text"] for w in ws if w["text"])), "t0": ws[0]["t0"], "t1": ws[-1]["t1"],
                    "scene": ws[0]["scene"], "sentence": sent})
        if ws[-1]["said"].rstrip()[-1:] in ".?!":
            sent += 1
    return res


STOP_END = {"of", "my", "the", "a", "an", "to", "and", "on", "in", "inside", "for", "or", "with", "at", "that", "our", "their",
            "your", "get", "gets", "i", "is", "was", "be", "into", "whilst", "while", "about", "up", "them", "me", "just", "already", "actually", "really"}


def tidy(words):
    """Words joined, with trailing small words (of, my, the ...) and leading and/then/so dropped."""
    ws = [clean(x) for x in words if x and clean(x)]
    while len(ws) > 1 and SL.norm(ws[-1]) in STOP_END:
        ws.pop()
    s = " ".join(ws)
    for _ in range(2):
        s = STRIP.sub("", s)
    return s


def phrase_to(c, w, n, after=2):
    """A phrase of clause c round word w (w and up to `after` words after it, then as many before as fit in n characters)."""
    ws = [x for x in c["words"] if x["text"]]
    j = ws.index(w) if w in ws else len(ws) - 1
    out = [ws[j]["text"]]
    for x in reversed(ws[:j]):
        if len(" ".join([x["text"]] + out)) > n:
            break
        out.insert(0, x["text"])
    for x in ws[j + 1:j + 1 + after]:
        if len(" ".join(out + [x["text"]])) > n:
            break
        out.append(x["text"])
    return cap1(tidy(out))


def item_text(c, n=26):
    return cap1(tidy(clip(c["text"], n).split()))


def rule_candidates(ctx):
    """Every animation the rules can justify from the words, with a priority (numbers 10, lists 9, tools 8, things he names 6,
    emphasis 5). The scheduler takes the best that fit and the gap filler the rest."""
    cl = clauses(ctx)
    out = []
    used_words = set()
    # numbers -> a counter (money, time and percentages get their own counter)
    for w in ctx["words"]:
        nums = SL.spoken_numbers([w])
        if not nums or max(nums) < 2:
            continue
        v = max(nums)
        c = next(c for c in cl if w in c["words"])
        after = [x for x in c["words"] if x["t0"] > w["t0"]]
        nxt = SL.norm(after[0]["said"]) if after else ""
        label = clip(" ".join((x["text"] or x["said"]) for x in after), 26)
        if nxt in ("hours", "hour", "minutes", "minute", "days", "day", "weeks", "week", "seconds"):
            unit = {"hour": "hrs", "hours": "hrs", "minute": "mins", "minutes": "mins", "day": "days", "days": "days", "week": "weeks", "weeks": "weeks", "seconds": "secs"}[nxt]
            e = {"id": "counter_time", "params": {"value": v, "unit": unit, "label": clip(" ".join(x["said"] for x in after[1:]), 28)}}
        elif nxt in ("pounds", "grand", "k", "quid") or "£" in w["said"]:
            e = {"id": "counter_money", "params": {"value": v * (1000 if nxt in ("grand", "k") else 1), "label": label}}
        elif nxt in ("percent", "%") or "%" in w["said"]:
            e = {"id": "counter", "params": {"value": v, "suffix": "%", "label": clip(" ".join(x["said"] for x in after[1:]), 26)}}
        else:
            e = {"id": "counter", "params": {"value": v, "label": label}}
        out.append({**e, "t0": r2(w["t0"] - 0.1), "dur": 2.4, "pri": 10, "why": f"number: he says '{w['said']}'"})
        used_words.add(w["id"])
    # lists -> a checklist (3 or more short clauses in one sentence)
    by_sent = {}
    for c in cl:
        by_sent.setdefault((c["sentence"], c["scene"]), []).append(c)
    for (_s, si), cs in by_sent.items():
        cs = [c for c in cs if c["text"]]
        while cs and len(cs[0]["words"]) == 1 and SL.norm(cs[0]["words"][0]["said"]) in ("now", "then", "so", "and", "but", "plus", "well"):
            cs = cs[1:]
        if len(cs) < 3 or any(len(c["words"]) > 6 for c in cs[:-1]) or len(cs[-1]["words"]) > 10:
            continue
        items = [item_text(c) for c in cs][:5]
        t0 = cs[0]["t0"] - 0.15
        dur = min(7.0, max(2.2, cs[min(4, len(cs) - 1)]["t0"] - t0 + 1.3))
        out.append({"id": "checklist", "params": {"items": items}, "t0": r2(t0), "dur": r2(dur), "pri": 9,
                    "why": "list: " + " / ".join(items)})
        if len(items) <= 4 and all(len(i) <= 22 for i in items):
            out.append({"id": "kinetic_list", "params": {"items": items[:4], "marker": "dot",
                                                         "beats": [r2(c["t0"] - t0) for c in cs[:4]]},
                        "t0": r2(t0), "dur": r2(min(8.0, dur)), "pri": 8.5, "why": "list: " + " / ".join(items[:4])})
    # tool names -> an app card (name in brand type, never a logo)
    for c in cl:
        low = " ".join(SL.norm(w["said"]) for w in c["words"])
        for pat, name in TOOLS:
            m = re.search(pat, low)
            if not m:
                continue
            w = next((w for w in c["words"] if re.search(pat, SL.norm(w["said"]))), c["words"][0])
            tag = cap1(tidy(clip(" ".join(x["text"] for x in c["words"] if x["t0"] > w["t0"] and x["text"]), 30).split()))
            out.append({"id": "app_card", "params": {"name": name, "tagline": tag}, "t0": r2(w["t0"] - 0.1), "dur": 2.4, "pri": 8,
                        "why": f"tool: he names {name}"})
            used_words.add(w["id"])
            break
    # things he names -> an icon, a toast, a pulse, an arrow
    for c in cl:
        for pat, tid, params in CONCEPTS:
            ws = c["words"]
            w = next((ws[j] for j in range(len(ws)) if ws[j]["id"] not in used_words
                      and re.search(pat, " ".join(SL.norm(x["said"]) for x in ws[j:j + 2])) and not re.search(pat, " ".join(SL.norm(x["said"]) for x in ws[j + 1:j + 2]))), None)
            if not w:
                continue
            if params == "title":
                e = {"id": tid, "params": {"title": phrase_to(c, w, 30, after=4), "icon": "bell"}, "dur": 2.4, "pri": 7}
            else:
                e = {"id": tid, "params": dict(params), "dur": 1.7, "pri": 6}
            out.append({**e, "t0": r2(w["t0"] - 0.08), "why": f"he names it: '{w['said']}'"})
            break
    # emphasis words -> a text accent, rotating through the kinetic text set
    k = 0
    for c in cl:
        for w in c["words"]:
            if SL.norm(w["said"]) not in ctx["keys"]:
                continue
            word = clean(w["text"] or w["said"])
            tid = TEXT_ACCENTS[k % len(TEXT_ACCENTS)]
            k += 1
            phrase = phrase_to(c, w, 34, after=0)
            p = {"slam_word": {"text": clip(word, 18)}, "highlight_sweep": {"text": phrase, "key": clip(word, 18)},
                 "word_stagger": {"text": phrase, "key": clip(word, 16)}, "tag_pop": {"text": clip(word, 20)},
                 "split_reveal": {"text": phrase}, "scramble_decode": {"text": clip(word, 22)}, "sticker_slap": {"text": clip(word, 16)}}[tid]
            out.append({"id": tid, "params": p, "t0": r2(c["t0"] - 0.05 if tid in ("word_stagger", "split_reveal", "highlight_sweep") else w["t0"] - 0.08),
                        "dur": 1.9, "pri": 6.5, "why": f"emphasis: '{word}'"})
    for c in out:      # the scene of the word it lands on (a word said just before a cut belongs to the next scene)
        c["si"] = next((w["scene"] for w in ctx["words"] if w["t0"] >= c["t0"] - 0.01), None)
    return out


def fillers(ctx, t):
    """Quiet shapes for a moment with nothing better: a circle round his face, a pulse on the card, the scene's own icon."""
    sc = scene_at(ctx, t)
    if not sc:
        return []
    out = []
    what = (sc["label"] + " " + sc["brief"]).lower()
    for pat, tid, params in CONCEPTS:
        if params != "title" and re.search(pat, what):
            out.append({"id": tid, "params": dict(params), "dur": 1.6, "pri": 2, "why": f"scene icon: {sc['label'][:30]}"})
            break
    if "face" in sc["regions"]:
        out.append({"id": "circle_draw", "params": {}, "region": "face", "dur": 1.4, "pri": 1, "why": "circle him on the beat"})
    if "card" in sc["regions"]:
        out.append({"id": "pulse_ring", "params": {"x": 0.5, "y": 0.45}, "region": "card", "dur": 1.4, "pri": 1, "why": "pulse on the demo"})
    out.append({"id": "emoji_pop", "params": {"icon": "sparkles"}, "dur": 1.4, "pri": 0.5, "why": "accent on the beat"})
    for e in out:
        e["t0"] = r2(t)
    return out


# ------------------------------------------------------------------ scheduling
def fit_params(meta, params):
    """Small repairs before the check: a string over its max cut on a word, a list over its max cut short, a non number
    param clamped to its range. Unknown params and bad types are left for the check to reject."""
    out = dict(params)
    for k, v in params.items():
        sp = meta["params"].get(k)
        if not sp:
            continue
        if sp["type"] == "str" and isinstance(v, str):
            v = re.sub(r"[–—]", " ", v)
            out[k] = clip(v, sp["max"]) if sp.get("max") and len(v) > sp["max"] else v
        elif sp["type"] == "list" and isinstance(v, list) and sp.get("max") and len(v) > sp["max"]:
            out[k] = v[:sp["max"]]
        elif sp["type"] in ("int", "float") and isinstance(v, (int, float)) and k not in NUMBER_IDS.get(meta["id"], []):
            if "min" in sp:
                v = max(sp["min"], v)
            if "max" in sp:
                v = min(sp["max"], v)
            out[k] = int(v) if sp["type"] == "int" else v
    return out


def place(c, kept, ctx, min_gap, diverse=True):
    """Try a candidate in each usable region and a shorter duration; returns (entry or None, last reason)."""
    t = ctx["templates"].get(c["id"])
    if not t:
        return None, f"no template {c['id']}"
    c = {**c, "params": fit_params(t.meta, c.get("params") or {}), "_t0": r2(float(c.get("t0") or 0))}
    try:
        t_ = float(c["t0"])
    except (KeyError, TypeError, ValueError):
        return None, "no t0"
    s0 = ctx["scenes"][c["si"]] if c.get("si") is not None else scene_at(ctx, t_)
    if s0 and s0["a"] - 0.6 < t_ < s0["a"] + SCENE_IN:      # on the cut or just before it: just after the cut instead
        c["t0"] = r2(s0["a"] + SCENE_IN)
    if diverse:
        for k in kept:
            if k["id"] == c["id"] and abs(k["t0"] - float(c["t0"])) < 7.0:
                return None, f"{c['id']} again within 7 s"
            if k["id"] == c["id"] and k.get("params") == (c.get("params") or {}) and abs(k["t0"] - float(c["t0"])) < 16.0:
                return None, f"the same {c['id']} again within 16 s"
    sc = scene_at(ctx, float(c["t0"]))
    if not sc:
        return None, "outside the reel"
    regs = [c["region"]] if c.get("region") else regions_for(ctx, t.meta, sc) or [None]
    lo = t.meta["dur"][0]
    why = "no region"
    tries = [(reg, dur, c["t0"]) for reg in regs for dur in sorted({float(c.get("dur") or lo), max(lo, float(c.get("dur") or lo) * 0.75), lo}, reverse=True)]
    late = r2(sc["b"] - SCENE_OUT - lo)      # too close to the cut for its minimum: start it a moment earlier (at most 0.6 s)
    if late < float(c["t0"]) <= late + 0.6 and late >= sc["a"] + SCENE_IN:
        tries += [(reg, lo, late) for reg in regs]
    for reg, dur, t0_ in tries:
        if True:
            e = {"id": c["id"], "t0": t0_, "dur": dur, "region": reg, "params": c.get("params") or {}, "why": c.get("why", ""), "_pri": c.get("pri", 20),
                 "_t0": c.get("_t0", c["t0"])}
            why = check(e, kept, ctx, min_gap)
            if why is None:
                if c["id"] not in LOUD:
                    e["sfx"] = None
                kept.append(e)
                kept.sort(key=lambda x: x["t0"])
                return e, None
    return None, why


def schedule(ctx, seed, cands, banned=frozenset()):
    """Claude's entries first (each checked), then the rule candidates by priority, then the gaps filled so the median gap
    between anim starts lands at 2 to 3 s. Returns (kept, dropped reasons)."""
    kept, dropped = [], []
    seed = sorted((dict(x) for x in seed if isinstance(x, dict)), key=lambda x: float(x.get("t0") or 0))
    for a, b in zip(seed, seed[1:]):      # Claude often lets one run into the next: end it just before the next one starts
        t = ctx["templates"].get(a.get("id"))
        try:
            room = float(b["t0"]) - float(a["t0"]) - 0.1
            if t and float(a.get("dur") or 0) > room >= t.meta["dur"][0]:
                a["dur"] = r2(room)
            elif t and float(a.get("dur") or 0) > room and t.meta["dur"][0] - room <= 0.6:     # nudge the next one a moment later
                a["dur"] = t.meta["dur"][0]
                b["t0"] = r2(float(a["t0"]) + a["dur"] + 0.1)
        except (TypeError, ValueError, KeyError):
            pass
    for e in seed:
        got, why = place(e, kept, ctx, GAP_MIN, diverse=False)
        if not got:
            dropped.append(f"ai {e.get('id')} at {e.get('t0')}: {why}")
    used = set()
    for i, c in sorted(enumerate(cands), key=lambda ic: (-ic[1]["pri"], ic[1]["t0"])):
        if any(k["id"] == c["id"] and abs(k["t0"] - c["t0"]) < 1.5 for k in kept):
            used.add(i)
            continue
        got, _why = place(c, kept, ctx, 1.9)
        if got:
            used.add(i)
    words_t = sorted({w["t0"] for w in ctx["words"]})
    for _pass in range(2):      # fill the gaps, thin out a crowded stretch, then fill whatever thinning opened
        for _round in range(40):
            starts = [FIRST - 1.6] + [k["t0"] for k in kept] + [ctx["ctaStart"] + 0.6]
            gaps = sorted(((b - a, a, b) for a, b in zip(starts, starts[1:]) if b - a > TARGET + 0.5), reverse=True)
            progress = False
            for _g, a, b in gaps:
                lo_, hi_ = max(FIRST, a + 1.3), b - 1.3
                if hi_ < lo_:
                    continue
                mid = (a + b) / 2
                pool = [c for i, c in enumerate(cands) if i not in used and lo_ <= c["t0"] <= hi_]
                times = [t for t in words_t if lo_ <= t - 0.08 <= hi_]
                for t in sorted(times, key=lambda t: abs(t - mid))[:40]:
                    pool += [f for f in fillers(ctx, r2(t - 0.08)) if (f["id"], f["t0"]) not in banned]
                for c in sorted(pool, key=lambda c: (-c["pri"], abs(c["t0"] - mid))):
                    got, _why = place(c, kept, ctx, 1.3)
                    if got:
                        progress = True
                        break
                if progress:
                    break
            if not progress:
                break
        kept = thin(kept, ctx)
    return kept, dropped


# ------------------------------------------------------------------ measured in a real browser before the build
def measure(entries, ctx):
    """Each planned anim built exactly as anim_layer builds it and measured by overlay_boxes.mjs (the gate's own tool): its text
    must sit in its region and the safe frame, off the face (and off the demo unless the region is the card), and no two of
    its own text elements may sit on top of each other. Returns {index: reason} for the ones that fail; {} if it cannot run."""
    if not entries or os.environ.get("REEL_PLAN_MEASURE", "1") == "0":
        return {}
    bad, items = {}, []
    cache_f = BATCH / "work" / "_anim" / "planner" / "measure_cache.json"      # a result per built anim, so a replan only measures what is new
    try:
        cache = json.loads(cache_f.read_text())
    except Exception:  # noqa: BLE001
        cache = {}
    tmp = Path(tempfile.mkdtemp(prefix="anim-measure-"))
    try:
        for i, e in enumerate(entries):
            sc = scene_at(ctx, e["t0"])
            key = hashlib.sha1(json.dumps([e["id"], e["region"], round(float(e["dur"]), 2), e.get("params"), ctx["style"], sc["kind"], sc["row"], sc["capY"],
                                           str(ctx["templates"][e["id"]].path.stat().st_mtime)], sort_keys=True, default=str).encode()).hexdigest()[:20]
            e["_mkey"] = key
            if key in cache:
                if cache[key]:
                    bad[i] = cache[key] + " (measured before)"
                continue
            oid = f"pm{ctx['n']}_{i:02d}"
            try:
                got = R.build(e, ctx["style"], oid, sc["kind"], sc["row"], sc["capY"], reel=ctx["n"])
            except Exception as ex:  # noqa: BLE001
                bad[i] = f"does not build: {ex}"
                continue
            f = tmp / f"{oid}.html"
            f.write_text(R.fragment(oid, "plan check", got["dur"], got["css"], got["body"], got["js"], ctx["style"], ctx["n"]))
            items.append((i, sc, got, [round(got["dur"], 2), str(f)]))
        if not items:
            return bad
        lst = tmp / "list.json"
        lst.write_text(json.dumps([x[3] for x in items]))
        for _try in range(3):      # the browser sometimes fails to start; the gate retries the same way
            try:
                r = subprocess.run(["node", str(BATCH / "overlay_boxes.mjs"), str(lst)], capture_output=True, text=True,
                                   timeout=int(os.environ.get("REEL_PLAN_MEASURE_TIMEOUT", "300")))
            except subprocess.TimeoutExpired:
                r = subprocess.CompletedProcess([], 1, "", "browser check timed out")
                continue
            if not r.returncode and r.stdout.strip().startswith("["):
                break
        if r.returncode or not r.stdout.strip().startswith("["):
            print(f"  plan: browser check did not run ({(r.stderr or r.stdout)[-160:].strip()}); the gate still checks after the build")
            return bad
        for (i, sc, got, _x), m in zip(items, json.loads(r.stdout)):
            z = ST.zones(sc["kind"], sc["row"])
            reg = got["box"]
            why = [f"script error {x[:80]}" for x in m["errors"]] + list(m["problems"])
            bx = list(m["boxes"].items())
            for bid, b in bx:
                st, ink = b["settledInk"], b["ink"]
                if st is None:
                    why.append(f"'{b['text']}' never fully appears")
                    continue
                if st[0] < reg[0] - 4 or st[1] < reg[1] - 4 or st[2] > reg[2] + 4 or st[3] > reg[3] + 4:
                    why.append(f"'{b['text']}' leaves its {got['region']} region")
                if not ST.in_safe(st):
                    why.append(f"'{b['text']}' leaves the safe frame")
                for other in ("face", "demo"):
                    if other in z and not (other == "demo" and got["region"] == "card") and hit(ink, z[other], 2):
                        why.append(f"'{b['text']}' touches the {other}")
            for j, (ia, a) in enumerate(bx):
                for ib, b2 in bx[j + 1:]:
                    if min(a["seenTo"], b2["seenTo"]) - max(a["seenFrom"], b2["seenFrom"]) > 0.05 and hit(a["ink"], b2["ink"], 2):
                        why.append(f"'{a['text']}' and '{b2['text']}' sit on top of each other")
            if why:
                bad[i] = "; ".join(why[:3])
            cache[entries[i]["_mkey"]] = bad.get(i, "")
        try:
            cache_f.parent.mkdir(parents=True, exist_ok=True)
            cache_f.write_text(json.dumps(cache, indent=0))
        except OSError:
            pass
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    return bad


# ------------------------------------------------------------------ Claude
SYSTEM = """You are the motion designer of a 9:16 talking head reel (UK English). You place animation templates from a catalogue
on the timeline so that something new moves on screen every 2 to 3 seconds, each one matched to what he is saying at that moment.
Rules (they are checked in code; an entry that breaks one is dropped):
- t0 is in output seconds; land each anim on the word it illustrates (about 0.1 s before the word). Nothing before 0.3 s.
- Never put slam_word, split_reveal, word_stagger, scramble_decode, highlight_sweep, stack_drop, strike_replace, type_on,
  word_rotate, number_punch or stat_line in the card region (bare text over the demo cannot be read).
- Use only the regions listed for that scene and only regions the template supports. Never "full". "face" only for circle_draw.
- No two anims in the same region at the same time. At most one template with text=true on screen at a time.
- Nothing in the CTA scene. Start at least 0.25 s after a scene starts and end 0.12 s before it ends.
- Never put an anim in the card region while that scene's popChip is showing.
- Numbers (counter, counter_money, counter_time, progress_ring, progress_bar, number_punch, stat_line, charts): only a number he says in that moment.
- Params come from his real words (short, UK spelling, no em or en dashes, no URLs, no logos: app_card shows the tool's name only).
- Prefer meaning: a number -> a counter; a list -> checklist or kinetic_list (items in the order he says them); a tool or app -> app_card;
  something arriving -> notification_toast; a concept -> icon_pop, emoji_pop or a lottie_*; a stressed word -> a text accent
  (slam_word, highlight_sweep, word_stagger, tag_pop, split_reveal, scramble_decode, sticker_slap, strike_replace). Vary the templates.
- Do not place camera transitions; scene changes are handled elsewhere.
Return JSON {"anims": [{"id", "t0", "dur", "region", "params_json" (a JSON object as a string), "why"}]} sorted by t0."""
SCHEMA = {"type": "object", "properties": {"anims": {"type": "array", "items": {"type": "object", "properties": {
    "id": {"type": "string"}, "t0": {"type": "number"}, "dur": {"type": "number"}, "region": {"type": "string"},
    "params_json": {"type": "string"}, "why": {"type": "string"}}, "required": ["id", "t0", "dur", "region", "params_json", "why"]}}},
    "required": ["anims"]}


def catalogue(ctx):
    rows = []
    for t in sorted(ctx["templates"].values(), key=lambda t: (t.meta["category"], t.meta["id"])):
        m = t.meta
        if m["category"] == "camera":
            continue
        ps = {}
        for k, sp in m["params"].items():
            if sp["type"] == "color":
                continue
            d = "required" if sp.get("required") else f"={json.dumps(sp.get('default'))}"
            extra = f" one of {sp['values']}" if sp["type"] == "enum" and len(sp["values"]) <= 8 else (" lucide icon name" if sp["type"] == "enum" else "")
            extra += f" max {sp['max']}" if "max" in sp and sp["type"] in ("str", "list") else ""
            ps[k] = f"{sp['type']} {d}{extra}"
        rows.append({"id": m["id"], "text": m["text"], "regions": m["regions"], "dur": m["dur"], "use": m["when_to_use"], "params": ps})
    return rows


def prompt(ctx):
    scenes = []
    for sc in ctx["scenes"]:
        regs = {r: [b[2] - b[0], b[3] - b[1]] for r, b in sc["regions"].items() if r != "full"}
        txt = [r for r in regs if r != "face" and not (r == "lower" and sc["kind"] in ("caption", "cta"))]
        scenes.append({"scene": sc["i"] + 1, "kind": sc["kind"], "start": sc["a"], "end": sc["b"], "regions_wh": regs, "regionsForText": txt,
                       "onScreenLabel": sc["label"], "popChip": sc["pop"], "cta": sc["kind"] == "cta"})
    words = {}
    for w in ctx["words"]:
        words.setdefault(w["scene"] + 1, []).append(f"{w['t0']:.2f} {w['said']}")
    icons = sorted(ctx["templates"]["icon_pop"].meta["params"]["icon"]["values"]) if "icon_pop" in ctx["templates"] else []
    return json.dumps({"reel": ctx["n"], "style": ctx["style"], "runtime": ctx["runtime"], "ctaStart": ctx["ctaStart"],
                       "stressedWords": sorted(ctx["keys"]), "scenes": scenes, "wordsByScene": words, "lucideIcons": icons,
                       "catalogue": catalogue(ctx)}, ensure_ascii=False)


def ask_claude(ctx):
    cli = shutil.which("claude") or next((str(p) for p in (Path.home() / ".local/bin/claude", Path("/opt/homebrew/bin/claude")) if p.exists()), None)
    if not cli:
        raise RuntimeError("Claude Code CLI not found")
    if (os.environ.get("CLAUDE_BILLING") or "subscription").strip().lower() != "subscription":
        raise RuntimeError("CLAUDE_BILLING is not subscription; the planner only uses the Claude plan, rules instead")
    env = {k: v for k, v in os.environ.items() if k not in ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "CLAUDE_CODE_USE_BEDROCK", "CLAUDE_CODE_USE_VERTEX")}
    env["CLAUDE_BILLING"] = "subscription"
    env["PATH"] = os.pathsep.join([str(Path(cli).parent), env.get("PATH", "/usr/bin:/bin")])
    with tempfile.TemporaryDirectory(prefix="anim-plan-") as tmp:
        sf = Path(tmp) / "system.md"
        sf.write_text(SYSTEM)
        cmd = [cli, "-p", "--output-format", "json", "--model", MODEL, "--effort", "medium", "--system-prompt-file", str(sf),
               "--json-schema", json.dumps(SCHEMA), "--tools", "", "--no-session-persistence", "--setting-sources", "",
               "--strict-mcp-config", "--exclude-dynamic-system-prompt-sections"]
        proc = subprocess.run(cmd, input=prompt(ctx), capture_output=True, text=True, cwd=tmp, env=env,
                              timeout=int(os.environ.get("REEL_PLAN_TIMEOUT", "420")))
    try:
        out = json.loads(proc.stdout)
    except json.JSONDecodeError:
        raise RuntimeError(f"claude exit {proc.returncode}: {(proc.stderr or proc.stdout)[-300:]}")
    if out.get("is_error") or out.get("subtype") != "success":
        raise RuntimeError(f"claude error: {str(out.get('result') or out.get('subtype'))[:300]}")
    data = out.get("structured_output") or json.loads(out.get("result") or "{}")
    got = []
    for a in data.get("anims", []):
        try:
            params = json.loads(a.get("params_json") or "{}")
        except json.JSONDecodeError:
            params = {}
        got.append({"id": a.get("id"), "t0": a.get("t0"), "dur": a.get("dur"), "region": a.get("region"),
                    "params": params if isinstance(params, dict) else {}, "why": clean(a.get("why", ""))[:120], "pri": 20})
    return got


# ------------------------------------------------------------------ transitions (scene changes only)
def plan_transitions(ctx):
    """A rotating transition per scene change (anims/transitions/_rotation.py), listed for build_style's scene change loop.
    It is not an overlay anim: anim_layer would trim it at the cut. Until that loop reads this list the build keeps line_run."""
    try:
        import _rotation as TX
    except Exception as e:  # noqa: BLE001
        return [], f"rotation not available: {e}"
    out, last = [], None
    for sc, nxt in zip(ctx["scenes"], ctx["scenes"][1:]):
        hints = " ".join(w["said"] for w in ctx["words"] if w["scene"] == nxt["i"])
        try:
            tid = TX.pick(sc["i"] + 1, ctx["style"], mode="rotate", hints=hints, last=last)
        except Exception as e:  # noqa: BLE001
            return out, f"rotation failed: {e}"
        out.append({"after_scene": sc["i"] + 1, "at": r2(sc["b"]), "id": tid})
        last = tid
    return out, None


# ------------------------------------------------------------------ camera accents (emphasis words, full face scenes only)
# a hard word gets a shake, a key line a zoom punch; the build adds their EDL zooms (build_style.camera_accents)
SHAKE_RE = re.compile(r"^(never|ever|nobody|none|nothing|stop|huge|zero|wrong|lost|forget|forgets|forgotten|broke|broken|fail|failed|dead|"
                      r"waste|wasted|gone|every|always)$")
PUNCH_RE = re.compile(r"^(secret|listen|exactly|literally|everything|itself|whole|only|automatically|instantly)$")
CAM_PEAK = {"zoom_punch": 1.14 + 0.05, "shake_emphasis": 1.06 + 0.05}     # template scale on top of the 5 % scene push
CAM_DUR = {"zoom_punch": 1.2, "shake_emphasis": 0.6}
CAM_EVERY = 6.0              # seconds between two accents (zoom_punch META: at most once every 6 s)
CAM_EDGE = 1.0               # clear of a scene change whose transition is unknown (cut +/- 1 s, as the build does for punch-ins)
CAM_PAD = 0.3                # and this much clear of a known transition's own half length (build_style.camera_accents uses 0.25)
CAM_NEAR = 0.5               # an accent is a camera move, not a new graphic: it may land 0.5 s from an anim (on the same stressed word)


def cam_edges(ctx, sc):
    """How far an accent must stay from the cut before and after scene sc: the half length of the transition planned there
    (the rotation builds each at the middle of its META dur, centred on the cut) plus CAM_PAD, else CAM_EDGE."""
    half = ctx.get("_txHalf") or {}
    return (half[sc["i"]] + CAM_PAD if sc["i"] in half else CAM_EDGE), (half[sc["i"] + 1] + CAM_PAD if sc["i"] + 1 in half else CAM_EDGE)


def set_tx_half(ctx, tr):
    """ctx["_txHalf"]: {scene index that starts at the cut: half the transition's length} from the planned transitions."""
    out = {}
    for t in tr or []:
        m = ctx["templates"].get(t.get("id"))
        if m and m.meta.get("transition"):
            lo, hi = m.meta["dur"]
            out[int(t["after_scene"])] = max(round((lo + hi) / 2, 2) / 2, 0.5)
    ctx["_txHalf"] = out


def cam_problem(e, kept, cams, ctx):
    """None when camera accent e (zoom_punch or shake_emphasis) may go next to the anims `kept` and accents `cams`, else why."""
    t = ctx["templates"].get(e.get("id"))
    if not t or not t.meta.get("camera") or t.meta.get("transition"):
        return f"{e.get('id')!r} is not a camera accent"
    t0, dur = float(e["t0"]), float(e["dur"])
    lo, hi = t.meta["dur"]
    if not lo <= dur <= hi:
        return f"dur {dur} outside {lo}..{hi}"
    sc = scene_at(ctx, t0)
    if not sc or sc["kind"] != "caption" or not sc["face"]:
        return "only in a full face caption scene"
    e_in, e_out = cam_edges(ctx, sc)
    if t0 < max(1.5, sc["a"] + e_in) or t0 + dur > sc["b"] - e_out + 1e-6 or t0 >= ctx["ctaStart"] - 0.2:
        return "too near a scene change, the start or the CTA"
    if any(abs(c["t0"] - t0) < CAM_EVERY for c in cams):
        return f"another camera accent within {CAM_EVERY} s"
    if any(abs(k["t0"] - t0) < CAM_NEAR for k in kept):
        return f"starts within {CAM_NEAR} s of an anim"
    if any(t0 < b + 0.2 and t0 + dur + 0.25 > a - 0.2 for a, b in ctx.get("_broll", [])):
        return "a cutaway covers his face then"
    peak = CAM_PEAK.get(e["id"], 1.2)
    f = sc["face"]
    fy = (f[1] + f[3]) / 2
    zf = (540 + (f[0] - 540) * peak, fy + (f[1] - fy) * peak, 540 + (f[2] - 540) * peak, fy + (f[3] - fy) * peak)
    if sc["capY"] is not None and hit(zf, (ST.SAFE[0], sc["capY"] - ST.CAP_HALF, ST.SAFE[2], sc["capY"] + ST.CAP_HALF), 2):
        return f"at {peak:.2f}x the face would reach the caption line"
    for k in kept:      # while it zooms, no text anim may end up on the bigger face, and a shape drawn round the face would slip
        if k["t0"] < t0 + dur + 0.25 and t0 < k["t0"] + k["dur"]:
            if k["region"] == "face":
                return f"{k['id']} is drawn round the face then"
            m = ctx["templates"][k["id"]].meta
            if m["text"] and hit(sc["regions"][k["region"]], zf, 2):
                return f"text anim {k['id']} would touch the zoomed face"
    starts = sorted([k["t0"] for k in kept] + [c["t0"] for c in cams] + [t0])
    d = density(starts, ctx)
    if d["median"] is not None and d["median"] < GAP_LO + 0.02:      # qc_style fails under 2.0; 0.02 covers rounding
        return f"the median gap would drop to {d['median']} s"
    return None


def plan_camera(ctx, kept):
    """Camera accents on stressed words in full face scenes, filling the quietest stretches first, within the density rules
    (median gap between all starts stays 2 to 3.5 s) and at most one every 6 s. Returns (accents, notes)."""
    if TUNE.get(ctx["n"], {}).get("camera", True) is False or os.environ.get("REEL_CAMERA", "1") == "0":
        return [], ["camera accents switched off"]
    have = [x for x in ("zoom_punch", "shake_emphasis") if x in ctx["templates"]]
    if not have:
        return [], ["no camera accent templates in the registry"]
    cands = []
    ws = ctx["words"]
    for i, w in enumerate(ws):
        nw = SL.norm(w["said"])
        if not nw:
            continue
        # "no" only as a punchline: "No lists, no deciding" (the next word closes the clause)
        hard = bool(SHAKE_RE.match(nw)) or (nw == "no" and i + 1 < len(ws) and ws[i + 1]["said"].rstrip()[-1:] in ",.!")
        strong = bool(hard or PUNCH_RE.match(nw) or nw in ctx["keys"])
        tid = ("shake_emphasis" if hard else "zoom_punch" if strong or len(nw) >= 7 else None)
        if tid not in have:
            continue
        t0 = r2(w["t0"] - (0.03 if tid == "shake_emphasis" else 0.1))
        sc = scene_at(ctx, t0)
        if not sc or sc["kind"] != "caption":
            continue
        lo = ctx["templates"][tid].meta["dur"][0]
        dur = r2(min(CAM_DUR[tid], sc["b"] - cam_edges(ctx, sc)[1] - t0))      # near the end of a scene: shorter, down to the template minimum
        if dur < lo:
            continue
        quiet = min([abs(k["t0"] - t0) for k in kept] or [9.0]) + (1.0 if strong else 0.0)
        e = {"id": tid, "t0": t0, "dur": dur, "region": "full",
             "params": {"strength": "medium"} if tid == "shake_emphasis" else {},
             "why": f"{'hard word' if tid == 'shake_emphasis' else 'key line'}: '{w['said'].strip(' ,.?!')}'"}
        cands.append((-quiet, t0, e))
    cams, backup, notes = [], [], []
    limit = max(1, int(ctx["ctaStart"] // 10))
    for _q, _t, e in sorted(cands, key=lambda x: (x[0], x[1])):
        why = cam_problem(e, kept, cams, ctx) if len(cams) < limit else "limit"
        if why is None:
            cams.append(e)
            continue
        if not why.startswith(("another camera accent", "limit")):
            notes.append(f"{e['id']} at {e['t0']}: {why}")
        # a backup is good on its own: the build tries it, with the 6 s and median rules again, when a planned one fails a
        # check only the build can make (skin under the caption line once zoomed)
        if len(backup) < 6 and cam_problem(e, kept, [], ctx) is None:
            backup.append(e)
    return sorted(cams, key=lambda x: x["t0"]), backup, notes


def check_camera(cams, kept, ctx):
    out, ok = [], []
    for e in sorted(cams, key=lambda x: float(x.get("t0") or 0)):
        why = cam_problem(e, kept, ok, ctx)
        if why:
            out.append(f"camera {e.get('id')} at {e.get('t0')}: {why}")
        else:
            ok.append(e)
    return out


def check_transitions(tr, ctx):
    cuts = {r2(sc["b"]) for sc in ctx["scenes"][:-1]}
    return [f"transition {t['id']} at {t['at']} s is not on a scene change" for t in tr if r2(t["at"]) not in cuts]


# ------------------------------------------------------------------ main
def sigs(ctx):
    cat = sorted((t.meta["id"], t.meta["when_to_use"], sorted(t.meta["params"]), t.meta["regions"], list(t.meta["dur"])) for t in ctx["templates"].values())
    words = [(w["id"], w["said"], w["t0"]) for w in ctx["words"]]
    ai = json.dumps([VERSION, SYSTEM, MODEL, words, ctx["kinds"], [(s["a"], s["b"]) for s in ctx["scenes"]], cat], sort_keys=True, default=str)
    geo = [(s["capY"], s["pop"], sorted(s["regions"])) for s in ctx["scenes"]]
    full = json.dumps([ai, geo, sorted(ctx["keys"]), Path(__file__).read_text()], sort_keys=True, default=str)
    return hashlib.sha1(full.encode()).hexdigest()[:16], hashlib.sha1(ai.encode()).hexdigest()[:16]


def read_json(f):
    try:
        return json.loads(f.read_text())
    except Exception:  # noqa: BLE001
        return None


def main(argv):
    if not argv or not re.match(r"^\d\d", argv[0]):
        print(__doc__)
        return 2
    n = __import__('re').match(r'\d+', argv[0]).group()
    flags = set(argv[1:])
    if os.environ.get("REEL_ANIMS", "1") == "0" or TUNE.get(n, {}).get("anims", True) is False:
        print(f"plan {n}: animations switched off (REEL_ANIMS=0 or TUNE['{n}']['anims'] = False), nothing planned")
        return 0
    ctx = load(n)
    f = ctx["wd"] / "anims.json"
    old = read_json(f) if f.exists() else None
    oplan = old.get("planner") if isinstance(old, dict) else None
    if "--check" in flags:
        entries = (old.get("anims", []) if isinstance(old, dict) else old) or []
        kept, problems, d = validate(entries, ctx)
        problems += check_transitions((old or {}).get("transitions", []) if isinstance(old, dict) else [], ctx)
        set_tx_half(ctx, (old or {}).get("transitions", []) if isinstance(old, dict) else [])
        problems += check_camera((old or {}).get("camera", []) if isinstance(old, dict) else [], kept, ctx)
        print(json.dumps({"reel": n, "anims": len(entries), "valid": len(kept), "density": {k: v for k, v in d.items() if k != "gaps"}, "problems": problems}, indent=1))
        return 1 if problems else 0
    if old is not None and oplan is None and "--force" not in flags:
        print(f"plan {n}: {f.name} is hand made (no planner block), kept; --force replaces it")
        return 0
    sig, ai_sig = sigs(ctx)
    if oplan and oplan.get("sig") == sig and "--force" not in flags:
        print(f"plan {n}: inputs unchanged, {f.name} kept ({len(old.get('anims', []))} anims)")
        return 0
    if "--after-build" in flags and not oplan:
        return 0
    source, notes, ai = "rules", [], None
    if "--rules" not in flags and os.environ.get("REEL_PLAN_AI", "1") != "0":
        if oplan and oplan.get("aiSig") == ai_sig and oplan.get("ai") and "--fresh" not in flags:
            ai, source = oplan["ai"], "claude (answer reused, inputs unchanged)"
        else:
            try:
                print(f"plan {n}: asking Claude ({MODEL}) ...", flush=True)
                ai, source = ask_claude(ctx), f"claude {MODEL}"
            except Exception as e:  # noqa: BLE001  fall back to the rules
                notes.append(f"Claude not used, rules instead: {type(e).__name__}: {str(e)[:200]}")
                print(f"plan {n}: {notes[-1]}")
    cands = rule_candidates(ctx)
    banned, measured = set(), []
    for _round in range(4):
        seed = [a for a in (ai or []) if (a.get("id"), r2(float(a.get("t0") or 0))) not in banned]
        pool = [c for c in cands if (c["id"], r2(c["t0"])) not in banned]
        kept, dropped = schedule(ctx, seed, pool, banned)
        final, problems, d = validate(kept, ctx)
        bad = measure(final, ctx)
        if not bad:
            break
        for i, why in bad.items():
            measured.append(f"{final[i]['id']} at {final[i]['t0']} ({final[i]['region']}): {why}")
            banned.add((final[i]["id"], r2(final[i]["t0"])))
            banned.add((final[i]["id"], r2(final[i].get("_t0", final[i]["t0"]))))
        print(f"plan {n}: browser check dropped {len(bad)}, planning again", flush=True)
    else:
        final = [e for i, e in enumerate(final) if i not in bad]
        final, problems, d = validate(final, ctx)
    dropped += measured
    tr, trn = plan_transitions(ctx)
    if trn:
        notes.append(trn)
    problems += check_transitions(tr, ctx)
    set_tx_half(ctx, tr)
    cams, cback, cnotes = plan_camera(ctx, final)
    dc = density([k["t0"] for k in final] + [c["t0"] for c in cams], ctx)
    from_ai = sum(1 for k in final if any(a.get("id") == k["id"] and abs(float(a.get("t0") or 0) - k["t0"]) < 0.01 for a in (ai or [])))
    out = {"planner": {"version": VERSION, "source": source + (" + rules" if ai and len(final) > from_ai else ""), "model": MODEL if ai else None,
                       "sig": sig, "aiSig": ai_sig, "fromClaude": from_ai, "fromRules": len(final) - from_ai,
                       "capY": {str(s["i"] + 1): s["capY"] for s in ctx["scenes"]},
                       "density": {k: v for k, v in d.items()}, "densityWithCamera": {k: v for k, v in dc.items() if k != "gaps"},
                       "problems": problems, "dropped": dropped, "notes": notes, "cameraSkipped": cnotes[:20],
                       "ai": [{k: v for k, v in a.items() if k != "pri"} for a in ai] if ai else None,
                       "switches": "REEL_ANIMS=0 off; REEL_PLAN_AI=0 rules only; plan.py <NN> --force to replan"},
           "anims": [{k: v for k, v in e.items() if not k.startswith("_")} for e in final],
           "transitions": tr,
           "camera": cams,
           "cameraBackup": cback}
    print(f"plan {n}: {len(final)} anims ({from_ai} from Claude, {len(final) - from_ai} from the rules), median gap {d.get('median')} s, "
          f"max {d.get('max')} s, {len(dropped)} AI entries dropped, {len(problems)} problems")
    for e in final:
        print(f"  {e['t0']:6.2f} +{e['dur']:.2f} {e['region']:6} {e['id']:20} {json.dumps(e['params'], ensure_ascii=False)[:80]}  ({e.get('why', '')[:50]})")
    for e in cams:
        print(f"  {e['t0']:6.2f} +{e['dur']:.2f} camera {e['id']:20} {json.dumps(e['params'])}  ({e['why'][:50]})")
    print(f"  transitions: {', '.join(t['id'] for t in tr)}; camera accents {len(cams)}, median gap with them {dc.get('median')} s")
    for p in problems + d.get("warnings", []) + dropped[:14]:
        print("  !", p)
    if "--dry" in flags:
        return 1 if problems else 0
    f.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    print(f"plan {n}: wrote {f.relative_to(BATCH)}")
    if "--after-build" in flags:
        return 10
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
