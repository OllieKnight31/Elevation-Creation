#!/bin/bash
# locked.sh CMD...  run a render or capture under the kit's render lock, so two renders never fight for the machine.
# The lock is a folder under the kit's own .scratch (v5/.scratch/RENDER.lock), worked out from this script's location.
V="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
mkdir -p "$V/.scratch"
L="$V/.scratch/RENDER.lock"
until mkdir "$L" 2>/dev/null; do sleep 20; done
trap 'rmdir "$L" 2>/dev/null' EXIT INT TERM
"$@"
