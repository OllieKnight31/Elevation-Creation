#!/usr/bin/env python3
"""Validate an editor-kit edl.json against the editor app's schema. Exits non-zero on any error.

Two independent gates, both must pass:
  1. JSON Schema: app/pipeline/vedit/schemas/edl.schema.json (draft 2020-12) with the `jsonschema` package.
     If the running Python lacks it, the script re-runs itself with app/pipeline/.venv/bin/python (has jsonschema 4.26).
  2. zod: app/shared/src/edl.ts `Edl` plus ext.multicam / ext.polish schemas, via _lib/validate_edl_zod.mts and the app's tsx.
     Pass --no-zod to skip (only when node is unavailable; a kit is not done until both pass).

usage: python3 editor-kit/_lib/validate_edl.py editor-kit/reel-NN/edl.json [--no-zod]
"""
import json
import os
import subprocess
import sys
from pathlib import Path

# <ROOT>/reel-specs/editor-kit/_lib/ -> <ROOT>/ai-video-editor/app (override: VEDIT_APP)
APP = Path(os.environ.get("VEDIT_APP") or Path(__file__).resolve().parents[3] / "ai-video-editor/app")
SCHEMA = APP / "pipeline/vedit/schemas/edl.schema.json"
VENV_PY = APP / "pipeline/.venv/bin/python"
HERE = Path(__file__).resolve().parent


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        print(__doc__)
        return 2
    edl_path = Path(args[0]).resolve()
    try:
        import jsonschema  # noqa: F401
    except ImportError:
        if VENV_PY.exists() and os.environ.get("KIT_REEXEC") != "1":
            env = dict(os.environ, KIT_REEXEC="1")
            return subprocess.call([str(VENV_PY), "-I", __file__, *sys.argv[1:]], env=env)
        print("ERROR: jsonschema not installed and app venv not found")
        return 2
    import jsonschema

    data = json.loads(edl_path.read_text())
    schema = json.loads(SCHEMA.read_text())
    v = jsonschema.Draft202012Validator(schema)
    errs = sorted(v.iter_errors(data), key=lambda e: list(e.path))
    for e in errs:
        print(f"JSONSCHEMA {'/'.join(str(p) for p in e.path) or '(root)'}: {e.message[:300]}")
    ok = not errs
    if ok:
        print(f"JSONSCHEMA OK ({SCHEMA.relative_to(APP)})")

    if "--no-zod" not in sys.argv:
        tsx = APP / "node_modules/.bin/tsx"
        r = subprocess.run([str(tsx), str(HERE / "validate_edl_zod.mts"), str(edl_path)], cwd=APP, capture_output=True, text=True)
        out = (r.stdout + r.stderr).strip()
        print(out if out else f"zod exited {r.returncode}")
        ok = ok and r.returncode == 0
    print("VALID" if ok else "INVALID", edl_path)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
