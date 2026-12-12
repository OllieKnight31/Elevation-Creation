"""thumbs/device.py: the DEVICE cover, the default for every reel from 2026-11-26.
Ollie picked it from six lab styles ("i really like device 5 66 please keep designs like this moving forward into the thumbnails").
The look (reel 66 is the reference, thumbs/reference/device-66.png):
  - dark burnt orange radial background, a huge two line uppercase headline at the top (line two in hot orange)
  - a big CSS laptop (or phone) whose screen shows the reel's real result rebuilt BIG and simple, the winning row or number glowing
  - a red LIVE DEMO tag on the device's corner, one result badge (the key real number) tilted on the side
  - him cut out of the room (rembg), large, in front at the bottom
Copy and screens come from thumbs/device_scenes.py (DEVICE[NN]). A reel with no entry still gets a device cover: its hook showcase
frame (the real demo) fills the laptop screen and the headline comes from BRAND_SCENES / SCENES. Write a proper entry when you can:
the screen should show the one result the reel is about, large enough to read at grid size, never a box of small text.
Only real numbers and real logos (showcase/logos, showcase/logo.sh). No emoji, no mascot, no code.

build(n, face_png, out_png, wk) -> list of fails. Called by thumb.py (FAMILY "device")."""
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
B = HERE.parent
LOGO = B / "showcase/logos"
FONTS = ("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,600..900"
         "&family=DM+Sans:opsz,wght@9..40,500;9..40,700;9..40,800&display=block")
ORANGE, DARK, CREAM, HOT = "#C45200", "#171513", "#F6EFE3", "#FF8A3D"
RED, GREEN = "#E5484D", "#2BB673"
PY = B / ".venv-upgrade/bin/python3"


def icon(name):
    p = LOGO / f"{name}.icon.svg"
    if not p.exists():
        p = LOGO / f"{name}.svg"
    if not p.exists():
        subprocess.run(["zsh", str(B / "showcase/logo.sh"), name], capture_output=True)
        p = next((q for q in (LOGO / f"{name}.svg", LOGO / f"{name}.png") if q.exists()), p)
    return p.as_uri()


CSS = f"""<link href="{FONTS}" rel="stylesheet"><style>
*{{margin:0;box-sizing:border-box}}
body{{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'DM Sans',sans-serif;
  background:radial-gradient(80% 45% at 50% 40%, #5a2406 0%, #2a1408 45%, {DARK} 80%)}}
.h{{font-family:'Archivo';font-weight:900;font-stretch:112%;letter-spacing:-.02em;line-height:.92;text-transform:uppercase}}
.head{{position:absolute;top:245px;left:35px;right:35px;text-align:center;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.6)}}
.head b{{color:{HOT}}}
.me{{position:absolute;bottom:0;filter:drop-shadow(0 -10px 50px rgba(0,0,0,.6))}}
.glow{{position:absolute;border-radius:50%;background:radial-gradient(closest-side, rgba(255,138,61,.55), transparent);filter:blur(10px)}}
.live{{display:inline-flex;align-items:center;gap:14px;background:{RED};color:#fff;font:800 34px 'DM Sans';letter-spacing:.08em;
  padding:10px 24px;border-radius:14px;box-shadow:0 10px 30px rgba(229,72,77,.5)}}
.live i{{width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.3)}}
.lap{{position:absolute;left:50%;transform:translateX(-50%) perspective(1800px) rotateX(6deg)}}
.lid{{background:linear-gradient(180deg,#2b2826,#0e0d0c);border-radius:34px;padding:22px;box-shadow:0 40px 90px rgba(0,0,0,.7),
  0 0 0 3px #45403b, 0 0 120px rgba(255,138,61,.25)}}
.scr{{background:{CREAM};border-radius:16px;overflow:hidden;position:relative}}
.base{{height:34px;margin:0 -60px;background:linear-gradient(180deg,#5a554f,#2a2724);border-radius:0 0 40px 40px;box-shadow:0 20px 40px rgba(0,0,0,.6)}}
.base:after{{content:'';display:block;width:180px;height:12px;margin:0 auto;background:#1e1c1a;border-radius:0 0 14px 14px}}
.bar{{height:46px;background:#e9e1d3;display:flex;align-items:center;gap:10px;padding:0 18px;font:700 24px 'DM Sans';color:#6d655c}}
.bar s{{width:16px;height:16px;border-radius:50%;display:block}}
.badge{{position:absolute;box-shadow:0 20px 50px rgba(0,0,0,.55)}}
</style>"""
DOTS = '<s style="background:#ff5f57"></s><s style="background:#febc2e"></s><s style="background:#28c840"></s>'


def bar(title):
    return f'<div class="bar">{DOTS}<span style="margin-left:14px">{title}</span></div>'


def badge_html(b):
    """{"big": "£6.85", "sub": "per lead", "logo": optional, "side": "right"|"left", "top": 1060}"""
    if not b:
        return ""
    side = b.get("side", "right"); rot = 5 if side == "right" else -5
    logo = f'<img src="{icon(b["logo"])}" style="height:64px;margin-right:16px">' if b.get("logo") else ""
    size = 96 if len(b["big"]) <= 6 else 72
    return f"""<div class="badge" style="top:{b.get('top', 1060)}px;{side}:40px;transform:rotate({rot}deg);background:{CREAM};border-radius:28px;
      padding:16px 28px;text-align:center;border:6px solid {ORANGE};display:flex;align-items:center">{logo}<div>
      <div class="h" style="font-size:{size}px;color:{ORANGE}">{b['big']}</div>
      <div style="font:800 34px 'DM Sans';color:{DARK}">{b.get('sub', '')}</div></div></div>"""


def fit_size(head, cap):
    """The biggest size that keeps each line of the headline on one line inside 1010 px (Archivo 900 extended, about 0.74 em a letter)."""
    import re
    lines = [re.sub(r"<[^>]+>", "", x) for x in head.split("<br>")]
    return int(min(cap, 1010 / (0.74 * max(len(x) for x in lines))))


def laptop(spec, screen, face, me):
    top, width = spec.get("top", 500), spec.get("width", 940)
    spec.setdefault("size", fit_size(spec["head"], 118))
    return f"""{CSS}<body>
<div class="head h" style="font-size:{spec.get('size', 118)}px">{spec['head']}</div>
<div class="glow" style="left:90px;top:{top - 40}px;width:900px;height:700px"></div>
<div class="lap" style="top:{top}px;width:{width}px"><div class="lid"><div class="scr">{screen}</div></div><div class="base"></div></div>
<div style="position:absolute;top:{top - 34}px;left:60px;transform:rotate(-4deg)"><span class="live"><i></i>LIVE DEMO</span></div>
{badge_html(spec.get('badge'))}
<img class="me" src="{face}" style="width:{me[0]}px;left:{me[1]}px;bottom:{me[2]}px"></body>"""


def phone(spec, screen, face, me):
    spec.setdefault("size", fit_size(spec["head"], 140))
    return f"""{CSS}<body>
<div class="head h" style="font-size:{spec.get('size', 140)}px">{spec['head']}</div>
<div class="glow" style="left:0;top:500px;width:700px;height:900px"></div>
<img class="me" src="{face}" style="width:{me[0]}px;left:{me[1]}px;bottom:{me[2]}px">
<div style="position:absolute;top:540px;left:35px;width:540px;transform:rotate(-5deg);background:linear-gradient(160deg,#34302c,#0e0d0c);
  border-radius:78px;padding:20px;box-shadow:0 40px 90px rgba(0,0,0,.75),0 0 0 3px #4a4540,0 0 120px rgba(255,138,61,.3)">
  <div style="background:{CREAM};border-radius:60px;overflow:hidden;position:relative;height:940px">
    <div style="position:absolute;top:14px;left:50%;transform:translateX(-50%);width:150px;height:40px;border-radius:24px;background:#0e0d0c"></div>
    <div style="padding-top:56px">{screen}</div></div></div>
<div style="position:absolute;top:505px;left:80px;transform:rotate(-5deg)"><span class="live"><i></i>LIVE DEMO</span></div>
{badge_html(spec.get('badge'))}</body>"""


def frame_screen(n, wk):
    """No hand made screen: the hook showcase's real frame (the demo panel, uncropped) fills the laptop screen."""
    import styles as ST
    try:
        from fixes import TUNE
        hs = TUNE.get(n, {}).get("hook_scene")
    except Exception:   # noqa: BLE001
        hs = None
    pc = ST.GEO["full"].get("panel")
    caps = B / "caps" / n
    for cand in ([f"f{hs}.mp4"] if hs else []) + sorted(p.name for p in caps.glob("f*.mp4")):
        f = caps / cand
        if f.exists() and pc:
            d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                                     capture_output=True, text=True).stdout.strip() or 0)
            png = wk / "device_screen.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{d * 0.72:.2f}", "-i", str(f), "-frames:v", "1", "-vf",
                            f"crop={pc[2] - pc[0]}:{pc[3] - pc[1]}:{pc[0]}:{pc[1]},scale=1400:-2:flags=lanczos", str(png)], check=True)
            return (f'{bar("Live demo")}<div style="height:520px;display:flex;align-items:center;justify-content:center;background:#F6EFE3">'
                    f'<img src="{png.as_uri()}" style="max-width:100%;max-height:100%;object-fit:contain"></div>')
    return None


def headline(n):
    import re
    from scenes import BRAND_SCENES, SCENES
    sc = (BRAND_SCENES.get(n) or [{}])[0]
    txt = sc.get("quote") or " ".join((" ".join(x) if isinstance(x, list) else x) for x in (sc.get("l1"), sc.get("l2"), sc.get("head")) if x)
    if not txt and SCENES.get(n):
        o = SCENES[n][0]; txt = " ".join(str(o.get(k, "")) for k in ("l1", "l2", "kicker", "label", "big"))
    txt = re.sub(r"<[^>]+>", "", txt).replace("*", "").strip()
    w = txt.split(); cut = max(1, len(w) // 2)
    return " ".join(w[:cut]) + "<br><b>" + " ".join(w[cut:]) + "</b>"


def cutout(src, dst):
    """Him cut out of the room (rembg u2net), head and shoulders, through the pipeline's Python (it has rembg)."""
    code = ("import sys;from PIL import Image;from rembg import remove,new_session;im=Image.open(sys.argv[1]).convert('RGB');"
            "c=remove(im,session=new_session('u2net'),alpha_matting=True,alpha_matting_foreground_threshold=240,alpha_matting_background_threshold=15);"
            "x0,y0,x1,y1=c.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox();"
            "c.crop((max(0,x0-20),max(0,y0-30),min(im.width,x1+20),y1)).save(sys.argv[2])")
    r = subprocess.run([str(PY if PY.exists() else "python3"), "-c", code, str(src), str(dst)], capture_output=True, text=True)
    return r.returncode == 0 and Path(dst).exists()


def build(n, face_full, out_png, wk):
    """face_full: a full resolution frame of him (jpg/png). Writes out_png (1080 x 1920). Returns a list of fails."""
    from device_scenes import DEVICE
    fails = []
    spec = dict(DEVICE.get(n) or {})
    cut = Path(wk) / "device_cut.png"
    if not cutout(face_full, cut):
        return [f"device: could not cut him out of {face_full}"]
    screen = spec.get("screen")
    if callable(screen):
        screen = screen()
    if not screen:
        screen = frame_screen(n, Path(wk))
        if not screen:
            fails.append("device: no screen (no DEVICE entry and no showcase frame in caps/NN)")
            screen = ""
    spec.setdefault("head", headline(n))
    kind = spec.get("device", "laptop")
    me = spec.get("me") or ((1060, 250, 0) if kind == "phone" else (1120, -100, -120))
    html = (phone if kind == "phone" else laptop)(spec, screen, cut.as_uri(), me)
    page = Path(wk) / "device.html"; page.write_text(html)
    r = subprocess.run(["node", str(HERE / "shot.mjs"), str(page), str(out_png)], capture_output=True, text=True)
    if r.returncode != 0 or not Path(out_png).exists():
        fails.append("device: screenshot failed " + r.stderr[-300:])
    else:
        try:
            boxes = json.loads(r.stdout.strip().splitlines()[-1])
            fails += [f"device: font not loaded for '{b.get('text', '')[:20]}'" for b in boxes if b.get("famLoaded") is False]
        except Exception:   # noqa: BLE001
            pass
    return fails
