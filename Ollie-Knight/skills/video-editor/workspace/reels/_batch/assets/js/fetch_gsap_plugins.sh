#!/bin/bash
# fetch_gsap_plugins.sh: download the GSAP plugins that showcase/pro.js loads into assets/js/gsap-plugins/.
# They are not part of this repo. They come from the public npm package gsap (same version as assets/js/gsap-3.14.2.min.js),
# under the GSAP standard licence: https://gsap.com/standard-license  (read it before you use them).
# Needs npm and the internet once. Safe to run again.
set -e
cd "$(dirname "${BASH_SOURCE[0]}")"
VER=3.14.2
FILES="CustomEase CustomWiggle DrawSVGPlugin MorphSVGPlugin MotionPathPlugin Physics2DPlugin ScrambleTextPlugin SplitText"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
(cd "$T" && npm pack --silent "gsap@$VER" > /dev/null && tar -xzf gsap-$VER.tgz)
mkdir -p gsap-plugins
for f in $FILES; do
  cp "$T/package/dist/$f.min.js" "gsap-plugins/$f.min.js"
done
echo "GSAP $VER plugins are in $(pwd)/gsap-plugins: $FILES"
