#!/bin/zsh
# cover.sh <NN|NNb ...>: put the reel's thumbnail on as its opening frames (a tenth of a second), so Instagram picks it up as the cover
# straight from the video. Runs the after-render gate again on the result. A reel is only done once (out/qc/covered.txt).
cd "${0:A:h}" && source ./env.sh
touch out/qc/covered.txt
for n in "$@"; do
  b=${n%%[a-z]*}; f=$(ls out/reel-$n-*-final.mp4 2>/dev/null | head -1); t=out/thumbs/reel-$b-thumb.png
  [ -f "$f" ] || { echo "$n: no finished video"; continue; }
  [ -f $t ] || { echo "$n: no thumbnail, run thumb.py $b first"; continue; }
  grep -qx "$n" out/qc/covered.txt && { echo "$n: cover already on"; continue; }
  tmp=out/_render/cover-$n.mp4; mkdir -p out/_render
  ffmpeg -v error -y -i $f -loop 1 -framerate 30 -t 0.1 -i $t -filter_complex \
    "[1:v]scale=1080:1920,format=yuv420p,setsar=1,fps=30[c];[0:v]fps=30,format=yuv420p,setsar=1[v0];[c][v0]concat=n=2:v=1:a=0[v];[0:a]adelay=100:all=1[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -movflags +faststart $tmp || { echo "$n: encode failed"; rm -f $tmp; continue; }
  if python3 qc.py $n --post $tmp > out/_render/cover-$n.log 2>&1; then mv $tmp $f; echo $n >> out/qc/covered.txt; echo "$n COVER ON $f"
  else echo "$n: gate failed with the cover on, left as it was: $(grep FAIL out/_render/cover-$n.log | head -2)"; rm -f $tmp; fi
done
