#!/usr/bin/env python3
"""style_sheet.py <NN> <mp4> [out.jpg]: the contact sheet of a styled reel, one labelled frame for every thing worth looking at:
each scene once its graphics have settled, a caption with its key word in each scene, each number pop, the CTA, and the
middle of every scene change. Default output: out/styled/reel-<NN>-sheet.jpg. Read every frame before calling a reel done."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
N, MP4 = __import__('re').match(r'\d+', sys.argv[1]).group(), sys.argv[2]
OUT = Path(sys.argv[3]) if len(sys.argv) > 3 else HERE / "out/styled" / f"reel-{N}-sheet.jpg"
plan = json.loads((HERE / "work" / N / "style.json").read_text())
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", MP4], capture_output=True, text=True).stdout.strip())

shots = []
for sc in plan["scenes"]:
    a, b = sc["start"], min(sc["end"], dur)
    shots.append((min(b - 0.2, a + 0.9), f"{sc['scene']} {sc['kind']}"))
    keyed = [p for p in plan["pages"] if p["scene"] == sc["scene"] - 1 and p["key"]]
    if keyed:
        p = keyed[len(keyed) // 2]
        kt = next(w["t0"] for w in p["words"] if w["id"] == p["key"])
        shots.append((min(p["end"] - 0.04, kt + 0.32), f"{sc['scene']} key word"))
    if sc.get("pop"):
        shots.append((min(sc["pop"]["until"] - 0.1, sc["pop"]["at"] + 1.0), f"{sc['scene']} number pop"))
    if sc["kind"] == "cta":
        shots.append((b - 0.6, f"{sc['scene']} cta end"))
    if sc["scene"] < len(plan["scenes"]):
        shots.append((b - 0.07, f"cut {sc['scene']} to {sc['scene'] + 1}, before"))
        shots.append((b + 0.1, f"cut {sc['scene']} to {sc['scene'] + 1}, after"))
shots.sort()
tw, th, pad, cols = 324, 576, 8, 8
rows = (len(shots) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + 34 + pad) + pad), (24, 24, 26))
d = ImageDraw.Draw(sheet)
tmp = OUT.parent / f".sheet-{N}.png"
OUT.parent.mkdir(parents=True, exist_ok=True)
for i, (t, label) in enumerate(shots):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(0, t):.3f}", "-i", MP4, "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)], check=True)
    x, y = pad + (i % cols) * (tw + pad), pad + (i // cols) * (th + 34 + pad)
    sheet.paste(Image.open(tmp), (x, y))
    d.text((x + 2, y + th + 6), f"{t:5.2f}s  {label}", fill=(235, 235, 235))
tmp.unlink(missing_ok=True)
sheet.save(OUT, quality=88)
print(f"{OUT}: {len(shots)} frames")
for t, label in shots:
    print(f"  {t:6.2f}  {label}")
