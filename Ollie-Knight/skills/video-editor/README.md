# Video editor skill (v5, mascot-led)

A Claude Code skill that edits talking-head footage into animated 9:16 reels.

**It asks before it builds.** The skill first runs a design interview (format, colours, fonts, layout, captions, sound,
cover, mascot, safe area), then proposes three animation ideas for every section of the script as multiple choice. Nothing
is rendered until those answers are in, and one preview is approved before the full set is made.

## Install

1. Copy this folder to `~/.claude/skills/video-editor/`.
2. Copy its `workspace/` folder to a working folder of your own, for example `cp -R ~/.claude/skills/video-editor/workspace ~/video-editor`.
   That copy is called **ROOT** in every doc. The pipeline runs from ROOT, never from inside the skill folder.
3. `cd ROOT/reels/_batch && ./doctor.sh --fix --start`. It checks the machine and installs what is missing (first run: 10 to 20
   minutes, several GB). Run it again until the last line says `READY`.
4. Type `/video-editor` in Claude Code.

Needs: a Mac with Apple silicon, Homebrew, `ffmpeg`, `node` 20 or newer, `uv`, `python3`, Xcode command line tools (`swiftc`),
Google Chrome, the `gh` and `claude` command line tools. `doctor.sh` checks each one and prints the install command.

## What is inside

- `SKILL.md`: the skill, start here
- `references/`: first run, pipeline steps, the editing and animation standards, the mascot guide, the phone layout brief,
  covers and the quality gate
- `workspace/`: the working root
  - `workspace/setup.mjs`: brand questions to brand files
  - `workspace/reels/_batch/`: the pipeline (`doctor.sh`, `adopt.py`, `ingest.sh`, `build.py`, `render_styled.sh`, `thumb.py`,
    `deliver.sh` and the rest), the HTML showcase toolkit in `showcase/`, the animation library in `anims/`, fonts and scripts
    in `assets/`, cover builders in `thumbs/`, extra footage modes in `modes/`, safe zone maps in `brand/`, optional Instagram
    helpers in `instagram/`
  - `workspace/reels/_batch/v5/`: the Remotion kit (`kit/`, `src/`, `custom/_shared/`, `tools/`, `package.json`), shared sounds,
    music beds and font in `public/shared/` (every file listed with its licence in `public/shared/LICENCES.md`), and three
    finished reels as worked examples (`custom/92`, `custom/94`, `custom/95` with their specs in `reels/92/sections`,
    `reels/94/sections`, `reels/95/sections`)
  - `workspace/reel-specs/editor-kit/_lib/`: edit list helpers
- Per reel data files (`beats.py`, `scenes.py`, `fixes.py`, `style_copy.py`, `takes.json`, `thumbs/scenes.py`,
  `thumbs/device_scenes.py`, `thumbs/picks.json`) are templates: each holds one worked example, an invented reel "01".

## What is not inside, and how to get it

| Not inside | Why | How to get it |
|---|---|---|
| The editor app, `ROOT/ai-video-editor/app` (server on port 4310, renderer, Python pipeline) | It is a separate private product | It lives in the private repo `OllieKnight31/ai-video-editor`, branch `v5-pipeline-1212`. Ask the owner for access, run `gh auth login`, then `./doctor.sh --fix` clones it into `ROOT/ai-video-editor`. Nothing in this skill holds a credential. |
| The editor's big library (about 1,400 sounds, music, colour looks, film overlays, 415 MB) | Too large for git | It is a release file (`library-1212`) on the same private repo. With access, `./doctor.sh --fix` downloads and unpacks it into `ROOT/ai-video-editor/app/library`. By hand: `gh release download library-1212 -R OllieKnight31/ai-video-editor -p 'library-*.zip'`, then unzip into that folder. Get it before the first edit: the styled build that makes the cut plan (`render_styled.sh`) and `v5/tools/build_sfx_palette.py` pick sounds, looks and music from it. |
| Brand logos (`reels/_batch/showcase/logos/*`, `v5/public/shared/logo_norm/*.png`) | Other companies' trademarks | Only the source record (`showcase/logos/_sources.json`, `_hex.json`) and the fetch scripts ship. `./doctor.sh --fix` downloads them again, or by hand: `python3 showcase/restore_logos.py`, then `cd v5 && python3 tools/logo_norm.py`. One more logo: `showcase/logo.sh <name> <domain>`. |
| GSAP plugins (`reels/_batch/assets/js/gsap-plugins/*.min.js`) | Only the GSAP core ships | `./doctor.sh --fix`, or `bash assets/js/fetch_gsap_plugins.sh` (from the public npm package, GSAP standard licence). |
| Node packages (`node_modules`) and Python environments | Installed, never committed | `./doctor.sh --fix` runs `npm install` in the app and in `reels/_batch/v5`, and makes the pipeline Python `reels/_batch/.venv-upgrade`. |
| Voice clean-up tools: `reels/_batch/tools/deep-filter`, `v5/tools/rnn/*.rnnn`, the DeepFilterNet Python | Third party binaries and models | `./doctor.sh --fix` downloads the first two; `./doctor.sh --fix --dfn` makes the DeepFilterNet Python (about 2 GB, optional). |
| Speech models | Downloaded on first use | About 3 GB the first time something is transcribed. |
| Footage, captures, renders, the three example reels' face plates and voice | Personal footage | Bring your own. The examples are reference code and specs only. |
| Drive upload and Instagram posting accounts | Personal accounts | Optional. Drive: set `REEL_DRIVE_FOLDER` and `REEL_DRIVE_CREDS`. Instagram: `reels/_batch/instagram/SETUP.md`. |
| The private style review site and its uploader (`style_sync.py`) | Private deployment | Not needed. Review the clips and `manifest.json` that `v5/tools/make_manifest.py` writes. |

## Honest status

This copy was staged from a working machine and then made portable (paths, defaults, the phone layout switch, the installer).
The portable version has been syntax checked but not run end to end on a clean machine. Not yet proven there, by name: the
installer's downloads and the clone of the private app, `npm install` in `v5/` from the new `package.json`, the styled build without
the big library, the phone layout switch, and the first edit of a reel that has no earlier render to compare against. If a step
fails, the script says why; `references/pipeline.md` lists the known fixes.
