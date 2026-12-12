#!/usr/bin/env python3
"""build_style.py <NN> [--rebuild-plate] [--keep-pieces]: the styled edit of a reel (brand styles a and b, see styles.py).
Reads work/<NN>/edl.json and cuts.json from build.py (never changes them) and takes.json for the style, then writes
  <project>/sources/style/reel-<NN>-<style>.mp4   the picture in take time: backdrops, demo cards, Ollie cut out (Apple Vision matte)
  work/<NN>/anim_style/*.html                     the motion graphics (title, card glow and label, captions, number pop, CTA, transitions)
  work/<NN>/edl.style.json                        variant 2 of the project
  work/<NN>/style.json                            what was placed where, for qc_style.py
Same cuts, same speed, same demos, same 2 s transitions with two sounds each. Run with the editor's Python:
  cd ai-video-editor/app/pipeline && uv run python ../../../reels/_batch/build_style.py 02"""
import hashlib, json, math, os, re, shutil, subprocess, sys
from pathlib import Path
from string import Template

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import paths as P  # noqa: E402
ROOT, APP = P.ROOT, P.APP
BRAND = P.brand()
sys.path.insert(0, str(APP / "pipeline")); sys.path.insert(0, str(HERE))
import styles as ST          # noqa: E402
import stylelib as SL        # noqa: E402
from scenes import SCENES    # noqa: E402
from style_copy import POPS, KEYS, FIXES  # noqa: E402
try:
    from fixes import CAPTION_FIX
except ImportError:
    CAPTION_FIX = {}
try:
    from fixes import TUNE
except ImportError:
    TUNE = {}
import contrast as CT        # noqa: E402
import denoise as DN         # noqa: E402

N = __import__('re').match(r'\d+', sys.argv[1]).group()
REBUILD = "--rebuild-plate" in sys.argv       # the picture file is reused when nothing it is made from has changed
KEEP_PIECES = "--keep-pieces" in sys.argv      # for working on a look: the finished segments are kept and reused
TAKES = json.loads((HERE / "takes.json").read_text())
STYLE = ST.style_for(N, TAKES)
S, C = ST.STYLES[STYLE], ST.STYLES[STYLE]["c"]
BD = ST.BACKDROP[STYLE]
WD = HERE / "work" / N
if not (WD / "edl.json").exists() or not (WD / "cuts.json").exists():
    raise SystemExit(f"reel {N}: no work/{N}/edl.json yet. Run python3 build.py {N} first (the styled edit reuses its cuts).")
BASE = json.loads((WD / "edl.json").read_text())
CUTS = json.loads((WD / "cuts.json").read_text())
PID = BASE["projectId"]
PDIR = APP / "data/projects" / PID
SRC = PDIR / "source/raw.mp4"
TAKE_DUR = BASE["sources"][0]["durationSec"]
ANIM = WD / "anim_style"; ANIM.mkdir(parents=True, exist_ok=True)
TMP = WD / "style_tmp"; TMP.mkdir(parents=True, exist_ok=True)
PIECES = TMP / "pieces"; PIECES.mkdir(exist_ok=True)
PLATE_REL = f"sources/style/reel-{N}-{STYLE}.mp4"
PLATE = PDIR / PLATE_REL
HEAVY = str(APP / "scripts/heavy.sh")
MATTE = APP / "pipeline/tools/person-matte/person-matte"
FPS = 30
SC = SCENES[N]
KINDS = ST.kinds_for(CUTS["kinds"])
ROWS = CUTS["head_rows"]
SPAN = {int(k): v for k, v in CUTS["scene_span"].items()}
RUNTIME = CUTS["runtime"]
PLACED = SL.placed(BASE, CUTS)
# fonts: inlined per overlay from assets/fonts (styles.font_tags), no network at render time; REEL_REMOTE_FONTS=1 for the old <link>
F = S["fonts"]
# 2026-11-18 switches (each on by default, off per reel in fixes.TUNE or for a run by env):
#   music  off unless TUNE[N]["music"] = True or REEL_MUSIC=1 (Ollie: voice and sound effects only)
#   broll  work/<NN>/broll.json cutaways; off with --no-broll or TUNE[N]["broll"] = False
#   punch  1.08x punch-ins on key words in face scenes; off with TUNE[N]["punch"] = False or REEL_PUNCH=0
#   pill   the dark caption pill wherever the measured contrast is low; off with TUNE[N]["smart_pill"] = False or REEL_SMART_PILL=0
#   voice  DeepFilterNet clean-up of the take sound (denoise.py); off with REEL_DENOISE=0
#   anims  work/<NN>/anims.json through anims/registry.py (anim_layer); off with TUNE[N]["anims"] = False or REEL_ANIMS=0
#   transitions  scene change transitions from anims/camera (anims/transitions/_rotation.py), TUNE[N]["transitions"] or REEL_TRANSITIONS:
#          "plan" (default: the planner's rotation list in anims.json, else a rotate pick), "rotate", "default" (line_run every
#          time) or "classic" (the old transition_html and its sounds; also what anims off gives)
#   camera camera accents (zoom_punch, shake_emphasis) from the "camera" list in anims.json, overlay plus EDL zooms;
#          off with TUNE[N]["camera"] = False or REEL_CAMERA=0
_ENV = __import__("os").environ
TN = TUNE.get(N, {})
ANIMS_ON = TN.get("anims", True) is not False and _ENV.get("REEL_ANIMS", "1") != "0"
TX_MODE = str(TN.get("transitions") or _ENV.get("REEL_TRANSITIONS") or ("plan" if ANIMS_ON else "classic")).lower()
CAMERA_ON = ANIMS_ON and TN.get("camera", True) is not False and _ENV.get("REEL_CAMERA", "1") != "0"
MUSIC = TN.get("music", _ENV.get("REEL_MUSIC", "") == "1") is True
NO_BROLL = "--no-broll" in sys.argv or TN.get("broll") is False
PUNCH = TN.get("punch", True) is not False and _ENV.get("REEL_PUNCH", "1") != "0"
SMART_PILL = TN.get("smart_pill", True) is not False and _ENV.get("REEL_SMART_PILL", "1") != "0"
PUNCH_SCALE = 0.08            # on top of the slow push already running in the scene
PILL_RATIO, PILL_SHARE = 4.5, 0.10       # WCAG AA for the caption ink; more than 10 % of samples under it -> pill


def sh(cmd, heavy=False):
    r = subprocess.run(([HEAVY] if heavy else []) + [str(x) for x in cmd], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(f"command failed: {' '.join(str(x) for x in cmd)[:400]}\n{r.stderr[-1200:]}")
    return r


def tone_of(kind):
    return S["tone"][kind]


def rgba(hex_, a):
    h = hex_.lstrip("#")
    return f"rgba({int(h[0:2], 16)},{int(h[2:4], 16)},{int(h[4:6], 16)},{a:.3f})"


def glow_shadow(mult=1.0):
    g, st, sz = C["glow"], S["glow"]["strength"] * mult, S["glow"]["size"]
    return f"0 0 {sz}px {rgba(g, min(1, st))}, 0 0 {round(sz * 0.3)}px {rgba(g, min(1, st * 0.7))}, 0 30px 60px rgba(0,0,0,0.18)"


# ------------------------------------------------------------------ the still layers
def layers():
    jobs, out = [], {}
    def job(name, html, w=ST.W, h=ST.H, transparent=False):
        out[name] = TMP / f"{name}-{STYLE}.png"
        jobs.append({"html": html, "out": str(out[name]), "width": w, "height": h, "transparent": transparent})
    full = "position:absolute;left:0;top:0;width:1080px;height:1920px;"
    for kind in sorted(set(KINDS)):
        g = ST.GEO[kind]
        if kind == "full" and g.get("stack"):     # stack: the seam line in the brand colour between the showcase and his panel
            sy = g["seam"]
            job("seam_full", f'<div style="position:absolute;left:0;top:{sy - 3}px;width:1080px;height:6px;background:{C["brand"]};'
                             f'box-shadow:0 0 24px {rgba(C["brand"], 0.55)}"></div><div style="position:absolute;left:0;top:{sy + 3}px;width:1080px;'
                             f'height:70px;background:linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0))"></div>', transparent=True)
            continue
        if kind == "full":      # full screen showcase: a soft shade under the captions, the face bubble's ring and its round mask
            bx, by, bd = g["bubble"]
            job("shade_full", f'<div style="{full}background:linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 66%, rgba(0,0,0,0.28) 78%, rgba(0,0,0,0.5) 100%)"></div>', transparent=True)
            job("ring_full", f'<div style="position:absolute;left:{bx - 7}px;top:{by - 7}px;width:{bd + 14}px;height:{bd + 14}px;border-radius:50%;'
                             f'background:{C["brand"]};box-shadow:0 18px 50px rgba(0,0,0,0.45), 0 0 0 2px rgba(255,255,255,0.10)"></div>', transparent=True)
            job("bmask_full", '<div style="position:absolute;inset:0;background:#fff;border-radius:50%"></div>', bd, bd)
            continue
        if kind in ("hook", "split", "demo"):
            bg = BD.get("demo", BD["dark"]) if kind == "demo" else BD[tone_of(kind)]
            html = f'<div style="{full}background:{bg}"></div>'
            if "panel" in g:
                x, y, w, h = g["panel"]
                html += (f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border:{S["border"]}px solid {C["panelBorder"]};'
                         f'background:{C["panelFill"]};border-radius:{S["radius"]["panel"]}px;box-shadow:{BD["panel_shadow"]}"></div>')
            x, y, w, h = g["card"]      # the card itself, so the demo never shows a hairline of backdrop under its border
            html += f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{S["radius"]["card"]}px;background:#0A0A0B"></div>'
            job(f"bg_{kind}", html)
            b = S["border"]
            job(f"mask_{kind}", f'<div style="position:absolute;inset:0;background:#fff;border-radius:{S["radius"]["card"] - b}px"></div>', w - 2 * b, h - 2 * b)
        else:
            row = min(r for r, k in zip(ROWS, KINDS) if k == kind)
            z = ST.face_zone(kind, row)
            fy = round((z[1] + z[3]) / 2 / ST.H * 100, 1)
            gr = BD["grade"][kind]
            if gr["mul"]:
                job(f"mul_{kind}", f'<div style="{full}background:{gr["mul"].replace("{fy}", str(fy))}"></div>')
            job(f"over_{kind}", f'<div style="{full}background:{gr["over"]}"></div>', transparent=True)
    lst = TMP / "shots.json"
    lst.write_text(json.dumps(jobs))
    sh(["node", HERE / "style_shots.mjs", lst])
    return out


# ------------------------------------------------------------------ the plate (picture, take time)
def even(v):
    return int(v) // 2 * 2


def look_filter():
    look, strength = S["look"]
    cube = APP / "library/luts" / f"{look}.cube"
    if not cube.exists() or strength <= 0:
        return "format=gbrp"
    return f"format=gbrp,split[lk0][lk1];[lk1]lut3d=file='{cube}'[lk2];[lk2][lk0]blend=all_mode=normal:all_opacity={strength}"


def demo_input(si, used, dur, hook=False):
    """ffmpeg args and filter head for the demo recording of a scene (same rate and slices as build.py)."""
    if hook:
        src_si = max(i for i, k in enumerate(CUTS["kinds"]) if k == "split")     # the hook teases the result: the last demo's ending
        if TN.get("hook_scene"):          # or a chosen demo scene (fixes.TUNE[N]["hook_scene"], 1 based), when another shows the payoff better
            src_si = int(TN["hook_scene"]) - 1
        f = HERE / "caps" / N / f"s{src_si + 1}.mp4"
        if (HERE / "caps" / N / f"f{src_si + 1}.mp4").exists():     # the code free full screen showcase wins over the old boxed capture
            f = HERE / "caps" / N / f"f{src_si + 1}.mp4"
        cd = float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).stdout.strip() or 0)
        return f, 1.0, max(0.0, cd - (SPAN[0][1] - SPAN[0][0]) - 0.2) + used
    f = HERE / "caps" / N / f"s{si + 1}.mp4"
    return f, float(CUTS["demo"][str(si + 1)]["rate"]), used



def sfx_under_voice(sfx, words):
    """2026-11-24, Ollie chose audio test 3: sound effects sit well under his voice. Every effect 8 dB down, capped at -14 dB (key
    clicks -20 dB), and 6 dB more while he is speaking (a word within 0.15 s), so nothing jumps out over the voice."""
    spans = [(float(w["start"]) - 0.15, float(w["end"]) + 0.15) for w in words if w.get("start") is not None]
    out = []
    for x in sfx:
        g = min(float(x["gainDb"]) - 8, -20.0 if "keyboard" in str(x.get("name", "")) else -14.0)
        if any(a <= float(x["start"]) <= b for a, b in spans):
            g -= 6
        out.append({**x, "gainDb": round(g, 1)})
    return out

def piece(i, seg, si, f0, n, used, L):
    kind, row = KINDS[si], ROWS[si]
    g = ST.GEO[kind]
    spec = {"v": 13, "showcase": str((HERE / "caps" / N / f"f{si + 1}.mp4").stat().st_mtime) if (HERE / "caps" / N / f"f{si + 1}.mp4").exists() else None, "style": STYLE, "kind": kind, "row": row, "f0": f0, "n": n, "used": round(used, 3), "geo": g, "c": C, "bd": BD, "look": S["look"], "rim": S["rim"], "shadow": S["shadow"],
            "radius": S["radius"], "border": S["border"]}
    out = PIECES / f"p{i:02d}_{hashlib.sha1(json.dumps(spec, sort_keys=True, default=str).encode()).hexdigest()[:10]}.mp4"
    if out.exists():
        return out
    ss, dur = f0 / FPS, n / FPS
    enc = ["-frames:v", str(n), "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-g", "30", "-an", str(out)]
    cmd, fc, last = ["ffmpeg", "-v", "error", "-y"], [], None
    if kind == "full":
        bx, by, bd = g["bubble"]
        f = HERE / "caps" / N / f"f{si + 1}.mp4"          # the full screen showcase (showcase/render.mjs), authored to the scene length
        if f.exists():
            cmd += ["-i", f]
            # the piece starts (seg in - f0) before its cut: start the showcase that much earlier so it runs on unbroken across every cut
            lead = max(0.0, seg["in"] - f0 / FPS)
            st0 = used - lead
            pad = f"tpad=start_duration={-st0:.3f}:start_mode=clone," if st0 < 0 else ""
            # a slow continuous push across the whole scene (3 %), like a real screen recording drifting, so the picture never sits still at a cut
            scene_len = max(1.0, SPAN[si][1] - SPAN[si][0])
            push = (f",scale={2 * ST.W}:{2 * ST.H}:flags=bicubic,zoompan=z='1+{0.015 if g.get('panel') else 0.03}*({max(0.0, st0):.4f}+on/{FPS})/{scene_len:.3f}':"
                    f"x='iw/2-(iw/zoom/2)':y='ih*0.35-(ih/zoom*0.35)':d=1:s={ST.W}x{ST.H}:fps={FPS}")
            fc.append(f"[0:v]fps={FPS},scale={ST.W}:{ST.H}:flags=lanczos,setsar=1,{pad}tpad=stop_mode=clone:stop_duration=30,trim=start={max(0.0, st0):.3f}:duration={dur + 0.2:.3f},setpts=PTS-STARTPTS{push},format=rgb24[d0]")
        else:      # no showcase yet: the boxed capture, full width, on a blurred copy of itself
            f, rate, start = demo_input(si, used, dur)
            print(f"  scene {si + 1}: no caps/{N}/f{si + 1}.mp4 showcase, the capture fills the width instead")
            cmd += ["-i", f]
            fc.append(f"[0:v]setpts=PTS/{rate:.4f},fps={FPS},tpad=stop_mode=clone:stop_duration=30,trim=start={start:.3f}:duration={dur + 0.2:.3f},setpts=PTS-STARTPTS,split[s0][s1];"
                      f"[s0]scale={ST.W}:{ST.H}:force_original_aspect_ratio=increase,crop={ST.W}:{ST.H},gblur=sigma=40,eq=brightness=-0.12[bgb];"
                      f"[s1]scale={ST.W}:-2:flags=lanczos[fg];[bgb][fg]overlay=0:150,setsar=1,format=rgb24[d0]")
        if g.get("stack"):
            # the showcase (its action rows) shrunk into the top panel on a blurred copy of itself; the take fills the panel below the seam
            sy = g["seam"]
            if g.get("panel"):    # the showcase was rendered for the panel (SHOW_PANEL): its rows 0 to the seam, as they are
                fc.append(f"[d0]crop=1080:{sy}:0:0,format=rgb24[top]")
            else:
                r0, r1 = g["show_rows"]; bx_, by_, bw_, bh_ = g["show_box"]
                fc.append(f"[d0]split[sa][sb];[sa]crop=1080:{r1 - r0}:0:{r0},scale=1080:{sy}:flags=bicubic,gblur=sigma=36,eq=brightness=-0.16[sbg];"
                          f"[sb]crop=1080:{r1 - r0}:0:{r0},scale={bw_}:{bh_}:flags=lanczos[sfg];[sbg][sfg]overlay={bx_}:{by_},format=rgb24[top]")
            k, px, py = ST.stack_take(row)
            cw, chh = even(ST.W / k), even((ST.H - sy) / k)
            cx0, cy0 = even(max(0, -px / k)), even(max(0, (sy - py) / k))
            cy0 = min(cy0, even(ST.SRC_H - chh))
            cmd += ["-ss", f"{ss:.4f}", "-i", SRC, "-loop", "1", "-framerate", str(FPS), "-i", L["seam_full"]]
            fc.append(f"[1:v]crop={cw}:{chh}:{cx0}:{cy0},scale={ST.W}:{ST.H - sy}:flags=lanczos,{look_filter()},format=rgb24[bot]")
            fc.append(f"[top][bot]vstack=inputs=2[stk];[stk][2:v]overlay=0:0:format=auto,format=yuv420p[v]")
            sh(cmd + ["-filter_complex", ";".join(fc), "-map", "[v]"] + enc, heavy=True)
            return out
        side = 600
        cx = int(min(ST.SRC_W - side, max(0, ST.SRC_CX - side / 2))) // 2 * 2
        cy = int(min(ST.SRC_H - side, max(0, row * ST.SRC_H - 70))) // 2 * 2
        cmd += ["-ss", f"{ss:.4f}", "-i", SRC, "-loop", "1", "-framerate", str(FPS), "-i", L["shade_full"], "-loop", "1", "-framerate", str(FPS), "-i", L["ring_full"],
                "-loop", "1", "-framerate", str(FPS), "-i", L["bmask_full"]]
        fc.append(f"[d0][2:v]overlay=0:0:format=auto[b1];[b1][3:v]overlay=0:0:format=auto[b2]")
        fc.append(f"[1:v]crop={side}:{side}:{cx}:{cy},scale={bd}:{bd}:flags=lanczos,{look_filter()},format=rgb24[fc];[4:v]format=gray,scale={bd}:{bd}[bm];[fc][bm]alphamerge[fa]")
        fc.append(f"[b2][fa]overlay={bx}:{by}:format=auto,format=yuv420p[v]")
    elif kind in ("caption", "cta"):
        k, x, y = ST.person_xy(kind, row)
        cw, ch, cx, cy = even(ST.W / k), even(ST.H / k), int(-x / k), int(-y / k)
        cmd += ["-ss", f"{ss:.4f}", "-i", SRC]
        if cy < 0:    # 2026-11-24: face set lower than the take allows (geo hair): the wall above his head is smeared up from the top row
            top = even(-cy)
            fc.append(f"[0:v]crop={cw}:{min(ch - top, ST.SRC_H)}:{cx}:0,pad={cw}:{ch}:0:{top},fillborders=top={top}:mode=smear,"
                      f"scale={ST.W}:{ST.H}:flags=lanczos,{look_filter()}[f0]")
        else:
            fc.append(f"[0:v]crop={cw}:{ch}:{cx}:{cy},scale={ST.W}:{ST.H}:flags=lanczos,{look_filter()}[f0]")
        last, idx = "f0", 1
        if f"mul_{kind}" in L:
            cmd += ["-loop", "1", "-framerate", str(FPS), "-i", L[f"mul_{kind}"]]
            fc.append(f"[{idx}:v]format=gbrp[mu];[{last}][mu]blend=all_mode=multiply[f1]"); last = "f1"; idx += 1
        cmd += ["-loop", "1", "-framerate", str(FPS), "-i", L[f"over_{kind}"]]
        fc.append(f"[{last}][{idx}:v]overlay=0:0:format=auto,format=yuv420p[v]")
    else:
        cmd += ["-loop", "1", "-framerate", str(FPS), "-i", L[f"bg_{kind}"]]
        f, rate, start = demo_input(si, used, dur, hook=kind == "hook")
        x, y, w, h = g["card"]; b = S["border"]
        if f.exists():
            cmd += ["-i", f]
            push = ""
            if kind == "demo":      # no face in this scene: a slow push inside the card keeps the picture alive when the demo holds still
                scene_len = max(1.0, float(CUTS["demo"].get(str(si + 1), {}).get("sceneSec", 0)) or (SPAN[si][1] - SPAN[si][0]))
                cw, chh = w - 2 * b, h - 2 * b
                push = (f",scale={2 * cw}:{2 * chh}:flags=bicubic,zoompan=z='1+0.06*({used:.3f}+on/{FPS})/{scene_len:.3f}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={cw}x{chh}:fps={FPS}")
            crop = ""
            pc = ST.GEO["full"].get("panel")
            if f.name.startswith("f") and kind == "hook" and pc:    # 2026-11-24: a panel showcase in the hook card: the whole panel, never cut off
                # the card's own aspect, anchored on the panel bottom, so a panel moved by SAFE is never squashed (2026-12-04)
                hc = min(pc[3], even((pc[2] - pc[0]) * (h - 2 * b) / (w - 2 * b)))
                crop = f"crop={pc[2] - pc[0]}:{hc}:{pc[0]}:{pc[3] - hc},"
            elif f.name.startswith("f"):      # a 9:16 showcase in a wider card: a full width window on its action, never squashed
                chh = even(1080 * (h - 2 * b) / (w - 2 * b)); pc = ST.GEO["full"].get("panel"); fy = (pc[1] + pc[3]) // 2 if pc else 660    # a panel showcase is centred in the panel
                cy0 = int(TN.get("hook_crop_y", max(0, fy - chh // 2)))
                crop = f"crop=1080:{chh}:0:{min(1920 - chh, cy0)},"
            fc.append(f"[1:v]setpts=PTS/{rate:.4f},fps={FPS},{crop}scale={w - 2 * b}:{h - 2 * b}:flags=lanczos,setsar=1,tpad=stop_mode=clone:stop_duration=30,trim=start={start:.3f}:duration={dur + 0.2:.3f},setpts=PTS-STARTPTS{push},format=rgb24[d0]")
        else:
            print(f"  MISSING capture: scene {si + 1}")
            cmd += ["-f", "lavfi", "-i", f"color=c=0x45454A:s={w - 2 * b}x{h - 2 * b}:r={FPS}"]
            fc.append("[1:v]format=rgb24[d0]")
        cmd += ["-loop", "1", "-framerate", str(FPS), "-i", L[f"mask_{kind}"]]
        fc.append(f"[2:v]format=gray[dm];[d0][dm]alphamerge[d1];[0:v][d1]overlay={x + b}:{y + b}:format=auto[b1]")
        last = "b1"
        if g.get("matte"):
            k, px, py = ST.person_xy(kind, row)
            cx = even(max(0, -px / k)); cw = even(min(ST.SRC_W - cx, ST.W / k + 2)); ch = even(min(ST.SRC_H, (ST.H - py) / k + 2))
            fw, fh = even(cw * k), even(ch * k)
            ox, oy = round(px + cx * k), round(py)
            face, mdir = TMP / f"face_{i:02d}.mp4", TMP / f"matte_{i:02d}"
            shutil.rmtree(mdir, ignore_errors=True)
            sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{ss:.4f}", "-i", SRC, "-frames:v", str(n), "-filter_complex", f"[0:v]crop={cw}:{ch}:{cx}:0,{look_filter()},format=yuv420p[v]",
                "-map", "[v]", "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "12", "-bf", "0", "-an", face], heavy=True)
            st = json.loads(sh([MATTE, "--input", face, "--start", "0", "--duration", f"{dur + 1:.3f}", "--out", mdir, "--mask-only", "--max-width", str(cw), "--quality", "accurate"], heavy=True).stdout.strip().splitlines()[-1])
            if abs(int(st.get("frames", 0)) - n) > 1:
                raise SystemExit(f"matte for segment {i}: {st.get('frames')} frames for {n}")
            if st.get("coverage", 0) < 0.03:
                raise SystemExit(f"matte for segment {i}: no person found (coverage {st.get('coverage')})")
            cmd += ["-i", face, "-framerate", str(FPS), "-i", mdir / "f_%05d.png"]
            fc.append(f"[3:v]scale={fw}:{fh}:flags=lanczos,format=rgb24[fc]")
            fc.append(f"[4:v]format=gray,erosion,erosion,gblur=sigma=1.2,scale={fw}:{fh}:flags=bicubic,split=3[m1][m2][m3]")
            fc.append("[fc][m1]alphamerge[fa]")
            if S["rim"]:
                col, a = S["rim"]
                fc.append(f"[m2]gblur=sigma=26,lutyuv=y=val*{a}[ra];color=c=0x{col.lstrip('#')}:s={fw}x{fh}:r={FPS},format=rgb24[rc];[rc][ra]alphamerge[rim];[{last}][rim]overlay={ox}:{oy}:format=auto[b2]")
                last = "b2"
            else:
                fc.append("[m2]nullsink")
            if S["shadow"]:
                fc.append(f"[m3]gblur=sigma=20,lutyuv=y=val*{S['shadow']}[sa];color=c=0x3A2A14:s={fw}x{fh}:r={FPS},format=rgb24[sc];[sc][sa]alphamerge[shd];[{last}][shd]overlay={ox}:{oy + 14}:format=auto[b3]")
                last = "b3"
            else:
                fc.append("[m3]nullsink")
            fc.append(f"[{last}][fa]overlay={ox}:{oy}:format=auto,format=yuv420p[v]")
        else:
            fc.append(f"[{last}]format=yuv420p[v]")
    sh(cmd + ["-filter_complex", ";".join(fc), "-map", "[v]"] + enc, heavy=True)
    for junk in (TMP / f"face_{i:02d}.mp4", TMP / f"matte_{i:02d}"):
        shutil.rmtree(junk, ignore_errors=True) if junk.is_dir() else junk.unlink(missing_ok=True)
    return out


def black(n):
    out = PIECES / f"black_{n}.mp4"
    if not out.exists():
        sh(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"color=c=0x0A0A0B:s={ST.W}x{ST.H}:r={FPS}", "-frames:v", str(n), "-c:v", "libx264", "-preset", "veryfast", "-crf", "17",
            "-pix_fmt", "yuv420p", "-g", "30", "-an", out])
    return out


def build_plate():
    free = shutil.disk_usage(str(PDIR)).free / 1e9
    if free < 1.0:
        raise SystemExit(f"only {free:.1f} GB of disk free: stopping before the plate is built")
    L = layers()
    # 2026-11-18: no black anywhere in the plate. The take time between two used segments (cut material) used to be black, so a
    # renderer that read even one frame outside a segment showed a black frame (reel 21 at 14.97 s). Now the gap holds the
    # last frame of the segment before it (first half) and the first frame of the segment after it (second half), so a misread
    # can only ever show a frame of the right segment. PLATE_FILL=black brings the old filler back.
    fill_black = __import__("os").environ.get("PLATE_FILL", "hold") == "black"
    def hold(src, n_src, last, n):
        """n frames holding the first (last=False) or last frame of piece src, encoded exactly like black() so concat can copy."""
        out = PIECES / f"hold_{src.stem}_{'l' if last else 'f'}_{n}.mp4"
        if not out.exists():
            png = PIECES / f"edge_{src.stem}_{'l' if last else 'f'}.png"
            sh(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", f"select=eq(n\\,{n_src - 1 if last else 0})", "-frames:v", "1", "-update", "1", png])
            sh(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", str(FPS), "-i", png, "-frames:v", str(n), "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast",
                "-crf", "17", "-pix_fmt", "yuv420p", "-g", "30", "-an", out])
        return out
    def fill(prev, nxt, n):
        """n frames for the gap between piece prev (path, frames) and piece nxt; either may be None at the ends of the take."""
        if n <= 0:
            return []
        if fill_black or (prev is None and nxt is None):
            return [black(n)]
        if prev is None:
            return [hold(nxt[0], nxt[1], False, n)]
        if nxt is None:
            return [hold(prev[0], prev[1], True, n)]
        a = (n + 1) // 2
        return [hold(prev[0], prev[1], True, a)] + ([hold(nxt[0], nxt[1], False, n - a)] if n - a else [])
    built, gaps, cur, used = [], [], 0, {}
    for i, (seg, _o0, _o1, si, _beat) in enumerate(PLACED):
        # two frames of real picture each side as well: a renderer that reads just past a cut gets real motion, not a hold
        f0 = max(cur, int(math.floor(seg["in"] * FPS + 1e-6)) - 2)
        f1 = max(f0 + 1, min(int(math.ceil(seg["out"] * FPS - 1e-6)) + 2, int(round(TAKE_DUR * FPS))))
        gaps.append(f0 - cur)
        built.append((piece(i, seg, si, f0, f1 - f0, used.get(si, 0.0), L), f1 - f0))
        used[si] = used.get(si, 0.0) + (seg["out"] - seg["in"])
        cur = f1
        print(f"  plate: segment {i + 1}/{len(PLACED)} ({KINDS[si]}) done", flush=True)
    total = int(round(TAKE_DUR * FPS))
    parts = []
    for i, (p, n) in enumerate(built):
        parts += fill(built[i - 1] if i else None, (p, n), gaps[i])
        parts.append(p)
    parts += fill(built[-1] if built else None, None, total - cur)
    lst = TMP / "concat.txt"
    lst.write_text("".join(f"file '{p}'\n" for p in parts))
    PLATE.parent.mkdir(parents=True, exist_ok=True)
    sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", PLATE])
    got = int(sh(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", PLATE]).stdout.strip())
    if abs(got - total) > 1:
        raise SystemExit(f"plate has {got} frames, the take has {total}")
    if not KEEP_PIECES:
        shutil.rmtree(PIECES, ignore_errors=True)
    return got


# ------------------------------------------------------------------ captions
def make_pages(words, cta_at):
    keys = {SL.norm(k) for k in KEYS.get(N, [])}
    stems = set()
    for _bs, kind, text, _cap in SC:
        for t in text:
            if kind == "head":
                keys |= {SL.norm(m) for m in re.findall(r"<em>(.*?)</em>", " ".join(t))}
            elif N not in KEYS:      # no hand picked key words for this reel: fall back to the label words
                stems |= {w[:4] for w in re.findall(r"[a-z]+", t.lower()) if len(w) >= 4}
    words = [dict(w) for w in words]
    for k, w in enumerate(words):     # a new sentence started in the last moment before a cut is captioned with the scene it leads into
        si = w["scene"]
        starts_sentence = k == 0 or words[k - 1]["said"].rstrip()[-1:] in ".?!"
        if starts_sentence and si + 1 < len(KINDS) and SPAN[si][1] - w["t0"] < 0.3 and KINDS[si + 1] != "cta":
            for v in words[k:]:
                if v["scene"] != si:
                    break
                v["scene"] = si + 1
    pages, cur = [], []
    def chars(ws):
        return sum(len(w["text"]) + 1 for w in ws)
    for w in [w for w in words if w["text"] and (KINDS[w["scene"]] != "cta" or w["t0"] < cta_at - 0.05)]:
        limit = 15 if KINDS[w["scene"]] in ("caption", "cta") else 21     # on his chest a page stays narrow, clear of his arms
        if cur and (w["scene"] != cur[-1]["scene"] or len(cur) >= 3 or chars(cur) + len(w["text"]) > limit or w["t0"] - cur[-1]["t1"] > 0.6 or cur[-1]["said"].rstrip()[-1:] in ".?!"):
            pages.append(cur); cur = []
        cur.append(w)
    if cur:
        pages.append(cur)
    def dur(j):      # how long page j can stay up: until the next page of its scene, or a little after its last word
        ws = pages[j]
        later = [q for q in pages[j + 1:] if q]
        nxt = later[0][0]["t0"] if later and later[0][0]["scene"] == ws[0]["scene"] else SPAN[ws[0]["scene"]][1]
        return min(nxt, ws[-1]["t1"] + 0.6) - ws[0]["t0"]
    for _pass in range(6):      # a page too short to read joins or borrows from a neighbour in the same scene (never more than 3 words)
        changed = False
        for j in range(len(pages)):
            ws = pages[j]
            if not ws or dur(j) >= 0.3:
                continue
            prev = pages[j - 1] if j > 0 and pages[j - 1] and pages[j - 1][0]["scene"] == ws[0]["scene"] else None
            nx = pages[j + 1] if j + 1 < len(pages) and pages[j + 1] and pages[j + 1][0]["scene"] == ws[0]["scene"] else None
            if prev is not None and len(prev) + len(ws) <= 3:
                prev.extend(ws); pages[j] = []
            elif prev is not None and len(prev) >= 2 and len(ws) < 3:
                ws.insert(0, prev.pop())
            elif nx is not None and len(nx) + len(ws) <= 3:
                nx[0:0] = ws; pages[j] = []
            elif nx is not None and len(nx) >= 2 and len(ws) < 3:
                ws.append(nx.pop(0))
            else:
                continue
            changed = True
        pages = [ws for ws in pages if ws]
        if not changed:
            break
    out = []
    for j, ws in enumerate(pages):
        si = ws[0]["scene"]
        nxt = pages[j + 1][0] if j + 1 < len(pages) else None
        end = min(SPAN[si][1], ws[-1]["t1"] + 0.6, cta_at if KINDS[si] == "cta" else 1e9)
        if nxt and nxt["scene"] == si:
            end = min(end, nxt["t0"])
        end = max(end, min(SPAN[si][1], ws[0]["t0"] + 0.34))
        k = next((w["id"] for w in ws if SL.norm(w["text"]) in keys), None) or next((w["id"] for w in ws if len(SL.norm(w["text"])) >= 4 and SL.norm(w["text"])[:4] in stems), None)
        out.append({"scene": si, "start": ws[0]["t0"], "end": round(end, 3), "key": k, "words": [{"id": w["id"], "text": w["text"], "t0": w["t0"]} for w in ws]})
    for a, b in zip(out, out[1:]):       # every page stays up long enough to read: the next one waits a moment if it must
        if a["scene"] == b["scene"] and b["start"] < a["start"] + 0.3:
            b["start"] = round(min(a["start"] + 0.3, b["end"] - 0.3), 3)
    for a, b in zip(out, out[1:]):       # a page never outlives the start of the next one
        if a["scene"] == b["scene"]:
            a["end"] = min(a["end"], b["start"])
    return out


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def page_width(p):
    """The width a caption page will take on screen, as cap_part sizes it (key word in the serif counts narrower but larger)."""
    cp = S["caption"]
    est = sum(len(w["text"]) * (cp["keyScale"] * 0.44 if w["id"] == p["key"] else 0.57) + 0.26 for w in p["words"]) * cp["size"]
    return min(est, 880) + 0.24 * cp["size"]


def cap_score(mask, pages, y, cx=None):
    """How much skin the caption pages of a scene would sit on at height y: the worst page's average, plus half its hand time."""
    worst = 0.0
    cx = cx or sum(ST.GEO["caption"].get("cap_box", (0, 1080))) / 2
    for p in pages:
        hw = page_width(p) / 2
        a, _pk, ht = SL.skin_share(mask, (cx - hw, y - ST.CAP_HALF, cx + hw, y + ST.CAP_HALF))
        worst = max(worst, a + 0.5 * ht)
    return round(worst, 3)


def cap_part(oid, pages, t0, y, tone, halo=False, box=(0, 1080)):
    """Caption pages of one scene: small bold sans, upcoming words muted, the key word in italic serif (a: pen stroke under it).
    halo: the line sits on the bright wall above his head, so a soft dark band goes behind it and the muted words are lifted."""
    cp = S["caption"]
    ink, muted, key = (C["lightInk"], C["lightMuted"], C["key"]) if tone == "light" else (C["darkInk"], C["darkMuted"], C["keyOnDark"])
    css = Template("""
.${o}cp{position:absolute;left:${bl}px;top:${top}px;width:${bw}px;height:${hh}px;display:flex;justify-content:center;align-items:center;opacity:0}
.${o}cl{display:inline-block;white-space:nowrap;padding:0 0.12em;font-family:"${sans}",sans-serif;font-weight:${wt};letter-spacing:${tr};line-height:1.15;color:${muted};text-shadow:${shadow}}
.${o}cl .w{display:inline-block;margin:0 0.13em}
.${o}cl .k{position:relative;font-family:"${serif}",serif;font-style:italic;font-weight:${kw};font-size:${ks}em;letter-spacing:0;line-height:1;-webkit-text-stroke:${kst} currentColor}
.${o}cl .k i{position:absolute;left:0;right:0;bottom:-0.1em;height:0.2em;background:currentColor;-webkit-mask:${pen} center / 100% 100% no-repeat;mask:${pen} center / 100% 100% no-repeat;transform-origin:0 50%;transform:scaleX(0)}
""").substitute(o=oid, bl=box[0], bw=box[1] - box[0], top=y - ST.CAP_HALF, hh=2 * ST.CAP_HALF, sans=F["sans"], serif=F["serif"], wt=cp["weight"], tr=cp["tracking"], muted=muted,
                shadow="none" if tone == "light" else cp["shadowDark"], kw=cp["keyWeight"], ks=cp["keyScale"], kst=cp["keyStroke"], pen=ST.PEN_STROKE)
    if halo:
        r, g_, b_ = (int(C["dark"][i:i + 2], 16) for i in (1, 3, 5))
        css += (f".{oid}cl{{background:rgba({r},{g_},{b_},0.78);border-radius:999px;padding:0.2em 0.62em 0.26em;"
                f"color:rgba(255,255,255,0.6);text-shadow:none;box-shadow:0 6px 24px rgba(0,0,0,0.25)}}\n")
    body, js = "", ""
    for j, p in enumerate(pages):
        est = sum(len(w["text"]) * (cp["keyScale"] * 0.44 if w["id"] == p["key"] else 0.57) + 0.26 for w in p["words"]) * cp["size"]
        size = int(min(cp["size"], cp["size"] * min(880, box[1] - box[0] - 70) / est))
        pid = f"{oid}c{j}"
        spans = ""
        for i, w in enumerate(p["words"]):
            wid = f"{pid}w{i}"
            if w["id"] == p["key"]:
                spans += f'<span class="w k" id="{wid}">{esc(w["text"])}' + (f'<i id="{wid}s"></i>' if S["motif"] == "stroke" else "") + "</span>"
            else:
                spans += f'<span class="w" id="{wid}">{esc(w["text"])}</span>'
        body += f'<div class="{oid}cp" id="{pid}"><span class="{oid}cl" data-safe id="{pid}t" style="font-size:{size}px">{spans}</span></div>\n'
        a, b = max(0.0, p["start"] - t0), p["end"] - t0
        js += f'tl.set("#{pid}", {{opacity:1}}, {a:.3f}); tl.set("#{pid}", {{opacity:0}}, {b:.3f});\n'
        for i, w in enumerate(p["words"]):
            wt = max(a, w["t0"] - t0)
            if w["id"] == p["key"]:
                if S["motif"] == "stroke":
                    js += f'tl.to("#{pid}w{i}", {{color:"{key}", duration:0.08}}, {wt:.3f}); tl.to("#{pid}w{i}s", {{scaleX:1, duration:0.2, ease:"power2.out"}}, {wt + 0.04:.3f});\n'
                else:      # style b: the key word warms from white to rust as it is said
                    js += f'tl.to("#{pid}w{i}", {{color:"{ink}", duration:0.05}}, {wt:.3f}); tl.to("#{pid}w{i}", {{color:"{key}", duration:0.3, ease:"power1.out"}}, {wt + 0.05:.3f});\n'
            else:
                js += f'tl.to("#{pid}w{i}", {{color:"{ink}", duration:0.08}}, {wt:.3f});\n'
    return css, body, js


# ------------------------------------------------------------------ scene graphics
def card_part(oid, kind, labels, dur):
    """Border, glow and label tag of the demo card (the demo itself is in the plate). labels = [(text, from, to)] in overlay seconds."""
    x, y, w, h = ST.GEO[kind]["card"]
    lb = S["label"]
    css = Template("""
#${o}g{position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;box-shadow:${glow};opacity:0}
#${o}b{position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;border:${bw}px solid ${bc};opacity:0}
.${o}lw{position:absolute;left:0;top:${ly}px;width:1080px;height:64px;display:flex;justify-content:center;align-items:center;opacity:0}
.${o}l{display:flex;align-items:center;gap:16px;white-space:nowrap;font-family:"${lf}",sans-serif;font-size:${ls}px;font-weight:${lw};letter-spacing:${lt};text-transform:uppercase;line-height:1;
  color:${li};background:${lbg};padding:${lp};border-radius:${lr}px;box-shadow:0 6px 18px rgba(0,0,0,0.22)}
.${o}l b{display:block;width:16px;height:16px;border-radius:50%;background:#FFD9C4;box-shadow:0 0 0 5px rgba(255,255,255,0.22), 0 0 16px 4px rgba(255,190,150,0.9)}
#${o}e{position:absolute;left:${ex}px;top:${ey}px;width:26px;height:26px;border-radius:50%;background:#F47C4A;box-shadow:0 0 0 7px ${dark}, 0 0 0 9px rgba(191,227,224,0.55), 0 0 26px 10px rgba(240,101,46,0.85);opacity:0}
""").substitute(o=oid, x=x, y=y, w=w, h=h, r=S["radius"]["card"], glow=glow_shadow(), bw=S["border"], bc=C["cardBorder"], ly=y + h - 32, lf=F["label"], ls=lb["size"], lw=lb["weight"],
                lt=lb["tracking"], li=C["labelInk"], lbg=C["labelBg"], lp=lb["pad"], lr=S["radius"]["label"], ex=x + w - 13, ey=y - 13, dark=C["dark"])
    body = f'<div id="{oid}g"></div><div id="{oid}b"></div>'
    js = (f'tl.fromTo("#{oid}b", {{opacity:0}}, {{opacity:1, duration:0.3, ease:"power2.out"}}, {ST.MIN_ENTER});\n'
          f'tl.fromTo("#{oid}g", {{opacity:0}}, {{opacity:1, duration:0.4, ease:"power1.inOut"}}, {ST.MIN_ENTER + 0.12});\n')
    if S["motif"] == "ember":
        body += f'<div id="{oid}e"></div>'
        n = max(0, int((dur - 1.2) / 1.0) - 1)
        js += (f'tl.fromTo("#{oid}e", {{opacity:0, scale:0.2}}, {{opacity:1, scale:1.7, duration:0.18, ease:"power2.out"}}, {ST.MIN_ENTER + 0.2});\n'
               f'tl.to("#{oid}e", {{scale:1, duration:0.35, ease:"power2.inOut"}}, {ST.MIN_ENTER + 0.38});\n')
        if n:
            js += f'tl.to("#{oid}e", {{scale:1.22, duration:1.0, ease:"sine.inOut", yoyo:true, repeat:{n if n % 2 else n - 1 or 1}}}, {ST.MIN_ENTER + 0.8});\n'
    for j, (text, a, b) in enumerate(labels):
        dot = "<b></b>" if S["motif"] == "ember" else ""
        body += f'<div class="{oid}lw" id="{oid}l{j}"><div class="{oid}l" data-safe id="{oid}l{j}t">{dot}<span>{esc(text)}</span></div></div>'
        js += f'tl.fromTo("#{oid}l{j}", {{y:26, opacity:0}}, {{y:0, opacity:1, duration:0.3, ease:"power3.out"}}, {a:.2f});\n'
        if j + 1 < len(labels):
            js += f'tl.to("#{oid}l{j}", {{opacity:0, duration:0.12}}, {b - 0.14:.2f});\n'
    return css, body, js


def chip_part(oid, kind, pop, at, dur):
    """Number pop over the demo card: the card dims, the chip pops, the number counts up, then holds."""
    num, unit, label = pop
    x, y, w, h = ST.GEO[kind]["card"]
    nb = S["number"]
    k = min(1.0, (w - 80) / 620)          # the chip is drawn for the big card and scaled down with the card
    end = min(dur - 0.25, at + 0.75 + max(ST.NUMBER_HOLD, 1.5))
    css = Template("""
#${o}d{position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;background:rgba(8,8,10,0.62);opacity:0}
#${o}n{position:absolute;left:0;top:${y}px;width:1080px;height:${h}px;display:flex;justify-content:center;align-items:center;opacity:0}
#${o}n .chip{background:${bg};border-radius:${cr}px;border:${bw}px solid ${cb};padding:${pad};text-align:center;white-space:nowrap;
  box-shadow:0 0 ${gs}px ${glow}, 0 30px 80px rgba(0,0,0,0.6);transform:scale(${k})}
#${o}n .row{display:inline-block;line-height:1}
#${o}n .num{font-family:"${nf}",sans-serif;font-size:${ns}px;font-weight:${nw};font-stretch:${st};line-height:1;color:${ni};letter-spacing:-0.03em}
#${o}n .unit{font-family:"${nf}",sans-serif;font-size:${us}px;font-weight:${nw};font-stretch:${st};margin-left:22px;color:${ui};letter-spacing:-0.02em}
#${o}n .lab{display:block;position:relative;margin-top:${lm}px;font-family:"${lf}",sans-serif;font-size:${lsz}px;font-weight:${lw};letter-spacing:${ltr};text-transform:${lc};color:${lcol}}
#${o}n .pen{display:block;margin:6px auto 0;width:86%;height:16px;background:${brand};-webkit-mask:${pen} center / 100% 100% no-repeat;mask:${pen} center / 100% 100% no-repeat;transform-origin:0 50%;transform:scaleX(0)}
""").substitute(o=oid, x=x, y=y, w=w, h=h, r=S["radius"]["card"], bg=C["chipBg"], cr=S["radius"]["chip"], bw=S["border"], cb=C["chipBorder"],
                pad="30px 80px 44px" if STYLE == "a" else "34px 76px 46px", gs=round(S["glow"]["size"] * 1.2), glow=rgba(C["glow"], min(1, S["glow"]["strength"] * 0.9)), k=f"{k:.3f}",
                nf=F["number"], ns=nb["size"], nw=nb["weight"], st=nb["stretch"], ni=C["numberInk"], us=nb["unit"], ui=C["chipInk"], lm=14 if STYLE == "a" else 16,
                lf=F["sans"] if STYLE == "a" else F["label"], lsz=nb["label"], lw=nb["labelWeight"], ltr=nb["labelTrack"], lc=nb["labelCase"], lcol=C["chipLabel"], brand=C["brand"], pen=ST.PEN_STROKE)
    pen = '<span class="pen" id="%sp"></span>' % oid if S["motif"] == "stroke" else ""
    body = (f'<div id="{oid}d"></div><div id="{oid}n"><div class="chip" id="{oid}c"><span class="row" data-safe id="{oid}r"><span class="num" id="{oid}v">{num}</span>'
            f'<span class="unit">{esc(unit)}</span></span>{pen}<span class="lab" data-safe id="{oid}lb">{esc(label)}</span></div></div>')
    js = (f'tl.fromTo("#{oid}d", {{opacity:0}}, {{opacity:1, duration:0.2}}, {at:.2f});\n'
          f'tl.set("#{oid}n", {{opacity:1}}, {at + 0.05:.2f});\n'
          f'tl.fromTo("#{oid}c", {{scale:{0.8 * k:.3f}, opacity:0}}, {{scale:{k:.3f}, opacity:1, duration:0.33, ease:"back.out(2.2)"}}, {at + 0.05:.2f});\n'
          f'tl.fromTo("#{oid}lb", {{opacity:0}}, {{opacity:1, duration:0.2}}, {at + 0.55:.2f});\n')
    if num > 1:
        js += (f'var cnt{oid} = {{v:0}}; tl.to(cnt{oid}, {{v:{num}, duration:0.4, ease:"power2.out", onUpdate:function(){{ document.getElementById("{oid}v").textContent = Math.round(cnt{oid}.v); }}}}, {at + 0.1:.2f});\n')
    if S["motif"] == "stroke":
        js += f'tl.to("#{oid}p", {{scaleX:1, duration:0.2, ease:"power2.out"}}, {at + 0.5:.2f});\n'
    js += (f'tl.to("#{oid}n", {{opacity:0, duration:0.2}}, {end:.2f}); tl.to("#{oid}d", {{opacity:0, duration:0.25}}, {end:.2f});\n')
    return css, body, js, end


def title_part(oid, l1, l2, dur):
    t = S["title"]
    s1 = int(min(t["size"], 900 / (0.56 * len(l1) * (1.1 if STYLE == "b" else 1))))
    s2 = int(min(t["l2size"], 780 / (0.43 * len(l2))))
    top = ST.GEO["hook"]["title_top"]
    row = ST.GEO["hook"].get("title_row", False)     # 2026-11-21, Ollie: the two title lines side by side, so the walkthrough box gets the top of the screen
    if row:
        s1, s2 = min(s1, 74), min(s2, 80)
        w1 = 0.56 * len(l1) * s1 * (1.1 if STYLE == "b" else 1); w2 = 0.43 * len(l2) * s2
        f = min(1.0, (940 - 110) / max(1.0, w1 + w2))
        s1, s2 = int(s1 * f), int(s2 * f)
    flicks = S["motif"] == "stroke" and 0.43 * len(l2) * s2 + 80 < 700 and not row
    css = Template("""
#${o}t{position:absolute;left:0;top:${top}px;width:1080px;text-align:center}
#${o}t1{display:inline-block;font-family:"${tf}",sans-serif;font-size:${s1}px;font-weight:${tw};font-stretch:${st};letter-spacing:${tr};line-height:1.05;white-space:nowrap;color:${ink};opacity:0}
#${o}t2w{margin-top:${gap}px}
${rowcss}
#${o}t2b{display:inline-block;position:relative;background:${brand};border-radius:${br}px;padding:${pad};box-shadow:0 14px 34px ${bsh}}
#${o}t2{display:inline-block;font-family:"${serif}",serif;font-style:italic;font-weight:${w2};font-size:${s2}px;line-height:1.05;white-space:nowrap;color:${bink};opacity:0}
#${o}fl{position:absolute;right:-92px;top:22px;width:78px;height:78px;transform:rotate(52deg)}
#${o}fl path{fill:none;stroke:${brand};stroke-width:11;stroke-linecap:round}
.${o}m{position:absolute;border-radius:50%;background:${motif};opacity:0;box-shadow:0 0 14px 2px rgba(240,101,46,0.95), 0 0 40px 10px rgba(240,101,46,0.55)}
""").substitute(o=oid, rowcss=(f"#{oid}t{{display:flex;justify-content:center;align-items:center;gap:26px}} #{oid}t2w{{margin-top:0}}" if row else ""), top=top, tf=F["title"], s1=s1, tw=t["weight"], st=t["stretch"], tr=t["tracking"], ink=C["lightInk"] if tone_of("hook") == "light" else C["darkInk"], gap=t["gap"],
                brand=C["brand"], br=S["radius"]["box"], pad=t["l2pad"], bsh=rgba(C["brand"], 0.28), serif=F["serif"], w2=t["l2weight"], s2=s2, bink=C["brandInk"], motif=C["motif"])
    fl = (f'<svg id="{oid}fl" viewBox="0 0 100 100"><path id="{oid}f1" d="M22 58 L12 16" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
          f'<path id="{oid}f2" d="M46 68 L66 26" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path id="{oid}f3" d="M58 88 L94 72" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>') if flicks else ""
    body = (f'<div id="{oid}t"><div><span id="{oid}t1" data-safe>{esc(l1)}</span></div><div id="{oid}t2w"><span id="{oid}t2b">'
            f'<span id="{oid}t2" data-safe>{esc(l2)}</span>{fl}</span></div></div>')
    js = (f'tl.fromTo("#{oid}t1", {{y:-12, opacity:0}}, {{y:0, opacity:1, duration:0.27, ease:"power3.out"}}, 0.04);\n'
          f'tl.fromTo("#{oid}t2b", {{clipPath:"inset(-40px 100% -40px -20px)", rotation:0}}, {{clipPath:"inset(-40px -120px -40px -20px)", duration:0.33, ease:"power2.out"}}, 0.2);\n'
          f'tl.fromTo("#{oid}t2", {{opacity:0}}, {{opacity:1, duration:0.2}}, 0.32);\n'
          f'tl.to("#{oid}t2b", {{rotation:{t["tilt"]}, duration:0.4, ease:"back.out(3)"}}, 0.5);\n')
    if flicks:
        for j in (1, 2, 3):
            js += f'tl.to("#{oid}f{j}", {{attr:{{"stroke-dashoffset":0}}, duration:0.12, ease:"power1.out"}}, {0.78 + 0.07 * j:.2f});\n'
    if S["motif"] == "ember":
        for j, (mx, my, sz) in enumerate([(30, top + 14, 22), (1026, top + 86, 16)] if row else [(84, top + 150, 30), (930, top + 232, 18)]):
            body += f'<div class="{oid}m" id="{oid}m{j}" style="left:{mx}px;top:{my}px;width:{sz}px;height:{sz}px"></div>'
            n = max(1, int((dur - 1.4) / 1.0)); n = n if n % 2 else n + 1
            js += (f'tl.fromTo("#{oid}m{j}", {{opacity:0, scale:0.2}}, {{opacity:1, scale:1, duration:0.3, ease:"back.out(2.5)"}}, {0.6 + 0.15 * j:.2f});\n'
                   f'tl.to("#{oid}m{j}", {{scale:1.25, duration:1.0, ease:"sine.inOut", yoyo:true, repeat:{n}}}, {1.0 + 0.15 * j:.2f});\n')
    return css, body, js


def cta_part(oid, kw, top, dur, at=0.0, shrink=1.0, cx=540):
    ct = S["cta"]
    word = f"“{kw}”"
    wide = (0.84 if STYLE == "b" else 0.66) * (len(kw) + 1.1)       # measured: Archivo set wide is 0.81 em a letter, Bricolage 0.60
    size = int(min(ct["word"] * shrink, 760 / wide))       # 2026-11-22: centred and under 800 px wide, so it clears Instagram's button column (x > 945)
    lead = int(ct["lead"] * min(1.0, size / 200))
    g, st, sz = C["glow"], S["glow"]["strength"], S["glow"]["size"]
    glow = (f"0 0 {round(sz * 0.35)}px {rgba(g, min(1, st * 1.6))}, 0 0 {sz}px {rgba(g, min(1, st * 1.8))}, 0 0 {sz * 2}px {rgba(g, min(1, st * 1.2))}, 0 6px 20px rgba(0,0,0,0.55)")
    css = Template("""
#${o}k{position:absolute;left:${kx}px;top:${top}px;width:1080px;text-align:center}
#${o}k1{display:inline-block;font-family:"${serif}",serif;font-style:italic;font-weight:${lw};font-size:${lead}px;line-height:1;color:${link};text-shadow:0 4px 24px rgba(0,0,0,0.7);opacity:0}
#${o}k2w{position:relative;display:inline-block;margin-top:56px}
#${o}k2{display:inline-block;white-space:nowrap;font-family:"${nf}",sans-serif;font-weight:${ww};font-stretch:${st};font-size:${size}px;line-height:1.02;letter-spacing:-0.02em;color:${wink};text-shadow:${glow};opacity:0}
#${o}kg{position:absolute;left:0;right:0;top:0;white-space:nowrap;font-family:"${nf}",sans-serif;font-weight:${ww};font-stretch:${st};font-size:${size}px;line-height:1.02;letter-spacing:-0.02em;color:transparent;text-shadow:0 0 ${g2}px ${gc};opacity:0}
#${o}kp{position:absolute;left:10%;right:10%;bottom:-18px;height:26px;background:${stroke};-webkit-mask:${pen} center / 100% 100% no-repeat;mask:${pen} center / 100% 100% no-repeat;transform-origin:0 50%;transform:scaleX(0)}
""").substitute(o=oid, kx=cx - 540, top=top, serif=F["serif"], lw=ct["leadWeight"], lead=lead, link=C["ctaLead"], nf=F["number"], ww=ct["wordWeight"], st=ct["stretch"], size=size, wink=C["ctaWord"],
                glow=glow, g2=round(sz * 0.8), gc=rgba(g, 0.9), stroke=C["ctaStroke"], pen=ST.PEN_STROKE)
    pen = f'<span id="{oid}kp"></span>' if S["motif"] == "stroke" else ""
    body = (f'<div id="{oid}k"><div><span id="{oid}k1" data-safe>comment</span></div><div><span id="{oid}k2w"><span id="{oid}kg" aria-hidden="true">{word}</span>'
            f'<span id="{oid}k2" data-safe>{word}</span>{pen}</span></div></div>')
    t0 = max(ST.MIN_ENTER, at)
    n = max(1, int((dur - t0 - 1.2) / 0.5)); n = n if n % 2 else n + 1
    js = (f'tl.fromTo("#{oid}k1", {{y:-10, opacity:0}}, {{y:0, opacity:1, duration:0.3, ease:"power3.out"}}, {t0:.2f});\n'
          f'tl.fromTo("#{oid}k2", {{scale:0.94, opacity:0}}, {{scale:1, opacity:1, duration:0.4, ease:"power3.out"}}, {t0 + 0.18:.2f});\n'
          f'tl.fromTo("#{oid}kg", {{opacity:0}}, {{opacity:0.9, duration:0.5, ease:"sine.inOut", yoyo:true, repeat:{n}}}, {t0 + 0.7:.2f});\n')
    if pen:
        js += f'tl.to("#{oid}kp", {{scaleX:1, duration:0.25, ease:"power2.out"}}, {t0 + 0.55:.2f});\n'
    # blockH: the pen stroke (style a) needs room under the word
    return css, body, js, {"wordSize": size, "leadSize": lead, "blockH": round(lead * 1.32 + 56 + size * 1.2 + (30 if S["motif"] == "stroke" else 4)), "wordBox": (cx - size * wide / 2, 0, cx + size * wide / 2, lead * 1.32 + 56 + size * 1.2)}


def transition_html(oid, n):
    """2.0 s scene change accent: a brand line runs round the edge of the frame, flares on the cut and runs off again.
    It lives outside the text safe frame, so it can never sit on a caption, a title or the face."""
    w = 6 if STYLE == "a" else 5
    col = C["frameLine"]
    d = "M540 24 H1012 A44 44 0 0 1 1056 68 V1852 A44 44 0 0 1 1012 1896 H68 A44 44 0 0 1 24 1852 V68 A44 44 0 0 1 68 24 Z"
    if n % 2 == 0:      # every other change runs the other way round
        d = "M540 24 H68 A44 44 0 0 0 24 68 V1852 A44 44 0 0 0 68 1896 H1012 A44 44 0 0 0 1056 1852 V68 A44 44 0 0 0 1012 24 Z"
    css = (f'#{oid}s{{position:absolute;left:0;top:0;width:1080px;height:1920px}}#{oid}a,#{oid}b{{fill:none;stroke:{col};stroke-linecap:round}}'
           f'#{oid}a{{stroke-width:{w}}}#{oid}b{{stroke-width:{w * 4};opacity:0;filter:blur(14px)}}')
    body = (f'<svg id="{oid}s" viewBox="0 0 1080 1920"><path id="{oid}b" d="{d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
            f'<path id="{oid}a" d="{d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>')
    js = (f'tl.fromTo(["#{oid}a", "#{oid}b"], {{attr:{{"stroke-dashoffset":1}}}}, {{attr:{{"stroke-dashoffset":0}}, duration:1.0, ease:"power2.in"}}, 0);\n'
          f'tl.fromTo("#{oid}b", {{opacity:0}}, {{opacity:0.85, duration:0.18, ease:"power2.out"}}, 0.86);\n'
          f'tl.to("#{oid}b", {{opacity:0.25, duration:0.5, ease:"power2.out"}}, 1.06);\n'
          f'tl.to(["#{oid}a", "#{oid}b"], {{attr:{{"stroke-dashoffset":-1}}, duration:0.96, ease:"power2.out"}}, 1.02);\n')
    return frag(oid, "scene change accent: brand line round the frame edge", 2.0, css, body, js)


def frag(oid, purpose, dur, css, body, js):
    return (f"<!--\nid: {oid}\nreel: {N}\nstyle: {STYLE}\npurpose: {purpose}\nduration: {dur:.2f} s\n-->\n{ST.font_tags(F, css, body + js)}\n<style>{css}</style>\n{body}\n"
            f"<script>\n(function(){{\n{js}\n}})();\n</script>\n")


# ------------------------------------------------------------------ b-roll, punch-ins
def broll_layer(words):
    """Cutaways from work/<NN>/broll.json (modes/broll.py placements, take seconds), in output time. Ollie's rules, enforced
    here whatever the planner chose: only on full face caption scenes (never the hook, a demo or the CTA), never in the first
    1.5 s, each 1.5 to 3 s, at most 30 % of the runtime, at least 1 s apart, never while a number is said or on screen."""
    f = WD / "broll.json"
    if NO_BROLL or not f.exists():
        return []
    try:
        plan = json.loads(f.read_text())
    except Exception as e:  # noqa: BLE001
        print(f"  b-roll: {f.name} unreadable ({e}); none used")
        return []
    out_dir = PDIR / "cache/broll"; out_dir.mkdir(parents=True, exist_ok=True)
    items, covered, last_end = [], 0.0, -1e9
    for p in sorted(plan.get("placements", []), key=lambda q: q["start"]):
        seg = next(((s, o0, si) for s, o0, _o1, si, _b in PLACED if s["in"] <= p["start"] < s["out"]), None)
        if not seg or KINDS[seg[2]] != "caption":
            print(f"  b-roll {p.get('id')}: not on a face caption scene, skipped")
            continue
        s, o0, si = seg
        a = SL.r2(o0 + p["start"] - s["in"])
        b = SL.r2(min(o0 + min(p["end"], s["out"]) - s["in"], a + 3.0, SPAN[si][1] - 0.05))
        why = ("under 1.5 s" if b - a < 1.5 else "in the first 1.5 s" if a < 1.5 else "under 1 s after the last cutaway" if a - last_end < 1.0
               else "over 30 % of the runtime" if covered + (b - a) > 0.30 * RUNTIME
               else "a number is said there" if SL.spoken_numbers([w for w in words if a - 0.2 <= w["t0"] < b]) or any(re.search(r"\d", (w["text"] or "") + " " + (w.get("said") or "")) for w in words if a - 0.2 <= w["t0"] < b)
               else "")
        if why:
            print(f"  b-roll {p.get('id')}: {why}, skipped")
            continue
        c = p.get("crop") or {"x": 0, "y": 0, "w": 1, "h": 1}
        dst = out_dir / f"reel{N}_{p['id']}.mp4"
        try:      # sh() raises SystemExit on failure: one bad cutaway must not stop the build
            sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{p.get('in', 0):.3f}", "-t", f"{b - a + 0.2:.3f}", "-i", p["file"], "-an",
                "-vf", f"crop=iw*{c['w']}:ih*{c['h']}:iw*{c['x']}:ih*{c['y']},scale={ST.W}:{ST.H}:force_original_aspect_ratio=increase:flags=lanczos,crop={ST.W}:{ST.H},fps={FPS},{look_filter()},format=yuv420p",
                "-c:v", "libx264", "-preset", "fast", "-crf", "18", dst])
        except SystemExit:
            dst.unlink(missing_ok=True)
        if not dst.exists():
            print(f"  b-roll {p['id']}: cut failed, skipped")
            continue
        covered += b - a; last_end = b
        items.append({"id": f"b_{p['id']}", "anchor": None, "start": a, "end": b, "layout": "fullscreen", "fit": "cover", "keepArollAudio": True,
                      "status": "accepted", "query": p.get("query", ""), "reason": f"cutaway: {p.get('line', '')[:80]}",
                      "asset": {"kind": "video", "provider": "pexels" if p.get("source") == "pexels" else "user", "path": f"cache/broll/{dst.name}",
                                "in": 0, "durationSec": SL.r2(b - a + 0.2), "width": ST.W, "height": ST.H,
                                "license": p.get("license", "") or "", "attribution": p.get("credit", "") or ""}})
    print(f"  b-roll: {len(items)} cutaways, {covered:.1f} s of {RUNTIME} s ({covered / max(RUNTIME, 1):.0%})")
    return items


def push_zooms():
    """The slow push on every full face scene (5 %), as before."""
    return [{"id": f"z_{si + 1}", "anchor": None, "start": SL.r2(SPAN[si][0] + 0.1), "end": SL.r2((RUNTIME if si == len(KINDS) - 1 else SPAN[si][1]) - 0.05), "scale": 1.05, "focusX": 0.5,
             "focusY": round((ST.face_zone(k, ROWS[si])[1] + ST.face_zone(k, ROWS[si])[3]) / 2 / ST.H, 3), "ease": "push", "reason": "slow push on a full face scene"}
            for si, k in enumerate(KINDS) if k in ("caption", "cta")]


def plan_punches(pages, placed_at, masks, broll, pushes, blocked=()):
    """Subtle punch-ins: about 1.08x on an emphasis word (the caption key words, from style_copy KEYS and the headline <em>s;
    a long word when a stretch has none), roughly every 6 to 10 s, only in full face caption scenes, centred on the face,
    never during a scene change accent, a cutaway or the first 1.5 s. A punch that would push the face into the caption line
    or put the line on skin is not used. The editor's "smooth" zoom eases in over 0.25 s and out over 0.22 s."""
    if not PUNCH:
        return []
    push_at = CT.zoom_fn(pushes)
    trans = [(SPAN[si][1] - 1.0, SPAN[si][1] + 1.0) for si in range(len(KINDS) - 1)]
    cands = []
    for p in pages:
        si = p["scene"]
        if KINDS[si] != "caption" or si not in placed_at:
            continue
        for w in p["words"]:
            if w["id"] == p["key"]:
                cands.append((w["t0"], 0, si, w["text"]))
            elif len(SL.norm(w["text"])) >= 6:
                cands.append((w["t0"], 1, si, w["text"]))
    def make(t, si, word):
        a = round(t - 0.12, 2)
        b = round(min(t + 1.4, SPAN[si][1] - 0.4), 2)
        if b - a < 0.8 or a < max(1.5, SPAN[si][0] + 0.3):
            return None
        if any(a < y and b + 0.25 > x for x, y in trans) or any(a < br["end"] + 0.2 and b + 0.25 > br["start"] - 0.2 for br in broll):
            return None
        if any(a < y + 0.5 and b + 0.5 > x for x, y in blocked):      # a camera accent owns that moment (zoom_punch: instead of a punch-in)
            return None
        fz = ST.face_zone("caption", ROWS[si])
        fy = (fz[1] + fz[3]) / 2
        scale = round(push_at(b)[0] + PUNCH_SCALE, 3)
        sf = (540 + (fz[0] - 540) * scale, fy + (fz[1] - fy) * scale, 540 + (fz[2] - 540) * scale, fy + (fz[3] - fy) * scale)
        y = placed_at[si]
        hw = max([page_width(q) for q in pages if q["scene"] == si] or [500]) / 2
        box = (540 - hw, y - ST.CAP_HALF, 540 + hw, y + ST.CAP_HALF)
        if L_hit(box, sf, 2):
            return None
        inv = (540 + (box[0] - 540) / scale, fy + (box[1] - fy) / scale, 540 + (box[2] - 540) / scale, fy + (box[3] - fy) / scale)
        avg, _pk, ht = SL.skin_share(masks[si], inv)
        if avg > ST.SKIN_LIMIT * 0.8 or ht > ST.SKIN_TIME * 0.8:
            return None
        return {"id": f"p_{len(out) + 1}", "anchor": None, "start": a, "end": b, "scale": scale, "focusX": 0.5, "focusY": round(fy / ST.H, 3), "ease": "smooth",
                "reason": f"punch-in on '{word}' (scene {si + 1})"}
    out, last = [], -1e9
    while True:
        ok = [(c, z) for c in sorted(cands) if c[0] >= last + 6.0 for z in [make(c[0], c[2], c[3])] if z]
        if not ok:
            break
        win = [cz for cz in ok if cz[0][0] <= max(last, ok[0][0][0] - 4.0) + 10.0]
        (c, z) = min(win, key=lambda cz: (cz[0][1], cz[0][0])) if win else ok[0]
        out.append(z); last = c[0]
    return out


def camera_accents(pages, placed_at, masks, broll, pushes):
    """Camera accents (anims/camera zoom_punch, shake_emphasis) from the "camera" list of work/<NN>/anims.json (anims/plan.py
    places them on emphasis words). Each one is an overlay (built later by anim_layer) plus the EDL zooms its template's
    zooms(ctx) returns. Checked here like a punch-in: only a full face caption scene, never in the first 1.5 s, inside a scene
    change accent (cut +/- 1 s) or a cutaway, not within 2 s of another accent, and the zoomed face may not reach the caption
    line nor put the line on skin. The scale rides on top of the slow push running then (the renderer shows the larger scale
    of overlapping zooms), so the accent always reads. A "push" zoom that ends mid scene becomes "smooth" (zoomAt drops a push
    straight back to 1 at its end, a visible jump; smooth eases out), and a "snap" shake gets a smooth twin under it so the
    jolt eases out instead of jumping back. Fail safe: any problem drops that accent (logged) and the reel builds without it.
    Returns [{"entry", "zooms", "tmpl"}]; the zoom ids start p_cam so qc_style checks text against the zoomed face too."""
    f = WD / "anims.json"
    if not CAMERA_ON or not f.exists():
        return []
    try:
        d = json.loads(f.read_text())
        ents = d.get("camera", []) if isinstance(d, dict) else []
        backup = d.get("cameraBackup", []) if isinstance(d, dict) else []
        if not ents:
            return []
        anim_starts = [float(a["t0"]) for a in d.get("anims", []) if isinstance(a, dict) and "t0" in a]
        sys.path.insert(0, str(HERE / "anims"))
        import registry as AR
        from types import SimpleNamespace
        found = AR.discover()[0]
    except Exception as e:  # noqa: BLE001
        print(f"  camera accents: none used ({type(e).__name__}: {e})")
        return []
    push_at = CT.zoom_fn(pushes)
    # each scene change's visible transition: half the planned template's length either side of the cut (the rotation builds it
    # at the middle of its META dur), 1 s either side when it is not known (the classic accent is 2 s)
    half = {}
    if TX_MODE == "plan":
        for tr_ in (d.get("transitions") or []):
            m_ = found.get(tr_.get("id")) if isinstance(tr_, dict) else None
            if m_ and m_.meta.get("transition"):
                half[int(tr_["after_scene"])] = max(sum(m_.meta["dur"]) / 4, 0.5)
    trans = [(SPAN[si][1] - half.get(si + 1, 1.0), SPAN[si][1] + half.get(si + 1, 1.0)) for si in range(len(KINDS) - 1)]
    out, want = [], len(ents)
    todo = sorted((x for x in ents if isinstance(x, dict)), key=lambda x: float(x.get("t0") or 0)) + [x for x in backup if isinstance(x, dict)]
    for k, e in enumerate(todo, 1):
        if len(out) >= want:
            break
        try:
            if k > len(ents):      # a backup from the planner, tried only in place of a planned one that failed: the planner's spacing rules again
                tb = float(e["t0"])
                if any(abs(o["entry"]["t0"] - tb) < 6.0 for o in out):
                    raise AR.AnimError("within 6 s of another camera accent")
                st_ = sorted(anim_starts + [o["entry"]["t0"] for o in out] + [tb])
                gaps_ = sorted(round(y - x, 2) for x, y in zip(st_, st_[1:]))
                if gaps_ and (gaps_[len(gaps_) // 2] if len(gaps_) % 2 else (gaps_[len(gaps_) // 2 - 1] + gaps_[len(gaps_) // 2]) / 2) < 2.02:
                    raise AR.AnimError("the median gap between anim starts would drop under 2 s")
                print(f"  camera accent: trying the planner's backup {e.get('id')} at {tb:.2f} s")
            t = found.get(e.get("id"))
            if not t or not t.meta.get("camera"):
                raise AR.AnimError(f"{e.get('id')!r} is not a camera accent template")
            zfn = getattr(AR._load(t.path), "zooms", None)
            if not callable(zfn):
                raise AR.AnimError(f"{e['id']} has no zooms(ctx)")
            t0 = float(e["t0"])
            lo, hi = t.meta["dur"]
            dur = min(hi, max(lo, float(e.get("dur") or lo)))
            si = next((s for s in range(len(KINDS)) if SPAN[s][0] <= t0 < (RUNTIME if s == len(KINDS) - 1 else SPAN[s][1])), None)
            if si is None or KINDS[si] != "caption" or si not in placed_at:
                raise AR.AnimError(f"t0 {t0:.2f} s is not in a full face caption scene")
            a, b = t0, t0 + dur
            if a < 1.5 or b > SPAN[si][1] - 0.4:
                raise AR.AnimError(f"{a:.2f} to {b:.2f} s is too near the start of the reel or the end of scene {si + 1}")
            if any(a < y and b + 0.25 > x for x, y in trans):
                raise AR.AnimError("it would run into a scene change accent")
            if any(a < br["end"] + 0.2 and b + 0.25 > br["start"] - 0.2 for br in broll):
                raise AR.AnimError("it would run over a cutaway")
            if any(a < o["entry"]["t0"] + o["entry"]["dur"] + 2.0 and b + 2.0 > o["entry"]["t0"] for o in out):
                raise AR.AnimError("within 2 s of another camera accent")
            params = AR.coerce(t.meta, e.get("params") or {})
            ctx = SimpleNamespace(oid=f"an{N}_c{k:02d}", t0=t0, dur=round(dur, 3), params=params, style=STYLE, kind=KINDS[si], region="full",
                                  face=ST.zones(KINDS[si], ROWS[si]).get("face"), reel=N)
            zs = [dict(z) for z in (zfn(ctx) or [])]
            if not zs:
                raise AR.AnimError("zooms(ctx) returned nothing")
            fz = ST.face_zone("caption", ROWS[si])
            y = placed_at[si]
            hw = max([page_width(q) for q in pages if q["scene"] == si] or [500]) / 2
            box = (540 - hw, y - ST.CAP_HALF, 540 + hw, y + ST.CAP_HALF)
            def fit(shrink):
                """The accent's zooms at shrink x its template scale (on top of the push), or the reason it does not fit."""
                got = []
                for j, z in enumerate(zs, 1):
                    zs0, ze = float(z["start"]), float(z["end"])
                    if not (SPAN[si][0] <= zs0 < ze <= SPAN[si][1]):
                        raise AR.AnimError(f"zoom {zs0:.2f} to {ze:.2f} s leaves scene {si + 1}")
                    scale = round(min(2.5, push_at(ze)[0] + max(0.0, float(z["scale"]) - 1.0) * shrink), 3)
                    fy = float(z.get("focusY", 0.4)) * ST.H
                    sf = (540 + (fz[0] - 540) * scale, fy + (fz[1] - fy) * scale, 540 + (fz[2] - 540) * scale, fy + (fz[3] - fy) * scale)
                    if L_hit(box, sf, 2):
                        return f"at {scale}x the face would reach the caption line"
                    inv = (540 + (box[0] - 540) / scale, fy + (box[1] - fy) / scale, 540 + (box[2] - 540) / scale, fy + (box[3] - fy) / scale)
                    avg, _pk, ht = SL.skin_share(masks[si], inv)
                    if avg > ST.SKIN_LIMIT * 0.8 or ht > ST.SKIN_TIME * 0.8:
                        return f"at {scale}x the caption line would sit on skin"
                    ease = z.get("ease", "smooth")
                    if ease == "push" and ze < SPAN[si][1] - 0.3:
                        ease = "smooth"
                    zz = {"id": f"p_cam{k}_{j}", "anchor": None, "start": SL.r2(zs0), "end": SL.r2(ze), "scale": scale, "focusX": float(z.get("focusX", 0.5)),
                          "focusY": round(float(z.get("focusY", 0.4)), 3), "ease": ease,
                          "reason": f"camera accent {e['id']}: {z.get('reason') or ''} ({e.get('why', '')})".strip() + (f", scale x{shrink}" if shrink != 1 else "")}
                    if z.get("shake"):
                        zz["shake"] = True
                    if ease == "snap":      # a smooth twin first: equal scale, so the snap (later in the list) wins while it runs, then the twin eases out
                        got.append({**{k_: v for k_, v in zz.items() if k_ != "shake"}, "id": f"p_cam{k}_{j}r", "ease": "smooth", "reason": zz["reason"] + " (ease out)"})
                    got.append(zz)
                return got
            for shrink in (1.0, 0.75, 0.55):      # a gentler move when the full one would put the caption line on skin or the face
                got = fit(shrink)
                if not isinstance(got, str):
                    break
            if isinstance(got, str):
                raise AR.AnimError(got + " (even at 0.55 of its scale)")
            out.append({"entry": {**e, "t0": SL.r2(t0), "dur": SL.r2(dur), "region": "full", "params": e.get("params") or {}}, "zooms": got, "tmpl": e["id"]})
            print(f"  camera accent {e['id']} at {t0:.2f} s (scene {si + 1}): " + ", ".join(f"{z['id']} {z['ease']} {z['scale']}x {z['start']:.2f} to {z['end']:.2f} s" for z in got))
        except Exception as ex:  # noqa: BLE001  one broken accent never stops the build
            print(f"  camera accent {e.get('id')} at {e.get('t0')} SKIPPED: {type(ex).__name__}: {ex}")
    return out


def anim_layer(add, plan, cam=()):
    """Animations from work/<NN>/anims.json (anims/CONTRACT.md): a list of {id, t0, dur, params, region}, t0 in output seconds.
    Each entry goes through anims/registry.py and becomes one overlay (an<NN>_<k>) by the same add()/frag() path as the scene
    graphics. Off with TUNE[N]["anims"] = False or REEL_ANIMS=0. Fail safe: a broken entry (unknown id, bad params, no such
    region in that scene, a render error) is skipped and logged and the reel builds as it would without it. An anim that runs
    past its scene change is trimmed to the scene (the regions change with the scene); one that is then under its minimum is skipped.
    Returns what was placed, for style.json (qc_style.py checks every anim against its region)."""
    f = WD / "anims.json"
    if TN.get("anims", True) is False or _ENV.get("REEL_ANIMS", "1") == "0":
        print("  anims: switched off" + (f" ({f.name} not used)" if f.exists() else ""))
        return []
    if not f.exists():
        return []
    try:
        sys.path.insert(0, str(HERE / "anims"))
        import registry as AR
        entries = json.loads(f.read_text())
        if isinstance(entries, dict):
            entries = entries.get("anims", [])
        if not isinstance(entries, list):
            raise ValueError("anims.json must be a list of entries")
    except Exception as e:  # noqa: BLE001  fail safe: no anims, the reel builds as before
        print(f"  anims: none used, {f.name} or the registry could not be read ({type(e).__name__}: {e})")
        return []
    out, skipped = [], 0
    todo = [(f"an{N}_{k:02d}", e, None) for k, e in enumerate(entries, 1)]
    todo += [(f"an{N}_c{k:02d}", c["entry"], c) for k, c in enumerate(cam, 1)]      # camera accents: their zooms are already in the EDL
    for oid, e, cz in todo:
        try:
            t0 = float(e.get("t0"))
            si = next((s for s in range(len(KINDS)) if SPAN[s][0] <= t0 < (RUNTIME if s == len(KINDS) - 1 else SPAN[s][1])), None)
            if si is None:
                raise AR.AnimError(f"t0 {t0} is outside the reel (0..{RUNTIME})")
            scene_end = (RUNTIME if si == len(KINDS) - 1 else SPAN[si][1]) - 0.05
            want = float(e.get("dur") or 0) or None
            ent = dict(e)
            if want and t0 + want > scene_end:
                ent["dur"] = round(scene_end - t0, 3)
                tmpl = AR.discover()[0].get(e.get("id"))
                if tmpl and ent["dur"] < tmpl.meta["dur"][0]:
                    raise AR.AnimError(f"only {ent['dur']:.2f} s left in scene {si + 1}, the template needs {tmpl.meta['dur'][0]} s")
            sc = next((p for p in plan if p["scene"] == si + 1), {})
            got = AR.build(ent, STYLE, oid, KINDS[si], ROWS[si], sc.get("capY"), reel=N)
            if cz is None and got["meta"].get("camera"):
                raise AR.AnimError("a camera accent belongs in the anims.json camera list (its zooms are checked there)")
            if got["meta"].get("transition"):
                raise AR.AnimError("a transition goes at a scene change (anims.json transitions), never as an anim")
            dur = min(got["dur"], scene_end - t0)
            html = frag(oid, f"anim {e['id']} ({got['meta']['category']}) in scene {si + 1}, region {got['region']}", dur, got["css"], got["body"], got["js"])
            add(oid, t0, t0 + dur, html, f"anim {e['id']}: {e.get('why', '')}".strip().rstrip(":"))
            # sound: the template's one library sfx (None for silent text and shapes); an entry can only mute it ("sfx": null)
            sfx = got["meta"].get("sfx")
            if "sfx" in e and not e["sfx"]:
                sfx = None
            sa = got["meta"].get("sfx_at", 0)
            sfx_at = SL.r2(t0 + dur - 0.05) if sa == "end" else SL.r2(t0 + min(float(sa), dur))
            sfx_path = (AR.sfx_ids() or {}).get(sfx, "") if sfx else ""
            out.append({**({"camera": True, "zooms": [z["id"] for z in cz["zooms"]]} if cz else {}), "sfx": sfx, "sfxAt": sfx_at if sfx else None, "sfxPath": sfx_path or None, "oid": oid, "id": e["id"], "category": got["meta"]["category"], "scene": si + 1, "kind": KINDS[si], "region": got["region"],
                        "box": list(got["box"]), "start": SL.r2(t0), "end": SL.r2(t0 + dur), "text": got["meta"]["text"], "params": got["params"],
                        "source": got["meta"]["source"], "licence": got["meta"]["licence"], "notes": got["notes"]})
            print(f"  anim {oid} {e['id']}: scene {si + 1} {KINDS[si]}, region {got['region']}, {t0:.2f} to {t0 + dur:.2f} s"
                  + (f", sfx {sfx} at {sfx_at:.2f} s" if sfx else "") + (f" ({'; '.join(got['notes'])})" if got["notes"] else ""))
        except Exception as ex:  # noqa: BLE001  one broken entry never stops the build
            skipped += 1
            print(f"  anim {oid} SKIPPED: {e.get('id') if isinstance(e, dict) else e!r}: {type(ex).__name__}: {ex}")
    print(f"  anims: {len(out)} placed, {skipped} skipped, from {f.name}")
    return out


def L_hit(a, b, pad=0):
    return a[0] < b[2] - pad and b[0] < a[2] - pad and a[1] < b[3] - pad and b[1] < a[3] - pad


# ------------------------------------------------------------------ main
def main():
    print(f"reel {N}: style {STYLE} ({S['name']}), scenes {' '.join(KINDS)}")
    src = (HERE / "build_style.py").read_text()
    code = src[src.index("# " + "-" * 66 + " the still layers"):src.index("# " + "-" * 66 + " captions")]
    sig = hashlib.sha1(json.dumps([code, ST.STYLES[STYLE], ST.BACKDROP[STYLE], ST.GEO, CUTS["cuts"], ROWS, KINDS, SRC.stat().st_mtime,
                                   sorted((f.name, f.stat().st_mtime) for f in (HERE / "caps" / N).glob("[sf]*.mp4"))], sort_keys=True, default=str).encode()).hexdigest()
    sigf = PLATE.with_suffix(".sig")
    if "--adopt-plate" in sys.argv and PLATE.exists() and not sigf.exists():     # a picture file made before signatures existed
        sigf.write_text(sig + "\n")
    if REBUILD or not PLATE.exists() or not sigf.exists() or sigf.read_text().strip() != sig:
        sigf.unlink(missing_ok=True)
        frames = build_plate()
        sigf.write_text(sig + "\n")
        print(f"  plate {PLATE_REL}: {frames} frames, {PLATE.stat().st_size / 1e6:.0f} MB")
    else:
        print(f"  plate {PLATE_REL}: unchanged, reused")
    words = SL.caption_words(BASE, CUTS, {**CAPTION_FIX.get(N, {}), **FIXES.get(N, {})})
    # the comment keyword is the one he says: the italic word of the last headline in scenes.py (takes.json kw as the fallback)
    # 2026-11-26 (reel 76 showed FRIEND from "Send it to a friend"): the headline that starts "Comment" wins, then takes.json kw
    _heads = SC[-1][2]
    _com = [h for h in _heads if isinstance(h, (list, tuple)) and str(h[0]).strip().lower().startswith("comment")]
    kw = (re.findall(r"<em>(.*?)</em>", " ".join(_com[-1])) if _com else []) or [TAKES[N].get("kw") or ""]
    kw = (kw[-1] or (re.findall(r"<em>(.*?)</em>", " ".join(_heads[-1])) or ["COMMENT"])[-1]).upper()
    last = len(KINDS) - 1
    said_comment = [w for w in words if w["scene"] == last and SL.norm(w["said"]) == "comment"]
    cta_at = said_comment[-1]["t0"] - 0.08 if said_comment else SPAN[last][0]     # the lockup lands as he says "comment"
    cta_at = max(SPAN[last][0], cta_at)
    pages = make_pages(words, cta_at)
    lead_in = [p["end"] for p in pages if p["scene"] == last]
    if lead_in:      # words before "comment" in the last scene keep their readable minimum; the lockup lands right after them
        cta_at = max(cta_at, max(lead_in) + 0.02)

    # where text may sit on the footage: measured on the take, not assumed
    placed_at, skin_facts, masks = {}, {}, {}
    for si, kind in enumerate(KINDS):
        if kind not in ("caption", "cta"):
            continue
        spans = [(seg["in"], seg["out"]) for seg, _a, _b, s, _beat in PLACED if s == si]
        mask = SL.skin_frames(SRC, kind, ROWS[si], spans)
        masks[si] = mask
        g = ST.GEO[kind]
        lock_mask = SL.skin_frames(SRC, kind, ROWS[si], SL.source_spans(CUTS, si, cta_at)) if kind == "cta" else None   # the lockup only shows from "comment" on
        if kind == "cta" and any(p["scene"] == si for p in pages):      # words before "comment": a caption line low on the chest
            mine = [p for p in pages if p["scene"] == si]
            cy = min(ST.GEO["caption"]["cap_try"], key=lambda y: (round(cap_score(mask, mine, y), 2), -y))
            placed_at[("cap", si)] = cy
        if kind == "caption":
            mine = [p for p in pages if p["scene"] == si]
            best = min(g["cap_try"], key=lambda y: (round(cap_score(mask, mine, y), 2), -y))
            if cap_score(mask, mine, best) > ST.SKIN_LIMIT * 0.6 + 0.5 * ST.SKIN_TIME * 0.6:
                # his hands are on his chest for this whole scene: the caption goes on the wall above his head instead
                top = ST.face_zone(kind, ROWS[si])[1] - 40 - ST.CAP_HALF
                above = [y for y in range(ST.SAFE[1] + ST.CAP_HALF + 40, top + 1, 20)]
                if above:
                    alt = min(above, key=lambda y: (round(cap_score(mask, mine, y), 2), -y))
                    if cap_score(mask, mine, alt) < cap_score(mask, mine, best):
                        best = alt
            placed_at[si] = best
            hw = max([page_width(p) for p in mine] or [500]) / 2
            cbm = sum(g.get("cap_box", (0, 1080))) / 2
            skin_facts[si] = SL.skin_share(mask, (cbm - hw, best - ST.CAP_HALF, cbm + hw, best + ST.CAP_HALF))
        else:
            floor = ST.face_zone(kind, ROWS[si])[3] + 16
            opts = []
            # 2026-11-22: the lockup may slide left of centre (never right: Instagram's buttons) to clear a hand on the mic
            for shrink, cx in [(sh, x) for sh in (1.0, 0.92, 0.84, 0.76, 0.68, 0.6, 0.54) for x in (540, 470, 400, 340)]:
                info = cta_part("x", kw, 0, 3, shrink=shrink, cx=cx)[3]
                wb = info["wordBox"]
                if wb[0] < ST.SAFE[0] + 10:
                    continue
                box = lambda t: (wb[0], t + wb[1], wb[2], t + wb[3])
                lw = info["leadSize"] * 0.53 * 7 / 2                     # "comment" in the italic serif (measured 0.49 em a letter)
                lead_box = lambda t: (cx - lw, t, cx + lw, t + info["leadSize"] * 1.32)
                score = lambda t: max(sum(v * k for v, k in zip(SL.skin_share(lock_mask, box(t)), (1, 0.0, 0.5))), sum(v * k for v, k in zip(SL.skin_share(lock_mask, lead_box(t)), (1, 0.0, 0.5))))
                head_top = ST.face_zone(kind, ROWS[si])[1]
                tries = [t for t in g["block_try"] if (t >= floor or (g.get("above") and t >= ST.SAFE[1] + 14 and t + info["blockH"] <= head_top - 16)) and t + info["blockH"] <= ST.SAFE[3] - 6
                         and ST.clear_of_rails((wb[0], t, wb[2], t + info["blockH"]), 4)]      # clear of every platform's buttons (2026-12-04)
                if not tries and shrink > 0.54:
                    continue
                tries = tries or [ST.SAFE[3] - 6 - info["blockH"]]
                best = min(tries, key=lambda t: (round(score(t), 2), -t))
                got = max(SL.skin_share(lock_mask, box(best)), SL.skin_share(lock_mask, lead_box(best)))
                opts.append((got[0] + 0.5 * got[2], best, shrink, got, cx))
                if got[0] <= ST.SKIN_LIMIT * 0.6 and got[2] <= ST.SKIN_TIME * 0.6:     # margin: the measured text box is a little larger than the estimate
                    break
            else:                                           # none is clean: take the cleanest and let the gate say so
                _sc, best, shrink, got, cx = min(opts, key=lambda o: o[0])
            placed_at[("cx", si)] = cx
            placed_at[si], placed_at[("shrink", si)] = best, shrink
            skin_facts[si] = got

    # b-roll, punch-ins and the zooms, before the captions: both change what sits behind a caption
    try:
        broll = broll_layer(words)
    except Exception as e:  # noqa: BLE001  fail safe: a b-roll problem never stops the build
        print(f"  b-roll failed, none used: {e}")
        broll = []
    pushes = push_zooms()
    cam = camera_accents(pages, placed_at, masks, broll, pushes)      # before the punch-ins: an accent owns its moment
    cam_zooms = [z for c in cam for z in c["zooms"]]
    punches = plan_punches(pages, placed_at, masks, broll, pushes, blocked=[(c["entry"]["t0"], c["entry"]["t0"] + c["entry"]["dur"]) for c in cam])
    zooms = pushes + punches + cam_zooms
    if punches:
        print(f"  punch-ins: {len(punches)} at " + ", ".join(f"{z['start']:.2f} s" for z in punches))
    if cam:
        print(f"  camera accents: {len(cam)} ({len(cam_zooms)} zooms)")
    # smart captions: the caption ink against the real picture behind each page (sampled from the plate, zoom included)
    cap_y = lambda si: placed_at.get(("cap", si), placed_at.get(si, ST.GEO[KINDS[si]].get("cap_y")))      # noqa: E731
    def ink_of(si):
        return C["darkInk"] if KINDS[si] in ("caption", "cta") or tone_of(KINDS[si]) != "light" else C["lightInk"]
    items = []
    for j, p in enumerate(pages):
        y = cap_y(p["scene"])
        if y is None:
            continue
        hw = page_width(p) / 2
        cb = ST.GEO[KINDS[p["scene"]]].get("cap_box", (0, 1080)); cxm = (cb[0] + cb[1]) / 2; hw = min(hw, (cb[1] - cb[0]) / 2 - 20)
        items.append({"key": j, "scene": p["scene"], "t0": max(p["start"], SPAN[p["scene"]][0] + 0.1), "t1": min(p["end"], SPAN[p["scene"]][1] - 0.1), "box": (cxm - hw, y - ST.CAP_HALF * 0.8, cxm + hw, y + ST.CAP_HALF * 0.8)})
    contrast = {}
    if SMART_PILL and items:
        try:
            for ink in {ink_of(it["scene"]) for it in items}:
                mine = [it for it in items if ink_of(it["scene"]) == ink]
                contrast.update(CT.measure(PLATE, PLACED, mine, ink, zoom=CT.zoom_fn(zooms)))
        except Exception as e:  # noqa: BLE001
            print(f"  smart captions: contrast measure failed ({e}); pill only above the face, as before")
            contrast = {}
    pill_scenes = {}
    for it in items:
        m = contrast.get(it["key"], {})
        if m.get("samples") and m["low45"] > PILL_SHARE:
            pill_scenes.setdefault(it["scene"], []).append(f"page {it['key'] + 1} under {PILL_RATIO}:1 in {m['low45']:.0%} of samples (p10 {m['p10']}:1)")
        if any(p0 < br["end"] and p1 > br["start"] for br in broll for p0, p1 in [(it["t0"], it["t1"])]):
            pill_scenes.setdefault(it["scene"], []).append(f"page {it['key'] + 1} over a cutaway")

    overlays, plan = [], []
    def add(oid, a, b, html, why):
        (ANIM / f"{oid}.html").write_text(html)
        overlays.append({"id": oid, "anchor": None, "start": SL.r2(a), "end": SL.r2(b), "component": "HtmlOverlay", "engine": "hyperframes",
                         "props": {"html": html, "src": f"anim_style/{oid}.html"}, "reason": why})
    for old in ANIM.glob("*.html"):
        old.unlink()
    for si, kind in enumerate(KINDS):
        a, b = SPAN[si][0], (RUNTIME if si == len(KINDS) - 1 else SPAN[si][1])
        dur = b - a
        oid = f"sty{N}_{si + 1}_{kind}"
        css, body, js = "", "", ""
        info = {"scene": si + 1, "kind": kind, "start": a, "end": b, "tone": tone_of(kind)}
        if kind == "hook":
            l1, l2 = [re.sub(r"<[^>]+>", "", x) for x in SC[si][2][0]]
            for part in (title_part(oid, l1, l2, dur), card_part(oid, kind, [], dur)):
                css += part[0]; body += part[1]; js += part[2]
        if kind in ("split", "demo"):
            beats = [(beat, o0, o1) for _seg, o0, o1, s, beat in PLACED if s == si]
            order = []
            for beat, o0, o1 in beats:
                if order and order[-1][0] == beat:
                    order[-1][2] = o1
                else:
                    order.append([beat, o0, o1])
            labels = [(SC[si][2][min(j, len(SC[si][2]) - 1)], (ST.MIN_ENTER + 0.25) if j == 0 else o0 - a + 0.1, o1 - a) for j, (_beat, o0, o1) in enumerate(order)]
            part = card_part(oid, kind, labels, dur)
            css += part[0]; body += part[1]; js += part[2]
            pop = POPS.get(N, {}).get(si + 1)
            if pop:
                said = next((w for w in words if w["scene"] == si and pop[0] in SL.spoken_numbers([w])), None)
                at = max(ST.MIN_ENTER + 0.5, (said["t0"] - a - 0.1) if said else 1.0)
                at = min(at, dur - 0.25 - 0.75 - ST.NUMBER_HOLD)
                pc = chip_part(oid, kind, pop, at, dur)
                css += pc[0]; body += pc[1]; js += pc[2]
                info["pop"] = {"number": pop[0], "unit": pop[1], "label": pop[2], "at": round(a + at, 2), "until": round(a + pc[3], 2), "spoken": bool(said)}
        if kind == "cta":
            c2 = cta_part(oid, kw, placed_at[si], dur, cta_at - a, placed_at[("shrink", si)], placed_at.get(("cx", si), 540))
            css += c2[0]; body += c2[1]; js += c2[2]
            info.update({"ctaTop": placed_at[si], "ctaCx": placed_at.get(("cx", si), 540), "ctaAt": round(cta_at, 2), "keyword": kw, **{k: v for k, v in c2[3].items() if k != "wordBox"}})
        if kind != "cta" or ("cap", si) in placed_at:
            y = placed_at.get(("cap", si), placed_at.get(si, ST.GEO[kind].get("cap_y")))
            mine = [p for p in pages if p["scene"] == si]
            fz = ST.face_zone(kind, ROWS[si]) if kind == "caption" else None
            above = bool(fz) and y < fz[1]
            halo = above or bool(pill_scenes.get(si)) or kind == "full"     # over a busy full screen showcase the line always sits on the pill
            tone = "dark" if kind in ("caption", "cta") or halo else tone_of(kind)      # the pill is dark: its ink is the light one
            cp = cap_part(oid, mine, a, y, tone, halo=halo, box=ST.GEO[kind].get("cap_box", (0, 1080)))
            info["capHalo"] = halo
            info["capInk"] = C["darkInk"] if tone == "dark" else C["lightInk"]
            if halo:
                info["capPillWhy"] = (["above his head, on the wall"] if above else []) + pill_scenes.get(si, [])
            ms = [contrast[j] for j, p in enumerate(pages) if p["scene"] == si and contrast.get(j, {}).get("samples")]
            if ms:
                info["capContrast"] = {"p10": min(m["p10"] for m in ms), "low45": max(m["low45"] for m in ms), "low3": max(m["low3"] for m in ms), "pages": len(ms)}
            css += cp[0]; body += cp[1]; js += cp[2]
            info["capY"] = y
        if si in skin_facts:
            info["skin"] = {"avg": round(skin_facts[si][0], 3), "worstFrame": round(skin_facts[si][1], 3), "handTime": round(skin_facts[si][2], 3)}
        add(oid, a, b, frag(oid, f"scene {si + 1} ({kind}) graphics and captions", dur, css, body, js), f"scene {si + 1} {kind}: style {STYLE}")
        plan.append(info)

    # scene changes: the same cuts as the first edit, a 2 s accent on each, exactly two sounds each
    transitions, sfx, notes = [], [], []
    last_seg = {}
    for seg, _a, _b, si, _beat in PLACED:
        last_seg[si] = seg["id"]
    try:
        from vedit.libplan import Library, SoundDesk
    except ImportError as e:
        raise SystemExit(f"run with the editor's Python (cd ai-video-editor/app/pipeline && uv run python ...): {e}")
    lib = Library(BRAND["slug"], "clean", 3.0)
    out_words = [{"outStart": w["t0"], "outEnd": w["t1"], "text": w["said"]} for w in words]
    desk = SoundDesk(lib, PDIR, voice_lufs=-14.0, words=out_words, total=RUNTIME)
    ARRIVE = [(r"voice note|whatsapp.*sent|message", "wz-notification-message-out-soft"), (r"asks|question|texts", "kn-interface-question-1"),
              (r"ranked|tasks|list|sorted", "px-tick-soft"), (r"booked|calendar|done|paid|filed|linked", "wz-notification-success-clear"),
              (r"click|cursor|opens", "px-click-mouse")]      # the same table as libedit.py
    def put(oid, tag, item_id, when):
        it = lib.get("sfx", item_id)
        r = desk.place(it, when, sync="on") if it else None
        if not r:
            raise SystemExit(f"{oid}: could not place {item_id}")
        sfx.append({"id": f"s_{oid}_{tag}", "anchor": None, "start": r["start"], "path": r["path"], "name": r["name"], "gainDb": r["gainDb"], "linkedTo": oid})
        notes.append(f"{oid} {tag}: {r['name']} at {r['start']:.2f} s, {r['gainDb']} dB {r['_note']}".rstrip())
    # full screen showcases carry their own sound cues (showcase/render.mjs writes caps/<NN>/f<k>.sfx.json): key ticks while typing,
    # clicks, a soft whoosh on big camera moves, a scan, a done chime. Each lands on its frame; the sound desk ducks it under speech.
    for si, kind in enumerate(KINDS):
        cf = HERE / "caps" / N / f"f{si + 1}.sfx.json"
        if kind != "full" or not cf.exists():
            continue
        n_ok = 0
        for j, cue in enumerate(json.loads(cf.read_text()).get("cues", [])):
            t = SPAN[si][0] + float(cue["t"])
            if t >= SPAN[si][1] - 0.05:
                continue
            it = lib.get("sfx", cue["id"])
            r = desk.place(it, t, sync="on") if it else None
            if not r:
                continue
            g = r["gainDb"] + float(cue.get("gain", 0) or 0) * 0.5
            sfx.append({"id": f"s_show{N}_{si + 1}_{j:02d}", "anchor": None, "start": r["start"], "path": r["path"], "name": r["name"], "gainDb": round(g, 1), "linkedTo": f"show{N}_{si + 1}"})
            n_ok += 1
        print(f"  showcase sounds: scene {si + 1}, {n_ok} placed")
    tx_plan, TX = {}, None
    if TX_MODE != "classic":
        try:
            sys.path.insert(0, str(HERE / "anims" / "transitions")); sys.path.insert(0, str(HERE / "anims"))
            import _rotation as TX
            if TX_MODE == "plan" and (WD / "anims.json").exists():
                d_ = json.loads((WD / "anims.json").read_text())
                tx_plan = {int(t["after_scene"]): t["id"] for t in (d_.get("transitions", []) if isinstance(d_, dict) else []) if isinstance(t, dict)}
                # 2026-11-20 (Ollie: the edit "looks so heavily done with AI"): the loud graphic wipes are swapped for camera style moves
                # that read as a real edit. REEL_TX_CLEAN=0 keeps the planner's own picks.
                if _ENV.get("REEL_TX_CLEAN", "1") != "0":
                    loud, calm = {"shape_wipe", "card_flip", "ink_reveal", "glitch_split", "film_burn", "zoom_blur", "noise_dissolve", "grid_ripple", "iris_ring", "scribble_cover", "light_leak"}, ["line_run", "whip_pan"]
                    tx_plan = {k: (calm[k % 2] if v in loud else v) for k, v in tx_plan.items()}
                    # next to a full screen showcase only the hard cut with streaks is safe: a whip pan dims a bright screen for two
                    # frames, which reads (and gates) as a flash
                    tx_plan = {k: ("line_run" if "full" in (KINDS[k - 1], KINDS[min(k, len(KINDS) - 1)]) and v in ("whip_pan", "zoom_blur") else v) for k, v in tx_plan.items()}
        except Exception as e:  # noqa: BLE001  fail safe: the classic accent on every change
            print(f"  transitions: rotation not available ({type(e).__name__}: {e}); classic frame line on every change")
            TX = None
    tx_used, last_tx = [], None
    def classic(oid, n, c):
        add(oid, c - 1.0, c + 1.0, transition_html(oid, n), f"scene {n} to {n + 1}: frame line accent, hard cut underneath")
        nxt = SC[n]
        put(oid, "a", "wz-whoosh-medium-soft" if n % 2 else "wz-swipe-medium-soft", c)
        if nxt[1] == "head":
            put(oid, "b", "wz-shimmer-medium-bright", c + 0.4)
        else:
            what = (" ".join(nxt[2]) + " " + (nxt[3] or "")).lower()
            second = next((sid for pat, sid in ARRIVE if re.search(pat, " ".join(nxt[2]).lower())), None) or next((sid for pat, sid in ARRIVE if re.search(pat, what)), "pop")
            put(oid, "b", second, c + 0.3)
        return 2.0
    def templated(oid, n, c, si, tid):
        """One transition template from anims/camera: overlay from the cut minus its cut point for its duration (centred on the
        cut, which qc_style checks), and exactly its two sfx_pair sounds. Raises on any problem; nothing is added until it is all good."""
        got = TX.build(tid, oid, STYLE, KINDS[si + 1], ROWS[si + 1], reel=N)
        cut, dur = float(got["cut"]), float(got["dur"])
        if abs(cut - dur / 2) > 0.01:
            raise ValueError(f"{tid}: cut at {cut:.2f} s of {dur:.2f} s, the overlay must be centred on the scene change")
        snds = list(got["sounds"])
        if len(snds) != 2 or any(not lib.get("sfx", sid) for sid, _off in snds):
            raise ValueError(f"{tid}: its two sounds {[x for x, _ in snds]} are not both in the library")
        # the gate wants every scene change overlay at least 2 s long and centred on the cut (qc.py, qc_style.py), and most
        # transitions are shorter: the overlay window is cut +/- 1 s and the template's own timeline runs as a child of tl,
        # offset so that its cut point lands on the scene change (nothing shows before or after it: its box starts hidden)
        half = max(1.0, dur / 2)
        pad = round(half - cut, 3)
        a, b = c - half, c + half
        if a < 0 or b > RUNTIME:
            raise ValueError(f"{tid}: {a:.2f} to {b:.2f} s leaves the reel")
        # the child is named __tx and joined with tl.add(): style_preview.mjs rewrites every "tl." to its own timeline as text
        js = got["js"] if pad <= 0 else (f"var __tx = gsap.timeline();\ntl.add(__tx, {pad});\n" + re.sub(r"\btl\.", "__tx.", got["js"]))
        add(oid, a, b, frag(oid, f"scene change transition {tid} ({dur:.2f} s from {pad:.2f} s), hard cut underneath at {c:.2f} s", 2 * half, got["css"], got["body"], js),
            f"scene {n} to {n + 1}: transition {tid}, hard cut underneath")
        for tag, (sid, off) in zip("ab", snds):
            put(oid, tag, sid, max(0.0, c + float(off)))
        return dur
    for si in range(len(KINDS) - 1):
        c, n = SPAN[si][1], si + 1
        oid = f"tr{N}_{n}_S{STYLE.upper()}"
        used, dur_ = "classic", None
        if TX is not None:
            want = tx_plan.get(n)
            if not want:
                hints = " ".join(w["said"] for w in words if w["scene"] == si + 1)
                want = TX.pick(n, STYLE, "default" if TX_MODE == "default" else "rotate", hints=hints, last=last_tx)
            for tid in dict.fromkeys([want, TX.DEFAULT]):      # the planned one, then line_run, then the classic accent
                n_sfx, n_notes, n_ov = len(sfx), len(notes), len(overlays)
                try:
                    dur_ = templated(oid, n, c, si, tid)
                    used = tid
                    break
                except BaseException as e:  # noqa: BLE001  SystemExit from put() too: a broken transition never stops the build
                    if isinstance(e, KeyboardInterrupt):
                        raise
                    del sfx[n_sfx:], notes[n_notes:], overlays[n_ov:]
                    (ANIM / f"{oid}.html").unlink(missing_ok=True)
                    print(f"  transition {tid} at scene change {n} FAILED, falling back: {type(e).__name__}: {e}")
        if dur_ is None:
            dur_ = classic(oid, n, c)
        last_tx = used if used != "classic" else last_tx
        tx_used.append(used)
        print(f"  scene change {n} at {c:.2f} s: {used}" + (f" ({dur_:.2f} s)" if dur_ else ""))
        transitions.append({"id": f"t_{n:02d}", "afterSegmentId": last_seg[si], "kind": "cut", "durationSec": 2.0})
    anim_plan = anim_layer(add, plan, cam)
    # anim sounds: each placed anim's one library sound goes into the mix (pops, counters, checks). Fail safe: a sound that
    # cannot be placed, or that lands within 0.5 s of another sound, is left out and the anim stays silent. REEL_ANIM_SFX=0 turns it off.
    if os.environ.get("REEL_ANIM_SFX", "1") != "0":
        for a_ in anim_plan:
            if not a_.get("sfx"):
                continue
            try:
                when = float(a_["sfxAt"])
                if any(abs(x["start"] - when) < 0.5 for x in sfx):
                    a_["sfxPlaced"] = False; print(f"  anim {a_['oid']} sound {a_['sfx']} left out: another sound within 0.5 s"); continue
                it = lib.get("sfx", a_["sfx"])
                r = desk.place(it, when, sync="on") if it else None
                if not r:
                    a_["sfxPlaced"] = False; print(f"  anim {a_['oid']} sound {a_['sfx']} left out: could not be placed"); continue
                sfx.append({"id": f"s_{a_['oid']}_fx", "anchor": None, "start": r["start"], "path": r["path"], "name": r["name"], "gainDb": min(r["gainDb"], -18), "linkedTo": a_["oid"]})
                notes.append(f"{a_['oid']} fx: {r['name']} at {r['start']:.2f} s")
                a_["sfxPlaced"] = True
            except Exception as ex:  # noqa: BLE001
                a_["sfxPlaced"] = False; print(f"  anim {a_['oid']} sound left out: {type(ex).__name__}: {ex}")
    if cam_zooms:      # an accent whose overlay did not build keeps no zoom either (all or nothing)
        live = {z for a in anim_plan for z in a.get("zooms", [])}
        dead = [z["id"] for z in cam_zooms if z["id"] not in live]
        if dead:
            print(f"  camera accent zooms dropped with their overlay: {', '.join(dead)}")
            zooms = [z for z in zooms if z["id"] not in dead]
            cam_zooms = [z for z in cam_zooms if z["id"] not in dead]
    overlays.sort(key=lambda o: (o["start"], o["id"])); sfx.sort(key=lambda s: (s["start"], s["id"]))

    music = []
    if MUSIC:
        bed = lib.get("music", S["music"])
        if not bed:
            raise SystemExit(f"music bed {S['music']} is not in the library")
        dst = PDIR / "cache/lib/music" / Path(bed["path"]).name
        dst.parent.mkdir(parents=True, exist_ok=True)
        if not dst.exists():
            shutil.copy(APP / "library" / bed["path"], dst)
        music = [{"id": "m_bed", "start": 0.0, "end": RUNTIME, "path": f"cache/lib/music/{dst.name}", "in": 0.0, "gainDb": -22, "duckDb": -8, "fadeInSec": 0.5, "fadeOutSec": 1.5,
                  "mood": bed.get("mood") or bed.get("category"), "license": bed.get("license")}]
    voice = DN.voice_path(PDIR)

    cam, sty = "src_main", "mc_style"
    edl = {k: BASE[k] for k in ("schema", "format", "tier", "intensity", "provenance") if k in BASE}
    n_sfx = len(sfx)
    edl.update({
        "id": f"edl_{PID}_2", "projectId": PID,
        "variant": {"index": 2, "label": f"Reel {N} {TAKES[N]['kw']} style {STYLE.upper()} (take {TAKES[N]['clip']})", "seed": 0,
                    "recipe": {"style": STYLE, "styleName": S["name"], "captions": "html overlays: bold sans, key word italic serif in the key word colour, dark pill where the picture behind is too bright",
                               "music": S["music"] if MUSIC else "none (voice and sound effects only)", "voice": "DeepFilterNet clean-up" if voice else "camera sound",
                               "punchIns": len(punches), "cameraAccents": len({z["id"].split("_")[1] for z in cam_zooms}), "transitionsUsed": tx_used, "broll": len(broll),
                               "look": {"id": S["look"][0], "strength": S["look"][1], "where": "baked into the camera footage of the plate"},
                               "layout": " ".join(KINDS), "sfx": f"{n_sfx} in {RUNTIME} s", "library": {"notes": notes + lib.notes}}},
        "output": {"width": ST.W, "height": ST.H, "fps": 30, "aspect": "9:16", "background": C["dark"]},
        "sources": [BASE["sources"][0],
                    {"id": sty, "kind": "video", "path": PLATE_REL, "proxyPath": PLATE_REL, "durationSec": TAKE_DUR, "width": ST.W, "height": ST.H, "fps": FPS, "hasAudio": False}],
        "words": BASE["words"],
        "brand": {"slug": BRAND["slug"], "name": BRAND["name"],
                  "colors": {"primary": C["darkInk"], "secondary": C["darkMuted"], "accent": C["brand"], "bgDark": C["dark"], "bgLight": C["light"], "textOnDark": C["darkInk"],
                             "textOnLight": C["lightInk"], "positive": C["keyOnDark"], "negative": C["darkMuted"]},
                  "fonts": {"heading": F["title"], "body": F["sans"], "caption": F["sans"]}, "logoPlacement": "never"},
        "aroll": [{**{k: v for k, v in seg.items() if k != "crop"}, "audio": {**seg.get("audio", {"gainDb": 0}), "fadeInMs": 30, "fadeOutMs": 30}} for seg in BASE["aroll"]], "removed": [],
        "captions": {"enabled": False, "preset": "clean", "position": 0.5625, "maxWordsPerPage": 3, "uppercase": False, "emojis": False, "overrides": {}},
        "zooms": zooms, "broll": broll, "overlays": overlays, "sfx": sfx_under_voice(sfx, BASE["words"]),
        "music": music,
        "transitions": transitions, "keyMoments": [],
        "markers": [{"time": SPAN[i][0], "label": f"scene {i + 1} {KINDS[i]}", "kind": "hook" if i == 0 else ("cta" if i == len(KINDS) - 1 else "chapter")} for i in range(len(KINDS))],
        "grade": {"brightness": 1, "contrast": 1, "saturation": 1, "temperature": 0, "vignette": 0, "grain": 0},
        "audio": {"targetLufs": -14, **({"enhancedAudioPath": voice} if voice else {})},
        "locks": [x["id"] for x in transitions] + [o["id"] for o in overlays] + [s["id"] for s in sfx] + [m["id"] for m in music] + [b["id"] for b in broll] + [z["id"] for z in punches] + [z["id"] for z in cam_zooms],
        "ext": {"multicam": {"version": 1, "mainId": cam, "offsets": {sty: 0}, "drift": {},
                             "roles": {cam: {"role": "camera", "label": "Main camera"}, sty: {"role": "screen", "label": f"Styled picture ({STYLE})"}},
                             "layouts": {seg["id"]: {"kind": "single", "primary": sty, "in": seg["in"], "out": seg["out"], "manual": True, "reason": f"scene {si + 1} {KINDS[si]}: styled picture"}
                                         for seg, _a, _b, si, _beat in PLACED},
                             "mode": "screen", "summary": "every segment shows the styled picture; sound stays on the camera take"},
                "polish": {"mutes": []},
                "kit": {"schema": "ainable.kit/1", "reel": N, "runtimeSec": RUNTIME, "take": TAKES[N]["clip"], "speed": CUTS["speed"], "style": STYLE}},
    })
    (WD / "edl.style.json").write_text(json.dumps(edl, indent=1) + "\n")
    (WD / "style.json").write_text(json.dumps({"reel": N, "style": STYLE, "kinds": KINDS, "plate": PLATE_REL, "ctaAt": round(cta_at, 3), "keyword": kw, "scenes": plan, "pages": pages, "anims": anim_plan,
                                               "words": [{"id": w["id"], "scene": w["scene"], "text": w["text"], "said": w["said"], "t0": w["t0"]} for w in words]}, indent=1))
    print("captions:", " | ".join(" ".join(("*" + w["text"] + "*") if w["id"] == p["key"] else w["text"] for w in p["words"]) for p in pages))
    print("\n".join("  " + x for x in notes))
    print(f"reel {N} style {STYLE}: runtime {RUNTIME}s, {len(overlays)} overlays, {len(transitions)} transitions, {n_sfx} sounds, music {S['music'] if MUSIC else 'off'}, {len(punches)} punch-ins, {len(broll)} cutaways, voice {'cleaned' if voice else 'camera'}, look {S['look'][0]}")
    for p in plan:
        print("  ", json.dumps(p))


main()
