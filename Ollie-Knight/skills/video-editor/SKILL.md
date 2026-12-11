---
name: video-editor
version: 5.0.0
description: >
  Turns raw talking-head footage into a finished, animated 9:16 reel. A pixel mascot leads the animation and acts out the
  spoken words (word-play), tools appear as pixel-centred icon tiles, websites appear as full centred windows or clean
  rebuilds, and some moments fill the whole screen. Before anything is rendered, the skill ASKS the user about every design
  choice and every animation idea, section by section, as multiple choice. Nothing is built until those answers are in.
  Use when: editing a reel or short video, re-rendering, making variations of a reel, or planning animations for a script.
  Triggers: "edit this video", "edit my reels", "make a reel", "animate this", "video editor", "/video-editor".
---

# Video editor (v5, mascot-led)

Files in this folder:

| Path | What it is |
|---|---|
| `references/V5-STANDARD.md` | The look, motion and sound standard every reel must meet |
| `references/CLAWD.md` | How the mascot, his costumes, worlds and shared components work |
| `references/EDITING-STANDARD.md` | What a finished reel must look, sound and feel like, with the reason for each rule |
| `references/pipeline.md`, `first-run.md`, `covers.md` | Cutting, machine setup and cover steps |
| `references/showcase_gate*.md` | The quality gate a reel must pass |
| `references/VARIANTS-EXAMPLE.md` | A worked example of option sets and a five-variation plan |
| `v5-kit/` | The Remotion kit: `kit/` (layout, captions, face modes), `src/`, `custom/_shared/` (mascot, windows, icons), `custom/92,94,95/` (three finished reels as examples), `tools/` (render, checks), `example-specs/` |

Footage, logos, sounds and `node_modules` are not included. Bring your own footage and assets you have the right to use.

## RULE 0: ask first, build second (never skip)

**Do not write a spec, a beat or a render command until the user has answered the design interview (step 1) and the
animation interview (step 3).** This holds even when the user says "just edit it": ask the questions in one short round
each, with a recommended answer marked first, so they can accept the defaults in one tap. If an answer is already written
in `brand.config.json` or the user gave it in this conversation, show it back and ask only what is still open.

Ask with the AskUserQuestion tool (multiple choice, 2 to 4 options, recommended option first, up to 4 questions per
round). Write every answer to `brand.config.json` (design) and `plans/NN-answers.md` (animation) so later runs reuse them.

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

## Step 2. Cut and transcribe

Follow `references/pipeline.md`: transcribe with word times, remove retakes, breaths and dead air, apply the chosen pace,
and split the script into sections (one idea each, usually 3 to 7 seconds). Check no word is clipped at any cut.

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

Save the picks and the unused options to `plans/NN-answers.md`.

## Step 4. Build

Only now write specs and beats (`v5-kit/`, standard in `references/V5-STANDARD.md` and `references/CLAWD.md`).

Hard rules, each one checked by a tool:
- **Icons:** every tool icon sits in an equal-size tile with the logo centred to within 2 px (`tools/icon_align_check.py`).
- **Nothing cut off:** the mascot and his props stay inside the current panel and outside the platform's button column on
  every frame (`tools/clawd_bounds.py`).
- **Websites:** whole centred window or clean rebuild, never a crop or a pan across a page.
- **Word timing:** each action lands 0 to 3 frames before its word.
- **Joins:** the end state of one section carries into the next, or it is a clean hard cut (`tools/check_carries.py`).
- **No filler:** no placeholder text, no invented people or figures. Use neutral names for demo data.
- **Something changes about every 2 seconds.**

## Step 5. Show one before making many

Render **one** version at half scale, look at a contact sheet of it yourself, then show it to the user and ask for changes.
Only after they approve one do you render the full-quality version and any variations. If they change the design or an
animation, update the saved answers so the change sticks.

## Step 6. Finish

For each final: check frame count, loudness (about -14 LUFS, true peak at or under -1 dB) and a contact sheet, add the
cover as frame 1, and deliver where the user asked. **Never post or schedule anything without an explicit yes.**

## Working notes

- Render one job at a time on a small machine; many parallel renders run it out of memory and disk.
- Keep render scratch files off the system disk when space is tight.
- Never delete source footage.
