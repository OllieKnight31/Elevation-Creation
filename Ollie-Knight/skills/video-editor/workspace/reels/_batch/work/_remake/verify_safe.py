#!/usr/bin/env python3
"""verify_safe.py NN [--video path] [--no-review] [--model sonnet] [--step 0.5]: multi-platform safe zone verifier (2026-12-04).

Ollie's rule: no animation, text or important visual under the right side buttons or the bottom caption/name area on ANY platform
(Instagram Reels, TikTok, YouTube Shorts). The zones and their union are in brand/safe_zones.json (work/_remake/safezones.py --build).

What it does with the rendered reel (default out/styled/reel-NN-*.mp4, else the newest draft in out/preview):
  1 samples frames every 0.5 s plus every scene change (the build's scene starts and the cuts found in the picture);
  2 deterministic: every text element of the build's own overlays (work/NN/anim_style/*.html, measured in headless Chrome by
    overlay_boxes.mjs exactly as qc_style.py does: ink while animating and settled ink, with the seconds it is visible) against every
    platform zone; the layout's face box against the bottom band and rails; and pixel activity (detail and movement) of the
    showcase panel where it runs under a zone, as candidates for the reviewer;
  3 a blind Claude reviewer (claude -p, Read tool only) looks at contact sheets of the frames with the union zones drawn on and flags
    anything important under a zone.
Writes work/NN/verify_safe.json (findings with time range, element, zone, severity) and work/NN/verify_safe/*.jpg (the sheets).
Exit 1 on any real finding (severity high or medium, measured or from the reviewer); low findings are reported only.
"""
import hashlib, json, os, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import vframes as VF  # noqa: E402
VF.need_libs()
import numpy as np  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402
import safezones as SZ  # noqa: E402

B = VF.B
sys.path.insert(0, str(B))
import styles as ST  # noqa: E402

PROMPT = """You are a strict, independent reviewer of an Instagram Reel / TikTok / YouTube Short (1080 x 1920, split screen: a
showcase or graphic in the top panel, the speaker in his room below, a caption pill on the seam). You did NOT make it.

The same reel is posted on Instagram Reels, TikTok and YouTube Shorts. Each platform draws its interface over the video. The
UNION of those interface zones is drawn on every frame you will see, as tinted boxes with outlines:
- "top" band (y < {top}): tabs, search, header;
- "bottom" band (y > {ybot}): username, caption, music line, progress bar;
- "rail" boxes on the right: like / comment / share / save buttons (TikTok from x {rx1}, y {ry1}; YouTube from x {rx2}, y {ry2});
- thin side margins ({side} px each side).
The owner's rule: NO animation, text, caption, keyword, number, logo, cursor/click target, or important visual (the thing he is
talking about, the speaker's eyes and mouth) may sit under a rail or the bottom band on any platform, and text must not touch the
top band or side margins. Backgrounds, the room, his shoulders/body/hair, plain panel fill and decoration that carries no
information MAY run under the zones.

Read each contact sheet image below with the Read tool. Each tile is one frame; the yellow label above it is its time in seconds.
{extra}
Sheets:
{sheets}

Reply with ONLY this JSON, no prose:
{{"findings": [{{"t0": <first second you saw it>, "t1": <last second>, "element": "what exactly (quote text when it is text)",
  "zone": "<tiktok|youtube|instagram|union> <rail|bottom|top|side>", "severity": "high" | "medium" | "low",
  "why": "one sentence", "fix": "one sentence: where it should move"}}], "overall": "pass" | "fail"}}
severity: high = text, a caption, the CTA word, a number, a logo or the focus of the showcase is under a rail or the bottom band;
medium = an animation moves under one, or part of an important visual (his eyes/mouth, the named thing) is covered;
low = minor (an edge, a non essential detail). overall is "fail" when any finding is high or medium.
"""


def args():
    a = sys.argv[1:]
    if not a or a[0].startswith("-"):
        raise SystemExit(__doc__)
    o = {"nn": __import__('re').match(r'\d+', a[0].zfill(2)).group(), "video": None, "review": "--no-review" not in a, "model": None, "step": 0.5}
    for k in ("--video", "--model", "--step"):
        if k in a:
            o[k[2:]] = a[a.index(k) + 1]
    o["step"] = float(o["step"])
    return o


def overlay_boxes(edl, out_dir):
    """Every text element of the overlays that made this render (the EDL's own HTML), measured in headless Chrome by
    overlay_boxes.mjs exactly as qc_style.py does. Cached by content hash."""
    todo = [o for o in edl["overlays"] if o["id"].startswith(("sty", "tr", "an")) and isinstance((o.get("props") or {}).get("html"), str)]
    key = hashlib.sha1("".join(o["id"] + str(o["start"]) + str(o["end"]) + o["props"]["html"] for o in todo).encode()).hexdigest()[:12]
    cache = out_dir / f"boxes_{key}.json"
    if cache.exists():
        return json.loads(cache.read_text())
    hd = out_dir / "html"; hd.mkdir(exist_ok=True)
    for o in todo:
        (hd / f"{o['id']}.html").write_text(o["props"]["html"])
    lst = out_dir / "boxes_list.json"
    lst.write_text(json.dumps([[round(o["end"] - o["start"], 2), str(hd / f"{o['id']}.html")] for o in todo]))
    for _ in range(3):
        r = subprocess.run(["node", str(B / "overlay_boxes.mjs"), str(lst)], capture_output=True, text=True, cwd=str(B))
        if r.returncode == 0 and r.stdout.strip().startswith("["):
            break
    else:
        return "overlay_boxes.mjs did not run: " + (r.stderr or r.stdout)[-200:]
    res = [{"id": o["id"], "start": o["start"], "end": o["end"], "boxes": m["boxes"]} for o, m in zip(todo, json.loads(r.stdout))]
    for f in out_dir.glob("boxes_*.json"):
        f.unlink()
    cache.write_text(json.dumps(res))
    return res


def sev_of(zone, settled_hit, transient_hit, depth):
    """Severity of a measured text box against one zone kind (depth = px it reaches into the zone)."""
    if zone in ("rail", "bottom"):
        return "high" if settled_hit else "medium" if transient_hit else None
    return "medium" if settled_hit and depth >= 12 else "low" if settled_hit or transient_hit else None


def merge(findings, gap=0.6):
    """Merge findings of the same element and zone whose time ranges touch."""
    out = []
    for f in sorted(findings, key=lambda f: (f["element"], f["zone"], f["t0"])):
        if out and out[-1]["element"] == f["element"] and out[-1]["zone"] == f["zone"] and f["t0"] <= out[-1]["t1"] + gap:
            out[-1]["t1"] = max(out[-1]["t1"], f["t1"])
            if ["low", "medium", "high"].index(f["severity"]) > ["low", "medium", "high"].index(out[-1]["severity"]):
                out[-1]["severity"] = f["severity"]
        else:
            out.append(dict(f))
    return out


def zone_overlay(scale):
    """RGBA overlay of the union zones at the frame scale, light fill + strong outline so the content stays visible."""
    img = Image.new("RGBA", (int(VF.W * scale), int(VF.H * scale)), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for n, r in SZ.union_zones().items():
        col = (37, 244, 238) if "tiktok" in n else (255, 40, 40) if "youtube" in n else (255, 150, 0)
        d.rectangle([v * scale for v in r], fill=col + (55,), outline=col + (235,), width=2)
    return img


def main():
    o = args()
    nn = o["nn"]
    video = VF.resolve_video(nn, o["video"])
    info = VF.probe(video)
    offset, inset = VF.cover_state(video)
    scale_v = info["w"] / VF.W                     # 0.5 for a draft
    out_dir = B / "work" / nn / "verify_safe"; out_dir.mkdir(parents=True, exist_ok=True)
    zones = SZ.load()
    uz = SZ.union_zones(zones)
    edl, edl_path = VF.edl_for(nn, info["dur"], offset)
    scn = VF.scenes_from_edl(edl, offset) if edl else []

    def to_frame(box):
        """Build coordinates (1080 x 1920) to where they land in this file (cover inset)."""
        return tuple(VF.W / 2 + (box[i] - VF.W / 2) * inset if i % 2 == 0 else VF.H / 2 + (box[i] - VF.H / 2) * inset for i in range(4))

    findings, notes = [], []
    # ---- 1 the overlay text boxes of the EDL that made this render
    res = overlay_boxes(edl, out_dir) if edl else edl_path
    if isinstance(res, str):
        notes.append(res)
    else:
        for ov in res:
            for bid, b in ov["boxes"].items():
                if not b.get("ink"):
                    continue
                ink, st = to_frame(b["ink"]), to_frame(b["settledInk"]) if b.get("settledInk") else None
                t0, t1 = ov["start"] + b["seenFrom"] + offset, ov["start"] + b["seenTo"] + offset
                trans = {(p, z): min(w, h) for p, z, w, h in SZ.hits(ink, zones) if min(w, h) >= 3}
                sett = {(p, z): min(w, h) for p, z, w, h in SZ.hits(st, zones) if min(w, h) >= 3} if st else {}
                for p, z in set(trans) | set(sett):
                    zk = "side" if z in ("left", "right") else z
                    sv = sev_of(zk, (p, z) in sett, (p, z) in trans, max(trans.get((p, z), 0), sett.get((p, z), 0)))
                    if sv:
                        findings.append({"t0": round(t0, 2), "t1": round(t1, 2), "element": f"text '{b['text'][:40]}' ({bid})",
                                         "zone": f"{p} {zk}", "severity": sv, "source": "measured",
                                         "box": [int(v) for v in (st or ink)],
                                         "why": "settled text under the zone" if (p, z) in sett else "text passes under the zone while it animates"})
    # ---- 2 the layout's face box (styles.zones) against the bottom band and rails
    cuts_f = B / "work" / nn / "cuts.json"
    if cuts_f.exists() and scn and edl_path == B / "work" / nn / "edl.style.json":     # the layout rows belong to the current build
        cuts = json.loads(cuts_f.read_text())
        kinds = ST.kinds_for(cuts["kinds"])
        for (k, kind, t0, t1), row in zip(scn, cuts["head_rows"]):
            t0, t1 = t0 - offset, t1 - offset
            f = ST.zones(kinds[k - 1], row).get("face")
            if not f:
                continue
            for p, z, w, h in SZ.hits(to_frame(f), zones):
                if z in ("bottom", "rail") and min(w, h) >= 20:
                    findings.append({"t0": round(t0 + offset, 2), "t1": round(t1 + offset, 2), "element": f"his face (layout face box, scene {k})",
                                     "zone": f"{p} {z}", "severity": "medium", "source": "layout", "box": [int(v) for v in f],
                                     "why": f"the planned face box reaches {h} px into the zone"})
    # ---- 3 sample the picture: every step plus the scene changes (build scenes + cuts found in the picture)
    fps = info["fps"]
    pw, ph = 540, 960
    prev, diffs = None, []
    for i, g in VF.stream(video, 135, 240, gray=True):
        diffs.append(0.0 if prev is None else float(np.abs(g.astype(np.int16) - prev).mean()))
        prev = g.astype(np.int16)
    d = np.array(diffs)
    med = float(np.median(d[1:])) if len(d) > 2 else 0
    cuts_px = [i / fps for i in range(1, len(d)) if d[i] > max(12.0, 6 * med) and d[i] >= d[max(0, i - 1)] and d[i] >= d[min(len(d) - 1, i + 1)]]
    times = set(round(t, 2) for t in np.arange(0, info["dur"] - 0.02, o["step"]))
    times |= {round(min(info["dur"] - 0.05, t0 + 0.12), 2) for _, _, t0, _ in scn}
    times |= {round(min(info["dur"] - 0.05, t + 0.1), 2) for t in cuts_px}
    times = sorted(times)
    want = {min(info["frames"] - 1, int(round(t * fps))): t for t in times}
    frames = {}
    for i, rgb in VF.stream(video, pw, ph):
        if i in want:
            frames[want[i]] = rgb.copy()
    times = sorted(frames)
    # pixel activity of the top panel where it runs under a zone (showcase scenes only): detail + movement
    seam = ST.GEO["full"].get("seam", 1080)
    panel_bot = seam - ST.CAP_HALF - 12
    sc = pw / VF.W
    regions = {}
    for n, r in uz.items():
        rr = to_frame((r[0], r[1], r[2], min(r[3], panel_bot)))
        if rr[3] - rr[1] > 8 and rr[2] - rr[0] > 8 and n not in ("left", "right"):
            regions[n] = tuple(int(v * sc) for v in rr)
    cand, last = [], None
    for t in times:
        kind = next((kd for _, kd, a, b2 in scn if a <= t < b2), "?")
        g = frames[t].mean(axis=2)
        if kind in ("full", "hook", "split", "demo"):
            gy, gx = np.abs(np.diff(g, axis=0))[:, :-1], np.abs(np.diff(g, axis=1))[:-1, :]
            edge = (gx + gy) > 40
            pr = (0, int(to_frame((0, 232, 0, 0))[1] * sc), pw, int(to_frame((0, 0, 0, panel_bot))[3] * sc))
            pd = edge[pr[1]:pr[3], :].mean() if pr[3] > pr[1] else 0
            pm = float(np.abs(g[pr[1]:pr[3]] - last[pr[1]:pr[3]]).mean()) if last is not None else 0.0     # whole panel change (a cut)
            for n, (x0, y0, x1, y1) in regions.items():
                ed = float(edge[y0:y1 - 1, x0:x1 - 1].mean())
                mv = float(np.abs(g[y0:y1, x0:x1] - last[y0:y1, x0:x1]).mean()) if last is not None else 0.0
                if (ed > 0.05 and ed > 0.6 * pd) or (mv > 8 and mv > 1.5 * pm):
                    cand.append({"t": t, "zone": n, "detail": round(ed, 3), "move": round(mv, 1), "scene_kind": kind})
        last = g
    # ---- 4 contact sheets with the union drawn on
    ov = zone_overlay(sc)
    tiles = []
    for t in times:
        im = Image.fromarray(frames[t]).convert("RGBA")
        im.alpha_composite(ov)
        tiles.append((t, im.convert("RGB")))
    sheets, per = [], 10
    for s in range(0, len(tiles), per):
        chunk = tiles[s:s + per]
        img = VF.tile([c[1] for c in chunk], 5, lambda i, c=chunk: f"{c[i][0]:.2f} s", tw=300)
        p = out_dir / f"sheet_{s // per + 1:02d}.jpg"
        img.save(p, quality=86)
        sheets.append({"file": str(p), "t0": chunk[0][0], "t1": chunk[-1][0]})
    # ---- 5 the blind reviewer
    review, raw = None, ""
    if o["review"]:
        u = zones["union"]
        rails = u["rails"]
        extra = ""
        if cand:
            ranges = merge([{"t0": c["t"], "t1": c["t"], "element": "panel content", "zone": c["zone"], "severity": "low"} for c in cand], gap=o["step"] + 0.05)
            extra = ("A pixel measure found showcase content or movement under a zone at these times (look closely, judge if it matters): "
                     + "; ".join(f"{r['zone']} {r['t0']:.1f} to {r['t1']:.1f} s" for r in ranges[:20]) + "\n")
        pr = PROMPT.format(top=u["top"], ybot=VF.H - u["bottom"], rx1=rails[0]["x_from"], ry1=rails[0]["y_from"],
                           rx2=rails[-1]["x_from"], ry2=rails[-1]["y_from"], side=u["side"], extra=extra,
                           sheets="\n".join(f"- {s['file']}  (frames {s['t0']:.2f} to {s['t1']:.2f} s)" for s in sheets))
        review, raw = VF.review(pr, o["model"])
        if review is None:
            notes.append("the reviewer did not return JSON: " + raw[-200:])
        else:
            for f in review.get("findings", []):
                if f.get("severity") not in ("high", "medium", "low"):
                    f["severity"] = "medium"
                f["source"] = "reviewer"
                findings.append(f)
    findings = merge([f for f in findings if f["source"] != "reviewer"]) + [f for f in findings if f["source"] == "reviewer"]
    real = [f for f in findings if f["severity"] in ("high", "medium")]
    out = {"reel": nn, "video": str(video), "edl": str(edl_path), "frame": [info["w"], info["h"]], "coverOffset": offset, "inset": inset,
           "union": zones["union"], "samples": len(times), "sampleTimes": times, "sceneCutsFound": [round(t, 2) for t in cuts_px],
           "findings": findings, "panelCandidates": cand, "sheets": sheets, "notes": notes,
           "reviewer": {"ran": review is not None, "overall": (review or {}).get("overall")},
           "verdict": "fail" if real else "pass"}
    (B / "work" / nn / "verify_safe.json").write_text(json.dumps(out, indent=1))
    for f in sorted(findings, key=lambda f: f["t0"] if isinstance(f.get("t0"), (int, float)) else 0):
        print(f"  {f['severity']:6} {f.get('t0', '?')}-{f.get('t1', '?')} s  {f['zone']:18} {f['element'][:70]}  [{f['source']}]")
    for n in notes:
        print("  note:", n)
    print(f"{nn} SAFE ZONES {'FAIL' if real else 'PASS'}: {len(real)} real finding(s), {len(findings) - len(real)} low, {len(times)} frames, "
          f"{len(cand)} panel candidates (work/{nn}/verify_safe.json)")
    return 1 if real else 0


if __name__ == "__main__":
    sys.exit(main())
