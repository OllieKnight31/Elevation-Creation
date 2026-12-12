#!/bin/zsh
# render_styled.sh <NN...>: the only way a styled reel (brand style a or b, see styles.py) reaches out/styled/.
# One reel at a time, every gate mandatory:
#   styled build -> EDL validation -> qc_style.py before render -> final render (variant 2) -> qc_style.py after render -> out/styled/
# It never touches the first edit: work/<NN>/edl.json, out/reel-*.mp4, out/qc/ and variants 0 and 1 stay as they are.
# Resumable: a reel that is already in out/styled/ with publishReady is skipped; add --force to do it again.
# Disk guard: stops before a reel if less than 1 GB is free. Options: --build-only (build and pre-render gate, no render),
# --keep (keep the build folder too after a good render), --drop-plate (delete the picture file after a good render; it is kept by default).
cd "${0:A:h}" && source ./env.sh
need_server || exit 1
mkdir -p out/styled/qc out/styled/failed out/_render
force=0; buildonly=0; keep=0; dropplate=0; reels=()
for a in "$@"; do case $a in --force) force=1;; --build-only) buildonly=1;; --keep) keep=1;; --drop-plate) dropplate=1;; *) reels+=($a);; esac; done
free_gb() { df -g . | awk 'NR==2{print $4}'; }
wait_job() { for i in {1..720}; do st=$(curl -s -m 20 $API_BASE/api/jobs/$1 | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('state'),'|',str(d.get('error') or '')[:300],'|',(d.get('result') or {}).get('path',''))" 2>/dev/null); case $st in done*|error*|failed*|cancel*) echo $st; return;; esac; sleep 5; done; echo TIMEOUT; }
for n in $reels; do
  n=${n%%[a-z]*}
  if [ "$(free_gb)" -lt 1 ]; then echo "STOPPED before $n: under 1 GB of disk free"; break; fi
  kw=$(python3 -c "import json;print(json.load(open('takes.json'))['$n']['kw'].lower())") || { echo "$n: not in takes.json"; continue; }
  s=$(python3 -c "import styles;print(styles.style_for('$n'))")
  final=out/styled/reel-$n-$kw-$s.mp4; rep=out/styled/qc/reel-$n-$s.json
  if [ $force = 0 ] && [ $buildonly = 0 ] && [ -f $final ] && python3 -c "import json,sys;sys.exit(0 if json.load(open('$rep')).get('publishReady') else 1)" 2>/dev/null; then echo "$n style $s: already in out/styled/, skipped"; continue; fi
  [ -f work/$n/edl.json ] || { echo "$n: no first edit yet (work/$n/edl.json). Run ./render_all.sh $n once, the styled edit reuses its cuts"; continue; }
  pid=$(python3 -c "import json;print(json.load(open('work/$n/edl.json'))['projectId'])"); P=$A/data/projects/$pid; API=$API_BASE/api/projects/$pid
  plate=$P/sources/style/reel-$n-$s.mp4
  # animations: anims/plan.py writes work/<NN>/anims.json from his words (Claude, the rules fill any gap; kept while nothing changed,
  # a hand made file is never replaced). Off with REEL_ANIMS=0, rules only with REEL_PLAN_AI=0. A planner failure never stops the reel.
  if [ "${REEL_ANIMS:-1}" != 0 ]; then
    python3 "$B/anims/plan.py" $n > work/$n/plan.log 2>&1; pr=$?
    [ $pr -le 1 ] || echo "$n: animation planner failed (exit $pr), building with the anims.json that is there: $(tail -1 work/$n/plan.log)"
    [ $pr = 1 ] && echo "$n: animation plan warnings: $(grep '^  !' work/$n/plan.log | head -3 | tr '\n' ' ')"
  fi
  # build_style.py reuses the picture file when nothing it is made from has changed (signature in reel-<NN>-<style>.sig)
  (cd $A/pipeline && uv run python "$B/build_style.py" $n) > work/$n/build_style.log 2>&1 || { echo "$n style $s BUILD FAILED: $(tail -2 work/$n/build_style.log)"; continue; }
  # the build may move a caption line off his skin or a number pop; the plan is checked against where they really went
  if [ "${REEL_ANIMS:-1}" != 0 ]; then
    python3 "$B/anims/plan.py" $n --after-build >> work/$n/plan.log 2>&1
    if [ $? = 10 ]; then
      echo "$n: animations replanned for where the build put the captions, building again"
      (cd $A/pipeline && uv run python "$B/build_style.py" $n) > work/$n/build_style.log 2>&1 || { echo "$n style $s BUILD FAILED: $(tail -2 work/$n/build_style.log)"; continue; }
    fi
  fi
  v=$(python3 "$KIT/_lib/validate_edl.py" work/$n/edl.style.json | tail -1)
  case $v in VALID*) ;; *) echo "$n style $s NOT RENDERED: EDL invalid: $v"; continue;; esac
  python3 qc_style.py $n || { echo "$n style $s NOT RENDERED: fix the findings above, then run again"; continue; }
  # real first (2026-12-03, showcase/REAL-FIRST.md): every showcase scene must be built from real captures, and a fresh Claude
  # that never saw the build must not be able to call any scene AI made. Reels 92 and up; REEL_SLOP_REVIEW=0 skips the review only.
  python3 showcase/provenance.py $n || { echo "$n style $s NOT RENDERED: provenance gate failed (real captures missing), see above"; continue; }
  if [ "${REEL_SLOP_REVIEW:-1}" != 0 ] && [ "$n" -ge 92 ]; then
    python3 showcase/slop_review.py $n || { echo "$n style $s NOT RENDERED: fresh eyes review says a scene looks made up (work/$n/slop_review.json)"; continue; }
  fi
  [ $buildonly = 1 ] && { echo "$n style $s BUILT, pre-render gate passed"; continue; }
  mkdir -p $P/cache/lib && cp -Rn $A/library/music $A/library/sfx $P/cache/lib/ 2>/dev/null
  r=$(curl -s -X PUT $API/variants/2 -H 'content-type: application/json' --data-binary @work/$n/edl.style.json | head -c 300); case $r in *schema*) ;; *) echo "$n PUT failed: $r"; continue;; esac
  made=""
  for try in 1 2 3; do
    if [ "$(free_gb)" -lt 1 ]; then echo "STOPPED at $n: under 1 GB of disk free"; break 2; fi
    j=$(curl -s -X POST $API/variants/2/render -H 'content-type: application/json' -d "{\"quality\":\"${REEL_QUALITY:-final}\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('jobId') or d.get('id') or d)")
    res=$(wait_job $j); echo "render $n style $s try $try: ${res[1,200]}"
    case $res in done*) made=${res##*| }; break;; esac
  done
  f=out/_render/reel-$n-$kw-style-$s.mp4
  if [ -z "$made" ] || [ ! -f $P/$made ]; then echo "$n style $s RENDER FAILED"; continue; fi
  cp $P/$made $f
  if [ "${REEL_QUALITY:-final}" = draft ]; then      # a quick look (half size, proxy footage): no post gate, never delivered
    mkdir -p out/preview; mv $f out/preview/reel-$n-$kw-$s-draft.mp4; rm -f $P/$made $P/${made%.mp4}.qc.json
    echo "$n DRAFT out/preview/reel-$n-$kw-$s-draft.mp4"; continue
  fi
  if python3 qc_style.py $n --post $f; then
    mv $f $final; rm -f out/styled/failed/reel-$n-$kw-$s.mp4
    python3 style_sheet.py $n $final > work/$n/style_sheet.log 2>&1 || echo "$n: contact sheet failed, see work/$n/style_sheet.log"
    # clean up only what this run made: its own render in the project, the overlay videos of the style, the build folder
    if [ -s $final ]; then
      rm -f $P/$made $P/${made%.mp4}.qc.json
      find $P/cache -maxdepth 1 \( -name "hf_sty${n}_*.webm" -o -name "hf_tr${n}_*_S[AB]_*.webm" \) -delete
      # the picture file (about 10 to 30 MB a reel) is kept by default so the delivered timelines show the styled picture, not the
      # raw camera; --drop-plate (or REEL_DROP_PLATE=1) deletes it as before when disk is short
      [ $keep = 0 ] && rm -rf work/$n/style_tmp
      if [ $dropplate = 1 ] || [ "${REEL_DROP_PLATE:-0}" = 1 ]; then rm -f $plate ${plate%.mp4}.sig; fi
    fi
    echo "$n style $s PUBLISH READY $final (sheet out/styled/reel-$n-sheet.jpg)"
  else
    mv $f out/styled/failed/reel-$n-$kw-$s.mp4; rm -f $P/$made $P/${made%.mp4}.qc.json   # the parked file is the only copy kept
    python3 style_sheet.py $n out/styled/failed/reel-$n-$kw-$s.mp4 out/styled/failed/reel-$n-sheet.jpg > /dev/null 2>&1
    echo "$n style $s FAILED after render: parked in out/styled/failed/ (sheet out/styled/failed/reel-$n-sheet.jpg)"
  fi
done
echo ALLDONE
