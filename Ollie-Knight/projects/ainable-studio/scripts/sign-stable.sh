#!/bin/bash
# Signs Ainable Studio with the one fixed identity, "Ainable Studio Developer".
#
# Why it matters: macOS remembers Screen Recording, Camera, Microphone and
# Accessibility against the app's designated requirement, which with this identity is
#   identifier "net.ainable.studio" and certificate root = H"9a64dd26…"
# That never changes between builds, so a person allows the permissions once and every
# later update keeps them. Ad-hoc signing pins them to the build's hash instead, so each
# update looked like a new app and asked again.
#
# The identity lives in its own keychain (~/Library/Keychains/ainable-signing.keychain-db)
# whose password is in ~/.ainable-signing/keychain-pass, so signing never waits on a
# password prompt. A backup of the identity is ~/.ainable-signing/identity.p12.
# KEEP THAT BACKUP: signing with any other certificate makes every client re-allow.
set -euo pipefail
APP="${1:?usage: sign-stable.sh <path to .app>}"
NAME="Ainable Studio Developer"
KC="$HOME/Library/Keychains/ainable-signing.keychain-db"
PASSF="$HOME/.ainable-signing/keychain-pass"
[ -f "$KC" ] && [ -f "$PASSF" ] || { echo "signing keychain missing: see the comment at the top of $0" >&2; exit 1; }
security unlock-keychain -p "$(cat "$PASSF")" "$KC"
KS_SIGN_KEYCHAIN="$KC" bash "$(dirname "${BASH_SOURCE[0]}")/sign-app.sh" "$APP" "$NAME"
