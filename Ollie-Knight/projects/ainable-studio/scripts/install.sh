#!/bin/bash
# Installs the packaged app into /Applications, signed with the local identity.
#
# The signature matters: macOS ties screen-recording, camera, microphone and
# accessibility grants to the app's designated requirement, which for this
# identity is "identifier + certificate leaf". Signing every rebuild with the
# same identity and the same identifiers means the permissions you granted once
# keep working, instead of macOS treating each build as a brand-new app.
set -euo pipefail

SRC="release/mac-universal/Ainable Studio.app"
DEST="/Applications/Ainable Studio.app"

[ -d "$SRC" ] || { echo "no build at $SRC — run 'npm run dist' first" >&2; exit 1; }
bash "$(dirname "${BASH_SOURCE[0]}")/sign-stable.sh" "$SRC"

echo "→ installing to $DEST"
pkill -f "Ainable Studio.app/Contents/MacOS/Ainable Studio" 2>/dev/null || true
sleep 1
rm -rf "$DEST"
cp -R "$SRC" "$DEST"

echo "→ designated requirement (this is what TCC remembers):"
codesign -d -r- "$DEST" 2>&1 | tail -1
