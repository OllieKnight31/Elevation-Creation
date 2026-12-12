#!/usr/bin/env python3
"""restore_logos.py [--force]: download the brand logos again into showcase/logos/.

The logo files themselves are not part of this repo (they are other companies' trademarks). What is kept is the record of
where each one came from: logos/_sources.json (file name -> url, source, licence, trademark note) and logos/_hex.json
(brand colours). This script reads that record and fetches every file again from its own source, so scenes that use
showcase/logos/<name> and the kit link v5/public/shared/logos work on a new machine.

  1. every _sources.json entry that has a url: downloaded to logos/<file name>; the short sha1 on record is compared
  2. the plain glyphs in SIMPLE (Simple Icons, CC0 1.0, pinned version): downloaded as logos/<slug>.svg
Anything that could not be fetched is listed at the end with the command to fetch it by hand (showcase/logo.sh <name> <domain>).
A new brand is still added with showcase/fetch_logos.py --names "..." (it writes the record) or showcase/logo.sh.
Needs the internet once. Exit 1 when anything is still missing."""
import hashlib
import json
import sys
import urllib.request
from pathlib import Path

LOGOS = Path(__file__).resolve().parent / "logos"
SI = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/{}.svg"
# glyphs that were fetched by slug with logo.sh (no row in _sources.json)
SIMPLE = ["android", "apple", "blender", "discord", "elgato", "facebook", "gmail", "googleads", "googlechrome", "linux", "netflix",
          "telegram", "warp", "whatsapp", "windows"]
EXTRA = {"playwright.svg": "https://playwright.dev/img/playwright-logo.svg"}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def main():
    force = "--force" in sys.argv
    LOGOS.mkdir(exist_ok=True)
    src = json.loads((LOGOS / "_sources.json").read_text())
    jobs = [(name, d["url"], d.get("sha1")) for name, d in src.items() if isinstance(d, dict) and d.get("url")]
    jobs += [(name, url, None) for name, url in EXTRA.items()]
    jobs += [(f"{s}.svg", SI.format(s), None) for s in SIMPLE if f"{s}.svg" not in src]
    ok, changed, failed = 0, [], []
    for name, url, sha in jobs:
        dst = LOGOS / name
        if dst.exists() and dst.stat().st_size and not force:
            ok += 1
            continue
        try:
            b = get(url)
        except Exception as e:  # noqa: BLE001
            failed.append((name, url, str(e)[:80]))
            continue
        if not b:
            failed.append((name, url, "empty file"))
            continue
        dst.write_bytes(b)
        ok += 1
        if sha and hashlib.sha1(b).hexdigest()[:12] != sha:
            changed.append(name)
    print(f"{ok} of {len(jobs)} logos in {LOGOS}")
    if changed:
        print("the source now serves a different file than the one on record (check they still look right): " + ", ".join(changed))
    for name, url, why in failed:
        print(f"NOT FETCHED {name}: {why}\n   fetch by hand: showcase/logo.sh {name.split('.')[0]} <the brand's domain>   (source on record: {url})")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
