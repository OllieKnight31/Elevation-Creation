#!/bin/sh
# Install or remove the Instagram scheduler launchd agent. NOT run during the build (2026-11-18).
#   sh install_scheduler.sh          install + load (runs every 5 min)
#   sh install_scheduler.sh remove   unload + remove
# Pause without removing: set IG_SCHEDULER_ENABLED=0 in instagram/.env
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
LABEL="${IG_SCHEDULER_LABEL:-com.reels.ig-scheduler}"
PL="$HOME/Library/LaunchAgents/$LABEL.plist"
if [ "$1" = "remove" ]; then
  launchctl bootout "gui/$(id -u)" "$PL" 2>/dev/null || true
  rm -f "$PL"; echo "removed"; exit 0
fi
python3 "$HERE/ig.py" check || { echo "fix the token first (SETUP.md)"; exit 1; }
mkdir -p "$HOME/Library/Logs/ig-scheduler"
PY="$(command -v python3)"; LOGS="$HOME/Library/Logs/ig-scheduler"
# the launchd agent is written here from this folder's own location (nothing is copied from the repo)
cat > "$PL" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>$LABEL</string>
  <!-- One scheduler pass every 5 minutes: publishes due reels from queue.json, with retries. -->
  <key>ProgramArguments</key><array>
    <string>$PY</string>
    <string>$HERE/ig.py</string>
    <string>schedule</string>
    <string>run</string>
  </array>
  <key>WorkingDirectory</key><string>$HERE</string>
  <key>EnvironmentVariables</key><dict>
    <!-- launchd has a minimal PATH; ffprobe must be on it -->
    <key>PATH</key><string>$(dirname "$(command -v ffprobe || echo /usr/local/bin/ffprobe)"):$(dirname "$PY"):/usr/local/bin:/usr/bin:/bin</string>
    <key>IG_TZ</key><string>${IG_TZ:-$(readlink /etc/localtime | sed 's|.*/zoneinfo/||')}</string>
  </dict>
  <key>StartInterval</key><integer>300</integer>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$LOGS/run.log</string>
  <key>StandardErrorPath</key><string>$LOGS/run.err</string>
</dict></plist>
PLIST
launchctl bootout "gui/$(id -u)" "$PL" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PL"
launchctl print "gui/$(id -u)/$LABEL" | grep -E "state|last exit" || true
echo "installed. Log: ~/Library/Logs/ig-scheduler/ig.log"
