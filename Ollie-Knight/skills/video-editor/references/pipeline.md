# Pipeline reference (part of the video-editor skill, v3 2026-12-03)

`../SKILL.md` has the run; `EDITING-STANDARD.md` (also at `ROOT/reels/_batch/showcase/EDITING-STANDARD.md`) has the standard. This
file has the detail. Where they disagree, the standard wins, then SKILL.md.

ROOT is the folder that holds `reels/` (your copy of the skill's `workspace/`). Every command runs from `ROOT/reels/_batch`,
written `_batch` below; the editor app is `ROOT/ai-video-editor/app`, written `app`. Machine setup: `first-run.md`.
The pipeline has two halves. The cut and the styled build (this file) need the editor server. The animated sections are
drawn by the Remotion kit in `_batch/v5` (`V5-STANDARD.md`), which reads the cut through `v5/tools/prep.py`.

## Scripts in order

| Step | Command | Writes |
|---|---|---|
| Bring any video in | `python3 adopt.py <video> --kw WORD --title "..."` | a `takes.json` entry, `tx/<CLIP>.json`, a draft plan (`first-run.md` step 5) |
| Transcribe a card clip | `REEL_CARD=<clip folder> python3 work/_remake/txnew1203.py <CLIP> ...` | `tx/<CLIP>.json` (card seconds, word times) |
| Merge a plan | `python3 work/_remake/merge_plan.py NN` | takes.json, beats.py, scenes.py, style_copy.py, thumbs/scenes.py |
| Ingest | `./ingest.sh NN` | graded 1.14x take in the editor project, editor transcript |
| First cut | `python3 build.py NN` (retake.py inside) | `work/NN/edl.json`, `cuts.json`, `retakes.json` |
| Half words | `python3 work/_remake/halfword.py NN --fix` (repeat with build.py until exit 0) | `work/NN/autocuts.json` |
| Styled build only | `./render_styled.sh NN --build-only --force` | `work/NN/style.json` |
| Scene words | `python3 showcase/words.py NN` | `work/NN/words.json` |
| Captures, showcases | EDITING-STANDARD.md section 3 and 9 | `caps/NN/real/`, `show/`, `f<k>.mp4`, `sources.json` |
| Showcase gates | `python3 showcase/provenance.py NN`, `python3 showcase/slop_review.py NN` | PASS or the failing scenes |
| Styled render | `./render_styled.sh NN --force` | `out/styled/reel-NN-<kw>-<style>.mp4`, `reel-NN-sheet.jpg`, `qc/reel-NN-<style>.json` |
| Cover | `python3 thumb.py NN` | `out/thumbs/reel-NN-thumb.png` |
| Cover on, deliver | `zsh ./cover_styled.sh NN < /dev/null` | Desktop copy, Drive, `out/delivered/NN/` |
| Cut check | `CUT_MODEL=medium.en python3 work/_remake/agents/lead/cutaudio.py NN` | words of the delivered reel against the script |
| Look at frames | `node style_preview.mjs NN out.jpg <sec> ...` | stills without a render |
| Kit inputs | `cd v5 && python3 tools/prep.py NN` (phone footage: then `python3 tools/prep_phone.py NN`) | `v5/public/reels/NN/` face plate, voice, words, scenes, meta |
| Animated sections | `V5-STANDARD.md` section 3 | `v5/reels/NN/sections/`, clips in `brand/anim_variants/NN/` |
| Join and check | `python3 out/v5_versions/_work/assemble.py NN K`, `python3 out/v5_versions/_work/qa.py NN K` | `out/v5_versions/NN/reel-NN-v5-K.mp4` |

Time bases: TUNE `keep`/`cut` are in take seconds after the 1.14x speed-up; card time = a + take x 1.14; delivered reels carry
0.1 s of cover in front.

## The gates

- **`qc.py`** (first cut): foundation speed, dead space (no pause over 0.3 s, 0.2 s lead, 0.8 s hold), transitions, demos;
  after the render length, frozen or black picture, loudness (-14 LUFS).
- **`qc_style.py`** (styled, before and after the render): every text element measured in a real browser (fonts loaded, safe
  zone, own lane, never on face or demo or another text), text on skin (`SKIN_LIMIT`, `SKIN_TIME`), contrast or pill, number pops
  only where spoken, every kept word captioned, no long dash, offline loads only, animation regions and density; after: frozen,
  black, loudness, a join check at every cut. Report `out/styled/qc/reel-NN-<style>.json` with `publishReady`.
- **`showcase/provenance.py`** and **`showcase/slop_review.py`**: EDITING-STANDARD.md section 9.

## Brand styles

With a brand set up (`ROOT/brand.config.json`, `setup.mjs`) the looks are `custom` and `custom2` from `brand_styles.json`, built on
style `a` (light) or `b` (dark) with your colours and fonts. The two house looks below are what they are built from.

Rotate `a` and `b` reel by reel (`takes.json` `style`; a new reel takes the letter the previous one did not have).

| | style `a` | style `b` |
|---|---|---|
| Orange | burnt orange #C45200 | deep rust #B5451B |
| Backdrops | cream | deep teal |
| Signature | pen stroke under the key word | ember dot by the title and on labels |
| Fonts | Bricolage Grotesque, Instrument Serif italic, DM Sans | Archivo, Playfair Display italic, Manrope |

Tokens, lanes and limits: `styles.py`. Scene kinds: hook (title row, opening box with the hook showcase whole, him below), stack
showcase (top panel, seam at 1000, him below), caption (face full frame, no fade), cta ("comment" over the keyword).

## Per-reel tuning (`fixes.py` TUNE[NN])

| Key | Use |
|---|---|
| `cut`, `keep` | Hand cuts and restores, take seconds |
| `retake` | False switches off the retake catcher |
| `pause` | Pause kept between lines (default 0.09 after / 0.05 before) |
| `geo.caption` | e.g. `{"hair": 760, "matte": True, "cap_try": range(300, 561, 20)}` when hands or face sit under the closing captions |
| `geo.cta` | e.g. `{"hair": 640, "matte": True, "above": True, "block_try": range(1300, 229, -10)}` |
| `punch`, `broll`, `anims`, `transitions`, `music` | Per-reel switches |

## Animations: the library, the planner, the importer

> **Off for every reel animated with the v5 kit (Ollie, 2026-12-04: no AI slop animations).** New reels go in the "anims off" list near the end of `fixes.py`. This section is kept for reels that use the older planner; do not turn it on unless the user asks.

Every styled reel gets motion graphics placed from what is said, so something new moves on screen every 2 to 3 seconds. It runs inside `./render_styled.sh NN` by default; call the planner by hand only to fix a reel. Full rules: `_batch/anims/CONTRACT.md`.

### The library (`_batch/anims/<category>/<id>.py`)
Each template is one file with `META` (id, params with types, regions, duration range, `when_to_use` for the planner, `source`, `licence`, `sfx`) and `render(ctx)` returning css, body and js on the GSAP timeline `tl`. `python3 anims/registry.py --check` lists every valid one: **86 on 2026-11-19** (82 core plus 4 imported pack templates). Each pack template is one enum-driven template that covers many items (`--check` builds every item in both styles: 1,488 builds, 0 problems).

| Category | Count | Examples |
|---|---|---|
| `text` (kinetic text and titles) | 16 (15 + 1 `imp_`) | imp_csshake_css_effect, slam_word, word_stagger, highlight_sweep, split_reveal, scramble_decode, strike_replace, stack_drop, tag_pop, kinetic_list, lower_third, quote_card, number_punch, stat_line, type_on, word_rotate |
| `data` (counters, charts, UI cards) | 18 (17 + 1 `imp_`) | imp_spinkit_css_component, counter, counter_money, counter_time, bar_chart, line_chart, progress_ring, progress_bar, checklist, step_flow, before_after, app_card, notification_toast, chat_thread, post_card, browser_search, clock_tick, cursor_click |
| `shapes` (drawn shapes, icons, stickers, Lottie) | 41 (13 + 26 `lottie_*` + 2 `imp_`) | imp_lucide_animated_svg, imp_useanimations_lottie, circle_draw, circle_point, arrow_draw, underline_scribble, highlighter_swipe, burst_lines, pulse_ring, spotlight_vignette, emoji_pop, icon_pop, sticker_slap, confetti_burst, pointing_hand, lottie_check, lottie_rocket ... |
| `camera` (transitions and camera accents) | 11 | line_run (default), shape_wipe, whip_pan, zoom_blur, glitch_split, light_leak, film_burn, card_flip, ink_reveal, shake_emphasis, zoom_punch |

**Regions** (`styles.regions`): `upper` (above the head or the demo card), `lower` (under the caption line), `card` (over the demo card), `face` (outline shapes round the head only, never text) and `full`. Captions, titles and labels keep their own lanes.

**House rules** (built into the registry and the gate; never ask):
- **Sound only on key animations:** pops, counters, checks and transitions get one subtle library sound (`sfx`, e.g. `pop`, `click`, `typewriter-tick`). Text accents and shapes stay silent (`sfx: None`; the registry rejects a text template with a sound). Transitions keep **exactly two** sounds each. An `anims.json` entry can mute a sound with `"sfx": null`, never add one.
- **Real logos only, never drawn.** Since 2026-11-25 a named tool shows its REAL logo (`showcase/logo.sh`), never a letter tile, a drawn mark or a generated one. Generic UI icons (tick, clock, bell, chat) are fine inside a real UI element.
- **Flat brand icons only:** line or filled, recoloured to brand tokens. No emoji glyphs, no 3D or Apple-style emoji. Lottie is recoloured to the brand.
- Colours and fonts from `ctx.tok` only; nothing loaded from the network; no `Math.random`; UK spelling, no em or en dashes.

### The planner (`anims/plan.py`)
`render_styled.sh` runs `python3 anims/plan.py NN` before the build and writes `work/NN/anims.json`:
1. It reads the word-timed transcript (output time), scenes, `KEYS` and `POPS`, each scene's regions, and every template's `when_to_use`.
2. It asks Claude (`claude -p` on the subscription, Sonnet) for a plan. If that fails it uses rules: a number gets a counter, a list a checklist or kinetic list, a tool name an app card, something arriving a toast, a named thing an icon or Lottie, a stressed word a rotating text accent, face scenes a circle on the beat.
3. It checks every entry in code and drops rule breakers: two anims in one region at once, anything on the face, clashes with captions, titles, labels or number pops, numbers or words he does not say at that moment, two text anims at once, anything in the first 0.3 s or the CTA scene.
4. It builds each anim and measures it in the gate's browser tool (`overlay_boxes.mjs`), drops any that overlap or leave their region, then fills empty stretches and thins crowded ones (median gap 2 to 3.5 s, no two starts under 1 s apart).
5. Scene changes get a rotating transition from `anims/transitions/_rotation.py`, listed under `transitions` in `anims.json`. `build_style.py` plays that list (`REEL_TRANSITIONS` or `TUNE[N]["transitions"]`: `plan` default, `rotate`, `default` for line_run every time, `classic` for the old transitions). Camera accents (zoom_punch, shake_emphasis) come from the `camera` list; off with `REEL_CAMERA=0`.

After the build, `plan.py NN --after-build` replans and rebuilds once if a caption line or number pop moved. Claude's answer is cached in `anims.json` (`planner.ai`) and reused while the words and catalogue are unchanged. A hand-made `anims.json` (no `planner` block) is never replaced, so Ollie's own placements win; `--force` hands it back.

```
python3 anims/plan.py NN                  # plan (reuses the plan while nothing changed)
python3 anims/plan.py NN --force [--fresh]  # plan again (--fresh asks Claude again)
python3 anims/plan.py NN --rules --force  # rules only
python3 anims/plan.py NN --dry | --check  # print the plan / validate an existing anims.json
REEL_ANIMS=0 ./render_styled.sh NN       # a reel with no animations
```
`work/NN/plan.log` has every anim placed and every entry dropped, with the reason. The gate (`qc_style.py`) checks every placed anim (region, safe frame, face, skin, text overlap, density); facts in `out/styled/qc/reel-NN-<style>.json` under `pre.facts.animsMeasured` and `animDensity`.

### Pulling more in from GitHub (`anims/import.py`)
```
python3 anims/import.py https://github.com/owner/repo [--slug x] [--match regex] [--max N] [--category shapes] [--dry-run]
python3 anims/import.py https://github.com/owner/repo/tree/main/sub/folder      # sparse clone of one folder
python3 anims/import.py file.json --licence "Lottie Simple License" --source https://lottiefiles.com/... --slug x
```
- **Licence first.** Allowlist: MIT, BSD-2/3-Clause, Apache-2.0, ISC, CC0-1.0, Unlicense, Lottie Simple License, LottieFiles Free License, GSAP Standard License. GPL, AGPL, LGPL, MPL, Commons Clause, Hippocratic, non-commercial, CC BY, source-available or no licence: refused with exit 2, nothing copied. Run `--dry-run` first to see the verdict.
- **LottieFiles is manual download only.** Their terms ban robots, so the tool refuses a LottieFiles URL. Ollie downloads the JSON by hand; pass the file with `--licence` and `--source`.
- **What it writes:** assets to `assets/imported/<slug>/`, one working pack template per kind (`lottie`, `svg`, `css_effect`, `css_component`, with an enum param that picks the item) to `anims/imported/<slug>/`, a credit in `anims/imported/CREDITS.md` and `credits.json`, and previews in `work/_anim/importer/previews/`. Logos are skipped by name. Nothing from the source is executed.
- **`_todo_<name>.py` stubs** are GSAP, HTML, React or Remotion snippets that need porting by hand. The registry skips them and their `render()` refuses. To use one: write a real template from it per "Adding one by hand" below (keep its `source`, `licence` and `credit`), and save it without the `_todo_` prefix in `anims/<category>/`. Leave the stub where it is as the record.
- **Promoting a pack to live.** The registry discovers `anims/imported/<slug>/*.py` on its own (core folders first, so a core id always wins). A reviewed pack is live as soon as `python3 anims/registry.py --check` lists its `imp_` id; no copy is needed. Run both previews before a reel uses it. To withdraw a pack, delete it or rename the file or folder with a leading underscore. Do not copy a pack template into `anims/<category>/` as it stands: the registry rejects an `imp_` id outside `anims/imported/` and the id would clash. Only copy one into a core folder if you rename its id without the `imp_` prefix.
- Sources already reviewed are credited in `anims/imported/CREDITS.md`; start there before importing something new.

### Adding one by hand (original templates)
1. Copy the nearest reference: `text/slam_word.py`, `data/counter.py` or `shapes/circle_draw.py`.
2. Fill `META`: a plain English `when_to_use` (the planner chooses by it), typed params with maxima, regions, `dur`, `sfx` (library id for a pop, counter or check, else `None`), `source: "original"` and `licence: "Original (Ainable)"`, or the repo URL, licence and `credit`.
3. Every text element gets `data-safe` and an id; every shape that could leave its region gets `data-anim-box` and an id. Ids start with `ctx.oid`. Size text with `_base.fit_size()`.
4. `python3 anims/registry.py --check` must pass.
5. `python3 anims/preview.py <id> --style a`, then `--style b`, and look at every frame. **Previews go to `work/_anim/preview/<id>-<style>.jpg`** (`--out` to change; importer previews go to `work/_anim/importer/previews/`).
6. `python3 anims/plan.py NN --force` on a test reel, `./render_styled.sh NN --build-only --force`, then `node style_preview.mjs NN out.jpg <sec>` at the anim's time.

The planner picks up a new template by itself from the registry; no list needs editing.

### Imported 2026-11-20
Library now **90 templates, 11 transitions**. GitHub search bar: 5,000+ stars, licence checked with `gh api`.
- **heygen-com/hyperframes** (87k stars, Apache-2.0), `registry/blocks` transitions: imported as pack `hyperframes_tx` (24 `_todo_` stubs, credited in `anims/imported/CREDITS.md`). Four ported by hand into `anims/camera/` (transition, region full, two catalogue sounds each, source and credit kept, no WebGL): `scribble_cover` (from hw-scribble-transition), `iris_ring` (sdf-iris shader, rebuilt as an SVG mask with glow rings), `noise_dissolve` (domain-warp-dissolve shader, rebuilt as an SVG turbulence threshold), `grid_ripple` (transitions-grid). Previews in `work/_anim/preview/<id>-a|b.jpg`.
- **Sounds: none added.** No GitHub sound pack passed: the HyperFrames sfx are Pixabay Content License, the huashu-design (30k, MIT) sfx are ElevenLabs generated. To add a sound later (needs the editor app and its library, see the README): file plus licence under `app/library/sfx/<pack>/`, a manifest row, then `cd ROOT/ai-video-editor/app/pipeline && uv run python -m vedit.soundlib_build --no-proc` (the pack folder must be in its `kenney`/`opengameart` list).
- Refused or skipped: animate.css (Hippocratic), react-bits and canvas-ui (Commons Clause or unclear), lemo-opuscar (mixed, includes CC BY-NC), gl-transitions (2.2k stars, already in the editor catalogue), loaders.css, tsparticles, canvas-confetti, mojs, rough-notation, vanta, shader-effects-inc/shaders (WebGPU), xterm.js (a showcase candidate, not vendored).

### Imported 2026-11-21
GitHub search (gh api stars and licences, 35 repos checked). Adopted: **GSAP 3.14.2 bonus plugins** (SplitText, ScrambleText, DrawSVG, MorphSVG, CustomEase, CustomWiggle, MotionPath, Physics2D; standard no-charge licence) in `_batch/assets/js/gsap-plugins/` (not kept in the repo: `bash assets/js/fetch_gsap_plugins.sh` or `./doctor.sh --fix` downloads them); **uisfx** (romainsimon/uisfx, 951 stars, audio CC0) themes soft, glass, minimal, cinematic as `app/library/sfx/uisfx/` (312 sounds, ids `ux-<theme>-<name>`); `showcase/pro.js` built on them. Shortlisted, not yet vendored: getopenscreen/openscreen (MIT, Screen Studio style auto zoom maths), magicuidesign/magicui (MIT, Safari and iPhone frames), shadcn-ui/ui (MIT, real app screens), paper-design/shaders (Apache-2.0, grain gradients), barvian/number-flow (MIT, rolling counters), steveruizok/perfect-freehand (MIT, hand drawn marks). Rejected: animate-ui (Commons Clause), Bibata/apple cursors (GPL), Cap (AGPL), tldraw (custom), LUT packs (none well rated).

### Running many reels (learned 2026-11-24 and 25)
- **Python:** the system `python3` may have no numpy. The pipeline's own Python is `_batch/.venv-upgrade` (made by `./doctor.sh --fix`); `env.sh` and `rollout2.sh` put it first on PATH and `thumb.py` re-runs itself under it. To run a script by hand with it: `PATH=$PWD/.venv-upgrade/bin:$PATH python3 <script>` from `_batch`.
- **Queue:** `work/_remake/rollout2.sh` reads `work/_remake/rollout.queue` (a reel number, or `pNN` to prepare a new reel: build, half word check, `--build-only`, `words.py`) and logs to `rollout.log`; finished items go in `rollout.done` (delete a line to redo it), and `rollout.stop` ends it when the queue is empty. The queue file is made on first run (one reel number per line). Start it with `screen -dmS rollout zsh -c "cd ROOT/reels/_batch && zsh work/_remake/rollout2.sh >> work/_remake/rollout.log 2>&1"`. Never under launchd: it cannot write to the Desktop there (TCC), so delivery hangs, and its PATH finds the wrong Python.
- **Watchdog:** `work/_remake/watchdog.sh` (screen `watchdog`) restarts the editor server (through `./doctor.sh --start`, or `launchctl kickstart` when `VEDIT_LAUNCHD_LABEL` names your own launchd service) when a render job makes no progress for 30 min, and clears old project renders and caches when free disk drops under 5 GB. The half word check runs under a 15 min alarm (it can deadlock inside the speech model).
- **Closing scene with spoken lines before "comment":** those lines use the caption scene's spots, so when his face or hands sit under them give the reel BOTH `TUNE[NN]["geo"]["caption"] = {"hair": 760, "matte": True, "cap_try": range(300, 561, 20)}` and `TUNE[NN]["geo"]["cta"] = {"hair": 640, "matte": True, "above": True, "block_try": range(1300, 229, -10)}`. Caption and cta faces may now sit lower than the take allows (the wall is smeared up; `stylelib.skin_frames` measures the same picture).
- **Captions:** check every reel's pages for "claw", "clawed", "cloud" heard for Claude, and fix them in `style_copy.FIXES[NN]`.
- One agent at a time builds a new reel's showcases (Ollie: no parallel agents); repos are cloned into `_batch/work/_remake/repos/` (made when needed).

## Switches (all on by default)

| Feature | Off switch |
|---|---|
| Retake catcher | `TUNE[N]["retake"]=False`. Restore one cut with `TUNE[N]["keep"]=[(x, y)]`. Hand cuts go in `TUNE[N]["cut"]` (take seconds) |
| Voice clean-up (DeepFilterNet) | `REEL_DENOISE=0` |
| Smart caption pill | `TUNE[N]["smart_pill"]=False` |
| Punch-in | `TUNE[N]["punch"]=False` |
| B-roll | `TUNE[N]["broll"]=False` |
| Offline fonts | `REEL_REMOTE_FONTS=1` brings back Google Fonts |
| Plate fill | `PLATE_FILL=black` brings back the old filler (don't) |
| Gate checks | `QC_OFFLINE=0`, `QC_JOINS=0` |
| Music | off; `REEL_MUSIC=1` turns it on |
| Delivery | `DELIVER=0` |
| Old covers | `thumb.py NN --legacy` |
| Animations (planner and build) | `REEL_ANIMS=0` for a run, or `TUNE[N]["anims"]=False` in `fixes.py` |
| Animation sounds (pops, counters, checks; left out when within 0.5 s of another sound) | `REEL_ANIM_SFX=0` |
| Claude in the animation planner | `REEL_PLAN_AI=0` (rules only); model with `REEL_PLAN_MODEL` |
| Browser check in the planner | `REEL_PLAN_MEASURE=0` (the gate still measures after the build) |
| Keep my own placements | write `work/NN/anims.json` by hand with no `planner` block |

## More failure fixes (first cut and styled build)

| Finding | Fix |
|---|---|
| A repeat was missed | Check `work/NN/retakes.json`. Add `TUNE[N]["cut"]=[(x, y)]` in take seconds, found with whisper small.en on the rendered reel. |
| A good line was cut | `TUNE[N]["keep"]=[(x, y)]` |
| Dead space | Tighten `beats.py`, or lower the pause merge in `build.py` |
| Text on skin | Shorten the keyword; if hands are across the chest for the whole CTA, re-record with hands down |
| Contrast fail | The pill should already be on; check `cap_part` in `build_style.py` |
| A join flash or black frame | Rebuild the plate (`render_styled.sh NN --force`). Check the segment padding in `build_plate`. |
| Frozen demo | Record a longer demo |
| A caption or label leaves its lane | Shorten it in `FIXES` or `scenes.py` |
| A number pop isn't spoken | Remove it from `POPS` |
| `not running on localhost:4310` | `./doctor.sh --start` |
| Ingest says `NO_TRANSCRIPT` | The speech model was still downloading. Run `./ingest.sh NN` again; it carries on. |
| `no person found` in the styled build | The speaker is not clear in that scene (too dark, too small, off frame). Make that scene `H` only, or film again facing the light. |
| Captions sit on the face (someone else's video) | Filmed too close. Set `"head_row"` lower in the take, or film from the chest up with space above the head. |
| The render hangs at 0% | Kill orphaned renders and the hung job (`POST /api/jobs/<id>/cancel`); the script retries 3 times |


## Covers, versions and the creative library

- Covers: `covers.md`.
- Creative library (about 1,400 sounds, transitions, looks): it belongs to the editor app and is not in this skill (the README says
  how to get it). With the app and library installed: guide at `ROOT/ai-video-editor/app/docs/LIBRARY-GUIDE.md`; search with
  `cd ROOT/ai-video-editor/app/pipeline && uv run python -m vedit.catalog search "<what>" --domain sfx`. The standard still wins:
  no music, no decorative pops.
- The kit's own sounds (122 effects, 3 beds, each with its licence): `ROOT/reels/_batch/v5/public/shared/LICENCES.md`.
