# Footage modes

Three extra kinds of footage for the video-editor skill, on top of scripted talking-head reels. Every script runs with a plain `python3`. It switches itself to the editor app's pipeline venv (numpy, OpenCV, MediaPipe, the `vedit` modules). No new dependencies, and nothing writes outside its output folder (plus `ROOT/broll/` for the b-roll index and the Pexels cache; ROOT is the folder that holds `reels/`). No music is added anywhere.

| Mode | Command | Output (default `work/_upgrade/modes/<mode>/...`) |
|---|---|---|
| Long-form to clips | `python3 modes/longform.py <video> [--count 3-5] [--min 30] [--max 60]` | `clip_<k>.mp4`, `clips.json`, `handoff/takes_add.json`, `handoff/tx/<id>.json` |
| Screen recording | `python3 modes/screen.py <screen.mp4> [--cam face.mp4] [--cam-offset S]` | `<name>_9x16.mp4`, `handoff/takes_add.json` |
| B-roll cutaways | `python3 modes/broll.py --reel NN` (or `--transcript tx.json --a A --b B --speed 1.1`) | `placements.json` |

## Switches (all on by default, each one can be turned off)
- longform: `--no-claude` (timing heuristic picks), `--no-face` (centre crop), `--layout single|stacked` (auto by default), `--pick-only`, `--quality final` (1080x1920 at CRF 18; draft is 540x960 at CRF 28).
- screen: `--no-zoom` (steady centre crop), `--frame full` (the crop fills 9:16; default `panel` is a 4:5 zooming panel near the top), `--corner bl|br|tl|tr`, `--audio cam|screen|<file>`.
- broll: `--no-user`, `--no-caps`, `--no-pexels`, `--no-claude` (keyword fallback), `--gemini` (try Gemini first when describing clips), `--max-share 0.30`, `--min-len 1.5`, `--max-len 3.0`, `--hook-guard 1.5`.

## Fail-safe behaviour
- Claude is called through `vedit.providers.llm.call_json` with `CLAUDE_BILLING=subscription`, so it runs `claude -p` on Ollie's plan. If it cannot be reached, longform falls back to a dense-speech window heuristic and broll falls back to keyword queries.
- Faces come from the app's `vedit.stages.analyse._detector`: YuNet (OpenCV zoo, MIT) first, then MediaPipe BlazeFace (Apache 2.0). If neither loads, the crop is centred. The Apple Vision tool in the app (`pipeline/tools/person-matte`) only gives person masks and counts, not face boxes, so it is not used for tracking.
- Screen action uses the app's `vedit.features.multicam.screen` (frame differences at 4 fps, which catch the mouse, typing and UI changes; a page change shows the full width first). If that fails, the crop holds steady in the centre.

## Handing off to the reel pipeline
Each clip becomes a takes.json style entry, with the same keys as the card takes plus some extra fields:

```json
"LF75a6131": {"clip": "LF75a6131", "src": "/path/to/long.mp4", "a": 71.45, "b": 102.52, "kw": "", "title": "...", "hook_text": "...",
              "style": "a", "mode": "longform", "music": false, "layout": "single", "head_crop": {"x": 0.33, "y": 0, "w": 0.3164, "h": 1},
              "reframed": ".../clip_1.mp4", "cropKeys": [[{"t": 0, "x": 0.33, "y": 0, "w": 0.3164, "h": 1}]]}
```

- `a`, `b` and `handoff/tx/<clip>.json` use source seconds. That is the same convention as the card takes and `tx/<CLIP>.json`, so `build.py` converts them with `(t - a) / speed` as it does today.
- `head_crop` is the face-centred 9:16 crop of the source. Put it into `fixes.py` as `TUNE["NN"] = {"head_crop": {...}}`. `build.py` already merges that over `layout.HEAD_CROP`.
- `reframed` is the finished 9:16 picture. Use it for a stacked (two-speaker) clip or a screen clip, because the styled builder has no stacked or zoom-path layout.
- The steps to adopt a clip as reel NN:
  1. Copy the entry into `takes.json` under a new NN, and add `kw`.
  2. Copy `handoff/tx/<clip>.json` to `tx/`.
  3. Add the BEATS and SCENES for the reel.
  4. Run ingest.
- `ingest.sh` and `respeed.sh` read the take's `src` from `takes.json` when it is present; without one they read `$REEL_CARD/<clip>.MP4`, so set `REEL_CARD` to the folder that holds your camera clips (there is no default).
  For a `reframed` (9:16) source, also drop `scale=2304:1296` from the grade and set `head_crop` to `{"x":0,"y":0,"w":1,"h":1}`.

## B-roll into the styled builder
`placements.json` lists `{id, start, end, file, in, crop, source, license, credit, line, query}`. `start` and `end` are take seconds after the speed-up, the timebase of `PLACED` in `build_style.py`. The integration is a suggested patch in `work/_upgrade/modes/build_style_broll.patch.txt`. It maps each cutaway to output time, pre-cuts it to 1080x1920 with the crop and look applied, and adds it to the EDL `broll` list. It is switched off with `--no-broll` or `TUNE[NN]["broll"] = False`.

Rules enforced in code after Claude's choice:
- No cutaway in the first 1.5 s of speech.
- No cutaway in the CTA scene or in the reel's split (demo) scenes.
- Each cutaway runs 1.5 to 3 s.
- At most 30% of the runtime is covered.
- Cutaways are at least 1 s apart.
