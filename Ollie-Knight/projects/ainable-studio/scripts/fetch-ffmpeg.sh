#!/bin/bash
# Builds vendor/bin/ffmpeg: one universal binary (Apple silicon + Intel) from the
# ffmpeg-static project's prebuilt binaries. It is too large for git, so a fresh
# checkout runs this once after `npm install`.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
TAG="$(node -p "require('./node_modules/ffmpeg-static/package.json')['ffmpeg-static']['binary-release-tag']")"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
curl -fsSL -o "$TMP/x64.gz" "https://github.com/eugeneware/ffmpeg-static/releases/download/$TAG/ffmpeg-darwin-x64.gz"
gunzip "$TMP/x64.gz"
mkdir -p vendor/bin
lipo -create node_modules/ffmpeg-static/ffmpeg "$TMP/x64" -output vendor/bin/ffmpeg
chmod +x vendor/bin/ffmpeg
echo "built vendor/bin/ffmpeg ($(lipo -archs vendor/bin/ffmpeg))"
