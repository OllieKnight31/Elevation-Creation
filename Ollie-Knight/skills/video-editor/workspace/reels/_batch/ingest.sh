#!/bin/zsh
# grade + speed-up each chosen take from the card, upload to the editor, run its pipeline (one at a time)
cd "${0:A:h}" && source ./env.sh
need_server || exit 1
SPEED=${SPEED:-1.14}  # the foundation speed-up is baked into the upload, so the editor transcribes the faster take
[ $# -eq 0 ] && { echo "usage: ./ingest.sh <NN ...> (reel numbers from takes.json)"; exit 1; }
for n in "$@"; do
  read clip a b kw title <<< $(python3 -c "import json;t=json.load(open('takes.json'))['$n'];print(t['clip'],t['a'],t['b'],t['kw'],t['title'])")
  d=$RAW/$clip; mkdir -p $d
  if [ ! -f $d/project.json ]; then
    src=$(python3 -c "import json;t=json.load(open('takes.json'))['$n'];print(t.get('src') or ('${REEL_CARD:-}/'+t['clip']+'.MP4' if '${REEL_CARD:-}' else ''))")   # a take may name its own source (modes/longform.py, screen.py)
    # the grade suits Ollie's camera profile; a take with "grade": false (adopt.py) is only resized
    grade=$(python3 -c "import json;t=json.load(open('takes.json'))['$n'];print('scale=2304:1296:flags=lanczos' if t.get('grade') is False else \"curves=all='0/0 0.25/0.36 0.5/0.66 1/1',eq=saturation=1.1:contrast=1.04,scale=2304:1296:flags=lanczos\")")
    [ -n "$src" ] || { echo "$n: no source video: give the take a \"src\" path in takes.json (adopt.py does), or set REEL_CARD to the folder that holds your camera clips"; continue; }
    [ -f "$src" ] || { echo "$n: the source video is missing: $src"; continue; }
    # 2026-12-03: the card reader drops out mid-read (Input/output error) and leaves a short take; check the length and retry
    want=$(python3 -c "print(($b-$a)/$SPEED*0.98)"); ok=0
    for try in 1 2 3 4; do
      [ -f $d/cam.mp4 ] || ffmpeg -v error -y -ss $a -to $b -i "$src" -map 0:v:0 -map 0:a:0 -vf "$grade,setpts=PTS/$SPEED,fps=30,format=yuv420p" -af "atempo=$SPEED" -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 256k -ac 2 $d/cam.mp4 < /dev/null
      got=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $d/cam.mp4 2>/dev/null || echo 0)
      python3 -c "import sys;sys.exit(0 if float('${got:-0}' or 0)>=$want else 1)" && { ok=1; break; }
      echo "  $n: take came out short (${got}s of $want s), card read dropped; retry $try"; rm -f $d/cam.mp4; sleep 20
    done
    [ $ok = 1 ] || { echo "$n encode FAILED (card kept dropping)"; continue; }
    python3 -c "
import json
json.dump({'name':'AI Reel $n: $title ($clip)','brandSlug':'$BRAND_SLUG','format':'short','tier':'high','aspect':'9:16','variantsCount':1,'goal':'Instagram reel, keyword $kw. Talking head. Remove every retake, false starts and dead space. No stock b-roll, no end screen.','options':{'cutPreset':'natural','removeFillers':True,'removeRetakes':True,'brollSources':[],'brollMode':'suggest','voiceEnhance':False,'videoEnhance':'off','llm':'claude','visionLlm':'none','makeShorts':False,'shortsCount':3}},open('$d/meta.json','w'))"
    (cd $d && curl -s -X POST $API_BASE/api/projects -F "meta=<meta.json" -F "file=@cam.mp4" > project.json)
  fi
  pid=$(python3 -c "import json;print(json.load(open('$d/project.json'))['id'])") || { echo "$n upload FAILED"; continue; }
  rm -f $d/cam.mp4
  curl -s -X POST $API_BASE/api/projects/$pid/run -H 'content-type: application/json' -d '{}' > /dev/null
  for i in {1..480}; do sleep 5; [ $((i % 24)) = 0 ] && echo "  $n: still transcribing ($((i/12)) min; the first run downloads the speech model)"; [ -f $A/data/projects/$pid/work/transcript.json ] && break; done
  sleep 3
  for j in $(curl -s $API_BASE/api/jobs | python3 -c "import json,sys;[print(j['id']) for j in json.load(sys.stdin) if j.get('state') in ('running','queued') and j.get('projectId')=='$pid']"); do curl -s -X POST $API_BASE/api/jobs/$j/cancel > /dev/null; done
  st=$([ -f $A/data/projects/$pid/work/transcript.json ] && echo transcribed || echo NO_TRANSCRIPT)
  [ $st = transcribed ] && [ ! -f $A/data/projects/$pid/work/speed.json ] && echo "{\"speed\": $SPEED, \"from\": \"ingest\"}" > $A/data/projects/$pid/work/speed.json
  echo "$n $clip $pid $st $(df -h ~ | tail -1 | awk '{print $4}')"
done
echo ALLDONE
