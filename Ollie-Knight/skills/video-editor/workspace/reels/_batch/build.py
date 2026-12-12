#!/usr/bin/env python3
"""Generic reel build: real take + scene plan + screen captures -> EDL (split layout, monochrome).
usage: build.py <NN> [--placeholder]   writes work/<NN>/edl.json, work/<NN>/screen.mp4 (take time), anim/*.html
Grammar (from the reel 01 edit Ollie approved): head scenes = face full frame with a serif wall headline above the head;
how scenes = split, real screen capture on top, face below, a seam word; a 2 s+ transition with its two sounds at every scene change."""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
import paths as P  # noqa: E402
ROOT, KIT, APP = P.ROOT, P.KIT, P.APP
BRAND = P.brand()
sys.path.insert(0, str(KIT / "_lib")); sys.path.insert(0, str(HERE.parent / "reel-01")); sys.path.insert(0, str(HERE))
import kitlib as K  # noqa: E402
# the reel 01 animation helpers (wordcard, clip_top). Loaded by file: the anims/ package in this folder has the same name
import importlib.util as _ilu  # noqa: E402
_sp = _ilu.spec_from_file_location("reel01_anims", HERE.parent / "reel-01" / "anims.py")
A = _ilu.module_from_spec(_sp); _sp.loader.exec_module(A)
from beats import BEATS  # noqa: E402
from scenes import SCENES  # noqa: E402
import layout as L  # noqa: E402
import styles as ST  # noqa: E402
try:
    from fixes import CAPTION_FIX, TUNE
except ImportError:
    CAPTION_FIX, TUNE = {}, {}

ARG = sys.argv[1]
N = __import__('re').match(r'\d+', ARG).group(); V = ARG[len(N):].lower()      # 05 is the first edit of reel 05, 05b the second version of it
PLACEHOLDER = "--placeholder" in sys.argv
TAKE = json.loads((HERE / "takes.json").read_text())[N]
CLIP, T0 = TAKE["clip"], TAKE["a"]
PID = json.loads((ROOT / "raw" / CLIP / "project.json").read_text())["id"]
PDIR = APP / "data/projects" / PID
W = HERE / "work" / ARG
(W / "anim").mkdir(parents=True, exist_ok=True)
HEAD_CROP = {**L.HEAD_CROP, **TUNE.get(N, {}).get("head_crop", {})}
if not (PDIR / "work/speed.json").exists():
    raise SystemExit(f"reel {N}: the take has not had the foundation speed-up. Run ./respeed.sh {N} first.")
SP = float(json.loads((PDIR / "work/speed.json").read_text())["speed"])   # tx/ and beats.py stay in card time; everything else is in the faster time
FULL = {"x": 0.0, "y": 0.0, "w": 1.0, "h": 1.0}
MUSIC = ["lofi-chill-85", "corporate-acoustic-100", "energetic-pop-120", "subtle-piano-72", "trending-trap-140"]
FONTS = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,500;1,600'
         '&family=Inter:wght@500;700&family=JetBrains+Mono:wght@500;700&display=block">')
# fonts are inlined from assets/fonts (styles.font_tags), so a render never fetches Google Fonts; REEL_REMOTE_FONTS=1 for the old <link>
BUILD_FONTS = {"url": "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,500;1,600&family=Inter:wght@500;700&family=JetBrains+Mono:wght@500;700&display=block",
               "serif": "Fraunces", "sans": "Inter", "mono": "JetBrains Mono"}
GFONT_LINK = re.compile(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]*">')
NUMWORD = {"uh": None, "um": None, "erm": None, "one": "a", "zero": "no", "two": None, "three": None, "four": None, "five": None, "ten": None, "hundred": None, "hundreds": "loads",
           "thousand": None, "thousands": "loads", "half": "less", "million": None, "millions": "loads", "couple": None}


def sh(*a):
    return subprocess.run(a, capture_output=True, text=True)


def frag(oid, purpose, dur, css, body, js):
    return (f"<!--\nid: {oid}\nreel: {N}\npurpose: {purpose}\nduration: {dur:.2f} s\n-->\n{ST.font_tags(BUILD_FONTS, css, body + js)}\n<style>{css}</style>\n{body}\n"
            f"<script>\n(function(){{\n{js}\n}})();\n</script>\n")


def offline(html):
    """Template overlays (anims.py word card, the kit transitions) carry their own Google Fonts <link>: swap it for inline faces."""
    if not ST.OFFLINE_FONTS or not GFONT_LINK.search(html):
        return html
    return GFONT_LINK.sub(lambda _m: ST.font_tags(BUILD_FONTS, html, html), html, count=1)


def fit(text, cap, width, k=0.5):
    return int(min(cap, width / (k * max(1, len(re.sub(r"<[^>]+>", "", text))))))


def wall_b(oid, dur, l1, l2, hold, room):
    """Version b headline: each line on its own ink plate, sliding in from opposite sides."""
    cap = int(min(80, (room - 10) / 2.72))
    s1, s2 = fit(l1, cap, 820), fit(l2, cap, 820)
    h1, h2 = round(s1 * 1.36), round(s2 * 1.36)
    css = ('.wr{position:absolute;left:0;width:1080px;display:flex;justify-content:center;opacity:0}'
           '.wp{background:#0E0E10;color:#F5F5F7;border-radius:14px;padding:0 30px;display:flex;align-items:center;font-family:"Fraunces",serif;font-weight:600;'
           'line-height:1;white-space:nowrap;box-shadow:0 8px 30px rgba(10,10,11,0.28)}.wp em{font-style:italic}')
    body = (f'<div class="wr" id="{oid}_1" style="top:{L.HEADLINE_TOP}px"><div class="wp" data-safe style="height:{h1}px;font-size:{s1}px"><span>{l1}</span></div></div>'
            f'<div class="wr" id="{oid}_2" style="top:{L.HEADLINE_TOP + h1 + 10}px"><div class="wp" data-safe style="height:{h2}px;font-size:{s2}px"><span>{l2}</span></div></div>')
    js = (f'tl.fromTo("#{oid}_1", {{x:-70, opacity:0}}, {{x:0, opacity:1, duration:0.3, ease:"power3.out"}}, 0.02);\n'
          f'tl.fromTo("#{oid}_2", {{x:70, opacity:0}}, {{x:0, opacity:1, duration:0.3, ease:"power3.out"}}, 0.12);\n')
    if not hold:
        js += f'tl.to(["#{oid}_1", "#{oid}_2"], {{opacity:0, duration:0.2, ease:"power2.in"}}, {dur - 0.22:.2f});\n'
    return frag(oid, "plate headline over a face scene (version b)", dur, css, body, js)


def wall(oid, dur, l1, l2, hold=False, head_top=410):
    room = head_top - L.HEADLINE_GAP - L.HEADLINE_TOP          # the lane above the hair
    if V == "b":
        return wall_b(oid, dur, l1, l2, hold, room)
    cap = int(min(96, room / 2.32))
    s1, s2 = fit(l1, cap, 900), fit(l2, cap, 900)
    top2 = L.HEADLINE_TOP + round(s1 * 1.14)
    css = ('.wl{position:absolute;left:0;width:1080px;text-align:center;font-family:"Fraunces",serif;font-weight:600;line-height:1;color:#0E0E10;'
           'white-space:nowrap;opacity:0;text-shadow:0 0 28px rgba(246,246,244,0.95),0 0 8px rgba(246,246,244,0.8)}.wl em{font-style:italic}')
    body = (f'<div class="wl" id="{oid}_1" data-safe style="top:{L.HEADLINE_TOP}px;font-size:{s1}px">{l1}</div>'
            f'<div class="wl" id="{oid}_2" data-safe style="top:{top2}px;font-size:{s2}px">{l2}</div>')
    js = f'tl.fromTo(["#{oid}_1", "#{oid}_2"], {{y:34, opacity:0}}, {{y:0, opacity:1, duration:0.34, ease:"power3.out", stagger:0.1}}, 0.02);\n'
    if not hold:
        js += f'tl.to(["#{oid}_1", "#{oid}_2"], {{y:-20, opacity:0, duration:0.22, ease:"power2.in"}}, {dur - 0.24:.2f});\n'
    return frag(oid, "wall headline over a face scene", dur, css, body, js)


def seam(oid, dur, word):
    top, hh = L.SEAM
    if V == "b":   # version b: bone plate, ink sans capitals, rises into place
        size = fit(word, 60, 700, 0.74)
        css = (f'#{oid}_p{{position:absolute;left:0;top:{top}px;width:1080px;height:{hh}px;display:flex;justify-content:center;align-items:center;opacity:0}}'
               f'#{oid}_w{{background:#F5F5F7;color:#0E0E10;border-radius:60px;padding:0 48px;height:{hh - 16}px;display:flex;align-items:center;'
               f'font-family:"Inter",sans-serif;font-weight:700;letter-spacing:0.04em;font-size:{size}px;line-height:1;white-space:nowrap;box-shadow:0 10px 40px rgba(10,10,11,0.35)}}')
        body = f'<div id="{oid}_p"><div id="{oid}_w" data-safe>{word}</div></div>'
        js = (f'tl.fromTo("#{oid}_p", {{y:36, opacity:0}}, {{y:0, opacity:1, duration:0.28, ease:"power3.out"}}, 0.02);\n'
              f'tl.to("#{oid}_p", {{opacity:0, y:-14, duration:0.2, ease:"power2.in"}}, {dur - 0.22:.2f});\n')
        return frag(oid, f"seam word {word} (version b)", dur, css, body, js)
    size = fit(word, 78, 740, 0.62)
    css = (f'#{oid}_p{{position:absolute;left:0;top:{top}px;width:1080px;height:{hh}px;display:flex;justify-content:center;align-items:center;opacity:0}}'
           f'#{oid}_w{{background:#0E0E10;color:#F5F5F7;border-radius:22px;padding:0 44px;height:{hh}px;display:flex;align-items:center;'
           f'font-family:"Fraunces",serif;font-style:italic;font-weight:600;font-size:{size}px;line-height:1;white-space:nowrap;box-shadow:0 10px 40px rgba(10,10,11,0.35)}}')
    body = f'<div id="{oid}_p"><div id="{oid}_w" data-safe>{word}</div></div>'
    js = (f'tl.fromTo("#{oid}_p", {{scale:0.6, opacity:0}}, {{scale:1, opacity:1, duration:0.25, ease:"back.out(1.6)"}}, 0.02);\n'
          f'tl.to("#{oid}_p", {{opacity:0, scale:0.92, duration:0.2, ease:"power2.in"}}, {dur - 0.22:.2f});\n')
    return frag(oid, f"seam word {word}", dur, css, body, js)


def mono(html):  # reel 01 word card was orange: back to ink and bone (version b: a bone card with an ink word)
    if V == "b":
        return html.replace("#D97757", "#F5F5F7").replace("#FAF9F5", "#0E0E10")
    return html.replace("#D97757", "#0E0E10").replace("#FAF9F5", "#F5F5F7")


def silences(wav, noise=-32, d=0.3):
    r = sh("ffmpeg", "-hide_banner", "-i", str(wav), "-af", f"highpass=f=120,silencedetect=noise={noise}dB:d={d}", "-f", "null", "-")
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    if len(st) > len(en):
        en.append(1e9)
    return list(zip(st, en))


def auto_retakes():
    """retake.py's cuts for this take (work/<NN>/retakes.json), rerun when the take audio has changed. Fails safe: no cuts on any error."""
    f = HERE / "work" / N / "retakes.json"
    try:
        st = (PDIR / "work/audio.wav").stat()
        akey = f"{st.st_size}:{int(st.st_mtime)}"
        res = json.loads(f.read_text()) if f.exists() else {}
        if res.get("audio") != akey:
            py = HERE / ".venv-upgrade/bin/python"
            if not py.exists():
                print("  retake catcher skipped: .venv-upgrade is missing")
                return []
            r = subprocess.run([str(py), str(HERE / "retake.py"), N, "--quiet"], capture_output=True, text=True, timeout=900)
            if r.returncode:
                print("  retake catcher failed, skipped: " + r.stderr.strip()[-300:])
                return []
            res = json.loads(f.read_text())
        return res.get("cuts", [])
    except Exception as e:
        print(f"  retake catcher failed, skipped: {e}")
        return []


def main():
    wh =[dict(w, start=(w["start"] - T0) / SP, end=(w["end"] - T0) / SP) for sg in json.loads((HERE / "tx" / f"{CLIP}.json").read_text())["segments"] for w in sg.get("words", [])]
    tr = json.loads((PDIR / "work/transcript.json").read_text())
    words = [dict(w) for w in tr["words"]]
    ing = json.loads((PDIR / "work/ingest.json").read_text()) if (PDIR / "work/ingest.json").exists() else {}
    take_dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(PDIR / "source/raw.mp4")).stdout.strip())
    sil = silences(PDIR / "work/audio.wav", TUNE.get(N, {}).get("noise", -28))
    B = {b: ((lo - T0) / SP, (hi - T0) / SP) for b, lo, hi in BEATS[N]}

    # ---- cuts: per beat, keep the audible speech only
    cuts = []  # (in, out, beat, scene_index)
    for si, (bs, kind, text, cap) in enumerate(SCENES[N]):
        for b in bs:
            lo, hi = B[b]
            # 2026-12-04: a word that starts just before the beat and runs into it belongs to the beat (reel 92 lost "Second,"
            # when the planned beat began 0.35 s after the word's start)
            k = [w for w in wh if (lo <= w["start"] < hi) or (lo - 0.6 <= w["start"] < lo and w["end"] > lo + 0.05)]
            if not k:   # the base transcript missed the line (a new reel planned on the medium transcript): the editor's words, else the beat itself
                k = [w for w in words if lo <= w["start"] < hi] or [{"start": lo, "end": hi, "word": "", "text": ""}]
                print(f"  beat {b}: no base transcript words, using {'editor words' if k[0].get('word') != '' else 'the beat bounds'}")
            r0, r1 = max(0.0, k[0]["start"] - 0.3), min(take_dur, k[-1]["end"] + 0.4)
            # never run into the speech before or after the beat (either transcript may time it better)
            nxt = [w["start"] for w in wh + words if w["start"] >= k[-1]["end"] + 0.05]
            prv = [w["end"] for w in wh if w["end"] <= k[0]["start"] - 0.02]
            if nxt:
                r1 = max(k[-1]["end"] + 0.04, min(r1, min(nxt) - 0.06))
            if prv:
                r0 = max(r0, min(max(prv) + 0.06, k[0]["start"] - 0.04))
            pts, cur = [], r0
            for s, e in sil:
                if e <= r0 or s >= r1:
                    continue
                if s > cur:
                    pts.append([cur, min(s, r1)])
                cur = max(cur, e)
            if cur < r1:
                pts.append([cur, r1])
            pts = [p for p in pts if p[1] - p[0] >= 0.12]
            pts += [[max(r0, w["start"] - 0.05), min(r1, w["end"] + 0.05)] for w in k]   # quiet words count as speech too
            pts.sort()
            merged = []
            for p in pts:
                if merged and p[0] - merged[-1][1] < 0.42:
                    merged[-1][1] = max(merged[-1][1], p[1])
                else:
                    merged.append(p)
            # a chunk with no recognised word in it is a noise or breath: drop it
            merged = [p for p in merged if any(p[0] - 0.15 <= w["start"] <= p[1] for w in k)] or [[k[0]["start"], k[-1]["end"]]]
            for i, p in enumerate(merged):
                a = max(r0, p[0] - 0.08, merged[i - 1][1] + 0.1 if i else 0)
                o = min(r1, p[1] + 0.13)
                cuts.append([round(a, 2), round(o, 2), b, si])
    cuts[-1][1] = round(min(take_dur - 0.05, cuts[-1][1] + 0.7), 2)  # hold after the last word
    cuts.sort(key=lambda c: c[0])
    for x, y in zip(cuts, cuts[1:]):   # neighbours that run into each other: split the difference
        if x[1] > y[0] - 0.01:
            mid = round((x[1] + y[0]) / 2, 2); x[1], y[0] = mid, mid
    # the recogniser sometimes drops words or a whole sentence: fill the holes from the second transcript
    def nt(t):
        return re.sub(r"[^\w]", "", t.lower())
    for a, b, *_ in cuts:
        pk = sorted([w for w in words if a - 0.3 <= w["start"] < b], key=lambda w: w["start"])
        edges = [a - 0.05] + [x for p in pk for x in (p["start"], p["end"])] + [b]
        holes = [(edges[i], edges[i + 1]) for i in range(0, len(edges), 2) if edges[i + 1] - edges[i] > 0.6]
        for w in wh:
            mid = (w["start"] + w["end"]) / 2
            if a - 0.05 <= w["start"] < b and any(h0 + 0.05 <= mid <= h1 - 0.05 for h0, h1 in holes) \
                    and not any(nt(p["text"]) == nt(w["word"]) and abs(p["start"] - w["start"]) < 2.0 for p in pk):
                words.append({"id": f"w_x{int(w['start'] * 100):05d}", "text": w["word"].strip(), "start": round(max(a + 0.01, w["start"]), 3), "end": round(min(b - 0.02, w["end"]), 3), "conf": 0.9})
    words.sort(key=lambda w: w["start"])

    # a retake inside a beat (same opening words said twice): keep the later one, unless the later one is the cut-off one
    def norm(t):
        return re.sub(r"'(d|ll|ve|s|re|m)$", "", re.sub(r"[^\w']", "", t.lower()))
    def cut_out(x, y):
        out = []
        for c in cuts:
            if y <= c[0] or x >= c[1]:
                out.append(c)
                continue
            if x - c[0] > 0.3:
                out.append([c[0], round(x, 2), c[2], c[3]])
            if c[1] - y > 0.3:
                out.append([round(y, 2), c[1], c[2], c[3]])
        cuts[:] = out
    for _pass in range(4):
        hit = False
        for beat in sorted({c[2] for c in cuts} - set(TUNE.get(N, {}).get("no_inbeat", []))):   # no_inbeat: beats checked by ear
            ws = [w for w in words if any(c[2] == beat and c[0] - 0.3 <= w["start"] < c[1] for c in cuts) and norm(w["text"]) not in ("uh", "um", "erm", "")]
            tk = [norm(w["text"]) for w in ws]
            for i in range(len(tk)):
                for j in range(i + 2, min(len(tk) - 2, i + 17)):
                    if tk[i] == tk[j] and ws[i]["id"].startswith("w_x") == ws[j]["id"].startswith("w_x") and j + 2 < len(tk) and tk[i + 1] == tk[j + 1] and tk[i + 2] == tk[j + 2]:
                        if len(tk) - j >= j - i:      # the later take carries on: drop the earlier one
                            print(f"  retake in beat {beat}: dropped '{' '.join(w['text'] for w in ws[i:j])}'")
                            cut_out(ws[i]["start"] - 0.06, ws[j]["start"] - 0.07)
                        else:                         # the later take is cut short: drop it
                            print(f"  cut-off repeat in beat {beat}: dropped '{' '.join(w['text'] for w in ws[j:])}'")
                            cut_out(ws[j]["start"] - 0.08, max(c[1] for c in cuts if c[2] == beat) + 0.01)
                        hit = True
                        break
                if hit:
                    break
            if hit:
                break
        if not hit:
            break
    for x, y in TUNE.get(N, {}).get("cut", []):    # repeats the recognisers missed, found by ear: (from, to) in take seconds
        print(f"  cut by hand: {x:.2f} to {y:.2f} s")
        cut_out(x, y)
    if TUNE.get(N, {}).get("retake", True) is not False:   # repeats and false starts found by retake.py; undo one with TUNE keep
        hand, keep = TUNE.get(N, {}).get("cut", []), TUNE.get(N, {}).get("keep", [])
        for c in auto_retakes():
            x, y = c["from"], c["to"]
            what = f"{x:.2f} to {y:.2f} s [{c['rule']}, score {c['score']}] removed \"{c['removed']}\", kept \"{c['kept']}\""
            if any(x < b and y > a for a, b in hand):
                print(f"  retake skipped, a hand cut covers it: {what}")
            elif any(x < b and y > a for a, b in keep):
                print(f"  retake kept by TUNE keep: {what}")
            elif any(min(y, hi) - max(x, lo) > 0.6 * (hi - lo) for lo, hi in B.values()):
                print(f"  retake skipped, it would remove most of a chosen beat: {what}")
            else:
                print(f"  retake cut: {what}")
                cut_out(x, y)
    pcm, sr = L.load_pcm(PDIR / "work/audio.wav")       # last pass: no pause survives (the gate measures the same way)
    before = sum(b - a for a, b, *_ in cuts)
    cuts[:] = L.squeeze(cuts, pcm, sr, words=words, keep_pause=TUNE.get(N, {}).get("pause", 0.14))   # a how-to reel may breathe a little more
    print(f"  dead space squeezed out: {before - sum(b - a for a, b, *_ in cuts):.2f} s")
    # 2026-12-04 Instagram-tight pass: exact edge fixes after the squeeze, from the independent cut check (no 0.3 s rule).
    # TUNE[N]["edge"] = [(old, new)]: any piece edge within 0.015 s of old moves to new.
    # TUNE[N]["trim"] = [(x, y)]: take x..y out exactly, keeping any remainder of 0.02 s or more.
    for old_t, new_t in TUNE.get(N, {}).get("edge", []):
        hit = 0
        for c in cuts:
            for j in (0, 1):
                if abs(c[j] - old_t) <= 0.015: c[j] = round(new_t, 2); hit += 1
        print(f"  edge {old_t:.2f} -> {new_t:.2f}" + ("" if hit else "  (NO PIECE EDGE THERE)"))
    for x, y in TUNE.get(N, {}).get("trim", []):
        out = []
        for c in cuts:
            if y <= c[0] or x >= c[1]: out.append(c); continue
            if x - c[0] >= 0.02: out.append([c[0], round(x, 2), c[2], c[3]])
            if c[1] - y >= 0.02: out.append([round(y, 2), c[1], c[2], c[3]])
        cuts[:] = out
        print(f"  trim {x:.2f} to {y:.2f} s")
    cuts[:] = [c for c in cuts if c[1] - c[0] >= 0.02]
    last_word = max(w["start"] for w in words if any(a <= w["start"] < b for a, b, *_ in cuts))
    # a take adopted from someone's own video (adopt.py) carries its head position from face detection: the wall based
    # measuring in layout.py only suits a bright wall behind the speaker
    HEAD_ROW = TUNE.get(N, {}).get("head_row", TAKE.get("head_row"))
    leaned = 0.0
    if HEAD_ROW is None:
        cuts[:], leaned = L.trim_lean(PDIR / "work/proxy.mp4", cuts, last_word + 0.3, HEAD_CROP)
    if leaned:
        print(f"  ending trimmed by {leaned} s: the lean in to stop the recording")
    for a, b, *_ in cuts:   # recogniser word ends stretch past the cut; openers start early
        for w in words:
            if a <= w["start"] < b and w["end"] > b:
                w["end"] = round(b - 0.02, 3)
        cur = a + 0.01
        for w in words:
            if a - 0.3 <= w["start"] < a and w["end"] > a - 0.05:
                w["start"] = round(cur, 3); w["end"] = round(max(w["end"], cur + 0.12), 3); cur = w["end"]

    cam = "src_main"
    scr = "mc_screen1"
    aroll, t, seg_out, beat_span, scene_span = [], 0.0, {}, {}, {}
    for i, (a, b, beat, si) in enumerate(cuts, 1):
        sid = f"seg_{i:03d}"
        d = K.r2(b - a)
        aroll.append({"id": sid, "sourceId": cam, "in": a, "out": b, "reason": f"scene {si + 1} beat {beat}; output {t:.2f} to {t + d:.2f}",
                      "audio": {"gainDb": 0, "fadeInMs": 30, "fadeOutMs": 30}})
        seg_out[sid] = (t, K.r2(t + d), si, beat)
        beat_span[beat] = (beat_span.get(beat, (t,))[0], K.r2(t + d))
        scene_span[si] = (scene_span.get(si, (t,))[0], K.r2(t + d))
        t = K.r2(t + d)
    runtime = t
    last_seg = {}
    for sid, (_a, _b, si, _beat) in seg_out.items():
        last_seg[si] = sid

    overlays, sfx, transitions, layouts, zooms = [], [], [], {}, []
    if HEAD_ROW is not None:
        head_row, scene_rows = HEAD_ROW, {si: HEAD_ROW for si in sorted({c[3] for c in cuts})}
    else:
        head_row, scene_rows = L.head_rows_by_scene(PDIR / "work/proxy.mp4", cuts, HEAD_CROP)
        if head_row is None:
            raise SystemExit("could not find the top of the head in the take: set TUNE head_row by hand")
    head_top = int(head_row * L.H)
    scene_top = lambda si: int(scene_rows.get(si, head_row) * L.H)
    def add(oid, a, b, html, why):
        (W / "anim" / f"{oid}.html").write_text(html)
        overlays.append({"id": oid, "anchor": None, "start": K.r2(a), "end": K.r2(b), "component": "HtmlOverlay", "engine": "hyperframes",
                         "props": {"html": html, "src": f"anim/{oid}.html"}, "reason": why})

    sc = SCENES[N]
    ss_cycle, hs_cycle, sh_cycle, n_ss, n_hs, n_sh = ["T4", "T2", "T7"], ["T1", "T5"], ["T7", "T1"], 0, 0, 0
    if V == "b":   # the second version leads with the streak whip and runs the others in a different order
        ss_cycle, hs_cycle, sh_cycle = ["T6", "T7", "T4"], ["T5", "T6"], ["T6", "T1"]
    PARAMS = {"T1": {"from": {"x": 540, "y": 480}, "to": {"x": 540, "y": 1300}}, "T2": {"cursor": {"x": 434, "y": 300}, "land": {"x": 90, "y": 210, "w": 900, "h": 600}},
              "T5": {"label": ""}, "T4": None, "T7": None, "T6": None}
    for si in range(len(sc) - 1):
        ka, kb = sc[si][1], sc[si + 1][1]
        c = scene_span[si][1]
        n = si + 1
        if ka == "head" and kb == "head":
            tid = "T8"
            word = re.search(r"<em>(.*?)</em>", " ".join(sc[si + 1][2][0])).group(1)
            oid = f"tr{N}_{n}_{tid}"
            html = mono(A.wordcard(oid, word, fit(word, 130, 880, 0.56), L.CARD[0], L.CARD[1]))
        else:
            if ka == "split" and kb == "split":
                tid = ss_cycle[n_ss % 3]; n_ss += 1
            elif ka == "head":
                tid = hs_cycle[n_hs % 2]; n_hs += 1
            else:
                tid = sh_cycle[n_sh % 2]; n_sh += 1
            oid = f"tr{N}_{n}_{tid}"
            html = K.fill_template(tid, oid=oid, reel=N, c=c, purpose=f"scene {n} to {n + 1}", params=PARAMS[tid])
            if ka == "split" and kb == "split":
                html = A.clip_top(html)
        html = offline(html)
        (W / "anim" / f"{oid}.html").write_text(html)
        tr_, ov, pair = K.transition_items(tid, n=n, reel=N, c=c, after_seg=last_seg[si], html=html, reason=f"{tid} at c {c:.2f}: scene {n} to {n + 1}")
        tr_["kind"] = "cut"
        transitions.append(tr_); overlays.append(ov); sfx.extend(pair)

    for si, (bs, kind, text, cap) in enumerate(sc):
        s0, s1 = scene_span[si]
        for j, b in enumerate(bs):
            a, e = beat_span[b]
            a = a + (0.85 if (j == 0 and si > 0) else 0.1 if j else 0.0)
            last = si == len(sc) - 1 and j == len(bs) - 1
            e = runtime if last else e - (0.95 if j == len(bs) - 1 else 0.12)
            if e - a < 0.8:
                continue
            if kind == "head":
                add(f"h{N}_{si + 1}_{j + 1}", a, e, wall(f"h{N}_{si + 1}_{j + 1}", e - a, text[j][0], text[j][1], hold=last, head_top=scene_top(si)), f"scene {si + 1} wall headline")
            else:
                add(f"w{N}_{si + 1}_{j + 1}", a + 0.3, e, seam(f"w{N}_{si + 1}_{j + 1}", e - a - 0.3, text[j]), f"scene {si + 1} seam word")
        if kind == "head":
            zooms.append({"id": f"z_{si + 1}", "anchor": None, "start": K.r2(s0 + 0.2), "end": K.r2(s1 - 0.1), "scale": 1.07, "focusX": 0.5, "focusY": round(scene_top(si) / L.H, 3), "ease": "push",
                          "reason": "slow push on a face scene, anchored on the top of the hair so the head never rises into the headline"})
    for sid, (_a, _b, si, beat) in seg_out.items():
        seg = next(s for s in aroll if s["id"] == sid)
        if sc[si][1] == "split":
            layouts[sid] = {"kind": "split", "primary": scr, "secondary": cam, "in": seg["in"], "out": seg["out"], "manual": True, "zoomRect": FULL,
                            "reason": f"scene {si + 1}: screen capture top, camera bottom"}
        else:
            seg["crop"] = HEAD_CROP
    overlays.sort(key=lambda o: (o["start"], o["id"])); sfx.sort(key=lambda s: (s["start"], s["id"]))

    # ---- the screen source, in take time: each split segment shows the next slice of its scene's capture
    # 2026-11-18: frame exact at 25 fps and never black at a join. The take time between two split segments used to be a black
    # filler and every slice was rounded on its own, so the slices drifted up to a frame late and a renderer reading the frame
    # just before a cut showed a black frame in the demo panel (reel 13 at 18.67 s, reel 05 at 10.43, 14.90 and 24.60 s).
    # Now each slice also covers 2 frames of real capture either side, the gaps hold the last frame of the slice before (first
    # half) and the first frame of the slice after (second half), the same way as the styled plate. SCREEN_FILL=black for the old.
    SFPS = 25
    fill_black = __import__("os").environ.get("SCREEN_FILL", "hold") == "black"
    scene_used = {}
    for sid, (o0, o1, si, beat) in seg_out.items():
        scene_used[si] = scene_used.get(si, 0.0) + (o1 - o0)
    rates, demo = {}, {}
    def rate_of(si, f):
        if si not in rates:
            cd = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)).stdout.strip() or 0) if f.exists() else 0.0
            rates[si] = min(1.5, max(0.85, cd / scene_used[si])) if cd else SP     # the demo plays through exactly once in its scene
            shown = cd / rates[si] if cd else 0.0
            demo[si + 1] = {"captureSec": round(cd, 2), "sceneSec": round(scene_used[si], 2), "rate": round(rates[si], 3),
                            "frozenSec": round(max(0.0, scene_used[si] - shown), 2), "unseenSec": round(max(0.0, shown - scene_used[si]) * rates[si], 2)}
        return rates[si]
    take_frames = int(round(take_dur * SFPS))
    pieces, cur_f, used = [], 0, {}     # [f0, n, file, capture start (s), scene, rate]
    for sid, (o0, o1, si, beat) in seg_out.items():
        seg = next(s for s in aroll if s["id"] == sid)
        if sc[si][1] != "split":
            continue
        f = HERE / "caps" / N / f"s{si + 1}.mp4"
        f0 = max(cur_f, int(seg["in"] * SFPS + 1e-6) - 2)
        f1 = max(f0 + 1, min(take_frames, -int(-(seg["out"] * SFPS - 1e-6)) + 2))
        start = used.get(si, 0.0) + (f0 / SFPS - seg["in"])     # capture time at frame f0: the slice is anchored on seg in
        pieces.append([f0, f1 - f0, f, start, si, rate_of(si, f)])
        used[si] = used.get(si, 0.0) + (seg["out"] - seg["in"])
        cur_f = f1
    fc, labels, idx = [], [], 0
    cmd = ["ffmpeg", "-v", "error", "-y"]
    def color(n, col):
        nonlocal idx
        cmd.extend(["-f", "lavfi", "-i", f"color=c={col}:s=1440x1280:r={SFPS}"])
        fc.append(f"[{idx}:v]trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p,setsar=1[v{idx}]")
        labels.append(f"[v{idx}]"); idx += 1
    if not pieces:
        color(take_frames, "0x0A0A0B")
    for k, (f0, n, f, start, si, rate) in enumerate(pieces):
        gap_before = f0 - (pieces[k - 1][0] + pieces[k - 1][1] if k else 0)
        gap_after = (pieces[k + 1][0] if k + 1 < len(pieces) else take_frames) - (f0 + n)
        pre = gap_before if k == 0 else gap_before - (gap_before + 1) // 2     # second half of the gap before holds my first frame
        post = gap_after if k + 1 == len(pieces) else (gap_after + 1) // 2     # first half of the gap after holds my last frame
        if fill_black:
            if pre:
                color(pre, "0x0A0A0B")
            pre_c, post_c = 0, 0
        else:
            pre_c, post_c = pre, post
        if PLACEHOLDER or not f.exists():
            color(pre_c + n + post_c, "0x45454A")
            print(f"  MISSING capture: scene {si + 1}")
        else:
            cmd += ["-i", str(f)]
            x, y, ww, hh = L.CAP_WIN
            lead = max(0, -int(round(start * SFPS)))       # a slice anchored before the capture starts: hold its first frame
            sf = max(0, int(round(start * SFPS)))
            fc.append(f"[{idx}:v]setpts=PTS/{rate:.4f},fps={SFPS},scale={ww}:{hh},setsar=1,tpad=stop_mode=clone:stop_duration=30,trim=start_frame={sf}:end_frame={sf + n - lead},"
                      f"setpts=PTS-STARTPTS,tpad=start={pre_c + lead}:start_mode=clone:stop={post_c}:stop_mode=clone,"
                      f"pad={L.CAP_SRC[0]}:{L.CAP_SRC[1]}:{x}:{y}:color=0x0A0A0B,format=yuv420p[v{idx}]")
            labels.append(f"[v{idx}]"); idx += 1
        if fill_black and post:
            color(post, "0x0A0A0B")
    cmd += ["-i", str(PDIR / "work/audio.wav")]
    fc.append("".join(labels) + f"concat=n={len(labels)}:v=1:a=0[v]")
    cmd += ["-filter_complex", ";".join(fc), "-map", "[v]", "-map", f"{idx}:a", "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-r", str(SFPS), "-c:a", "aac", "-t", f"{take_dur:.3f}", str(W / "screen.mp4")]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit("screen build failed: " + r.stderr[-800:])
    (W / "screen.json").write_text(json.dumps({"fps": SFPS, "frames": take_frames, "fill": "black" if fill_black else "hold",
                                               "pieces": [{"f0": p[0], "n": p[1], "scene": p[4] + 1, "captureStart": round(p[3], 3)} for p in pieces]}, indent=1))

    # ---- captions: no numerals or number words on screen
    ov, shown, seen = {}, [], {}
    fixes = CAPTION_FIX.get(N, {})
    for w in words:
        if not any(a <= w["start"] < b for a, b, *_ in cuts):
            continue
        key = re.sub(r"[^\w']", "", w["text"].lower())
        tail = w["text"][-1] if w["text"][-1] in ",.?!" else ""
        seen[key] = seen.get(key, 0) + 1
        if f"{key}@{seen[key]}" in fixes:
            v = fixes[f"{key}@{seen[key]}"]
        elif key in fixes:
            v = fixes[key]
        elif re.search(r"\d", w["text"]):
            v = None
        elif key in NUMWORD:
            v = NUMWORD[key]
        else:
            shown.append(w["text"]); continue
        ov[w["id"]] = {"hidden": True} if v is None else {"text": v + tail}
        shown.append(f"[{w['text']}>{v}]")
    print("captions:", " ".join(shown))

    base = json.loads((HERE.parent / "reel-01/base_live.json").read_text())
    n_sfx = len(sfx); rate = round(n_sfx * 60 / runtime, 1)
    music = MUSIC[(int(N) + (2 if V == "b" else 0)) % len(MUSIC)]
    # 2026-11-18 Ollie: voice and sound effects only. The bed is off unless TUNE[N]["music"] = True or REEL_MUSIC=1.
    use_music = TUNE.get(N, {}).get("music", __import__("os").environ.get("REEL_MUSIC", "") == "1") is True
    if not use_music:
        music = "none"
    import denoise as DN                     # DeepFilterNet clean-up of the take sound, REEL_DENOISE=0 for the camera sound
    voice = DN.voice_path(PDIR)
    edl = {k: base[k] for k in ("schema", "format", "tier", "intensity", "provenance") if k in base}
    edl.update({
        "id": f"edl_{PID}_0", "projectId": PID,
        "variant": {"index": 0, "label": f"Reel {N}{V} {TAKE['kw']} (take {CLIP})", "seed": 0,
                    "recipe": {"captionPreset": L.CAPTION_STYLE[V][0], "version": V or "a", "music": music, "layout": "split for the how scenes, head for hook, payoff and CTA",
                               "sfx": f"{n_sfx} in {runtime} s = {rate} per minute", "sfxPerMinOverride": "over cap by design: every scene change has a 2 s transition"}},
        "format": "short", "tier": "high", "intensity": 4,
        "output": {"width": 1080, "height": 1920, "fps": 30, "aspect": "9:16", "background": "#0A0A0B"},
        "sources": [{"id": cam, "kind": "video", "path": "source/raw.mp4", "proxyPath": "work/proxy.mp4", "durationSec": take_dur, "width": 2304, "height": 1296, "fps": 30, "hasAudio": True},
                    {"id": scr, "kind": "video", "path": "sources/screen1/raw.mp4", "proxyPath": "sources/screen1/proxy.mp4", "durationSec": take_dur, "width": 1440, "height": 1280, "fps": 25, "hasAudio": True}],
        "words": words,
        "brand": {"slug": BRAND["slug"], "name": BRAND["name"],
                  "colors": {"primary": "#F5F5F7", "secondary": "#A8A8B0", "accent": "#F5F5F7", "bgDark": "#0A0A0B", "bgLight": "#F6F6F4", "textOnDark": "#F5F5F7",
                             "textOnLight": "#0E0E10", "positive": "#F5F5F7", "negative": "#A8A8B0"},
                  "fonts": {"heading": "Fraunces", "body": "Inter", "caption": "Inter"}, "logoPlacement": "never"},
        "aroll": aroll, "removed": [],
        "captions": {"enabled": True, "preset": L.CAPTION_STYLE[V][0], "position": L.CAP_POS, "fontSize": L.CAPTION_STYLE[V][1], "maxWordsPerPage": 3, "uppercase": False, "emojis": False, "overrides": ov},
        "zooms": zooms, "broll": [], "overlays": overlays, "sfx": sfx,
        "music": [{"id": "m_bed", "start": 0.0, "end": runtime, "path": f"cache/lib/music/{music}.mp3", "in": 0.0, "gainDb": -22, "duckDb": -8, "fadeInSec": 0.5, "fadeOutSec": 1.5, "mood": music}] if use_music else [],
        "transitions": transitions, "keyMoments": [],
        "markers": [{"time": scene_span[i][0], "label": f"scene {i + 1}", "kind": "hook" if i == 0 else ("cta" if i == len(sc) - 1 else "chapter")} for i in range(len(sc))],
        "grade": {"brightness": 1, "contrast": 1, "saturation": 1, "temperature": 0, "vignette": 0, "grain": 0},
        "audio": {"targetLufs": -14, **({"enhancedAudioPath": voice} if voice else {})},
        "locks": [x["id"] for x in transitions] + [o["id"] for o in overlays] + [s["id"] for s in sfx] + (["m_bed"] if use_music else []),
        "ext": {"multicam": {"version": 1, "mainId": cam, "offsets": {scr: 0}, "drift": {}, "roles": {cam: {"role": "camera", "label": "Main camera"}, scr: {"role": "screen", "label": "Screen captures"}},
                             "layouts": layouts, "mode": "screen", "summary": "split on the how scenes, camera elsewhere"},
                "polish": {"mutes": []}, "kit": {"schema": "ainable.kit/1", "reel": N, "runtimeSec": runtime, "take": CLIP, "speed": SP}},
    })
    risk = L.caption_lines_risk(edl)
    if risk:                                     # long words: two to a page so a page can never reach a third line
        edl["captions"]["maxWordsPerPage"] = 2
        print("captions: two words a page, because of", risk[:3])
    (W / "edl.json").write_text(json.dumps(edl, indent=1) + "\n")
    (W / "cuts.json").write_text(json.dumps({"cuts": cuts, "scene_span": scene_span, "runtime": runtime, "speed": SP, "head_row": head_row, "head_rows": [scene_rows.get(i, head_row) for i in range(max(scene_rows) + 1)], "demo": demo,
                                             "kinds": [x[1] for x in sc], "shown": shown}, indent=1))
    print(f"reel {N}: runtime {runtime}s, {len(aroll)} segs, {len(transitions)} transitions, {len(overlays)} overlays, {n_sfx} sfx ({rate}/min)")
    for i in range(len(sc)):
        print(f"  scene {i + 1} {sc[i][1]:5} {scene_span[i][0]:6.2f}-{scene_span[i][1]:6.2f} ({scene_span[i][1] - scene_span[i][0]:.1f}s)")


main()
