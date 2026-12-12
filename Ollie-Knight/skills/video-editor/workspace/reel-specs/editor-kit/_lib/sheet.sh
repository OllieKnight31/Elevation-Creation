#!/bin/zsh
# Contact sheet of a rendered alpha webm, composited over a mid-grey #808080 test card so transparency is visible.
# usage: sheet.sh <in.webm> <out.png> <frame> [<frame> ...]   (frames are local overlay frames at 30 fps)
# Decodes with libvpx-vp9 so the VP9 alpha plane is kept (the native decoder drops it).
set -e
IN=$1; OUT=$2; shift 2
SEL=""
for f in "$@"; do SEL="${SEL:+${SEL}+}eq(n\\,${f})"; done
N=$#
ffmpeg -hide_banner -loglevel error -y -c:v libvpx-vp9 -i "${IN}" -f lavfi -i "color=c=0x808080:s=1080x1920:r=30" \
  -filter_complex "[1:v][0:v]overlay=shortest=1:format=auto,select='${SEL}',scale=270:480,tile=${N}x1" \
  -frames:v 1 -fps_mode passthrough "${OUT}"
echo "${OUT}"
