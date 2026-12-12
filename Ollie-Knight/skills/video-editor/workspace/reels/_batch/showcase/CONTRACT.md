# Showcase toolkit

The rules for what a showcase must look like are in **`showcase/EDITING-STANDARD.md`** (read it first; it wins). This file is only
the map of the tools. Previous text: `CONTRACT.md.bak-1203b`.

## Where each piece lives

| Piece | Where |
|---|---|
| Real captures of scene k | `caps/NN/real/` (claude.ai: `showcase/claude_real.py`; sites: `showcase/capture_web.mjs`) |
| Evidence record | `caps/NN/sources.json` (shape in EDITING-STANDARD.md section 9) |
| Showcase source | `caps/NN/show/s<k>.html` plus the reel's shared `common.js`, `common.css` |
| Showcase video | `caps/NN/f<k>.mp4` (1080 x 1920, 30 fps, no audio) and its sound cues `f<k>.sfx.json` |
| Renderer (frame exact, offline, one at a time) | `showcase/render_locked.sh <html> <out.mp4>`; stills: `showcase/render_locked.sh <html> - --still 3.2:out.jpg` |
| Camera, typing, cursor, highlight, tag | `showcase/kit.js`, `kit.css`: `SC.length`, `SC.bounds`, `SC.frame`, `SC.cursor`, `SC.move`, `SC.click`, `SC.type`, `mark`, `tag`, `frost`, `SC.sfx` |
| Production layer | `showcase/pro.js`: `PRO.words`, `PRO.scramble`, `PRO.tilt`, `PRO.focusPull`, `PRO.draw`, `PRO.press`, `PRO.finish()`; eases `proCam`, `proOut` |
| Real logos | `showcase/logo.sh <name> <domain>` into `showcase/logos/` |
| Line icons inside a real UI element only | `assets/imported/lucide_animated/svg/<name>.svg` via `SC.icon` |
| Sounds (CC0) | `cd ../../ai-video-editor/app/pipeline && uv run python -m vedit.catalog search "<what>" --domain sfx`; uisfx ids `ux-<theme>-<name>` |
| Gates | `showcase/provenance.py NN`, `showcase/slop_review.py NN` (run by `render_styled.sh` for reels 92 and up) |
| Scene layout in the reel | `styles.py` (`GEO`, `STACK`, `SAFE`, `IG_UI`), composed by `build_style.py` `piece()` |
| Drawn Claude window (fallback only, the gate fails it without a real capture) | `showcase/claude.js` |
| A reel re-cut faster than its showcases were timed | `caps/NN/show/tempo` (a plain ratio, read by `render.mjs`) |
