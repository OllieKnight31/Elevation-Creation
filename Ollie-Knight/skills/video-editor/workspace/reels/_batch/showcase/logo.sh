#!/bin/zsh
# logo.sh <name> [domain]: fetch a tool's REAL logo into showcase/logos/<name>.svg|png (2026-11-25, Ollie: "whenever it mentions a tool
# use the real icon / logo for it, for example Higgsfield"). Order: logos/ already has it -> Simple Icons (official brand SVGs, by slug)
# -> the tool's own site icon (apple-touch-icon, then <link rel=icon>, then /favicon.ico). Never draw, emoji or AI-generate a logo.
# Scenes use it as <img src="../../../showcase/logos/<name>.svg"> (renders are offline, so always fetch before rendering).
set -e
cd ${0:A:h}; mkdir -p logos
n=${1:?name}; d=${2:-$n.com}; slug=${n:l}; slug=${slug//[^a-z0-9]/}
for e in svg png; do [ -s logos/$n.$e ] && { echo logos/$n.$e; exit 0; }; done
if curl -sfL -o logos/$n.svg "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/$slug.svg"; then echo "logos/$n.svg (simple-icons)"; exit 0; fi
rm -f logos/$n.svg
html=$(curl -sfL --max-time 20 -A "Mozilla/5.0" "https://$d" || true)
for rel in 'apple-touch-icon' 'icon'; do
  href=$(print -r -- "$html" | grep -oiE "<link[^>]+rel=\"[^\"]*${rel}[^\"]*\"[^>]*>" | grep -oE 'href="[^"]+"' | head -1 | cut -d'"' -f2)
  [ -z "$href" ] && continue
  [[ $href == //* ]] && href="https:$href"; [[ $href == /* ]] && href="https://$d$href"; [[ $href != http* ]] && href="https://$d/$href"
  ext=${${href:e}%%\?*}; [[ $ext == (svg|png) ]] || ext=png
  curl -sfL -o logos/$n.$ext "$href" && [ -s logos/$n.$ext ] && { echo "logos/$n.$ext (site $rel)"; exit 0; }
done
curl -sfL -o logos/$n.png "https://$d/favicon.ico" && [ -s logos/$n.png ] && { echo "logos/$n.png (favicon)"; exit 0; }
rm -f logos/$n.png; echo "NO LOGO FOUND for $n ($d): find the press kit by hand, never draw one" >&2; exit 1
