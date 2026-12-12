#!/bin/zsh
# rollout.sh: one reel at a time from work/_remake/rollout.queue (one number per line, added as each reel's showcases are ready).
# Per reel: half word check and fix until clean -> build.py -> styled render with every 2026-11-24 rule -> cover -> deliver.
cd "${0:A:h}/../.."     # reels/_batch, from this script's own location
[ -x "$PWD/.venv-upgrade/bin/python3" ] && export PATH="$PWD/.venv-upgrade/bin:$PATH"     # the pipeline Python (doctor.sh --fix) has numpy; the system python3 may not
Q=work/_remake/rollout.queue; D=work/_remake/rollout.done; touch $Q $D
while true; do
  n=$(grep -vxF -f $D $Q | head -1)
  if [ -z "$n" ]; then [ -f work/_remake/rollout.stop ] && break; sleep 20; continue; fi
  echo "== $n $(date +%H:%M)"
  if [[ $n == p* ]]; then m=${n#p}       # prepare a new reel for its showcases: styled plan without rendering, scene words
    python3 build.py $m > work/_remake/build_$m.log 2>&1
    for i in 1 2 3; do
      perl -e "alarm 900; exec @ARGV" python3 work/_remake/halfword.py $m --fix 2>&1 | grep -v -i "warn\|malloc" > work/_remake/halfword_$m.log && break
      python3 build.py $m > work/_remake/build_$m.log 2>&1
    done
    grep -E "FRAGMENT|CHECK" work/_remake/halfword_$m.log | sed 's/^/  /' | head -8
    ./render_styled.sh $m --build-only --force > work/$m/prep_style.log 2>&1; python3 showcase/words.py $m > /dev/null 2>&1 && echo "  $m READY FOR SHOWCASES" || echo "  $m PREP FAILED"
    echo $n >> $D; continue; fi
  for h in caps/$n/show/s<->.html(N); do       # a showcase edited since its last render is rendered again first
    k=${${h:t:r}#s}; f=caps/$n/f$k.mp4
    t=(); [ $n = 63 ] && [[ $k = (4|5) ]] && t=(SHOW_TEMPO=1)     # 63's rebuilt steps scenes are timed to the 1.14 cut already
    [ -f $f ] && [ $h -nt $f ] && { env $t showcase/render_locked.sh $h $f > /dev/null 2>work/_remake/show_${n}_$k.err && echo "  showcase s$k rendered" || echo "  showcase s$k FAILED"; }
  done
  python3 build.py $n > work/_remake/build_$n.log 2>&1 || { echo "$n BUILD FAILED"; echo $n >> $D; continue; }
  for i in 1 2 3; do
    perl -e "alarm 900; exec @ARGV" python3 work/_remake/halfword.py $n --fix 2>&1 | grep -v -i "warn\|malloc" > work/_remake/halfword_$n.log && break
    python3 build.py $n > work/_remake/build_$n.log 2>&1
  done
  grep -E "FRAGMENT|CHECK" work/_remake/halfword_$n.log | sed 's/^/  /' | head -8
  python3 showcase/words.py $n > /dev/null 2>&1
  ./render_styled.sh $n --force > work/_remake/rs_$n.log 2>&1
  grep -E "PUBLISH READY|NOT RENDERED|FAILED|FAIL sty" work/_remake/rs_$n.log | head -4 | sed 's/^/  /'
  if grep -q "PUBLISH READY" work/_remake/rs_$n.log; then python3 thumb.py $n > /dev/null 2>&1; ./cover_styled.sh $n 2>&1 | grep -E "DELIVERED|gate failed" | head -2 | sed 's/^/  /'; fi
  echo $n >> $D; echo "$n DONE $(date +%H:%M)"
done
echo ROLLOUT_DONE
