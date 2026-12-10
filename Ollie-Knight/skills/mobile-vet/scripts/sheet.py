#!/usr/bin/env python3
"""Contact sheets so Claude can look at many mobile screenshots at once.
   python3 sheet.py <shots-dir> [device-prefix] [per-sheet]
   Writes sheet0.png, sheet1.png ... next to the shots folder and prints what each holds."""
import glob, os, sys
from PIL import Image

shots = sys.argv[1]
prefix = sys.argv[2] if len(sys.argv) > 2 else ''
per = int(sys.argv[3]) if len(sys.argv) > 3 else 6
files = sorted(glob.glob(os.path.join(shots, f'{prefix}*.png')))
out = os.path.dirname(os.path.abspath(shots))
H = 1100
for k in range(0, len(files), per):
    ims = [Image.open(f) for f in files[k:k + per]]
    ims = [i.resize((max(1, int(i.width * H / i.height)), H)) for i in ims]
    sheet = Image.new('RGB', (sum(i.width for i in ims) + 12 * len(ims), H), 'white')
    x = 0
    for i in ims:
        sheet.paste(i, (x, 0)); x += i.width + 12
    path = os.path.join(out, f'sheet{prefix}{k // per}.png')
    sheet.save(path)
    print(path, [os.path.basename(f) for f in files[k:k + per]])
