#!/bin/zsh
# cover_styled.sh <NN ...>: put the reel's thumbnail (out/thumbs/reel-<NN>-thumb.png) on as the opening frames (a tenth of a second)
# of the styled reel in out/styled/, so Instagram picks it up as the cover straight from the video. Sound is delayed by the same
# tenth of a second so it stays in sync. Runs qc_style.py --post on the result and only swaps it in on a pass.
# The version without a cover is kept in out/styled/_nocover/. A reel that already has its cover is skipped.
# Then it delivers the reel (deliver.sh: Desktop, Drive, Premiere and Resolve timelines); DELIVER=0 skips that.
cd "${0:A:h}" && source ./env.sh
mkdir -p out/styled/_nocover out/_render
# 2026-11-22, Ollie: Instagram enlarges the upload a touch, so its edges and top get cut off. The whole picture is shrunk ever so
# slightly (REEL_INSET, default 0.96 = 1036 x 1844) and sits on a soft blurred copy of itself, so the full frame shows. REEL_INSET=1 turns it off.
IS=${REEL_INSET:-0.96}
if [ "$IS" = 1 ]; then INSET="[vc]null[v];"
else IW=$(python3 -c "print(int(1080*$IS)//2*2)"); IH=$(python3 -c "print(int(1920*$IS)//2*2)")
  INSET="[vc]split[ia][ib];[ia]scale=1080:1920,boxblur=40:3[ibg];[ib]scale=${IW}:${IH}:flags=lanczos[ifg];[ibg][ifg]overlay=(W-w)/2:(H-h)/2,setsar=1[v];"
fi
for n in "$@"; do
  f=$(ls out/styled/reel-$n-*.mp4 2>/dev/null | head -1); t=out/thumbs/reel-$n-thumb.png
  [ -f "$f" ] || { echo "$n: no styled video in out/styled/"; continue; }
  [ -f "$t" ] || { echo "$n: no thumbnail, run thumb.py $n first"; continue; }
  b=${f:t}
  [ out/styled/_nocover/$b -nt "$f" ] && { echo "$n: cover already on"; continue; }
  tmp=out/_render/cover-s$n.mp4
  ffmpeg -v error -y -i $f -loop 1 -framerate 30 -t 0.1 -i $t -filter_complex \
    "[1:v]scale=1080:1920,format=yuv420p,setsar=1,fps=30[c];[0:v]fps=30,format=yuv420p,setsar=1[v0];[c][v0]concat=n=2:v=1:a=0[vc];${INSET}[0:a]adelay=100:all=1[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset ${COVER_PRESET:-veryfast} -crf ${COVER_CRF:-16} -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -movflags +faststart $tmp || { echo "$n: encode failed"; rm -f $tmp; continue; }
  if python3 qc_style.py $n --post $tmp > out/_render/cover-s$n.log 2>&1; then mv $f out/styled/_nocover/$b; mv $tmp $f; touch out/styled/_nocover/$b; echo "$n COVER ON $f"
    [ "${DELIVER:-1}" = 1 ] && ./deliver.sh $n
  else echo "$n: gate failed with the cover on, left as it was: $(grep -i fail out/_render/cover-s$n.log | head -2)"; rm -f $tmp; fi
done
