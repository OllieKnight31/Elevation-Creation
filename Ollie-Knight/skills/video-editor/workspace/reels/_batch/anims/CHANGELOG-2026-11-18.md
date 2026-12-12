# Animation library: change log and how to verify (swarm 2026-11-18)

The run folder of that day (brief, 13 unit reports, `sources.json`) was the owner's working folder and is not part of this kit; where a line below names a `work/_anim/` or `work/_upgrade/` file, it is the same: a record of what was checked, not a file you have.
All paths below are relative to `reels/_batch/`.

## Verdict
The library went from 3 to **86 live templates** (82 core plus 4 imported packs that hold 735 items between them). There is an AI planner that places them from the transcript, a GitHub importer, and rotating transitions and camera accents wired into real builds. Reels 13 (b) and 02 (a) pass the pre-render gate. Nothing has been rendered as a final video. One house rule is not met yet: the sounds on anims (counter pop, check pops, clicks) are recorded as metadata and are never mixed into the audio.

Re-checked at synthesis time: `python3 anims/registry.py --check` printed "86 valid templates" and "imported packs: 4 templates, 1488 item builds checked (both styles), 0 problems". `build_style.py:906-913` writes `sfx`, `sfxAt` and `sfxPath` only into the style.json `anims` rows. Nothing adds them to the EDL `sfx` list.

## What changed, by theme

### 1. Framework and contract
| Change | Files | Verify |
|---|---|---|
| Template contract: META, `render(ctx)`, regions (upper, lower, card, full, face), brand tokens only, offline, no `Math.random`, `data-safe` / `data-anim-box` | `anims/CONTRACT.md`, `anims/_base.py`, `styles.py` (`regions()`) | read CONTRACT.md |
| Registry with licence allow-list, param checks and output checks (no http, oid-prefixed ids, no long dashes). `sfx` is required, checked against the 13 library ids, and banned on text | `anims/registry.py` | `python3 anims/registry.py --check` gives 86 valid, 0 invalid |
| Preview strips: 6 frames, both styles, over a reel still | `anims/preview.py` | `python3 anims/preview.py counter --style b` |
| Build hook `anim_layer` reads `work/NN/anims.json`. A broken entry is skipped and logged. Switches are `REEL_ANIMS=0` and `TUNE[N]["anims"]=False` | `build_style.py` | `grep "anims:" work/13/build_style.log` |
| The gate measures anims for safe frame, region, face, skin, overlap, plus `anim_density` | `qc_style.py` | `out/styled/qc/reel-13-b.json` `animsMeasured`, `animDensity` |

### 2. New animations (82 core)
| Category | Count | Ids | Source / licence |
|---|---|---|---|
| text | 15 | slam_word, type_on, word_stagger, scramble_decode, split_reveal, highlight_sweep, strike_replace, stack_drop, number_punch, lower_third, quote_card, tag_pop, stat_line, kinetic_list, word_rotate | Original (Ainable). MIT sources used for ideas only, credited |
| data / UI | 17 | counter, counter_money, counter_time, bar_chart, line_chart, progress_ring, progress_bar, before_after, checklist, step_flow, browser_search, notification_toast, chat_thread, post_card, app_card, clock_tick, cursor_click | Original. 14 generic icons in `assets/icons/ui-*.svg`. App cards show a letter tile and the name, with no logos |
| shapes | 13 + 26 Lottie | circle_draw, circle_point, arrow_draw, underline_scribble, highlighter_swipe, burst_lines, pulse_ring, spotlight_vignette, emoji_pop, icon_pop, sticker_slap, confetti_burst, pointing_hand; `lottie_*` x26 | Lucide (ISC) recoloured; 20 useAnimations (MIT), 3 from the editor library, 3 drawn here; offline player `anims/lottie/_play.py` on lottie-web 5.12.2 (MIT). Every file is in `assets/lottie/LICENCES.md` |
| camera | 9 transitions + 2 accents | line_run, shape_wipe, whip_pan, zoom_blur, glitch_split, light_leak, film_burn, card_flip, ink_reveal; zoom_punch, shake_emphasis | Original. Each transition has exactly 2 sounds (`sfx_pair`) |

Verify: look at the preview jpgs in `work/_anim/{kinetic,dataui,shapes,camera}/`. Each unit says it looked at every frame. Run `python3 work/_anim/kinetic/check_text.py` (220/220 when built, 44/0 failing after the defect fixes).

### 3. Pulling from GitHub and more sources
- **Importer** `anims/import.py <github-url | path> [--dry-run]`. It does a shallow or sparse clone and never runs code from the source. It checks the licence against an allow-list, and a refusal exits with code 2 and copies nothing. It scans for Lottie, SVG, React SVG, CSS keyframes, GSAP/HTML and Remotion, skips logos by name, writes one pack template per kind plus `_todo_` stubs, and records CREDITS. LottieFiles URLs are always refused: download them by hand (their ToS bans robots). Verify with `python3 anims/import.py <some GPL repo> --dry-run`, which should exit 2.
- **Imported packs, now live** (the registry scans `anims/imported/<pack>/*.py`, which need `imp_` ids):

| id | category | items | licence | sfx |
|---|---|---|---|---|
| imp_useanimations_lottie | shapes | 272 | MIT | pop |
| imp_lucide_animated_svg | shapes | 451 (8 site-chrome items removed) | MIT | pop |
| imp_spinkit_css_component | data | 12 | MIT | none |
| imp_csshake_css_effect | text | 9 | MIT | none |
| HyperFrames | (stubs) | 49 `_todo_` stubs, not live | Apache-2.0 | n/a |

- Imported Lottie now uses the shared seeded `_play.py` runtime. Before this, the pack inlined its own 5.13.0 build with an unseeded `Math.random`.
- **Source research:** `units/sources.json` has 40 sources, 29 safe and ranked. The top ones are HyperFrames registry, GSAP bonus plugins, rough-notation, gl-transitions, LottieFiles (manual only), lottie-web, useAnimations, animated Lucide, mo.js and Magic UI. 11 are refused: Typed.js (GPL), animate.css (Hippocratic), React Bits (Commons Clause), Remotion, Hover.css, ApexCharts, Lordicon, IconScout, Noto emoji (CC BY), Codrops.

### 4. AI placement and density
- `anims/plan.py NN`: Claude (`claude -p`, sonnet, subscription) falls back to rules when it fails. Numbers become counters, lists become a checklist or kinetic_list, a tool name becomes app_card, and KEYS words become text accents. Every entry is then checked in code (it must use words he actually says, regions, timing), built and measured in the gate's browser tool, and gaps are filled or thinned to a median gap of 2 to 3.5 s. `render_styled.sh` runs it before the build and replans after it. Switches are `REEL_PLAN_AI=0`, `REEL_PLAN_MEASURE=0`, `REEL_PLAN_MODEL`, and a hand-made anims.json wins.
- Results: reel 13 has 17 anims at a 2.24 s median gap (12 from Claude, 5 from rules). Reel 02 has 15 anims at 2.46 s. Previews are `work/_anim/planner/final_reel13_[1-4].jpg` and `final_reel02_[1-3].jpg`.

### 5. Transitions and camera wired into builds
- At each scene change the build plays the planned transition, then falls back to line_run, then to classic, with a rollback and a log line. Each change gets exactly 2 sounds. Overlays are padded to a 2 s window centred on the cut. Switches are `REEL_TRANSITIONS=plan|rotate|default|classic` and `REEL_CAMERA=0`.
- Accents merge `zooms()` into the EDL as `p_cam*` and replace the punch-in at that moment.
- Gate results: reel 13 is PASS with 1 warning (7 transitions, 14 sounds, zoom_punch at 33.32 s). Reel 02 is PASS with 1 warning (7 transitions, 14 sounds, zoom_punch at 4.58 s). Previews are in `work/_anim/gap1-wire-camera/`.
- Verify: `./render_styled.sh 13 --build-only --force`, then `python3 anims/transitions/_rotation.py --check`.

### 6. Fixes after review
- step_flow, word_stagger, highlight_sweep and stack_drop no longer overlap themselves. The measurement harness went from 0/11 to 14/14 (`work/_anim/gap1-template-defects/check.py`).
- slam_word text no longer lands on the face in the full region. Kinetic also fixed overflow, the strike bar, and labels on light footage.
- Skill docs: the skill's `SKILL.md` of that date (v2.2.0) gained section 4b (library, planner, importer, switches). The current `SKILL.md` replaces it.

## Contradictions kept
1. **Anim sounds.** In its summary the framework unit said "counter an13_02 got sfx pop at 18.25 s". Its own report and the reviewer both say no audio is mixed. The code (`build_style.py:906-913`) backs the reviewer, so this is the stronger source: the pop is metadata only. dataui and camera reports also say "no audio heard". Transition pairs are the exception, because they are placed through `put()`.
2. **Reel 13 density.** The planner unit reports a 2.24 s median and a 3.3 s max gap, with the gate passing cleanly. After gap1-wire-camera changed plan.py, the reel was replanned. The new plan has a 6.47 s gap, which `plan.py 13 --check` calls a problem (over 6.0 s) while the gate only warns. The later run (gap1-wire-camera) reflects the current file. The planner's check and the gate disagree on how bad a 6 s gap is.
3. **Imported item count.** gap1-skill-docs says 1,504 item builds and gap1-imported-live says 1,488. My re-run gives 1,488. The difference is the 8 lucide items removed, built in 2 styles (16 builds), so 1,488 is current.
4. **Superseded, not conflicting.** The planner and camera reports say transitions and accents "are not placed" and imported packs "are not live". The gap1 units later wired both. The importer reported lottie-web 5.13.0 and shapes reported 5.12.2. Both now use 5.12.2.

## Still open (no owner yet)
- **Anim sfx never reach the EDL audio.** This breaks the "counters and pops get one sound" rule. The fix is to append the style.json `anims` rows that have a `sfxPath` to the EDL `sfx` list in `build_style.py`.
- **notification_toast** on the split card: the app name overlaps the title. Cause and fix are in `units/gap1-template-defects.md` Handoff.
- **Captions draw over full-cover transitions** (ink_reveal, light_leak). Fixing it needs a z-order change in `add()`.
- **Untested:**
  - no final HyperFrames render of anything (anims, the `__tx` child timeline, shake judder, sound mix);
  - imported packs not run through the real gate (dry run only);
  - shake_emphasis never fit in a passing planned reel;
  - reels 13 and 02 not replanned since the defect fixes.
- `plan.py` `catalogue()` labels any enum over 8 values as "lucide icon name", which affects csshake, SpinKit and useAnimations.
- csshake default `darkInk` has weak contrast in style a.
- Styles `custom` and `custom2` do not exist in `styles.py` yet.
- Re-running the importer would undo the lucide pruning.
