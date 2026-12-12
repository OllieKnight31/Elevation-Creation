# Phone reel brief: a Clawd-led build for footage shot close up on a phone (9:16)

Generalised from the owner's brief for his first five phone reels (2026-12-12). Hand it to whoever builds ONE reel NN to a
finished, Clawd-led look 1 ("v1"). When several reels are built at the same time in the same kit, each builder owns one
reel and a coordinator assembles and renders the final files; a builder delivers specs, beats and proof stills.

Paths are relative to the kit folder `ROOT/reels/_batch/v5` (ROOT is the folder that holds `reels/`); `../` is the pipeline
folder `ROOT/reels/_batch`. Run everything from the kit folder with the pipeline Python, `../.venv-upgrade/bin/python3`
(made by `../doctor.sh --fix`; or `source ../env.sh` so plain `python3` is that one).

## Read first (in this order, skim fast, they are the standard)
1. `custom/_shared/CLAWD.md`: Clawd sprite, tracks, moods, uniforms, IconTile / normLogo, presentwin, rebuiltwin, claudewin,
   workshop, rollcall.
2. `V5-STANDARD.md` sections 3 and 4: spec format, items, custom beats.
3. Finished, approved examples: `reels/95/sections/*/v1.json` with `custom/95/*.tsx` (every visual change is snapped to the
   frame of its spoken word: copy that pattern), and `reels/94/sections/*/v1.json` with
   `custom/94/{g94,h94,u94,w94}_*.tsx`. These examples use the older, taller split panel and ship without footage, so read
   them as reference code; they cannot be rendered as they are.

## Prepare the reel
1. The take is in `../takes.json` with `"orig"` (the original 1080x1920 phone file) and `"a"` (its first kept second),
   and the cut exists (`../work/NN/`). `../adopt.py` writes that entry for a phone clip.
2. `python3 tools/prep_phone.py NN [--head 300]`. It runs the stock `tools/prep.py` for the voice, words, scenes and meta when
   they are missing, then builds the face plate from the ORIGINAL phone file (person cut out, head top moved to row 300,
   side edges feathered) as `public/reels/NN/face.webm`, and writes `"phone": {...}` into `public/reels/NN/meta.json`.
3. That `"phone"` entry switches the layout on: every render tool sets the spec field `"layout": "phone"` when it is there.
   A spec may also carry `"layout": "phone"` itself, or `"layout": "default"` to switch it off. (The owner's first phone
   reels, 99 to 103, also get it with no field at all: `PHONE_REELS` in `kit/core.ts`.)

## Your inputs (reel NN)
- `public/reels/NN/`: `face.webm`, `voice.wav`, `words.json` (small.en word times in OUTPUT seconds: use for timing, never
  for spelling), `scenes.json`, `meta.json` (`duration`, `segments`; cut boundaries are the running sum of the segments).
- `../caps/NN/plan.json` (script beats, scene intents, the real sources, the open flags), `../caps/NN/sources.json`,
  `../caps/NN/real/` (real captures: pages, repo header, logos, recordings).
- The written script. Tool names, star counts and dates come from plan.json / sources.json / the captures, NEVER from the
  whisper words. Every number on screen must be one you can point to in a capture. If a spoken claim is flagged untrue in
  plan.json, do not put that number on screen.
- Copy or crop what you use into `public/reels/NN/assets/` (never edit caps/). Record every new asset in
  `reels/NN/ASSETS.md` with its source.

## The phone layout (why these reels are different)
The footage is 9:16 and close up, so the face is used big and the animation moves up: the speaker fills far more of the
screen than in the stock split. The kit does this by itself once the layout is on (`kit/core.ts` `applyLayout`,
`kit/face.tsx`).

| face mode | what the viewer sees | your content box |
|---|---|---|
| `split` (the default, most of the reel) | the face big, head top at y 705 | panel x 50..1030, **y 220..600** (980 x 380). Captions sit on y 655 (band about 610..700): keep them clear |
| `full` | the face fills the frame (a face reset), caption above the head (y 325) | nothing. No Clawd, no graphics |
| `screen` | face dropped, animation takes the whole Instagram safe area | x 35..1045, y 220..1470, nothing important at x > 945 below y 1160, captions on y 1405 so main action above y 1340 |
| `out` | do not use on phone reels | |

The split panel is a wide, short strip (980 x 380), NOT the 590 tall panel of reels 92 to 95. Design for it: side-scrolling
scenes, a stage, a shelf, a road, a conveyor, a desk. Clawd is about 110 to 150 px tall there. Existing beats from
custom/94 and custom/95 assume y 240..830: do not reuse them as they are; copy ideas and components into your own files and
size everything from `panel.box` (CustomProps) or the numbers above. Use 2 to 4 `screen` moments per reel for the big
payoffs (full-screen moments so the reel varies), 1 to 3 short `full` face resets (the hook line or a punchy claim, and the
CTA line can be face plus a designed comment card in the panel). The speaker should be on screen for well over half of the
reel.

## The rules (non-negotiable; work was rejected for each of these)
1. **Clawd leads, as word-play.** Every line becomes Clawd ACTING OUT the spoken words in his own little world, with
   personality (annoyed, smug, thrilled, asleep) that has a visible cause. Never raw info on screen, never Clawd just standing
   next to a screenshot. Several Clawds in uniforms colour-matched to each tool when several tools or roles are named.
   Examples that were praised: "give the browser the steering wheel" = Clawd drives off in a car with the browser hitched
   behind; "off your plate" = he throws the plate; "look things up" = he pulls a page out of a book and the page is a
   browser. Write 2 or 3 word-play ideas per line for yourself, pick the clearest and funniest, build that one.
2. **Icons are pixel-perfect.** Only via `IconTile` / `normLogo` from `custom/_shared/icon.tsx`. Every tile in a set the same
   size, glyph optically centred, tiles on one grid. `tools/icon_align_check.py NN 1` must pass (any remaining "failure"
   must be a tile that is genuinely mid-animation, and you must look at the frame to prove it).
3. **Websites:** never a zoomed crop of a real page, never a pan across one. Either the full window, centred, presenting
   itself (`presentwin`), or better a clean rebuilt window (`rebuiltwin`) that shows only the part being explained with the
   real logo, real colours and real values. No filler text: every string on screen relates to the spoken line.
4. **Real things stay real:** real logos, real names, real numbers. No invented people, companies or figures. Logos come
   from `public/shared/logos/` (a link to `../showcase/logos`, which is not shipped: `python3 ../showcase/restore_logos.py`
   downloads the recorded set again and `../showcase/logo.sh <name> <domain>` fetches a new one), from `../caps/NN/real/`, or
   from the official SVG or PNG, logged in ASSETS.md. After adding a mark to `LOGOS` in `tools/logo_norm.py`, run
   `python3 tools/logo_norm.py` to make its tile PNG. Claude chat windows use the designed `claudewin` component.
5. **No code, terminals, commands, JSON or file contents** on screen, ever.
6. **No em or en dashes** in any on-screen text or caption. UK spelling.
7. **Stay in frame and in the safe zones.** Clawd, every prop, ride and emote fully inside the current content box (table
   above). `tools/clawd_bounds.py NN 1` must report 0 violations (it uses the phone panel when the layout is on).
8. **Readable at phone size:** body text 34 px or more, one idea at a time, numbered steps stay 2 s or more.
9. **Captions:** 1 to 2 words, snapped to the word frame (`"captions": {"mode": "list", "snap": true, ...}` as reel 95 v1
   does), keyword on the rust block, spelling fixed by hand (tool names and mishears: use what is actually said, spelled
   right; if the speaker misspeaks a word keep that word).
10. **Sound:** Clawd foley and a sound on every visible action, from `public/shared/sfx` only (licences in
    `public/shared/LICENCES.md`), no whoosh or swipe spam, chimes about 8 dB under the voice, no music bed (`"bed": false`).
11. Free or owned assets only (CC0 or your own). No personal data on screen (blur emails and names of real private people).
12. Timing: every visual change lands ON the frame of its spoken word (never early by more than 3 frames, never late).
    Something new at least every 2 s. Cuts between ideas are 0 frame swaps or a short carry, as in reel 95 v1.

## What to build
- `reels/NN/sections/<SID>/section.json` (`{"id","t0","t1","explains"}`) for contiguous sections covering 0 to
  `meta.duration` exactly (first t0 = 0, each t1 = next t0, last t1 = duration; boundaries on cut points or sentence starts,
  4 to 9 sections), and `v1.json` in each. Section 1 opens with a Clawd entrance tied to the hook, in a setting the
  example reels have not used (no surfboard, hammock, rocket or road trip repeats).
- Beats in `custom/NN/<prefix>_*.tsx`, and a generator script of your own in `reels/NN/` if you use one (recommended: a
  word-frame lookup plus a check that nothing lands late).
- The last section is the CTA: "Comment <KEYWORD>" as a designed, on-brand comment moment with Clawd (the keyword is `kw`
  in `../takes.json`).
- `reels/NN/cover.json`: `{"headline": "...", "sub": "...", "scene": "which of your frames/time makes the best cover"}`
  (max 4 words headline, no dashes).

## Ownership and safety (when other builders are working at the same time)
- Write ONLY inside `reels/NN/`, `custom/NN/`, `public/reels/NN/assets/` and `.scratch/aNN/` (your scratch; keep it small
  and delete stills you no longer need).
- Do NOT edit `kit/`, `src/`, `custom/_shared/`, `tools/`, or anything of another reel. If you need a shared change, copy the
  component into `custom/NN/` and change your copy; mention it in the report.
- Do not touch `public/reels/NN/face.webm`, `voice.wav`, `words.json`, `meta.json`, `../work`, `../caps`, footage, or
  anything in `../out`. Never delete footage. Never post anything anywhere. Do not open browsers on screen (headless
  capture tools only; if a tool needs a visible browser, skip it and use what is in caps/).
- **Every render or still goes through the kit's render lock, concurrency 1:**
  `bash tools/locked.sh ../.venv-upgrade/bin/python3 tools/render_section.py NN <spec> .scratch/aNN/x.mp4 --scale 0.5 --concurrency 1`
  (`tools/stills.mjs` for single frames is much cheaper: read its header). `clawd_bounds.py` and `icon_align_check.py` take
  the lock themselves, do not wrap them. Never kill someone else's render. If you kill your own, `rmdir .scratch/RENDER.lock`
  only if you are sure it was yours.
- The lock is shared by every builder, so batch your stills (many frames per call) and think before you render.

## Check before you report (all must hold)
1. `../.venv-upgrade/bin/python3 tools/clawd_bounds.py NN 1` : 0 violations (report in `.scratch/bounds_NN/`).
2. `../.venv-upgrade/bin/python3 tools/icon_align_check.py NN 1` : pass, or proven mid-animation (report in `.scratch/icons_NN/`).
3. `../.venv-upgrade/bin/python3 tools/check_carries.py NN --v 1` : clean.
4. No U+2014 / U+2013 anywhere in your specs or beats; no code on screen.
5. A contact sheet `reels/NN/sheet_v1.jpg`: about 24 frames across the whole reel at the key words (half scale is fine),
   plus `reels/NN/preview_v1.mp4`: every section rendered at scale 0.5 and joined (so timing and sound can be judged).
   LOOK at the sheet and watch for: anything cut off, text too small, empty panel moments over 1.5 s, captions colliding with
   graphics, off-centre icons, anything that reads as a screenshot dump rather than Clawd acting. Fix and re-check.

## Report back (under 250 words)
Section table (id, times, face modes, the word-play in one line each), how each real site or tool is shown, check results
with the numbers, the sheet and preview paths, every asset you fetched and its licence, any claim you could not verify, any
spoken line whose caption you corrected, anything unresolved.
