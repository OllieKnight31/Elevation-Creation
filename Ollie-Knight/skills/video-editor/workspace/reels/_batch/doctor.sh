#!/bin/zsh
# doctor.sh: check that this Mac can edit videos, and say exactly what to do about anything that is missing.
#   ./doctor.sh           check only. Prints one line per check: PASS, WARN (works, with a limit) or FAIL (with the fix).
#   ./doctor.sh --fix     also install what can be installed without asking: the editor app (cloned from the private repo when
#                         your GitHub login has access), its packages and Python, the pipeline's own Python, app/.env from the
#                         example, the person cut-out tool, the Remotion kit's packages (v5/), the voice clean-up tools, the
#                         brand logos and GSAP plugins that are not kept in the repo, brand fonts.
#   ./doctor.sh --dfn     with --fix: also make the DeepFilterNet Python (torch, about 2 GB) for v5/tools/dfn_voice.py.
#   ./doctor.sh --start   also start the editor server in the background when it is not running.
# Exit code 0 when nothing FAILs. Run it before the first edit on a new machine, and whenever an edit fails for no clear reason.
#
# Layout it expects (ROOT is the folder that holds reels/, wherever you copied the skill's workspace/ folder):
#   ROOT/reels/_batch/            this folder (the reel pipeline, the Remotion kit in v5/)
#   ROOT/reel-specs/editor-kit/   the editor kit (_lib)
#   ROOT/setup.mjs                the brand questions
#   ROOT/ai-video-editor/app/     the editor app. NOT in the public repo: it lives in a private repo (see APP_REPO below).
cd "${0:A:h}"
B="$PWD"; ROOT="${B:h:h}"; A="$ROOT/ai-video-editor/app"; PORT=${VEDIT_PORT:-4310}
# the private editor app: repo and branch. Access is your own GitHub login (gh auth login); nothing is stored here.
APP_REPO="${VEDIT_APP_REPO:-OllieKnight31/ai-video-editor}"; APP_BRANCH="${VEDIT_APP_BRANCH:-v5-pipeline-1212}"; LIB_TAG="${VEDIT_LIB_TAG:-library-1212}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"   # the pipeline scripts open Chrome at this path
fix=0; start=0; dfn=0
for a in "$@"; do case $a in --fix) fix=1;; --start) start=1;; --dfn) dfn=1;; esac; done
fails=0; warns=0
pass() { echo "PASS  $1"; }
warn() { echo "WARN  $1"; [ -n "$2" ] && echo "      -> $2"; warns=$((warns+1)); }
fail() { echo "FAIL  $1"; [ -n "$2" ] && echo "      -> $2"; fails=$((fails+1)); }
have() { command -v $1 > /dev/null 2>&1; }

echo "Video editor check ($ROOT)"
# ---- the machine
if [ "$(uname -s)" = Darwin ] && [ "$(uname -m)" = arm64 ]; then pass "Mac with Apple silicon"
else fail "this needs a Mac with Apple silicon (M1 or newer)" "the speech and person cut-out tools only run there"; fi
free=$(df -g "$ROOT" | awk 'NR==2{print $4}')
if [ "$free" -ge 10 ]; then pass "disk: $free GB free"; elif [ "$free" -ge 3 ]; then warn "disk: only $free GB free" "a render needs a few GB; clear space soon"
else fail "disk: only $free GB free" "free at least 3 GB before editing"; fi

# ---- tools
for t in ffmpeg ffprobe node npm uv python3 curl; do
  if have $t; then pass "$t found"; else
    case $t in
      ffmpeg|ffprobe) fail "$t is not installed" "brew install ffmpeg";;
      node|npm) fail "$t is not installed" "brew install node   (version 20 or newer)";;
      uv) fail "uv is not installed" "brew install uv   (or: curl -LsSf https://astral.sh/uv/install.sh | sh)";;
      *) fail "$t is not installed" "install it and run this again";;
    esac
  fi
done
if have node; then nv=$(node -p "process.versions.node.split('.')[0]"); [ "$nv" -ge 20 ] && pass "node $nv" || fail "node $nv is too old" "brew upgrade node   (20 or newer)"; fi
if have ffmpeg; then
  ffmpeg -hide_banner -filters 2>/dev/null | grep -q " zscale " && pass "ffmpeg can convert HDR phone video" || warn "this ffmpeg cannot convert HDR phone video" "only matters for HDR clips (iPhone HDR on): brew install ffmpeg"
  ffmpeg -hide_banner -filters 2>/dev/null | grep -q " arnndn " && pass "ffmpeg has the voice noise filter (arnndn)" || warn "this ffmpeg has no arnndn filter" "only v5/tools/revoice.py needs it: brew install ffmpeg"
fi
if have claude; then pass "claude CLI found (AI steps run on your Claude plan)"
else warn "claude CLI not on PATH" "AI steps (clip picking, B-roll choice, the quality gates) fall back to simple rules or are skipped, or set CLAUDE_BILLING=api and ANTHROPIC_API_KEY in app/.env"; fi
if [ -x "$CHROME" ]; then pass "Google Chrome found (previews, covers, captures, renders of HTML scenes)"
else fail "Google Chrome is not installed at $CHROME" "install Google Chrome from google.com/chrome into /Applications"; fi
have swiftc && pass "swiftc found (builds the person cut-out tool)" || fail "swiftc is missing" "xcode-select --install"
have gh && pass "gh found (GitHub: the private editor app, repo captures)" || warn "gh (GitHub CLI) is not installed" "brew install gh && gh auth login   (needed to fetch the private editor app and for capture_web.mjs --github)"
have rsvg-convert && pass "rsvg-convert found (logo tiles)" || warn "rsvg-convert is not installed" "only v5/tools/logo_norm.py needs it: brew install librsvg"
have screen && pass "screen found (long renders in the background)" || warn "screen is not installed" "only the overnight rollout scripts use it: brew install screen"

# ---- the editor app (private repo; never part of the public skill)
if [ ! -f "$A/package.json" ]; then
  if [ $fix = 1 ] && have gh && gh auth status > /dev/null 2>&1; then
    echo "...   fetching the editor app ($APP_REPO, branch $APP_BRANCH)"
    tmp="$ROOT/.vedit-clone.$$"
    if gh repo clone "$APP_REPO" "$tmp" -- --branch "$APP_BRANCH" --depth 1 > "$ROOT/app-clone.log" 2>&1 && [ -f "$tmp/app/package.json" ]; then
      mkdir -p "$ROOT/ai-video-editor"; rm -rf "$tmp/.git"
      cp -Rn "$tmp/." "$ROOT/ai-video-editor/" && rm -rf "$tmp" && pass "editor app fetched into $ROOT/ai-video-editor"
    else rm -rf "$tmp"; fail "could not fetch the editor app" "your GitHub login needs access to the private repo $APP_REPO (ask its owner to add you), and the branch $APP_BRANCH must exist. See $ROOT/app-clone.log"; fi
  else fail "the editor app is missing: $A" "it lives in the private repo $APP_REPO (branch $APP_BRANCH). With access: gh auth login, then ./doctor.sh --fix   (or: gh repo clone $APP_REPO $ROOT/ai-video-editor -- --branch $APP_BRANCH --depth 1)"; fi
fi
if [ -f "$A/package.json" ]; then
  pass "editor app found"
  if [ ! -d "$A/node_modules" ]; then
    if [ $fix = 1 ] && have npm; then echo "...   installing the editor app's packages (a few minutes)"; (cd "$A" && npm install > "$A/install.log" 2>&1) && pass "editor packages installed" || fail "npm install failed" "see $A/install.log"
    else fail "the editor app's packages are not installed" "./doctor.sh --fix   (or: cd $A && npm install)"; fi
  else pass "editor packages installed"; fi
  if [ ! -x "$A/pipeline/.venv/bin/python" ]; then
    if [ $fix = 1 ] && have uv; then echo "...   installing the editor's Python (several minutes, about 2 GB)"; (cd "$A/pipeline" && uv sync > "$A/pipeline-setup.log" 2>&1) && pass "editor Python installed" || fail "uv sync failed" "see $A/pipeline-setup.log"
    else fail "the editor's Python is not installed" "./doctor.sh --fix   (or: cd $A && npm run pipeline:setup)"; fi
  else pass "editor Python installed"; fi
  if [ ! -f "$A/.env" ]; then
    if [ $fix = 1 ] && [ -f "$A/.env.example" ]; then cp "$A/.env.example" "$A/.env" && pass "app/.env made from the example (Claude runs on your plan; add other keys when you have them)"
    else fail "app/.env is missing" "./doctor.sh --fix   (or: cp $A/.env.example $A/.env)"; fi
  else pass "app/.env present"; fi
  # speech to text inside the editor: on a copy that is not Ollie's, use the pipeline's own faster-whisper (no 2.5 GB model download)
  if [ -f "$A/.env" ] && [ ! -d "$ROOT/.swarm" ] && [ -x "$B/.venv-upgrade/bin/python" ]; then
    if grep -q "^VEDIT_SYSTEM_PYTHON=" "$A/.env"; then pass "speech to text set up"
    elif [ $fix = 1 ]; then printf '\n# speech to text: the pipeline Python with faster-whisper (set VEDIT_STT=parakeet for the larger model)\nVEDIT_SYSTEM_PYTHON=%s\nVEDIT_STT=faster-whisper\n' "$B/.venv-upgrade/bin/python" >> "$A/.env"; pass "speech to text set up in app/.env"; restart=1
    else fail "speech to text is not set up in app/.env" "./doctor.sh --fix"; fi
  fi
  pm="$A/pipeline/tools/person-matte"
  if [ -x "$pm/person-matte" ]; then pass "person cut-out tool present"
  elif [ $fix = 1 ] && [ -f "$pm/build.sh" ] && have swiftc; then (cd "$pm" && zsh build.sh > build.log 2>&1) && pass "person cut-out tool built" || fail "could not build the person cut-out tool" "see $pm/build.log"
  else fail "the person cut-out tool is missing" "install Xcode command line tools (xcode-select --install), then ./doctor.sh --fix"; fi
  if [ -d "$A/library/sfx" ]; then pass "editor sound library present"
  elif [ $fix = 1 ] && have gh && gh auth status > /dev/null 2>&1; then
    # the big library (sounds, music, looks, overlays, about 400 MB) is a release file on the private app repo
    ltmp="$ROOT/.library-download"; rm -rf "$ltmp"; mkdir -p "$ltmp"
    if gh release download "$LIB_TAG" -R "$APP_REPO" -p 'library-*.zip' -D "$ltmp" > "$ROOT/library-download.log" 2>&1 && unzip -q -o "$ltmp"/library-*.zip -d "$A/library" && [ -d "$A/library/sfx" ]; then
      rm -rf "$ltmp"; pass "editor sound library downloaded and unpacked"
    else rm -rf "$ltmp"; warn "could not download the editor library (release $LIB_TAG of $APP_REPO)" "see $ROOT/library-download.log; or: gh release download $LIB_TAG -R $APP_REPO -p 'library-*.zip' && unzip library-*.zip -d $A/library"; fi
  else warn "the editor's big sound, music, look and overlay library is not installed ($A/library/sfx)" "gh auth login, then ./doctor.sh --fix   (or: gh release download $LIB_TAG -R $APP_REPO -p 'library-*.zip' && unzip library-*.zip -d $A/library). The styled build (render_styled.sh) and v5/tools/build_sfx_palette.py pick sounds, looks and music from it"; fi
fi

# ---- the reel pipeline
py="$B/.venv-upgrade/bin/python"
PKGS=(faster-whisper rapidfuzz numpy pillow opencv-python-headless jsonschema playwright)
pyok() { [ -x "$py" ] && "$py" -c "import faster_whisper, rapidfuzz, numpy, PIL, cv2, jsonschema, playwright" 2>/dev/null; }
if pyok; then pass "pipeline Python ready (speech to text, retake catcher, face blur, real Claude captures)"
elif [ $fix = 1 ] && have uv; then
  echo "...   setting up the pipeline's Python"
  { [ -x "$py" ] || uv venv -q --python 3.12 "$B/.venv-upgrade"; } && uv pip install -q --python "$py" $PKGS > "$B/venv-setup.log" 2>&1
  pyok && pass "pipeline Python ready" || fail "could not set up the pipeline's Python" "see $B/venv-setup.log"
else fail "the pipeline's Python is not set up (needs: $PKGS)" "./doctor.sh --fix"; fi
PY=python3; [ -x "$py" ] && PY="$py"
kit=$($PY -c "import paths;print(paths.KIT)" 2>/dev/null)
[ -f "$kit/_lib/validate_edl.py" ] && [ -f "$kit/_lib/kitlib.py" ] && pass "editor kit found" || fail "the editor kit is missing ($kit/_lib)" "copy the skill's workspace/ folder again: reel-specs/editor-kit must sit next to reels/"
[ -f assets/js/gsap-3.14.2.min.js ] && [ -f assets/fonts/fonts.json ] && pass "offline fonts and animation library present" || fail "assets/fonts or assets/js is missing" "copy the skill's workspace/ folder again"
if [ -f assets/js/gsap-plugins/SplitText.min.js ]; then pass "GSAP plugins present"
elif [ $fix = 1 ] && have npm && bash assets/js/fetch_gsap_plugins.sh > /dev/null 2>&1; then pass "GSAP plugins downloaded (assets/js/gsap-plugins)"
else warn "the GSAP plugins are not downloaded (assets/js/gsap-plugins)" "only HTML showcases that use showcase/pro.js need them: ./doctor.sh --fix   (or: bash assets/js/fetch_gsap_plugins.sh)"; fi
nlogo=$(ls showcase/logos 2>/dev/null | grep -vc '^_')
if [ "$nlogo" -ge 10 ]; then pass "brand logos present ($nlogo files in showcase/logos)"
elif [ $fix = 1 ] && $PY showcase/restore_logos.py > "$B/logos-setup.log" 2>&1; then pass "brand logos downloaded (showcase/logos)"
elif [ $fix = 1 ]; then warn "some brand logos could not be downloaded" "see $B/logos-setup.log; fetch one by hand with showcase/logo.sh <name> <domain>"
else warn "the brand logos are not downloaded (they are not kept in the repo)" "./doctor.sh --fix   (or: python3 showcase/restore_logos.py)"; fi
[ -f takes.json ] || echo "{}" > takes.json

# ---- the Remotion kit (v5): its own packages, shared sounds and fonts, logo tiles
V="$B/v5"
if [ -d "$V/node_modules/remotion" ] && [ -d "$V/node_modules/@remotion/renderer" ]; then pass "kit packages installed (v5/node_modules)"
elif [ $fix = 1 ] && have npm; then echo "...   installing the kit's packages (v5, a few minutes)"; (cd "$V" && npm install > "$V/install.log" 2>&1) && pass "kit packages installed" || fail "npm install failed in v5" "see $V/install.log"
else fail "the kit's packages are not installed" "./doctor.sh --fix   (or: cd $V && npm install)"; fi
S="$V/public/shared"
nsfx=$(ls "$S/sfx" 2>/dev/null | grep -c '\.wav$'); nbed=$(ls "$S/bed" 2>/dev/null | grep -c '\.mp3$')
if [ "$nsfx" -ge 100 ] && [ "$nbed" -ge 1 ] && [ -f "$S/fonts/archivo.woff2" ] && [ -f "$S/safe_union.png" ]; then pass "kit sounds, music bed, font and safe zone map present ($nsfx sounds)"
else fail "the kit's shared files are incomplete ($S: $nsfx sounds, $nbed beds)" "copy the skill's workspace/ folder again"; fi
if [ -e "$S/logos" ]; then pass "kit logo folder linked"
elif [ $fix = 1 ]; then ln -s ../../../showcase/logos "$S/logos" && pass "kit logo folder linked to showcase/logos"
else fail "v5/public/shared/logos is not linked to showcase/logos" "./doctor.sh --fix   (or: ln -s ../../../showcase/logos $S/logos)"; fi
if [ "$(ls "$S/logo_norm" 2>/dev/null | grep -c '\.png$')" -ge 1 ]; then pass "logo tiles built (v5/public/shared/logo_norm)"
elif [ $fix = 1 ] && have rsvg-convert && [ -e "$S/logos" ] && (cd "$V" && "$PY" tools/logo_norm.py > "$V/logo-norm.log" 2>&1); then pass "logo tiles built"
else warn "the logo tiles are not built yet (v5/public/shared/logo_norm/*.png)" "only scenes with brand icon tiles need them: brew install librsvg, ./doctor.sh --fix   (or: cd $V && python3 tools/logo_norm.py)"; fi
mkdir -p "$V/.scratch"

# ---- voice clean-up tools (downloaded, never kept in the repo)
DF="${DEEP_FILTER:-$B/tools/deep-filter}"
DF_URL="https://github.com/Rikorose/DeepFilterNet/releases/download/v0.5.6/deep-filter-0.5.6-aarch64-apple-darwin"
if [ -x "$DF" ] || have deep-filter; then pass "voice clean-up tool present (deep-filter)"
elif [ $fix = 1 ] && mkdir -p "$B/tools" && curl -sfL -o "$B/tools/deep-filter" "$DF_URL" && chmod +x "$B/tools/deep-filter"; then pass "voice clean-up tool downloaded (tools/deep-filter, DeepFilterNet 0.5.6)"
else warn "the voice clean-up tool is missing (tools/deep-filter)" "takes are used with the camera sound as it is. ./doctor.sh --fix   (or: curl -L -o tools/deep-filter $DF_URL && chmod +x tools/deep-filter)"; fi
RNN_URL="https://raw.githubusercontent.com/richardpl/arnndn-models/master"
if [ -f "$V/tools/rnn/std.rnnn" ]; then pass "noise models present (v5/tools/rnn)"
elif [ $fix = 1 ] && mkdir -p "$V/tools/rnn" && curl -sfL -o "$V/tools/rnn/std.rnnn" "$RNN_URL/std.rnnn" && curl -sfL -o "$V/tools/rnn/bd.rnnn" "$RNN_URL/bd.rnnn" && curl -sfL -o "$V/tools/rnn/cb.rnnn" "$RNN_URL/cb.rnnn"; then pass "noise models downloaded (v5/tools/rnn)"
else warn "the noise models are missing (v5/tools/rnn/std.rnnn)" "only v5/tools/revoice.py needs them: ./doctor.sh --fix   (or: mkdir -p v5/tools/rnn && curl -L -o v5/tools/rnn/std.rnnn $RNN_URL/std.rnnn)"; fi
DFN="${DFN_PY:-$B/.venv-dfn/bin/python}"
if [ -x "$DFN" ] && "$DFN" -c "import torch, soundfile, df" 2>/dev/null; then pass "DeepFilterNet Python ready ($DFN)"
elif [ $fix = 1 ] && [ $dfn = 1 ] && have uv; then
  echo "...   making the DeepFilterNet Python (torch, about 2 GB)"
  uv venv -q --python 3.11 "$B/.venv-dfn" && uv pip install -q --python "$B/.venv-dfn/bin/python" torch torchaudio deepfilternet soundfile numpy > "$B/dfn-setup.log" 2>&1 \
    && pass "DeepFilterNet Python ready ($B/.venv-dfn)" || fail "could not make the DeepFilterNet Python" "see $B/dfn-setup.log"
else warn "no DeepFilterNet Python (optional)" "only v5/tools/dfn_voice.py needs it (the cleanest voice): ./doctor.sh --fix --dfn, then run it as  $B/.venv-dfn/bin/python v5/tools/dfn_voice.py <project folder>   (or set DFN_PY to a Python with torch, deepfilternet and soundfile)"; fi

# ---- the brand
if [ -f "$ROOT/brand.config.json" ]; then
  slug=$($PY -c "import paths;print(paths.brand()['slug'])")
  pass "brand set up: $slug"
  [ -f "$A/data/brands/$slug/brand.json" ] && [ -f brand_styles.json ] || { if [ $fix = 1 ] && have node; then (cd "$ROOT" && node setup.mjs --from brand.config.json > /dev/null) && pass "brand files written" || fail "setup.mjs failed" "cd $ROOT && node setup.mjs --from brand.config.json"; else fail "brand files are missing" "cd $ROOT && node setup.mjs --from brand.config.json"; fi; }
  if [ -f brand_styles.json ]; then
    miss=$($PY -c "
import json
have={f['family'] for f in json.load(open('assets/fonts/fonts.json'))['faces']}
need={v for s in json.load(open('brand_styles.json'))['styles'].values() for v in s['fonts'].values()}
print(', '.join(sorted(need-have)))")
    if [ -z "$miss" ]; then pass "brand fonts are stored offline"
    elif [ $fix = 1 ]; then $PY fonts_add.py > /dev/null 2>&1 && pass "brand fonts downloaded ($miss)" || fail "could not download: $miss" "check the spelling against fonts.google.com, or pick another font in brand.config.json"
    else fail "brand fonts not stored offline yet: $miss" "./doctor.sh --fix   (needs the internet once)"; fi
  fi
elif [ -d "$ROOT/.swarm" ]; then pass "Ollie's own copy: looks a and b"
else fail "no brand yet (brand.config.json)" "answer the brand questions first: ask Claude to set up your brand, or run: cd $ROOT && node setup.mjs"; fi

# ---- the editor server
up() { curl -s -m 5 -o /dev/null "localhost:$PORT/api/brands"; }
if up; then pass "editor server is running on port $PORT"
elif [ $start = 1 ] && [ -d "$A/node_modules" ]; then
  echo "...   starting the editor server"
  (cd "$A" && VEDIT_PORT=$PORT nohup npm run start -w @vedit/server > "$A/server.log" 2>&1 &)
  for i in {1..30}; do sleep 2; up && break; done
  up && pass "editor server started on port $PORT (log: $A/server.log)" || fail "the editor server did not start" "see $A/server.log"
else fail "the editor server is not running on port $PORT" "./doctor.sh --start   (or in its own terminal: cd $A && npm run dev)"; fi

echo
if [ $fails = 0 ]; then echo "READY: $warns warning(s). You can edit videos."; exit 0
else echo "NOT READY: $fails thing(s) to fix above$([ $fix = 0 ] && echo '. Try ./doctor.sh --fix --start')."; exit 1; fi
