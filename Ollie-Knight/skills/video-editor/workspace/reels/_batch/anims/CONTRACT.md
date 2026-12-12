# Animation template contract (anims/)

Every animation in the styled reel path is one **template**: a Python file in `anims/<category>/<name>.py` with a `META` dict and a `render(ctx)` function. `registry.py` finds and validates them, `build_style.py` turns `work/<NN>/anims.json` into overlays through them, `qc_style.py` checks every placed anim, and `preview.py` draws a strip of frames for review.

## Folder layout

```
anims/
  CONTRACT.md      this file
  _base.py         helpers every template imports (tokens, sizing, ids, timing)
  registry.py      discover, validate, list, build
  preview.py       6 frame preview of one template
  text/            kinetic text and titles          (reference: slam_word)
  data/            counters, charts, UI cards       (reference: counter)
  shapes/          arrows, circles, stickers, Lottie (reference: circle_draw)
  camera/          transitions and camera accents
```

Files starting with `_` are helpers and are not templates. The folder name must equal `META["category"]`.

## META

| key | type | meaning |
|---|---|---|
| `id` | str | unique, lower case, digits and `_` (`slam_word`) |
| `category` | str | `text`, `data`, `shapes` or `camera` (the folder) |
| `name` | str | human name |
| `params` | dict | `name -> spec`, see below |
| `regions` | list | regions it may draw in, first one is the default (see Regions) |
| `dur` | [min, max] | seconds; an entry outside is clamped and the build logs it |
| `when_to_use` | str | plain English for the AI planner: what in the script triggers it and where it goes |
| `source` | str | URL of the repo or asset it came from, or `original` |
| `licence` | str | one of: MIT, BSD-2-Clause, BSD-3-Clause, Apache-2.0, ISC, CC0-1.0, Lottie Simple License, LottieFiles Free License, GSAP Standard License, Original (Ainable) |
| `sfx` | str or None | **required.** One library sound effect id (`ai-video-editor/app/library/index.json` `sfx`, files in `library/sfx/`), or `None`. See Sound |
| `sfx_at` | number or `"end"` | optional; when the sound lands, seconds after the anim starts (default 0) or `"end"` |
| `credit` | str | optional; author and how it was adapted |
| `text` | bool | True when it shows text; a text template may not list `face` |
| `example` | dict | optional; params used by `preview.py` when none are given |

Param spec: `{"type": ..., "default": ..., "doc": ...}` or `"required": True` instead of a default. Types:

- `str`: optional `max` length. No long dashes and no URLs (rejected).
- `int`, `float`: optional `min`, `max`.
- `bool`.
- `color`: a **colour token name** from `styles.py` (`brand`, `keyOnDark`, `darkInk`, `motif` ...), never a hex. A hex is rejected.
- `enum`: needs `values`.
- `list`: optional `max` items; no long dashes in items.

Unknown params are rejected, so a typo in `anims.json` is caught, logged and the entry skipped.

## render(ctx)

`ctx` fields:

| field | meaning |
|---|---|
| `oid` | overlay id (`an13_02`). **Every id and class in the output starts with it.** `ctx.P("x")` gives `oid + "x"` |
| `dur` | seconds, already clamped to `META["dur"]` and trimmed to its scene |
| `params` | checked params with defaults filled in |
| `tok` | brand tokens of the reel's style (`_base.tokens`): `tok["c"][name]` colours, `tok["f"]["title"/"serif"/"sans"/"number"/"label"]` fonts, `tok["title"]`, `tok["caption"]`, `tok["number"]`, `tok["label"]`, `tok["cta"]` sizes, `tok["radius"]`, `tok["border"]`, `tok["glow"]`, `tok["motif"]` (`stroke` for a, `ember` for b) |
| `style` | `a`, `b` (or `custom`, `custom2` once styles.py has them) |
| `region`, `box` | the region name and its rectangle `(x0, y0, x1, y1)` in output pixels for this scene |
| `kind` | scene kind: hook, caption, split, demo, cta |
| `face` | the head box of the scene or None |
| `t0` | the anim's start in reel seconds (for information; the timeline is local) |

It returns `{"css": str, "body": str, "js": str}`. The build wraps them with `frag()` exactly like the scene graphics: inline `@font-face` for every brand family the CSS names, the CSS, the body, and the JS in an IIFE.

### Output rules

1. **Timeline:** animate only on the GSAP timeline `tl` (vendored GSAP 3.14.2), in **local seconds**: 0 is the anim's `t0`, `ctx.dur` is its end. Everything must be gone (opacity 0) by `dur`.
2. **Deterministic:** a seeked frame must always look the same. No `Math.random`, no `Date`, no `setTimeout`, no `requestAnimationFrame` loops. Use `_base.wobble()` for jitter.
3. **Offline:** nothing from the network. No `http(s)://` anywhere in the output (an SVG `xmlns` for `www.w3.org` is allowed, as it is a name, not a fetch). Images and Lottie JSON go in inline (data URI or inline SVG); fonts come from the tokens and are inlined by `frag()`.
4. **Brand:** colours and fonts only from `ctx.tok`. No hex colours in a template except neutral shadows and dims (`rgba(0,0,0,..)`).
5. **Text:** every element that shows text has `data-safe` and an id, so `overlay_boxes.mjs` measures it in a real browser. UK spelling, no em or en dashes (rejected). Size text with `_base.fit_size()` so it fits the region box.
6. **Shapes:** every visible non-text element that could leave its region (svg, chip, dim layer, bar) has `data-anim-box` and an id; qc measures its box while it is visible. Do not scale a `data-anim-box` element past its region (pulse stroke width or an inner element instead).
7. **Layout:** position with `position:absolute` inside `ctx.box` (`_base.box_css(ctx.box)`). The page is 1080 x 1920.

## Regions

Defined in `styles.py` (`regions(kind, head_row, cap_y)`), so the build and the gate use the same geometry.

| region | where | text? |
|---|---|---|
| `upper` | above the face (caption scenes) or above the demo card (demo scenes), stopping 60 px above the hair so a punch-in cannot push the face into it | yes |
| `lower` | under the caption line to the bottom of the safe frame, only where the face is not below the line (demo scenes, caption scenes whose line sits high) | yes |
| `card` | over the demo card, 20 px inside its border and clear of the label tag on its bottom edge (hook, split, demo) | yes |
| `full` | the whole frame (transitions, full screen accents). Text in it must still stay in the safe frame and off the face | yes |
| `face` | the head box grown by 40 px: shapes round the face only | **never** |

A region thinner than 110 px is not offered in that scene. Reel 13, style b, for example: caption scene `upper` = (60, 150, 1020, 441), `face` = (294, 461, 785, 1136); demo scene `card` = (80, 420, 1000, 1197), `upper` = (60, 150, 1020, 384), `lower` = (60, 1460, 1020, 1580).

## work/<NN>/anims.json

A list (or `{"anims": [...]}`) of entries:

```json
[{"id": "counter", "t0": 18.25, "dur": 2.35, "region": "card",
  "params": {"value": 100, "suffix": "%", "label": "whole call transcribed"}, "why": "he says the whole transcript"}]
```

- `t0`: output seconds (reel time, as in `style.json`, captions and `edl.style.json`).
- `dur`: seconds; clamped to the template range; trimmed at the scene change (regions change with the scene); skipped if then under the template minimum.
- `region`: optional, defaults to the template's first region; it must exist in that scene.
- `why`: optional, goes into the overlay's `reason`.

Each placed entry becomes overlay `an<NN>_<k>` (`work/<NN>/anim_style/an<NN>_<k>.html`) and a row in `style.json` `anims` (scene, region, box, times, params, source, licence, sfx, sfxAt, sfxPath).

**Switches:** `TUNE["NN"]["anims"] = False` in `fixes.py`, or `REEL_ANIMS=0` for a run. **Fail safe:** a missing file, bad JSON, an unknown id, a bad param, a region the scene does not have, or a render error skips that entry with a log line (`anim an13_02 SKIPPED: ...`) and the reel builds as it would without it.

## The gate (qc_style.py, pre-render)

For every `an` overlay:

- text: inside the safe frame; inside its region (4 px tolerance); never on the face (also the face as zoomed by a punch-in); never on the demo unless the region is `card`; on footage scenes (caption, cta) under the skin limits like captions; never on top of any other text (captions, labels, titles, other anims) while both are on screen; no long dash; fonts loaded; no script error;
- shapes: each `data-anim-box` box, unioned over the time it is visible, inside its region (6 px tolerance; the frame for `full`);
- the overlay HTML loads nothing from the network (the existing offline check);
- an anim that never shows anything fails.

Results are in `out/styled/qc/reel-<NN>-<style>.json` under `pre.facts.animsMeasured`.

## Tools

```
python3 anims/registry.py --list            # JSON of every valid template (the planner reads this)
python3 anims/registry.py --check           # validate all, exit 1 on any problem
python3 anims/registry.py --show counter
python3 anims/preview.py counter --style b [--params '{"value": 7}'] [--region upper] [--dur 3] [--out file.jpg]
./render_styled.sh 13 --build-only --force   # build with work/13/anims.json and run the pre-render gate
node style_preview.mjs 13 out.jpg 18.4 19.5  # stills of the built reel at anim times
```

`preview.py` draws 6 frames (1080 x 1920 each, tiled at 360 x 640): the top row over the plain brand backdrop with the region outlined, the bottom row over a still of reel 13 (style b) or 02 (style a) in a scene that has the region. It uses the vendored GSAP and inlined fonts, and reports any script error or network request.

## Sound

House rule (Ollie, brief "Later answers"): sound effects on **key animations only**.

- **Pops, counters, checks and transitions** get **one subtle sound** each: set `sfx` to a short library id. Good fits: `pop` (0.09 s), `click` (0.035 s), `typewriter-tick` (0.05 s) for pops, counters and checks; `whoosh` or `swoosh-short` for transitions. Transitions keep **exactly two** sounds in the whole reel (the existing build already places them), so a camera/transition template only carries `sfx` when it replaces one of those two.
- **Text accents and shapes stay silent**: `sfx` is `None`. The registry rejects a `text` template with a sound. A shape that is really a pop or a check (a ticked box, an icon popping in) may carry one.
- `registry.py --check` fails a missing `sfx` key, a non string, or an id that is not in the library index.
- An `anims.json` entry can mute its template with `"sfx": null`; it cannot add a sound to a silent one.
- The build does not mix audio. `build_style.anim_layer` writes `sfx`, `sfxAt` (output seconds) and `sfxPath` (relative to the library) into each `style.json` `anims` row for the audio step to place.

Reference templates: `data/counter` has `sfx: "pop"` at the start (the number lands); `text/slam_word` and `shapes/circle_draw` are `None`.

## Adding a template (checklist)

1. Copy the nearest reference (`text/slam_word.py`, `data/counter.py`, `shapes/circle_draw.py`).
2. Fill `META`, including `sfx` (see Sound), `source`, `licence` and `credit` for anything taken from a repo or LottieFiles. Allowed licences only.
3. `python3 anims/registry.py --check` passes.
4. `python3 anims/preview.py <id> --style a` and `--style b`; look at the frames.
5. Put it in a test `anims.json`, run the build and gate, and look at `style_preview.mjs` stills.
