#!/usr/bin/env python3
"""showcase/apply_proposal.py <NN> [--dry]: apply caps/<NN>/proposal.json to the reel plan.
to_full: scene numbers whose kind becomes a full screen showcase (scenes.py kind S; the build then uses caps/NN/f<k>.mp4).
headlines: {scene: [[l1, l2], ...]} new headlines for face scenes (one per beat). keys: extra caption key words (style_copy KEYS).
Rewrites the reel's SCENES entry in scenes.py and KEYS entry in style_copy.py in place (backups *.bak-proposal-NN), then rebuilds the
first edit cuts (build.py NN) so the scene kinds are current."""
import ast, json, re, shutil, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent.parent
n = sys.argv[1]; dry = "--dry" in sys.argv
prop = json.loads((HERE / "caps" / n / "proposal.json").read_text())
sys.path.insert(0, str(HERE))
import scenes as SCM  # noqa: E402
sc = [list(s) for s in SCM.SCENES[n]]
for k in prop.get("to_full", []):
    s = sc[int(k) - 1]
    if s[1] != "split":
        s[1] = "split"; s[2] = ["SHOW"] * len(s[0]); s[3] = "full screen showcase caps/%s/f%d.mp4" % (n, int(k))
for k, hl in (prop.get("headlines") or {}).items():
    if int(k) == len(sc):
        print(f"  headlines for scene {k} skipped: the last scene is the CTA, its keyword words are fixed"); continue
    s = sc[int(k) - 1]
    if s[1] == "head" and len(hl) == len(s[0]):
        s[2] = [tuple(x) for x in hl]
    else:
        print(f"  headlines for scene {k} skipped: kind {s[1]} or {len(hl)} lines for {len(s[0])} beats")
def lit(s):
    kind = "H" if s[1] == "head" else "S"
    return f"([{', '.join(map(str, s[0]))}], {kind}, {json.dumps(s[2], ensure_ascii=False) if kind == 'S' else '[' + ', '.join('(' + ', '.join(json.dumps(x, ensure_ascii=False) for x in t) + ')' for t in s[2]) + ']'}, {json.dumps(s[3], ensure_ascii=False) if s[3] else 'None'})"
entry = f' "{n}": [' + ",\n        ".join(lit(s) for s in sc) + "],"
src = (HERE / "scenes.py").read_text()
m = re.search(rf'^ "{n}": \[.*?\]\)?\],\s*$', src, re.M | re.S)
pat = re.compile(rf'^ "{n}": \[(?:.|\n)*?None\)\],\n', re.M)
mm = pat.search(src) or re.compile(rf'^ "{n}": \[(?:.|\n)*?\)\],\n', re.M).search(src)
if not mm:
    raise SystemExit("could not find the SCENES entry for " + n)
new_src = src[:mm.start()] + entry + "\n" + src[mm.end():]
ast.parse(new_src)
print("\n".join(f"  scene {i + 1}: {s[1]} {s[2]}" for i, s in enumerate(sc)))
if dry:
    raise SystemExit(0)
shutil.copy(HERE / "scenes.py", HERE / f"scenes.py.bak-proposal-{n}")
(HERE / "scenes.py").write_text(new_src)
keys = prop.get("keys") or []
if keys:
    st = (HERE / "style_copy.py").read_text()
    shutil.copy(HERE / "style_copy.py", HERE / f"style_copy.py.bak-proposal-{n}")
    st2, c = re.subn(rf'^    "{n}": \[(.*?)\],$', lambda m_: f'    "{n}": {json.dumps(sorted(set(ast.literal_eval("[" + m_.group(1) + "]")) | {k.lower() for k in keys}))},', st, count=1, flags=re.M)
    if c:
        (HERE / "style_copy.py").write_text(st2)
r = subprocess.run([sys.executable, str(HERE / "build.py"), n], capture_output=True, text=True, cwd=HERE)
(HERE / "work" / n / "build.log").write_text(r.stdout + r.stderr)
print("build.py", "ok" if r.returncode == 0 else "FAILED: " + (r.stdout + r.stderr)[-400:])
