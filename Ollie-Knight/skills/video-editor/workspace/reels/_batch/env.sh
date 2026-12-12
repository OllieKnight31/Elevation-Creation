# env.sh: sourced by every pipeline script right after `cd "${0:A:h}"`. Sets the paths from this folder's own location
# (see paths.py), so nothing depends on where the repo was cloned:
#   ROOT  A (editor app)  RAW  KIT  API_BASE (localhost:<port>)  BRAND_SLUG  BRAND_NAME
# and puts the pipeline's own Python (.venv-upgrade, made by doctor.sh) first on PATH when it exists.
B="${${(%):-%x}:A:h}"
[ -x "$B/.venv-upgrade/bin/python3" ] && [ "${REEL_SYSTEM_PYTHON:-0}" != 1 ] && export PATH="$B/.venv-upgrade/bin:$PATH"
eval "$(python3 "$B/paths.py")"
export VEDIT_PORT
# fail early, in plain words, when the editor server is not running (every step after ingest talks to it)
need_server() {
  for _t in 1 2 3; do curl -s -m 25 -o /dev/null "$API_BASE/api/brands" && return 0; sleep 5; done   # a busy server (a render running) can take a while to answer
  echo "The editor server is not running on $API_BASE. Start it with ./doctor.sh --start (or: cd $A && npm run dev), then run this again."
  return 1
}
