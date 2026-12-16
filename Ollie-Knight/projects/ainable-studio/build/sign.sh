#!/usr/bin/env bash
# Kept for old instructions in the README. Signing now always goes through
# scripts/sign-stable.sh, the one fixed identity that keeps permissions across updates.
set -euo pipefail
exec bash "$(dirname "${BASH_SOURCE[0]}")/../scripts/sign-stable.sh" "${1:-release/mac-universal/Ainable Studio.app}"
