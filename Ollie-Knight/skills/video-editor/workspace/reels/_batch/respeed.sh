#!/bin/zsh
# respeed.sh <NN...>: the foundation speed-up. Re-cuts the take at SPEED (pitch kept) and swaps it into the editor project,
# so every later step (cuts, captions, animations, transitions) is timed on the faster footage. Safe to re-run: skips done projects.
cd "${0:A:h}" && source ./env.sh
SPEED=${SPEED:-1.14}
GRADE="curves=all='0/0 0.25/0.36 0.5/0.66 1/1',eq=saturation=1.1:contrast=1.04,scale=2304:1296:flags=lanczos"
for n in "$@"; do
  read clip a b <<< $(python3 -c "import json;t=json.load(open('takes.json'))['$n'];print(t['clip'],t['a'],t['b'])")
  pid=$(python3 -c "import json;print(json.load(open('$RAW/$clip/project.json'))['id'])") || { echo "$n NO PROJECT"; continue; }
  P=$A/data/projects/$pid
  [ -f $P/work/speed.json ] && { echo "$n already at $(cat $P/work/speed.json)"; continue; }
  card=$(python3 -c "import json;t=json.load(open('takes.json'))['$n'];print(t.get('src') or ('${REEL_CARD:-}/'+t['clip']+'.MP4' if '${REEL_CARD:-}' else ''))")   # a take may name its own source (modes/longform.py, screen.py)
  [ "$(python3 -c "import json;print(json.load(open('takes.json'))['$n'].get('grade'))")" = False ] && GRADE="scale=2304:1296:flags=lanczos"
  if [ -f "$card" ] && [ -z "$FAST" ]; then   # FAST=1: speed the already graded upload instead of re-reading the card
    ffmpeg -v error -y -ss $a -to $b -i "$card" -map 0:v:0 -map 0:a:0 -vf "$GRADE,setpts=PTS/$SPEED,fps=30,format=yuv420p" -af "atempo=$SPEED" -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 256k -ac 2 $P/source/raw_fast.mp4 || { echo "$n encode FAILED"; continue; }
    from=card
  else
    ffmpeg -v error -y -i $P/source/raw.mp4 -vf "setpts=PTS/$SPEED,fps=30,format=yuv420p" -af "atempo=$SPEED" -c:v libx264 -preset veryfast -crf 16 -c:a aac -b:a 256k -ac 2 $P/source/raw_fast.mp4 || { echo "$n encode FAILED"; continue; }
    from=existing-upload
  fi
  want=$(python3 -c "print(round(($b - $a) / $SPEED, 2))"); got=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $P/source/raw_fast.mp4 2>/dev/null || echo 0)
  if python3 -c "import sys;sys.exit(0 if float('$got' or 0) >= float('$want') - 0.5 else 1)"; then :; else
    echo "$n SHORT READ ($got s of $want s): the card dropped out, raw.mp4 left as it was"; rm -f $P/source/raw_fast.mp4; continue; fi
  mv $P/source/raw_fast.mp4 $P/source/raw.mp4
  ffmpeg -v error -y -i $P/source/raw.mp4 -vf "scale=1280:720" -r 30 -c:v libx264 -preset fast -crf 23 -c:a aac -b:a 128k $P/work/proxy.mp4
  ffmpeg -v error -y -i $P/source/raw.mp4 -vn -ac 1 -ar 16000 -c:a pcm_s16le $P/work/audio.wav
  python3 - $P $SPEED <<'PY'
import json, sys, shutil, os
p, sp = sys.argv[1], float(sys.argv[2])
t = p + "/work/transcript.json"
if not os.path.exists(p + "/work/transcript_1x.json"):
    shutil.copy(t, p + "/work/transcript_1x.json")
d = json.load(open(p + "/work/transcript_1x.json"))
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ("start", "end") and isinstance(v, (int, float)):
                o[k] = round(v / sp, 3)
            else:
                walk(v)
    elif isinstance(o, list):
        for x in o:
            walk(x)
walk(d)
json.dump(d, open(t, "w"))
PY
  echo "{\"speed\": $SPEED, \"from\": \"$from\"}" > $P/work/speed.json
  echo "$n $clip sped x$SPEED from $from: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $P/source/raw.mp4)s"
done
echo RESPEED_DONE
