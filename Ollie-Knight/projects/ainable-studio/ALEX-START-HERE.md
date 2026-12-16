# Ainable Studio: full project

This is the complete Ainable Studio source (Ollie's working copy, `tella-clone`), not the scrubbed public repo. Everything is here: app source, native capture engine, share viewer, cloud schema, build and signing scripts, docs (incl. `docs/API.md` for the local API on 127.0.0.1:4350), research, the audit in `.swarm/`, backups, scratch files in `.tmp/`, and the built renderer in `dist/`.

Only three things are not in git, because GitHub can't hold them or they rebuild themselves:

1. `node_modules/` (535 MB): run `npm install`.
2. `vendor/bin/ffmpeg` (119 MB, over GitHub's 100 MB limit): run `scripts/fetch-ffmpeg.sh`.
3. The built Mac app: download `Ainable-Studio-mac-universal.zip` from the `ainable-studio` release on this repo, unzip, drag to Applications, then allow Screen Recording, Camera, Microphone and Accessibility.

Run from source: `npm install && npm run dev` (see README.md and package.json scripts). Signing: `scripts/sign-stable.sh` (the signing identity itself lives only on Ollie's Mac).
