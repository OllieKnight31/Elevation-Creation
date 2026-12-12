# First run (part of the video-editor skill)

ROOT is the folder that holds `reels/`: your copy of the skill's `workspace/` folder. Every command below runs from
`ROOT/reels/_batch` unless it says otherwise. The layout the scripts expect:

```
ROOT/reels/_batch/            the pipeline (this is where you run things), the Remotion kit in v5/
ROOT/reel-specs/editor-kit/   edit list helpers
ROOT/setup.mjs                brand questions to brand files
ROOT/ai-video-editor/app/     the editor app (private repo, fetched by doctor.sh)
ROOT/brand.config.json        your brand answers (written in step 3)
ROOT/raw/                     one folder per take (made by ingest.sh)
```

### Step 1. Get the workspace
If ROOT does not exist yet, ask where to put it (suggest `~/video-editor`) and copy the skill's `workspace/` folder there:
```bash
cp -R ~/.claude/skills/video-editor/workspace ~/video-editor
```
Do not run the pipeline inside the skill folder: its scripts work out every path from `ROOT/reels/_batch`.

The editor app is not part of the skill. It is in the private repo `OllieKnight31/ai-video-editor` on branch
`v5-pipeline-1212`. The user needs access to that repo and `gh auth login`; `./doctor.sh --fix` then clones it into
`ROOT/ai-video-editor`. Without access, stop and tell the user to ask the owner: nothing renders without the app.

### Step 2. Check the machine (always, about 10 seconds)
```bash
cd ROOT/reels/_batch && ./doctor.sh
```
It prints PASS, WARN or FAIL for everything an edit needs: Apple silicon Mac, disk space, ffmpeg, node 20+, uv, Google Chrome,
swiftc, gh, the editor app with its packages, its Python and `app/.env`, the person cut-out tool, the pipeline's Python, the
editor kit, offline fonts, the Remotion kit's packages and shared sounds (`v5/`), logos, the voice clean-up tools, the brand,
and the editor server.
- Any FAIL: run `./doctor.sh --fix --start`. It installs what it can and starts the editor server in the background. The first install takes 10 to 20 minutes and downloads several GB; tell the user that before starting and keep them posted.
- A FAIL it cannot fix names the exact command (usually `brew install ...`). Give the user that one command, wait, run the check again.
- Do not start editing until the last line says `READY`. Never work around a FAIL by hand. "No brand yet" is expected until step 3 is done.
- A WARN is a limit, not a blocker: for example no sound library (the kit's own sounds still work) or no DeepFilterNet Python.
- First transcription on a new machine is slow: the speech model downloads once (about 3 GB over time). `ingest.sh` waits for it and falls back to the lighter built-in model by itself.

### Step 3. Brand questions (only when `ROOT/brand.config.json` is missing)
The design interview in `../SKILL.md` step 1 covers these. Ask with AskUserQuestion, a few at a time, in plain words. Offer the recommended choice first.

| Round | Ask |
|---|---|
| 1 | Brand or creator name. Social handle. Starting look: Ember (burnt orange on cream), Ember night (rust on teal), Monochrome, Electric (cobalt and lime), or custom. |
| 2 | Main colour and two accents as hex (offer the look's own colours as the default). Light or dark face scenes. Font trio: 1 Bricolage Grotesque / Instrument Serif / DM Sans, 2 Archivo / Playfair Display / Manrope, 3 Space Grotesk / DM Serif Display / Inter, 4 Inter / Fraunces / Inter, 5 Montserrat / Lora / Montserrat. |
| 3 | Editing style (punchy, documentary, clean, meme). Number pops on or off. Emojis never or sometimes. Music mood (none, subtle, energetic, cinematic). |
| 4 | Default CTA keyword viewers comment. Rotate between two looks or keep one. Anything to avoid. |

Write the answers to `ROOT/brand.config.json` in this shape, then run `cd ROOT && node setup.mjs --from brand.config.json` and `cd ROOT/reels/_batch && ./doctor.sh --fix` (stores the brand's fonts offline):
```json
{"version":1,"name":"North Studio","slug":"north-studio","handle":"@northstudio","colors":{"brand":"#2F5BFF","accent1":"#C6F432","accent2":"#0E1330"},
 "tone":"dark","fonts":{"title":"Space Grotesk","serif":"DM Serif Display","sans":"Inter"},"motif":"ember","look":"clean-commercial",
 "editStyle":"clean","captions":"karaoke","numbersOnScreen":true,"emojis":"never","musicMood":"none","cta":{"keyword":"GUIDE"},
 "rotate":false,"second":null,"avoid":"","updatedAt":"2026-11-18T00:00:00.000Z"}
```
`slug` is the name in lower case with dashes. `tone` is `light` or `dark`. `motif` is `stroke` for light and `ember` for dark. `second` is `ember`, `night`, `mono` or `electric` when `rotate` is true. Their looks are then called `custom` (and `custom2`). Extra keys (for example a `"design"` object with the layout, mascot and never-show answers) are kept as they are.

`setup.mjs` writes `ROOT/reels/_batch/brand_styles.json` (the looks the pipeline draws with) and the editor's brand kit under `ROOT/ai-video-editor/app/data/brands/<slug>/`. Run with no arguments (`node setup.mjs`) it asks the same questions in the terminal.

### Step 4. Questions about this video (every edit)
Ask once, together, before touching the footage. Do not guess any of these.

1. **Which video?** The full path to the file (or the folder, for several).
2. **What kind is it?** Talking to camera (the main path) / a long video to cut into clips / a screen recording. And: **filmed on a phone held upright, close up?** (Then the phone layout applies, see step 7.)
3. **What word should viewers comment?** The last scene always shows "comment WORD". Offer their default keyword.
4. **Title of the reel**, or offer to write one after hearing it.
5. **Was it scripted?** If yes, ask for the script (it helps catch retakes). If not, carry on without.
6. **Anything to show on screen?** Screen recordings of the thing they talk about, or their own B-roll folder. If nothing, the reel is face scenes with headlines and captions, plus stock cutaways if they want them.
7. **Where should the finished reel go?** Default: `~/Desktop/Finished reels/`. Drive and Instagram only if they ask, since both need a one time connection.

Tell them what to expect: about 15 to 30 minutes for a one minute reel on an 8 GB Mac, longer the first time.

### Step 5. Bring the video in
```bash
python3 adopt.py "/path/to/video.mp4" --kw WORD --title "The title"      # add --script file.txt when there is one
```
`adopt.py` takes any video (phone or camera, vertical or wide). It reframes it so the speaker sits where the layout expects (face found automatically, HDR phone footage converted), transcribes it, adds it to `takes.json` under the next free number `NN`, and prints every sentence with its times plus a draft for `beats.py` and `scenes.py`. Read its notes: it says when the speaker is too close, too far or not found.
- `takes.json` ships with one example entry, reel "01" (an invented take with no video behind it). Your first reel becomes "02". Delete the example when you have your own.
- Long video: first `python3 modes/longform.py <video>`, then adopt each clip it makes.
- Screen recording: `python3 modes/screen.py <screen.mp4> [--cam face.mp4]`, then adopt the result.
- Clips straight from a camera card by clip name (no `src` path in the take): set `REEL_CARD` to the folder that holds the clips.

### Step 6. Write the plan for the reel
Each of these files holds a worked example for reel "01" with every field explained. Using the sentences `adopt.py` printed:
- **`beats.py`**: add the `BEATS["NN"]` line. One beat per sentence, in video seconds. A sentence said twice is a retake: keep the last good one and leave the other out.
- **`scenes.py`**: add `SCENES["NN"]`. Group the beats into scenes of about 4 to 10 seconds. With nothing to show on screen every scene is `H` (face with a headline); a scene with a screen recording is `S` with its seam word and a recording at `caps/NN/s<scene>.mp4` (1440 x 1280, see `caps/BRIEF.md`). Give **one headline for every beat** in a scene: two short lines, about 16 letters a line at most, the key word in `<em>`, no numbers as digits or words. The last beat's headline is `("Comment", "<em>WORD</em>")`.
- **`style_copy.py`** (optional): `KEYS["NN"]` caption key words; `POPS` only for numbers that are spoken, on `S` scenes.
- **`fixes.py`**: add the reel number to the "anims off" list near the end of the file for a reel animated with the v5 kit (the older planner stays off), plus any `CAPTION_FIX` or `TUNE` entries it needs.

### Step 7. Cut
```bash
./ingest.sh NN && python3 build.py NN
python3 work/_remake/halfword.py NN --fix          # repeat with build.py until it exits 0
./render_styled.sh NN --build-only --force
python3 showcase/words.py NN                       # work/NN/words.json, which prep.py reads
cd v5 && python3 tools/prep.py NN                  # then, for close up phone footage: python3 tools/prep_phone.py NN
```
One reel at a time. Each script stops with a plain reason when something is wrong; fix that reason (`pipeline.md`, "More failure fixes") and run the same command again.

A reel with no animated sections can be finished by the styled pipeline alone: `./render_all.sh NN && ./render_styled.sh NN`. The finished reel is `out/styled/reel-NN-<word>-<look>.mp4`.

### Step 8. Animate, show it and ask
Run the animation interview (`../SKILL.md` step 3), build the sections in `v5/` (`../SKILL.md` step 4, `V5-STANDARD.md`, and `PHONE-REEL-BRIEF.md` for phone footage), and render one option first.
Read a contact sheet of it yourself before showing it (for a styled reel: `out/styled/reel-NN-sheet.jpg`). Then open the reel for them (`open -a "Google Chrome" <file>` or `open -R <file>` to show it in Finder), say what was cut automatically, and ask: **"Anything to change? The cut, a headline, the captions, the colours, the length?"** Apply changes and render again. Only then make the cover (`covers.md`) and deliver (`../SKILL.md` step 6).

The standard in `EDITING-STANDARD.md` applies to every reel: real captures of what they talk about, never mock-ups.
