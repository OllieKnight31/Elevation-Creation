#!/usr/bin/env python3
"""covers_looks.py NN [K ...] : five clearly different DEVICE covers per reel (2026-12-09, Ollie: "distinctive difference").
Per version: background matched to that version's video look (v1 teal, v2 ember, v3 rust, v4 night, v5 graphite), a different real
screen, a different face moment, its own headline and badge. Output out/v5_versions/NN/cover-NN-vK.png. picks.json is restored after."""
import json, runpy, shutil, sys
from pathlib import Path
B = Path(__file__).resolve().parents[3]            # reels/_batch
sys.path.insert(0, str(B / "thumbs")); sys.path.insert(0, str(B))
import device as DV
import device_scenes as DS

A = B / "v5/public/reels"
BG = {
    "1": "radial-gradient(80% 45% at 50% 40%, #0B5563 0%, #0A3540 45%, #0B1A20 80%)",
    "2": "radial-gradient(80% 45% at 50% 40%, #5a2406 0%, #2a1408 45%, #171513 80%)",
    "3": "repeating-linear-gradient(135deg, rgba(246,239,227,.05) 0 18px, rgba(0,0,0,0) 18px 52px), radial-gradient(80% 45% at 50% 35%, #7A2A0A 0%, #3A1205 45%, #150803 80%)",
    "4": "radial-gradient(rgba(245,247,246,.16) 2px, rgba(0,0,0,0) 2.5px) 0 0/40px 40px, radial-gradient(80% 45% at 50% 35%, #1B2A55 0%, #0E1633 45%, #070A18 80%)",
    "5": "linear-gradient(rgba(245,247,246,.06) 1px, transparent 1px) 0 0/80px 80px, linear-gradient(90deg, rgba(245,247,246,.06) 1px, transparent 1px) 0 0/80px 80px, linear-gradient(180deg, #232325 0%, #111113 60%, #0A0A0B 100%)",
}
ORIG_BG = "radial-gradient(80% 45% at 50% 40%, #5a2406 0%, #2a1408 45%, {DARK} 80%)".replace("{DARK}", DV.DARK)


def shot(path, bar, title, h=470, pos="top", fit=None):
    fit = fit or ("cover" if str(path).endswith(".jpg") else "contain")
    uri = Path(path).as_uri()
    return lambda: f"""<div class="bar">{DS.DOTS}<span style="margin-left:14px">{bar}</span></div>
    <div style="padding:30px 34px;background:#fff">
      <div style="font:800 44px 'DM Sans';color:{DS.DARK};margin-bottom:22px">{title}</div>
      <div style="height:{h}px;overflow:hidden;border-radius:6px;outline:5px solid #c4561c;outline-offset:6px">
        <img src="{uri}" style="width:100%;height:100%;object-fit:{fit};object-position:{pos};background:#fff"></div></div>"""


def badge(big, sub, logo="github"):
    return {"big": big, "sub": sub, "logo": logo, "side": "right"}

R = lambda n, f: A / n / "assets" / f
C = lambda n, f: B / "caps" / n / "real" / f
# PLAN[reel][version] = (headline html, screen or None to keep the reel's own DEVICE screen, badge). One entry per reel you make
# looks for. Reel "01" is a worked example (the invented take in takes.json): R("01", "file") is v5/public/reels/01/assets/file,
# C("01", "file") is caps/01/real/file. Replace it with your own reels.
PLAN = {
 "01": {
  "1": ("My inbox<br><b>sorts itself</b>", None, badge("1", "command")),
  "2": ("Zero<br><b>unread</b>", shot(R("01", "inbox_after.png"), "Mail", "After one run", 420, "top"), badge("0", "unread")),
  "3": ("Stop sorting<br><b>your mail</b>", shot(R("01", "rules.png"), "Rules", "What it keeps", 380, "center"), badge("Free", "open source")),
  "4": ("One command<br><b>every morning</b>", shot(C("01", "run.png"), "Terminal free", "The morning run", 400, "center"), badge("2", "minutes", "claude")),
  "5": ("Before you<br><b>open mail</b>", shot(R("01", "summary.png"), "Summary", "What needs you today", 400, "top"), badge("5", "to answer")),
 },
}

nn = sys.argv[1]; ks = sys.argv[2:] or list("12345")
picks_p = B / "thumbs/picks.json"; picks_bak = picks_p.read_text() if picks_p.exists() else None
c = json.loads((B / "work" / nn / "cuts.json").read_text())
spans = [(a, b) for a, b, _, si in c["cuts"] if c["kinds"][si] == "head" and b - a > 1.0]
total = sum(b - a - 0.6 for a, b in spans); times = []
for i in range(10):
    x = total * (i + 0.5) / 10
    for a, b in spans:
        if x <= b - a - 0.6: times.append(round(a + 0.3 + x, 2)); break
        x -= b - a - 0.6
base = dict(DS.DEVICE[nn]); thumb = B / f"out/thumbs/reel-{nn}-thumb.png"
keep = thumb.read_bytes() if thumb.exists() else None
try:
    for k in ks:
        head, scr, bdg = PLAN[nn][k]
        DS.DEVICE[nn] = {**base, "head": head, "badge": bdg, **({"screen": scr} if scr else {})}
        DV.CSS = DV.CSS.replace(DV.CSS[DV.CSS.index("background:", DV.CSS.index("body{")):DV.CSS.index("}", DV.CSS.index("body{"))], "background:" + BG[k])
        FACE = {}   # (reel, version) -> which of the ten face moments to use, when the default pick has a bad expression
        t = times[FACE.get((nn, k), [0, 1, 3, 5, 7][int(k) - 1]) % len(times)] if k != "1" else None
        sys.argv = ["thumb.py", nn] + (["--t", str(t)] if t else [])
        try: runpy.run_path(str(B / "thumb.py"), run_name="__main__")
        except SystemExit: pass
        dst = B / f"out/v5_versions/{nn}/cover-{nn}-v{k}.png"; shutil.copy2(thumb, dst); print("saved", dst.name, "face", t, flush=True)
finally:
    if picks_bak is not None: picks_p.write_text(picks_bak)
    if keep: thumb.write_bytes(keep)
