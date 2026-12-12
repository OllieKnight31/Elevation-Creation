#!/bin/zsh
# push.sh <NN> <draft|final>: attach/refresh the screen source, PUT the EDL, render, copy the result to out/
cd "${0:A:h}" && source ./env.sh
n=$1; q=${2:-draft}; b=${n%%[a-z]*}   # n may carry a version letter (05b); b is the reel number
clip=$(python3 -c "import json;print(json.load(open('takes.json'))['$b']['clip'])"); kw=$(python3 -c "import json;print(json.load(open('takes.json'))['$b']['kw'].lower())")
pid=$(python3 -c "import json;print(json.load(open('$RAW/$clip/project.json'))['id'])")
P=$A/data/projects/$pid; API=$API_BASE/api/projects/$pid
wait_job() { for i in {1..200}; do st=$(curl -s $API_BASE/api/jobs/$1 | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('state'),'|',str(d.get('error') or '')[:300],'|',json.dumps(d.get('result'))[:300])"); case $st in done*|error*|failed*|cancel*) echo $st; return;; esac; sleep 5; done; echo TIMEOUT; }
if [ ! -d $P/sources/screen1 ]; then
  curl -s -X POST $API/multicam/sources -F "files[]=@work/$n/screen.mp4" -F "roles=screen" -F "labels=Screen captures" > /dev/null
  j=$(curl -s -X POST $API/multicam/sync -H 'content-type: application/json' -d '{"apply":false}' | python3 -c "import json,sys;print(json.load(sys.stdin)['jobId'])")
  echo "sync: $(wait_job $j)"
else
  cp work/$n/screen.mp4 $P/sources/screen1/raw.mp4
  ffmpeg -v error -y -i work/$n/screen.mp4 -vf "scale=720:640,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac $P/sources/screen1/proxy.mp4
fi
mkdir -p $P/cache/lib && cp -Rn $A/library/music $A/library/sfx $P/cache/lib/ 2>/dev/null
r=$(curl -s -X PUT $API/variants/0 -H 'content-type: application/json' --data-binary @work/$n/edl.json | head -c 200); case $r in *schema*) ;; *) echo "PUT: $r";; esac
for try in 1 2 3 4 5 6 7 8; do
  until curl -s -m 15 -o /dev/null https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js; do sleep 20; done   # overlays fetch their library at render time
  j=$(curl -s -X POST $API/variants/0/render -H 'content-type: application/json' -d "{\"quality\":\"$q\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('jobId') or d.get('id') or d)")
  res=$(wait_job $j); echo "render $n $q try $try: ${res[1,160]}"
  case $res in done*) break;; esac
done
f=$(ls -t $P/renders/*.mp4(N) | head -1)
mkdir -p out/_render; [ -n "$f" ] && cp $f out/_render/reel-$n-$kw-$q.mp4 && echo "out/_render/reel-$n-$kw-$q.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)"
