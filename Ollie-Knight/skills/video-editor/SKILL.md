---
name: video-editor
version: 5.1.0
description: >
  Turns raw talking-head footage into a finished, animated 9:16 reel. A pixel mascot leads the animation and acts out the
  spoken words (word-play), tools appear as pixel-centred icon tiles, websites appear as full centred windows or clean
  rebuilds, and some moments fill the whole screen. Before anything is rendered, the skill ASKS the user about every design
  choice and every animation idea, section by section, as multiple choice. Nothing is built until those answers are in.
  Use when: editing a reel or short video, re-rendering, making variations of a reel, or planning animations for a script.
  Triggers: "edit this video", "edit my reels", "make a reel", "animate this", "video editor", "/video-editor".
---

# Video editor (v5, mascot-led)

## Where things are

This skill folder holds the instructions and a `workspace/` folder with the whole pipeline. The pipeline does not run from
inside the skill folder: it is copied once to a working folder, and that copy is called **ROOT** everywhere in these docs.

**ROOT = the folder that holds `reels/`** (the copy of `workspace/`). For example `~/video-editor`.

| In ROOT | What it is |
|---|---|
| `ROOT/reels/_batch/` | The reel pipeline: cut, plan, render, gates, covers, delivery. Run every script from here. |
| `ROOT/reels/_batch/v5/` | The Remotion kit that draws the animated sections: `kit/`, `src/`, `custom/`, `tools/`, `public/shared/`, `reels/NN/sections/` |
| `ROOT/reel-specs/editor-kit/_lib/` | Edit list helpers the pipeline imports |
| `ROOT/setup.mjs` | Turns the brand answers into brand files |
| `ROOT/ai-video-editor/app/` | The editor app (server on port 4310, renderer, Python pipeline). **Not in this skill.** It is a private repo; `doctor.sh --fix` fetches it when your GitHub login has access. See `README.md`. |
| `ROOT/brand.config.json` | The brand answers. Written in step 1. |
| `ROOT/plans/NN-answers.md` | The animation answers for reel NN. Written in step 3. |

Instructions in this skill folder:

| Path | What it is |
|---|---|
| `references/first-run.md` | Getting a new machine ready and bringing a video in |
| `references/pipeline.md` | Every script in order, the gates, switches and failure fixes |
| `references/V5-STANDARD.md` | The look, motion and sound standard, the kit layout, the spec format |
| `references/CLAWD.md` | How the mascot, his costumes, worlds and shared components work |
| `references/EDITING-STANDARD.md` | What a finished reel must look, sound and feel like, with the reason for each rule |
| `references/PHONE-REEL-BRIEF.md` | Building a reel from close up phone footage (the phone layout) |
| `references/covers.md` | Cover steps |
| `references/showcase_gate.md`, `references/showcase_gate_prompt.md` | The quality gate a reel must pass |
| `references/VARIANTS-EXAMPLE.md` | A worked example of option sets and a five-variation plan |

Three finished reels ship as worked examples: scenes in `workspace/reels/_batch/v5/custom/92`, `custom/94`, `custom/95` and
their specs in `workspace/reels/_batch/v5/reels/92/sections` (and 94, 95). They are reference code and specs. They cannot be
rendered as they are, because their footage is not included.

## Step 0. Get the workspace and check the machine (first, every time)

1. **Find ROOT.** If the user already has a working folder (it holds `reels/_batch/doctor.sh`), use it. If not, ask where
   to put it (suggest `~/video-editor`) and copy the skill's `workspace/` folder there:
   `cp -R ~/.claude/skills/video-editor/workspace ~/video-editor`. Never run the pipeline inside the skill folder.
2. **Run the check:** `cd ROOT/reels/_batch && ./doctor.sh`. It prints PASS, WARN or FAIL per item.
3. **On any FAIL:** tell the user the first install takes 10 to 20 minutes and several GB, then run
   `./doctor.sh --fix --start`. It fetches the private editor app (needs `gh auth login` and access to the repo), installs
   packages, builds the person cut-out tool, installs the kit's packages in `v5/`, downloads the logos, GSAP plugins and
   voice tools that are not kept in the repo, and starts the editor server.
4. **Do not go on until the last line says `READY`.** A FAIL it cannot fix names the exact command; give the user that one
   command, wait, run the check again. The one FAIL that is expected at this point is "no brand yet": step 1 fixes it.

Details and the questions about the video itself: `references/first-run.md`.

## RULE 0: ask first, build second (never skip)

**Do not write a spec, a beat or a render command until the user has answered the design interview (step 1) and the
animation interview (step 3).** This holds even when the user says "just edit it": ask the questions in one short round
each, with a recommended answer marked first, so they can accept the defaults in one tap. If an answer is already written
in `ROOT/brand.config.json` or the user gave it in this conversation, show it back and ask only what is still open.

Ask with the AskUserQuestion tool (multiple choice, 2 to 4 options, recommended option first, up to 4 questions per
round). Write every answer to `ROOT/brand.config.json` (design) and `ROOT/plans/NN-answers.md` (animation) so later runs
reuse them.

## Step 1. Design interview (before anything else)

Ask all of these. Group them into rounds of up to four questions.

**Round A: frame and brand**
1. **Format:** 9:16 reel (recommended), 1:1, 16:9.
2. **Brand colours:** ask for a primary, a background and an accent colour, or offer two or three ready palettes built from
   their logo or site. Ask whether accent colours are allowed at all (some brands are strictly black and white).
3. **Fonts:** headline font and body font, or "pick for me" with two pairings shown.
4. **Logo:** where the file is, and whether it appears in the video, on the cover only, or not at all.

**Round B: layout**
5. **Speaker and animation layout:** split screen (animation on top, speaker below), full-screen cutaways, or both mixed
   (recommended).
6. **Full-screen moments:** how often the animation may take the whole screen with the speaker hidden: never, a few big
   moments per reel (recommended), or often.
7. **Platform safe area:** Instagram (keep 220 px top, 450 px bottom, 35 px sides and the button column clear), TikTok,
   YouTube Shorts, or a custom border.
8. **Looks and variations:** one look, or several colour looks of the same edit (name how many).

**Round C: captions and sound**
9. **Captions:** style (bold word-by-word, sentence lines, none), position, and highlight colour.
10. **Pace:** natural, tightened (breaths and pauses cut), or tightened and sped up (for example 1.14x).
11. **Sound:** sound effect on every action (recommended), light, or none; background music yes or no.
12. **Cover:** device mock-up, bold title card, a frame from the video, or none.

**Round D: characters and content rules**
13. **Mascot:** use a lead character or not. If yes: which one (their own, or design a new pixel character), its colour,
    and whether helper characters in uniforms stand in for each tool mentioned.
14. **Real things on screen:** when a website or app is named, show the real window whole and centred, a clean rebuilt
    window showing only the relevant part (recommended for busy pages), or an abstract animation. Never a zoomed crop.
15. **Never show:** anything the brand must not appear next to (for example code and terminals, competitor names, real
    people's names, unconfirmed numbers or product model names).
16. **Reference:** a creator or video whose style they want this to feel like.

Read the answers back in one short list and get a yes before moving on.

Then save them: write `ROOT/brand.config.json` in the shape shown in `references/first-run.md` (name, slug, colours, fonts,
tone, CTA keyword), run `cd ROOT && node setup.mjs --from brand.config.json`, then `cd ROOT/reels/_batch && ./doctor.sh --fix`
(stores the brand's fonts offline). Answers that `setup.mjs` has no field for (layout, mascot, never show, reference) go
in the same file under a `"design"` key so the next run can read them back.

## Step 2. Cut and transcribe

Follow `references/first-run.md` (bring the video in with `adopt.py`, questions about this video) and then
`references/pipeline.md`: transcribe with word times, remove retakes, breaths and dead air, apply the chosen pace,
and split the script into sections (one idea each, usually 3 to 7 seconds). Check no word is clipped at any cut.

The short version, from `ROOT/reels/_batch`:

```bash
python3 adopt.py "/path/to/video.mp4" --kw WORD --title "The title"   # adds reel NN to takes.json, prints a draft plan
# write BEATS["NN"] in beats.py and SCENES["NN"] in scenes.py from that draft (each file holds a worked example, reel "01")
./ingest.sh NN                                   # the take goes into the editor app, sped up and transcribed
python3 build.py NN                              # first cut: retakes, breaths and dead air out
python3 work/_remake/halfword.py NN --fix        # repeat with build.py until it exits 0: no clipped words
./render_styled.sh NN --build-only --force       # the styled cut plan (work/NN/edl.style.json, style.json) the kit reads
python3 showcase/words.py NN                     # scene table (work/NN/words.json), needed by prep.py
cd v5 && python3 tools/prep.py NN                # face plate, voice, words and scenes for the animated sections
```

## Phone footage (9:16, shot close up)

When the take was filmed on a phone held upright with the speaker close to the lens, the normal split layout wastes the
face: it is cut from a reframed wide copy and sits small. Use the phone layout instead.

- After `tools/prep.py NN`, run `python3 tools/prep_phone.py NN` (from `ROOT/reels/_batch/v5`). It rebuilds the face plate from
  the original 1080 x 1920 file and writes `"phone"` into `public/reels/NN/meta.json`.
- From then on every render tool sets the spec field `"layout": "phone"` for that reel by itself. A spec can also set
  `"layout": "phone"` (or `"layout": "default"` to switch it off) directly.
- **Split** moments: the animation panel is shorter and higher, y 220 to 600 (x 50 to 1030), the caption band sits centred
  on y 655, and the face fills the rest of the frame below (head top at about y 705).
- **Screen** moments (`"mode": "screen"` in the spec's `face` list): the face drops out and the animation fills the whole
  safe area, x 35 to 1045, y 220 to 1470. Use these for the two or three big moments.
- **Full** moments (`"mode": "full"`): the face fills the frame with no panel. Use one as a reset every 6 to 15 seconds.
- `tools/clawd_bounds.py` checks the mascot against the phone panel box for these reels.

The whole brief for building a phone reel is `references/PHONE-REEL-BRIEF.md`.

## Step 3. Animation interview (one question per section)

For every section of the script, propose **three different animation ideas** and let the user pick. This is the heart of
the skill: the ideas must be word-play on what is actually said, acted out by the mascot.

How to write the options:
- Take the strongest spoken phrase in the section and turn it into a physical action. "Take the steering wheel" becomes
  the mascot driving a tool-coloured car with the browser hitched behind. "Buried in paperwork" becomes papers piling on
  him. Never put the word on a card as the idea.
- Each option names: the world it happens in, what the mascot does, which word each action lands on, and whether it is
  split screen or a full-screen moment.
- Option 1 is your recommendation. The three options must be different ideas, not three sizes of one idea.
- Ask about up to four sections per round. Also ask, once: which two or three moments deserve the full screen.

Also offer, in one question: "Design the variations yourself" versus "I pick every one". When the user hands over the
choice, variation 1 uses their picks, 2 uses every option 2, 3 uses every option 3, 4 re-stages the picks with different
framing, and 5 is a remix (see `references/VARIANTS-EXAMPLE.md`).

Save the picks and the unused options to `ROOT/plans/NN-answers.md`.

## Step 4. Build

Only now write specs and beats. Work in `ROOT/reels/_batch/v5` (standard in `references/V5-STANDARD.md` and
`references/CLAWD.md`): one folder per section at `reels/NN/sections/<SID>/` holding `section.json` (id, t0, t1) and
`v1.json` to `v5.json` (one spec per variation), custom scenes in `custom/NN/`. Start from the examples in
`reels/92/sections` and `custom/_shared/`.

Hard rules, each one checked by a tool (all run from `ROOT/reels/_batch/v5`):
- **Icons:** every tool icon sits in an equal-size tile with the logo centred to within 2 px
  (`python3 tools/icon_align_check.py NN K`).
- **Nothing cut off:** the mascot and his props stay inside the current panel and outside the platform's button column on
  every frame (`python3 tools/clawd_bounds.py NN K`).
- **Websites:** whole centred window or clean rebuild, never a crop or a pan across a page.
- **Word timing:** each action lands 0 to 3 frames before its word.
- **Joins:** the end state of one section carries into the next, or it is a clean hard cut (`python3 tools/check_carries.py NN`).
- **No filler:** no placeholder text, no invented people or figures. Use neutral names for demo data.
- **Something changes about every 2 seconds** (`python3 tools/measure.py clip.mp4`).

Both checks that render (`icon_align_check.py`, `clawd_bounds.py`) take the kit's render lock themselves
(`tools/locked.sh`) and write their reports under `v5/.scratch/`. Wrap your own long renders the same way:
`bash tools/locked.sh python3 tools/render_section.py ...`.

## Step 5. Show one before making many

Render **one** version at half scale
(`python3 tools/render_section.py NN reels/NN/sections/<SID>/v1.json .scratch/try.mp4 --safe`), look at a contact sheet of it
yourself, then show it to the user and ask for changes. Only after they approve one do you render the full-quality version
and any variations (`python3 tools/make_manifest.py NN --render --hq` writes the full 1080 x 1920 clips to
`ROOT/reels/_batch/brand/anim_variants/NN/`, which is where step 6 picks them up). If they change the design or an animation, update the
saved answers so the change sticks.

## Step 6. Finish

Join the sections into the finished reel and check it, from `ROOT/reels/_batch`:

```bash
python3 out/v5_versions/_work/assemble.py NN K      # join option K's section clips, -14 LUFS
python3 out/v5_versions/_work/qa.py NN K            # frame count, voice in sync at every join, loudness
python3 thumb.py NN                                 # the cover (references/covers.md)
python3 out/v5_versions/_work/relook.py NN          # optional: each option in its own colour look, cover burnt in as frame 1
```

For each final: check frame count, loudness (about -14 LUFS, true peak at or under -1 dB) and a contact sheet, add the
cover as frame 1, run the quality gate (`python3 tools/showcase_gate.py NN VERSION` from `v5/`, then the judge in
`references/showcase_gate.md`), and deliver where the user asked. The default is a copy in `~/Desktop/Finished reels/`.
Drive needs `REEL_DRIVE_FOLDER` and `REEL_DRIVE_CREDS`; Instagram posting is optional and set up in
`ROOT/reels/_batch/instagram/SETUP.md`. **Never post or schedule anything without an explicit yes.**

## Working notes

- Render one job at a time on a small machine; many parallel renders run it out of memory and disk.
- Keep render scratch files off the system disk when space is tight.
- Never delete source footage.
- When a script stops, it prints the reason in plain words. Fix that reason (`references/pipeline.md`, "More failure
  fixes") and run the same command again. Never work around a gate.
