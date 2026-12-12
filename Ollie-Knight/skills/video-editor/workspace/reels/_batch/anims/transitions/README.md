# Transitions and camera accents

## Where they live
The transition templates are in `anims/camera/` with `category: "camera"`. registry.py only accepts the categories text,
data, shapes and camera, and the folder must equal the category, so a template file here would be rejected.
This folder holds `_rotation.py` (the rotation and build helper) and these notes. Files starting with `_` are not loaded as templates.

## What a transition carries (extra META keys; registry --list shows them)
| key | meaning |
|---|---|
| `transition` | `True` |
| `cut_at` | share of the duration where the hard cut sits (0.5: the frame is fully covered there) |
| `sfx_pair` | exactly two sfx ids from `ai-video-editor/app/library/catalog/sfx.json` (what build_style's SoundDesk places) |
| `sfx_pair_at` | seconds from the cut for each sound (negative = before it) |
| `styles`, `weight` | brand styles it suits; how often the rotation uses it (line_run has 3) |

`META["sfx"]` is `None` on every transition. The scene change loop places the two sounds, so `anim_layer` must not add a third.

Camera accents (`shake_emphasis`, `zoom_punch`) carry `camera: True`, `edl_zooms: True` and a `zooms(ctx)` function. That
function returns EDL Zoom entries (`shared/src/edl.ts` Zoom: scale, focusX/Y, ease snap|smooth|push, shake) in reel seconds.

## Commands
```
python3 anims/transitions/_rotation.py --check            # exit 1 unless 8+ transitions and each has exactly 2 catalog sfx
python3 anims/transitions/_rotation.py --list
python3 anims/transitions/_rotation.py --plan 6 --style b
python3 anims/preview.py whip_pan --style b
```

## The hook build_style.py still needs (owned by another unit, not changed here)
1. In the scene change loop, replace `transition_html(oid, n)` with `_rotation.pick(n, STYLE, mode, hints=<next scene words>, last=<previous id>)`
   and `_rotation.build(...)`. Place the overlay from `c - got["cut"]` to `c - got["cut"] + got["dur"]`.
   Use `put(oid, "a"/"b", sid, c + off)` for the two `got["sounds"]`. `mode` comes from a TUNE switch (`"default"` keeps today's line run).
   On AnimError, fall back to `transition_html`.
   Keep `transitions.append({... "kind": "cut", "durationSec": 2.0})`: the cut underneath stays a hard cut.
2. In `anim_layer`, when a template has `zooms`, add `zooms(ctx)` to the EDL `zooms` list (ids `az_<k>`). Pass them through
   the same face and caption checks as `plan_punches`, and skip any that overlap a punch-in or a transition.
   Until then the camera accents show only their CSS part (vignette, ticks, speed lines).
3. Through `anims.json`, a transition is trimmed at the scene change (anim_layer rule). Place transitions only through the
   loop above, never in `anims.json`.
