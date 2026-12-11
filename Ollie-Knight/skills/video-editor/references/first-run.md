# First run on someone else's copy (part of the video-editor skill)

Only when `ROOT/.swarm/` is missing. Ollie's own Mac never asks these.

### Step 2. Check the machine (always, about 10 seconds)
```bash
cd ROOT/reels/_batch && ./doctor.sh
```
It prints PASS, WARN or FAIL for everything an edit needs: Apple silicon Mac, disk space, ffmpeg, node 20+, uv, the editor app's packages, its Python, the pipeline's Python, `app/.env`, the person cut-out tool, the editor kit, offline fonts, the brand, and the editor server.
- Any FAIL: run `./doctor.sh --fix --start`. It installs what it can and starts the editor server in the background. The first install takes 10 to 20 minutes and downloads about 3 GB; tell the user that before starting and keep them posted.
- A FAIL it cannot fix names the exact command (usually `brew install ...`). Give the user that one command, wait, run the check again.
- Do not start editing until the last line says `READY`. Never work around a FAIL by hand.
- First transcription on a new machine is slow: the speech model downloads once. `ingest.sh` waits for it and falls back to the lighter built-in model by itself.

### Step 3. Brand questions (someone else's copy, only when `ROOT/brand.config.json` is missing)
Ask with AskUserQuestion, a few at a time, in plain words. Offer the recommended choice first.

| Round | Ask |
|---|---|
| 1 | Brand or creator name. Social handle. Starting look: Ember (burnt orange on cream), Ember night (rust on teal), Monochrome, Electric (cobalt and lime), or custom. |
| 2 | Main colour and two accents as hex (offer the look's own colours as the default). Light or dark face scenes. Font trio: 1 Bricolage Grotesque / Instrument Serif / DM Sans, 2 Archivo / Playfair Display / Manrope, 3 Space Grotesk / DM Serif Display / Inter, 4 Inter / Fraunces / Inter, 5 Montserrat / Lora / Montserrat. |
| 3 | Editing style (punchy, documentary, clean, meme). Number pops on or off. Emojis never or sometimes. Music mood (none, subtle, energetic, cinematic). |
| 4 | Default CTA keyword viewers comment. Rotate between two looks or keep one. Anything to avoid. |

Write the answers to `ROOT/brand.config.json` in this shape, then run `cd ROOT && node setup.mjs --from brand.config.json` and `./doctor.sh --fix` (stores the brand's fonts offline):
```json
{"version":1,"name":"Alex Thompson","slug":"alex-thompson","handle":"@alex","colors":{"brand":"#2F5BFF","accent1":"#C6F432","accent2":"#0E1330"},
 "tone":"dark","fonts":{"title":"Space Grotesk","serif":"DM Serif Display","sans":"Inter"},"motif":"ember","look":"clean-commercial",
 "editStyle":"clean","captions":"karaoke","numbersOnScreen":true,"emojis":"never","musicMood":"none","cta":{"keyword":"GUIDE"},
 "rotate":false,"second":null,"avoid":"","updatedAt":"2026-11-18T00:00:00.000Z"}
```
`slug` is the name in lower case with dashes. `tone` is `light` or `dark`. `motif` is `stroke` for light and `ember` for dark. `second` is `ember`, `night`, `mono` or `electric` when `rotate` is true. Their looks are then called `custom` (and `custom2`).

### Step 4. Questions about this video (someone else's copy, every edit)
Ask once, together, before touching the footage. Do not guess any of these.

1. **Which video?** The full path to the file (or the folder, for several).
2. **What kind is it?** Talking to camera (the main path) / a long video to cut into clips / a screen recording.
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
- Long video: first `python3 modes/longform.py <video>`, then adopt each clip it makes.
- Screen recording: `python3 modes/screen.py <screen.mp4> [--cam face.mp4]`, then adopt the result.

### Step 6. Write the plan for the reel
Using the sentences `adopt.py` printed:
- **`beats.py`**: add the `BEATS["NN"]` line. One beat per sentence, in video seconds. A sentence said twice is a retake: keep the last good one and leave the other out.
- **`scenes.py`**: add `SCENES["NN"]`. Group the beats into scenes of about 4 to 10 seconds. With nothing to show on screen every scene is `H` (face with a headline); a scene with a screen recording is `S` with its seam word and a recording at `caps/NN/s<scene>.mp4` (1440 x 1280, see `caps/BRIEF.md`). Give **one headline for every beat** in a scene: two short lines, about 16 letters a line at most, the key word in `<em>`, no numbers as digits or words. The last beat's headline is `("Comment", "<em>WORD</em>")`.
- **`style_copy.py`** (optional): `KEYS["NN"]` caption key words; `POPS` only for numbers that are spoken, on `S` scenes.

### Step 7. Edit
```bash
./ingest.sh NN && ./render_all.sh NN && ./render_styled.sh NN
```
One reel at a time. Each script stops with a plain reason when something is wrong; fix that reason (SKILL.md section 6) and run the same command again. The finished reel is `out/styled/reel-NN-<word>-<look>.mp4`.

### Step 8. Show it and ask
Read the contact sheet `out/styled/reel-NN-sheet.jpg` yourself first (SKILL.md section 3 step 7). Then open the reel for them (`open -a "Google Chrome"` or `open -R` to show it in Finder), say what was cut automatically, and ask: **"Anything to change? The cut, a headline, the captions, the colours, the length?"** Apply changes and render again (`./render_styled.sh NN --force`). Only then make the cover (SKILL.md section 3 step 8) and deliver.


The standard in `_batch/showcase/EDITING-STANDARD.md` applies to their reels too: real captures of what they talk about, never mock-ups.
