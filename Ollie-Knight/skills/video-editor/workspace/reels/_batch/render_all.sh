#!/bin/zsh
# render_all.sh <NN...>: the only way a reel reaches out/. Order is fixed and every gate is mandatory:
#   speed-up -> build -> EDL validation -> QC before render -> final render -> QC after render -> out/
# A reel that fails a gate is not rendered, or is parked in out/failed/, and the reasons are in out/qc/reel-NN.json.
cd "${0:A:h}" && source ./env.sh
need_server || exit 1
mkdir -p out/_render out/failed out/qc
for n in "$@"; do
  mkdir -p work/$n
  b=${n%%[a-z]*}   # n may carry a version letter (05b is the second version of reel 05)
  kw=$(python3 -c "import json;print(json.load(open('takes.json'))['$b']['kw'].lower())")
  ./respeed.sh $b | grep -v RESPEED_DONE
  python3 build.py $n > work/$n/build.log 2>&1 || { echo "$n BUILD FAILED: $(tail -2 work/$n/build.log)"; continue; }
  v=$(python3 "$KIT/_lib/validate_edl.py" work/$n/edl.json | tail -1); echo $v
  case $v in VALID*) ;; *) echo "$n NOT RENDERED: EDL invalid"; continue;; esac
  python3 qc.py $n || { echo "$n NOT RENDERED: fix the findings above, then run again"; continue; }
  ./push.sh $n final 2>&1 | grep -v "^\[" | tail -2
  f=out/_render/reel-$n-$kw-final.mp4
  [ -f $f ] || { echo "$n RENDER FAILED"; continue; }
  if python3 qc.py $n --post $f; then mv $f out/reel-$n-$kw-final.mp4; rm -f out/failed/reel-$n-$kw-final.mp4; echo "$n PUBLISH READY out/reel-$n-$kw-final.mp4"
  else mv $f out/failed/reel-$n-$kw-final.mp4; echo "$n FAILED after render: parked in out/failed/"; fi
done
echo ALLDONE
