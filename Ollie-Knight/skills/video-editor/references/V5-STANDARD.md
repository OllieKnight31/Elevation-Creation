# V5 standard: animation options for reels 92 to 98

Paths in this document are relative to the kit folder `ROOT/reels/_batch/v5` (ROOT is the folder that holds `reels/`), and `../` is the
pipeline folder `ROOT/reels/_batch`. First time on a machine: `cd ROOT/reels/_batch && ./doctor.sh --fix` (it runs `npm install`
in `v5/` from `v5/package.json`, links `public/shared/logos`, and fetches the voice clean-up tools).
Not in this kit: per reel footage and captures (`public/reels/NN/`, `../caps/NN/`, `../work/NN/`), so the example reels 92, 94 and 95
(`reels/NN/sections`, `custom/NN`) are reference code and specs, not renderable as they are; third party logos (`python3 ../showcase/restore_logos.py`,
then `python3 tools/logo_norm.py`); and the Reel Style Studio, a private review site (its upload step is marked below).

Ollie approved the V5 look on 2026-12-04 ("works 100 times better"): `work/92/sample_v5` (12.9 s of reel 92,
`out/preview/reel-92-sample-v5.mp4`). This folder turns it into a kit. A per-reel agent builds up to 5 V5 options per
animated section, renders them, and puts them up for review (on the owner's machine: the Reel Style Studio Animations page, a private
review site that is not part of this kit; anyone else reviews the clips and `manifest.json` that `tools/make_manifest.py` writes).
Nothing here touches the production pipeline, its gates or delivered reels.

## 1. The rules (all of them, every option)

Density and sync
1. Something new in the top panel every 0.5 to 2 s, and every change lands ON the spoken word (use `public/reels/NN/words.json`
   start times, never guesses). Measure: `tools/measure.py clip.mp4` must PASS (events/s >= 1.2, near still <= 60%).
   The sample scores 1.5 to 1.7 events/s; the old draft 0.27 to 0.54.
2. Motion inside every held graphic: slow push (`drift` 0.02 to 0.03 per s, or `plane.push`), typing, ticks, count ups,
   unblur, pen strokes. Nothing fades in and then sits still.
3. Real first: a real image, logo, page crop or photo plus ONE big word at frame 0 of the section. Diagrams only after.
4. Emphasis = pen circle, underline, strike and replace, stamp, punch zoom on the spoken number or keyword. Never a thin box,
   never a glow border.
5. Face: punch in/out on jump cuts (`"face": "auto"` alternates 1.0 and 1.13 per cut), a full screen face reset every 6 to 15 s
   (`mode: "full"`, optional `punchAt` on a key word), face drops out (`mode: "out"`) for payoffs.
6. Captions 1 to 2 words, heavy caps, keyword on the burnt orange block, pop on every change (`captions.keywords`).
7. A sound on every visible action (automatic per beat type), quiet bed at 0.2 under everything, voice on top.

Ollie's standing rules (never break)
8. Real things stay real: repos, sites, Claude, numbers come from `caps/NN/` captures (`caps/NN/sources.json`, `caps/NN/real/`).
   No invented numbers, no fake product UI, no drawn Claude window, no example.com. If you need a capture you do not have,
   take it with the existing capture tools (`showcase/capture_web.mjs`, `showcase/claude_real.py`) or leave the idea out.
   Ideas (not named things) may be flat explainers built from kit primitives: max half the section's seconds.
9. No code, terminals, command lines, JSON, logs or file contents on screen. Show the product, the result, the real page.
10. Nothing important in the UI zones (brand/safe_zones.json union): top 0 to 240, bottom 1470 to 1920, sides 48,
    TikTok rail x >= 900 from y 780, YouTube rail x >= 850 from y 1130. In split mode keep graphics in y 240 to 830 (the face
    starts at 840). Check with `render_section.py ... --safe` (overlay) before you hand over.
11. Burnt orange brand (style B tokens in `kit/core.ts`: RUST #B5451B, EMBER #F47C4A, PEN #D9531E on TEAL_D #0B1A20, INK
    #F5F7F6, Archivo 900). No other accent colours, no gradients on text, no glow, no 3D particles, no emoji or random icon
    pops, never a circle drawn around his face, no mascot.
12. No em or en dashes in any on-screen text, caption, name or description (grep for U+2014 and U+2013, expect zero).
13. Free assets only: sounds in `public/shared/sfx` (owned, Kenney CC0, Wyzowl CC0), beds in `public/shared/bed` (HoliznaCC0),
    logos from `showcase/logos` (`shared/logos/...`), photos public domain or CC0 with the credit line on screen when the
    licence asks (see the NIOSH credit in the sample). Record the source of every new asset in `reels/NN/ASSETS.md`.
14. When he says to type or paste something into Claude, the option shows a real Claude capture typing it (from caps/NN),
    not a drawn window. Repo names typed on screen are his own copies (github.com/OllieKnight31/...) when the licence allows.
15. Practical for non technical viewers: numbered steps stay on screen 2 s or more, one idea at a time, plain words.
16. Every option is a different idea, not the same idea in 5 colours. Name and describe each in plain words (what moves, on
    which word), the way the existing 92 manifest does.
17. Real screen means the tool doing the spoken action, never a README, docs or highlighted text. A logo or repo chip may only
    name the tool for a moment; the window over the action shows the tool working or its real result. Blocking check:
    `tools/showcase_gate.py` plus the fresh agent judge (video-editor skill, `references/showcase_gate.md`).

## 2. What is here

```
v5/
  kit/            importable TSX primitives (index.ts re-exports all)
    core.ts       FPS, brand tokens, SAFE + LAYOUT, pop/popT/lin/draw/punch/fastAfter, asset()
    pen.tsx       Pen, PenCircle, PenUnderline, PenStrike, PenArrow, circlePath, linePath, arrowPath
    surfaces.tsx  Plane (tilt + push), Card, Sweep (marker), MB (motion blur while fast), Backdrop, Dim
    type.tsx      Stamp, Word (big word: pop, slam, punch, dim), BlockWord, TypeOn, CountUp, Label
    lists.tsx     TickCircle, Checklist, UnblurList, BigNumHeader ("3 SKILLS" + bars), StepProgress ("1 OF 3")
    hook.tsx      HookImageWord (real image + big word + underline + keyword block)
    face.tsx      FacePlate (split / full / out, punch in/out, push), autoFace, faceSegAt
    captions.tsx  Captions (1 to 2 words, keyword block), autoCaptions(words, t0, t1, keywords, fix)
    sound.tsx     SfxTrack, cue(kind, at), typeCues, SFX_FOR (default sound per action), Voice, Bed
  src/            Remotion entry: Root.tsx (composition "Section"), Section.tsx (the generic template)
  custom/NN/      your own TSX beats when JSON is not enough (see 4.3)
  public/shared/  fonts, sfx, bed, LICENCES.md, logo_norm/ (manifest; PNGs from tools/logo_norm.py), logos (symlink to showcase/logos, made by doctor.sh), safe_union.png
  public/reels/NN face.webm (alpha face, whole cut), voice.wav, words.json, scenes.json, meta.json, assets/ (your crops)
  reels/NN/sections/<SID>/section.json + v1.json .. v5.json    your work
  specs/          proof specs (proof_92_open.json = the sample's first 7.29 s as JSON)
  tools/          prep.py, prep_phone.py (phone 9:16 footage), render_section.py, render.mjs, stills.mjs, measure.py, make_manifest.py,
                  locked.sh (render lock), clawd_bounds.py, icon_align_check.py, check_carries.py, showcase_gate.py, logo_norm.py
  package.json    the Remotion packages the kit needs (npm install, or ../doctor.sh --fix)
```

## 3. Per-reel recipe

1. `cd ROOT/reels/_batch/v5`. Prep the reel once: `python3 tools/prep.py NN` writes `public/reels/NN/` (face plate, voice, words,
   scenes, meta) from the reel's cut. If the cut changed (new `../work/NN/edl.style.json`), run `python3 tools/prep.py NN --force`
   (about 3 to 4 min for a 60 s reel). Footage shot close up on a phone in 9:16: run `python3 tools/prep_phone.py NN` instead; it writes
   `"phone"` into `meta.json` and every render tool then sets the spec field `"layout": "phone"` (split panel y 220..600, face fills the
   rest; see `PHONE-REEL-BRIEF.md` in the skill's references).
2. Read `public/reels/NN/scenes.json` (scene, kind, t0, t1, text in output seconds) and `words.json`, plus
   `caps/NN/sources.json` (what real captures exist per scene and what each shows), and watch the current reel
   (`meta.json` "current").
3. Pick the sections that need animation (every scene with a graphics panel; 3 to 8 s each). For each create
   `reels/NN/sections/<SID>/section.json`: `{"id": "s2_mindset", "t0": 8.39, "t1": 12.93, "explains": "..."}`
   (SID = s<scene>_<word>; `line` and `scene` fill themselves in).
4. Copy or crop the real captures you need into `public/reels/NN/assets/` (PNG/JPG, crop tight, at most 1600 px wide;
   never move or edit the originals in caps/). Logos: `shared/logos/<name>.svg`.
5. Write `v1.json` to `v5.json` in the section folder (spec reference below). Start from `specs/proof_92_open.json`.
6. Render one at a time while you iterate:
   `python3 tools/render_section.py NN reels/NN/sections/SID/v1.json .scratch/try.mp4 --safe`
   then look at frames (`ffmpeg -ss T -i .scratch/try.mp4 -frames:v 1 x.png`), fix, repeat. Check `tools/measure.py`.
7. Render all options and the "current" clips and write the manifest:
   `python3 tools/make_manifest.py NN --render` (renders only specs that changed; cuts current.mp4 from the existing reel).
8. Self check before handing over: every option PASSES measure.py, no UI zone hits in the `--safe` render, no dash
   characters, every real thing traced to caps/NN or a logged free asset, names and descriptions in plain words.
9. Review: the clips and `manifest.json` from step 7 are the review pack. (`make_manifest.py NN --push` uploads them to the owner's
   private review site through an uploader that is not in this kit; without it the flag stops with a message.) An older manifest
   not made by this tool is kept as manifest.json.bak-<time>.
10. Clean up: delete `.scratch/` renders you no longer need. Never delete footage, caps/ or delivered files.

Render cost (Mac shared, concurrency 2, 540x960): about 15 to 17 s per 5 s of clip, plus 3 to 5 s to bundle per call.
Use `render_section.py NN --many a.json:a.mp4 b.json:b.mp4` (or make_manifest) so one bundle serves all options.
Clips over 4.3 MB are re-encoded smaller automatically (the upload limit of the owner's review site).

## 4. Spec reference

### 4.1 Top level
```json
{
 "reel": "92", "t0": 0, "t1": 7.29,               // output seconds of the final cut (omit inside a section folder)
 "name": "Strike and stamp", "description": "PUBLISH is struck through on 'publish', NOT YET stamps on 'it'.",
 "posterAt": 2.0,                                  // poster frame (output s), default the middle
 "face": "auto" | [{"t0":0,"t1":2.06,"mode":"split","z":1.0}, {"t0":2.06,"t1":3.98,"mode":"out"},
                   {"t0":5.76,"t1":7.29,"mode":"full","punchAt":6.6,"punchTo":1.12}],
 "faceZoom": 1.13,                                 // punch-in zoom for "auto"
 "captions": {"mode":"auto","keywords":["hack","publish"],"fix":{"free":"three"}}
          |  {"mode":"list","list":[[0.0,"CLAUDE SHOULD"],[0.44,"*HACK"]],"gaps":[[3.9,4.2]]}  |  {"mode":"off"},
 "autoSfx": true,                                  // one sound per action (SFX_FOR in kit/sound.tsx)
 "sfx": [[1.95,"punch-thud",0.75]],                // extra cues (output s, file name in public/shared/sfx, volume)
 "bed": {"volume":0.2},                            // or false
 "items": [ ... ]
}
```
Captions: whisper sometimes mishears; check `words.json` and use `fix`, or give an explicit `list`.

### 4.2 Items
All times output seconds; positions in the 1080x1920 frame, except inside a `card` (card pixels). Every item accepts
`until` (hide from), `sfx: false | "name" | ["name", vol]`, `cues: [[t,"name",vol]]`, `showAt`.

| type | fields | auto sound |
|---|---|---|
| group | at, until, items, drift, driftFrom, origin [x,y], grow {at,scale,dy}, punch {at,to}, enter {from right/left/top/bottom/fade, at, dist}, out {at,dur,dx,dy}, plane {rx,ry,rz,push,ox,oy} | whoosh on enter, airy whoosh on grow |
| card | x,y,w,h, at, radius, src, img {left,top,width,height,panY,zoom,blur}, blur {until,px}, items (card px) | (enterSfx: true) |
| img | src, x,y,w,h, at, pop, wobble, punchAt, punchTo, fit, radius, shadow | pop / punch |
| word | text, y, x, size, color, at, enter none/pop/slam, punchAt, punchTo, dimAt, dimTo, align | punch, whoosh on slam |
| block | text, at, x, y, size, rot | pop |
| stamp | text, at, x, y, size, rot | thud |
| underline / strike / circle / arrow | at, dur, x0,y0,x1,y1,bend / cx,cy,rx,ry,seed, color (pen, ember), w | marker |
| path | d (SVG), at, dur, color, w | none |
| sweep | x,y,w,h, at, dur (on white cards) | marker |
| dim | at, dur, to, color | none |
| typeon | text, at, end, x, y, size, logo, logoAt, logoSize, bg, rot, centered | keys + logo pop |
| count | at, dur, from, to, x, y, size, prefix, suffix, decimals (REAL numbers only) | count + land |
| tick | at, x, y, d, cross | click |
| checklist | at, x, y, rows [{text,tick,show,cross}], size, gap | click per tick |
| unblurlist | enterAt, rows [{src,at,imgLeft,imgTop,imgHeight}], x,y,w,h,gap, plane | whoosh + click per row |
| bignum | at, num, label, fills [t...], y | number land + clicks |
| step | at, step, total, x, y, small | pop + tick |
| hookword | src, word, punchAt, underlineAt, sub, subAt, sizes | punch, marker, pop |
| custom | name "NN/file", at, props | add cues yourself |

Colours: "rust", "ember", "pen", "ink", "teal", "tealD", "dim", "white" or a hex from the brand.

### 4.3 Custom beats
When a JSON item cannot express the idea, add `custom/NN/<name>.tsx`:
```tsx
import React from "react";
import { CustomProps } from "../../src/Section";
import { Card, PenCircle, popT, asset } from "../../kit";
export default (({ t, props }) => <Card x={100} y={300} w={880} h={420}>...</Card>) as React.FC<CustomProps>;
```
and use `{"type": "custom", "name": "NN/<name>", "at": 3.2, "props": {...}, "cues": [[3.2, "pop-high", 0.45]]}`.
Keep files under `custom/NN/` so agents on different reels never edit the same file. Same rules apply (kit tokens only).

## 5. Proof (2026-12-04)
`specs/proof_92_open.json` re-creates the sample's 0 to 7.29 s (hook, 3 skills, builder, full face) through the template.
Against `out/preview/reel-92-sample-v5.mp4`: mean abs pixel difference 0.77 of 255 per frame (p95 1.14), same beats on the
same frames; measure.py 1.51 events/s, 48% near still (PASS) vs the current draft 0.27 events/s, 90% near still (FAIL).
