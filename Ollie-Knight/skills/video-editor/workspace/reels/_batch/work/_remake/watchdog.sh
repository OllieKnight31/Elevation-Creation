#!/bin/zsh
# watchdog.sh: a styled render whose editor job makes no progress for 30 min is stopped, the editor server restarted and the reel
# put back in the rollout queue (2026-11-24: reel 74's render hung 2.5 h after the renderer's browser page closed).
cd "${0:A:h}/../.."     # reels/_batch, from this script's own location
A="${PWD:h:h}/ai-video-editor/app"   # the editor app next to reels/
PORT=${VEDIT_PORT:-4310}
last=""; same=0
while true; do
  sleep 300
  free=$(df -g . | awk 'NR==2{print $4}')
  if [ "$free" -lt 5 ]; then     # keep room for renders: old editor renders and stale overlay caches can always be rebuilt
    find "$A/data/projects" -path "*/renders/*" -type f -mmin +120 -delete
    find "$A/data/projects" -path "*/cache/hf_*" -type f -mmin +720 -delete     # only rendered overlays: never cache/lib or cache/libx (the reel's own sound files)
    echo "$(date +%H:%M) disk at ${free} GB: cleared old renders and caches, now $(df -g . | awk 'NR==2{print $4}') GB"
  fi
  j=$(curl -s -m 10 "localhost:$PORT/api/jobs?active=1" | python3 -c "import json,sys;d=json.load(sys.stdin);print(' '.join(f\"{x['id']}:{x.get('progress')}\" for x in d if x.get('kind')=='render'))" 2>/dev/null)
  if [ -n "$j" ] && [ "$j" = "$last" ]; then same=$((same+1)); else same=0; fi; last=$j
  if [ $same -ge 6 ]; then
    n=$(pgrep -fl "render_styled.sh [0-9]" | head -1 | grep -oE "render_styled.sh [0-9]+" | awk '{print $2}')
    echo "$(date +%H:%M) stuck render ($j), reel $n: restarting the editor server"
    [ -n "$n" ] && pkill -f "render_styled.sh $n"
    # restart the server: a launchd service when VEDIT_LAUNCHD_LABEL names one, else stop it and start it again through doctor.sh
    if [ -n "$VEDIT_LAUNCHD_LABEL" ]; then launchctl kickstart -k gui/$(id -u)/$VEDIT_LAUNCHD_LABEL; else pkill -f "@vedit/server" ; sleep 3; ./doctor.sh --start > /dev/null 2>&1; fi; sleep 60
    [ -n "$n" ] && sed -i '' "/^$n\$/d" work/_remake/rollout.done
    same=0; last=""
  fi
done
