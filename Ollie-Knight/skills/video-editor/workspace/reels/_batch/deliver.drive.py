#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = [
#     "google-auth>=2.23.0",
#     "google-auth-oauthlib>=1.1.0",
#     "google-api-python-client>=2.100.0",
# ]
# ///
"""deliver.drive.py: the two Drive calls the google-drive skill's scripts do not have, using that skill's own login.

  deliver.drive.py find <name> --folder <id>     read only: files with exactly this name in the folder (not trashed)
  deliver.drive.py update <file_id> <local>      upload <local> as a new version of an existing file (same id, same link)

Prints one JSON object. Never deletes anything.
"""
import argparse
import json
import sys
from pathlib import Path

import os  # noqa: E402

# REEL_DRIVE_SKILL = the scripts folder of a Google Drive helper that provides core.client.get_client (no default)
if not os.environ.get("REEL_DRIVE_SKILL"):
    sys.exit("deliver.drive.py: set REEL_DRIVE_SKILL to the scripts folder of your Google Drive helper (it must provide core/client.py with get_client). Drive delivery is optional: without it reels are copied to the Desktop only.")
SKILL = Path(os.environ["REEL_DRIVE_SKILL"])
sys.path.insert(0, str(SKILL))

from core.client import get_client  # noqa: E402
from googleapiclient.http import MediaFileUpload  # noqa: E402

FIELDS = "id,name,size,createdTime,modifiedTime,webViewLink,ownedByMe,capabilities/canEdit,headRevisionId"


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    f = sub.add_parser("find"); f.add_argument("name"); f.add_argument("--folder", required=True)
    u = sub.add_parser("update"); u.add_argument("file_id"); u.add_argument("local")
    a = ap.parse_args()
    svc = get_client().service
    if a.cmd == "find":
        q = "name = '%s' and '%s' in parents and trashed = false" % (a.name.replace("\\", "\\\\").replace("'", "\\'"), a.folder)
        r = svc.files().list(q=q, fields=f"files({FIELDS})", orderBy="modifiedTime desc", pageSize=20,
                             supportsAllDrives=True, includeItemsFromAllDrives=True).execute()
        print(json.dumps({"ok": True, "files": r.get("files", [])}))
    else:
        media = MediaFileUpload(a.local, resumable=True)
        r = svc.files().update(fileId=a.file_id, media_body=media, fields=FIELDS, supportsAllDrives=True).execute()
        print(json.dumps({"ok": True, "file": r}))


if __name__ == "__main__":
    try:
        main()
    except Exception as e:  # report, never crash the delivery
        print(json.dumps({"ok": False, "error": str(e)[:500]}))
        sys.exit(1)
