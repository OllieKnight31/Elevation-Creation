"""merge_plan.py NN [NN ...]: fold caps/NN/plan.json (written by a reel agent, showcase/NEW-REEL-BRIEF.md) into takes.json, beats.py,
scenes.py, style_copy.py (KEYS, FIXES), thumbs/scenes.py and fixes.py. Skips a reel already present in beats.py. Backs every file up
once as <file>.bak-newreels."""
import json
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[2]


def backup(p):
    b = p.with_name(p.name + ".bak-newreels")
    if not b.exists():
        shutil.copy(p, b)


def insert_before_close(path, anchor_re, text):
    """Insert text just before the closing brace of the dict that holds anchor_re."""
    s = path.read_text()
    m = re.search(anchor_re, s, re.M)
    if not m:
        raise SystemExit(f"{path.name}: anchor {anchor_re} not found")
    close = s.index("\n}", m.end())
    path.write_text(s[:close] + "\n" + text.rstrip("\n") + s[close:])


def q(t):
    return json.dumps(t, ensure_ascii=False)


for n in sys.argv[1:]:
    p = json.loads((HERE / f"caps/{n}/plan.json").read_text())
    beats_py = HERE / "beats.py"
    if re.search(rf'^ "{n}":', beats_py.read_text(), re.M):
        print(f"{n}: already merged")
        continue
    for f in ("takes.json", "beats.py", "scenes.py", "style_copy.py", "thumbs/scenes.py", "fixes.py"):
        backup(HERE / f)
    t = json.loads((HERE / "takes.json").read_text())
    t[n] = {**t.get(n, {}), **{k: p["take"][k] for k in ("clip", "a", "b", "kw", "title", "style", "note") if k in p["take"]}}  # keeps adopt.py's src/grade/head_row
    (HERE / "takes.json").write_text(json.dumps(t, indent=1))
    beats = ",".join(f"({b[0]},{b[1]},{b[2]})" for b in p["beats"])
    insert_before_close(beats_py, r'^BEATS = \{', f' "{n}": [{beats}],')
    rows = []
    for bs, kind, text, brief in p["scenes"]:
        if kind == "H":
            tx = "[" + ", ".join(f"({q(a)}, {q(b)})" for a, b in text) + "]"
        else:
            tx = "[" + ", ".join(q(x) for x in text) + "]"
        rows.append(f"([{', '.join(str(x) for x in bs)}], {kind}, {tx}, {q(brief) if brief else 'None'})")
    insert_before_close(HERE / "scenes.py", r'^SCENES = \{', f' "{n}": [' + ",\n        ".join(rows) + "],")
    sc = HERE / "style_copy.py"
    insert_before_close(sc, r'^KEYS = \{', f'    "{n}": {q(p.get("keys", []))},')
    fx = p.get("fixes") or {"clawed": "Claude", "claw": "Claude", "chatgbt": "ChatGPT", "claw's": "Claude's"}
    insert_before_close(sc, r'^FIXES = \{', f'    "{n}": {fx!r},')   # repr: a None (hide the word) must stay Python
    cov = p.get("cover") or [{"brand": "title", "l1": p["take"]["title"][:14], "l2": ""}]
    cov_txt = "[" + ", ".join("{" + ", ".join(f"{q(k)}: {q(v)}" for k, v in c.items()) + "}" for c in cov) + "]"
    insert_before_close(HERE / "thumbs/scenes.py", r'^BRAND_SCENES = \{', f'    "{n}": {cov_txt},')
    if p.get("hook_scene"):
        with open(HERE / "fixes.py", "a") as f:
            f.write(f'TUNE.setdefault("{n}", {{}})["hook_scene"] = {int(p["hook_scene"])}   # new reel {n}: the hook card plays this showcase\n')
    print(f"{n}: merged ({len(p['beats'])} beats, {len(p['scenes'])} scenes, kw {p['take']['kw']})")
