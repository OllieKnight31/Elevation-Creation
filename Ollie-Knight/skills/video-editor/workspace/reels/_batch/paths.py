"""Where everything lives, worked out from this file's own location, so the pipeline runs from any clone on any Mac.

Layout (the same on Ollie's Mac and in the repo):
  <root>/reels/_batch/         this folder (the reel pipeline)
  <root>/ai-video-editor/app/  the editor app (server, renderer, Python pipeline)
  <root>/raw/<clip>/           one folder per take with its editor project id
Overrides (env): VEDIT_ROOT, VEDIT_PORT, VEDIT_HOME_ENV.
Shell scripts get the same values from env.sh."""
import json
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = Path(os.environ.get("VEDIT_ROOT") or HERE.parent.parent)
APP = ROOT / "ai-video-editor/app"
RAW = ROOT / "raw"
PORT = int(os.environ.get("VEDIT_PORT") or 4310)
API = f"http://localhost:{PORT}"


def _first(*cands):
    return next((p for p in cands if p.exists()), cands[-1])


# the editor kit (kitlib, validate_edl, transitions) and the reel scripts: Ollie's working copy first, then the repo copy
KIT = _first(ROOT / ".swarm/2026-11-14-reel-edit-specs/editor-kit", ROOT / "reel-specs/editor-kit")
SCRIPTS = _first(ROOT / ".swarm/2026-11-14-reel-edit-specs/scripts-v2", ROOT / "reel-specs/scripts-v2")
# a shared env file with API keys (optional). app/.env is the normal place.
# Set VEDIT_HOME_ENV to its full path to use one; unset means there is none (a path that never exists, so every read is skipped).
HOME_ENV = Path(os.environ.get("VEDIT_HOME_ENV") or HERE / ".no-shared-env")
BRAND_CONFIG = ROOT / "brand.config.json"


def brand():
    """{"slug", "name"} of whoever owns this copy: brand.config.json (written by setup.mjs) when it exists, else Ollie's."""
    try:
        d = json.loads(BRAND_CONFIG.read_text())
        return {"slug": d["slug"], "name": d.get("name") or d["slug"], "own": True}
    except (OSError, ValueError, KeyError):
        return {"slug": "ainable", "name": "Ainable", "own": False}


def env_value(key):
    """A key from the environment, then app/.env, then the shared env file. None when unset or a placeholder."""
    v = os.environ.get(key)
    if v:
        return v
    for f in (APP / ".env", HOME_ENV):
        try:
            for line in f.read_text().splitlines():
                if line.startswith(key + "="):
                    v = line.split("=", 1)[1].strip().strip('"').strip("'")
                    if v:
                        return v
        except OSError:
            pass
    return None


if __name__ == "__main__":   # python3 paths.py  ->  shell assignments for env.sh
    b = brand()
    print(f'ROOT="{ROOT}"; A="{APP}"; RAW="{RAW}"; KIT="{KIT}"; VEDIT_PORT={PORT}; API_BASE="localhost:{PORT}"; BRAND_SLUG="{b["slug"]}"; BRAND_NAME="{b["name"]}"')
