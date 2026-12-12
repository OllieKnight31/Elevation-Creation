#!/usr/bin/env python3
"""deliver.py <NN ...>: hand a finished styled reel over, after it has passed its gates and has its cover.

For each reel:
  1. Finder: a real copy (new file, never a hard link) of out/styled/reel-NN-<kw>-<s>.mp4 into ~/Desktop/Finished reels/,
     checked (different inode, one link, same size and SHA-256), then shown in Finder with `open -R`.
  2. Google Drive: into the "Styled reels" folder. If a file of the same name is already there it gets a new version
     (same file id, same link), so no duplicates. Nothing on Drive is ever deleted.
  3. Editable timeline: reel-NN-<kw>.xml (Premiere), reel-NN-<kw>.fcpxml (Resolve / Final Cut) and reel-NN-<kw>.srt
     next to the copy, made from editor variant 2 (the one render_styled.sh renders) by deliver.export.mts.
  4. reel-NN-<kw>.delivery.json next to the copy (and work/<NN>/delivery.json for a real reel) with every path,
     the Drive link and what each step did.

Options:
  --src <file>      deliver this file instead of out/styled/ (testing); work/<NN>/delivery.json is then not written
  --dest <dir>      instead of ~/Desktop/Finished reels
  --dry-run         Drive: look up the folder (read only) and say what would happen, upload nothing
  --no-drive / --no-timeline / --no-reveal    switch a step off
  --drive-name <n>  name on Drive instead of the file name
  --camera          timeline uses the raw camera picture even when the styled plate is still there
Switch the whole thing off in the automatic run with DELIVER=0.
Exit code: 0 when every reel was copied, 1 otherwise. Drive and timeline problems are recorded, never fatal.
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import paths as P  # noqa: E402
APP = P.APP
# Drive: set REEL_DRIVE_FOLDER (a Drive folder id) to switch the upload on; empty = Desktop copy only.
# REEL_DRIVE_UPLOAD = an optional upload script (run with `uv run --script <it> <file> --folder <id> --name <name> --json`),
# tried when the direct uploader (work/_remake/agents/lead/drive_up.py, needs REEL_DRIVE_CREDS) fails.
DRIVE_FOLDER = os.environ.get("REEL_DRIVE_FOLDER") or ""
UPLOAD = Path(os.environ.get("REEL_DRIVE_UPLOAD") or HERE / ".no-drive-upload-script")
DEST = Path.home() / "Desktop/Finished reels"
VARIANT = 2


def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def real_copy(src: Path, dst: Path) -> dict:
    """Byte copy through a temp file then an atomic rename. Never a link: the result has its own inode."""
    tmp = dst.with_name("." + dst.name + ".part")
    with open(src, "rb") as a, open(tmp, "wb") as b:
        shutil.copyfileobj(a, b, 8 << 20)
    shutil.copystat(src, tmp)
    os.replace(tmp, dst)
    s, d = src.stat(), dst.stat()
    ok = s.st_ino != d.st_ino and d.st_nlink == 1 and s.st_size == d.st_size
    h1, h2 = sha256(src), sha256(dst)
    if not ok or h1 != h2:
        raise RuntimeError(f"copy check failed: inode {s.st_ino}/{d.st_ino}, links {d.st_nlink}, size {s.st_size}/{d.st_size}, sha match {h1 == h2}")
    return {"path": str(dst), "bytes": d.st_size, "sha256": h2, "inode": d.st_ino, "srcInode": s.st_ino, "links": d.st_nlink}


def run_json(cmd, timeout=900):
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    line = next((l for l in reversed(r.stdout.strip().splitlines()) if l.startswith("{")), "")
    try:
        out = json.loads(line) if line else None
    except json.JSONDecodeError:
        out = None
    if out is None:
        # upload.py --json prints a multi-line object
        try:
            out = json.loads(r.stdout[r.stdout.index("{"):])
        except Exception:
            out = None
    return r.returncode, out, (r.stderr or r.stdout)[-600:]


def drive_step(local: Path, name: str, dry: bool) -> dict:
    found_rc, found, err = run_json(["uv", "run", "--quiet", "--script", str(HERE / "deliver.drive.py"), "find", name, "--folder", DRIVE_FOLDER], 180)
    if not found or not found.get("ok"):
        if dry:
            return {"status": "dry-run", "action": "unknown (lookup failed)", "lookupError": (found or {}).get("error") or err, "folder": DRIVE_FOLDER, "name": name}
        return {"status": "failed", "error": "folder lookup failed: " + ((found or {}).get("error") or err)}
    same = found["files"]
    if same:
        target = same[0]  # newest of that name in that folder
        extra = [f["id"] for f in same[1:]]
        if not (target.get("ownedByMe") or target.get("capabilities", {}).get("canEdit")):
            return {"status": "failed", "error": f"a file named {name} is already in the folder but we cannot edit it ({target['id']})"}
        res = {"action": "new version of existing file", "id": target["id"], "link": target.get("webViewLink"), "duplicatesLeftAlone": extra}
        if dry:
            return {"status": "dry-run", **res}
        rc, out, err = run_json(["uv", "run", "--quiet", "--script", str(HERE / "deliver.drive.py"), "update", target["id"], str(local)])
        if not out or not out.get("ok"):
            return {"status": "failed", **res, "error": (out or {}).get("error") or err}
        f = out["file"]
        return {"status": "done", **res, "link": f.get("webViewLink") or res["link"], "revision": f.get("headRevisionId"), "bytes": f.get("size")}
    res = {"action": "new upload", "folder": DRIVE_FOLDER, "name": name}
    if dry:
        rc, out, err = run_json(["uv", "run", "--quiet", "--script", str(UPLOAD), str(local), "--folder", DRIVE_FOLDER, "--name", name, "--dry-run"], 120)
        return {"status": "dry-run", **res, "uploadPy": err.strip() if rc == 0 else f"upload.py --dry-run exit {rc}: {err.strip()}"}
    # 2026-11-26: the skill's upload.py hung for hours on 87 and 91; the direct uploader (REEL_DRIVE_CREDS) goes first now
    try:
        rc, out, err = run_json(["python3", "-I", str(HERE / "work/_remake/agents/lead/drive_up.py"), str(local), DRIVE_FOLDER, name], 900)
    except subprocess.TimeoutExpired:
        rc, out, err = 1, None, "drive_up.py timed out"
    if rc != 0 or not out or not out.get("id"):
        try:
            rc, out, err = run_json(["uv", "run", "--quiet", "--script", str(UPLOAD), str(local), "--folder", DRIVE_FOLDER, "--name", name, "--json"])
        except subprocess.TimeoutExpired:
            return {"status": "failed", **res, "error": "both uploaders timed out"}
    if rc != 0 or not out or not out.get("id"):
        return {"status": "failed", **res, "error": err}
    return {"status": "done", **res, "id": out["id"], "link": out.get("web_view_link") or out.get("webViewLink")}


def timeline_step(n: str, base: Path, cover_offset: float, camera: bool) -> dict:
    edl_main = HERE / f"work/{n}/edl.json"
    if not edl_main.exists():
        return {"status": "failed", "error": f"no work/{n}/edl.json, so no editor project is known for this reel"}
    pid = json.loads(edl_main.read_text())["projectId"]
    pdir = APP / "data/projects" / pid
    edl = pdir / f"variants/{VARIANT}.edl.json"
    src = "project variant 2"
    if not edl.exists():
        edl, src = HERE / f"work/{n}/edl.style.json", "work edl.style.json"
    if not edl.exists():
        return {"status": "failed", "projectId": pid, "error": "no styled EDL (variant 2 or work edl.style.json)"}
    tsx = APP / "node_modules/.bin/tsx"
    cmd = [str(tsx), str(HERE / "deliver.export.mts"), str(edl), str(pdir), str(base), "--offset", str(cover_offset)] + (["--camera"] if camera else [])
    rc, out, err = run_json(cmd, 300)
    if rc != 0 or not out or not out.get("ok"):
        return {"status": "failed", "projectId": pid, "error": err}
    lint = {}
    if shutil.which("xmllint"):
        for k in ("xml", "fcpxml"):
            lint[k] = subprocess.run(["xmllint", "--noout", out[k]], capture_output=True).returncode == 0
    return {"status": "done", "projectId": pid, "variant": VARIANT, "edl": str(edl), "edlFrom": src, "xml": out["xml"], "fcpxml": out["fcpxml"], "srt": out["srt"],
            "picture": out["picture"], "srtOffsetSec": cover_offset, "srtCues": out["cues"], "xmlWellFormed": lint, "missingMedia": out["missing"], "notes": out["notes"] +
            ["captions and graphics are HTML overlays in the finished reel and are not on the timeline; the SRT carries the words",
             "the timeline starts at the first frame of the edit; the finished reel has 0.1 s of cover in front" if cover_offset else "no cover offset"]}


def deliver(n: str, a) -> bool:
    takes = json.loads((HERE / "takes.json").read_text())
    if n not in takes:
        print(f"{n}: not in takes.json"); return False
    kw = takes[n]["kw"].lower()
    sys.path.insert(0, str(HERE))
    import styles
    s = styles.style_for(n)
    real = HERE / f"out/styled/reel-{n}-{kw}-{s}.mp4"
    src = Path(a.src).expanduser().resolve() if a.src else real
    if not src.exists():
        print(f"{n}: nothing to deliver, {src} is not there"); return False
    dest = (Path(a.dest).expanduser() if a.dest else DEST).resolve()
    dest.mkdir(parents=True, exist_ok=True)
    stem = f"reel-{n}-{kw}"
    # 2026-11-21, Ollie: the Desktop folder holds the videos only. Timelines, subtitles and the record go to out/delivered.
    side = dest if a.dest else HERE / "out/delivered"
    side.mkdir(parents=True, exist_ok=True)
    rec = {"reel": n, "keyword": kw.upper(), "style": s, "title": takes[n].get("title"), "deliveredAt": dt.datetime.now().astimezone().isoformat(timespec="seconds"),
           "source": str(src), "test": bool(a.src)}
    try:
        rec["copy"] = real_copy(src, dest / src.name)
    except Exception as e:
        rec["copy"] = {"status": "failed", "error": str(e)}
        print(f"{n}: COPY FAILED {e}")
        (side / f"{stem}.delivery.json").write_text(json.dumps(rec, indent=2))
        return False
    print(f"{n}: copied to {rec['copy']['path']} (own inode, sha256 checked)")
    if not a.no_reveal:
        subprocess.run(["open", "-R", rec["copy"]["path"]])
    if a.no_drive:
        rec["drive"] = {"status": "off"}
    else:
        try:
            rec["drive"] = drive_step(Path(rec["copy"]["path"]), a.drive_name or src.name, a.dry_run)
        except Exception as e:
            rec["drive"] = {"status": "failed", "error": str(e)}
        d = rec["drive"]
        print(f"{n}: Drive {d['status']}: {d.get('action', '')} {d.get('link') or ''} {d.get('error') or ''}".rstrip())
    if a.no_timeline:
        rec["timeline"] = {"status": "off"}
    else:
        cover = 0.1 if (HERE / "out/styled/_nocover" / src.name).exists() and not a.src else 0.0
        try:
            rec["timeline"] = timeline_step(n, side / stem, cover, a.camera)
        except Exception as e:
            rec["timeline"] = {"status": "failed", "error": str(e)}
        t = rec["timeline"]
        print(f"{n}: timeline {t['status']}: " + (f"{t['xml']} , {t['fcpxml']} , {t['srt']} ({t['picture']}, {t['srtCues']} cues)" if t["status"] == "done" else t.get("error", "")))
    out = side / f"{stem}.delivery.json"
    out.write_text(json.dumps(rec, indent=2))
    if not a.src:
        (HERE / f"work/{n}/delivery.json").write_text(json.dumps(rec, indent=2))
    print(f"{n}: DELIVERED, record {out}")
    return True


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("reels", nargs="+")
    ap.add_argument("--src"); ap.add_argument("--dest")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--no-drive", action="store_true"); ap.add_argument("--no-timeline", action="store_true"); ap.add_argument("--no-reveal", action="store_true")
    ap.add_argument("--camera", action="store_true")
    ap.add_argument("--drive-name", help="name on Drive (default: the file name)")
    a = ap.parse_args()
    if not DRIVE_FOLDER or not UPLOAD.exists():      # no Drive set up on this machine: deliver to the Desktop only
        a.no_drive = True
    if os.environ.get("DELIVER", "1") == "0":
        print("DELIVER=0, delivery switched off"); return 0
    if a.src and len(a.reels) > 1:
        ap.error("--src takes one reel")
    ok = all([deliver(__import__('re').match(r'\d+', r).group(), a) for r in a.reels])
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
