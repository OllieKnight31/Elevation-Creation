#!/bin/zsh
# showcase/render_locked.sh <args for render.mjs>: one showcase render at a time across every agent (the Mac has 8 GB).
LOCK=/tmp/showcase-render.lock
while ! mkdir $LOCK 2>/dev/null; do
  if [ -f $LOCK/pid ] && ! kill -0 "$(cat $LOCK/pid)" 2>/dev/null; then rm -rf $LOCK; continue; fi
  if [ ! -f $LOCK/pid ] && [ $(( $(date +%s) - $(stat -f %m $LOCK 2>/dev/null || date +%s) )) -gt 30 ]; then rm -rf $LOCK; continue; fi
  sleep 3
done
echo $$ > $LOCK/pid; trap 'rm -rf $LOCK' EXIT INT TERM
cd "${0:A:h}/.."
# split screen v2 (2026-11-23): every showcase is framed for the top panel unless SHOW_PANEL is set (SHOW_PANEL=off for a full frame)
[ -z "$SHOW_PANEL" ] && export SHOW_PANEL=$(python3 -c "import styles as S;g=S.GEO['full'];print(','.join(str(int(v)) for v in (*g['panel'], g['seam'])))")
[ "$SHOW_PANEL" = off ] && unset SHOW_PANEL
node showcase/render.mjs "$@"
