# Five variations per reel, plus full-screen moments (2026-12-11)

Ollie said the animations are "perfect". Two changes:

## A. Full-screen moments (all variations, starting with v1)
- Sometimes drop his face and let the animation fill the WHOLE screen (the "full" panel mode: x 35 to 1045, y 220 to 1470, with nothing important at x>945 when y>1160). The foundation agent documents the syntax in custom/_shared/CLAWD.md.
- Per reel: 3 to 5 full-screen moments, about 20 to 35% of the runtime, each 1.2 to 4 s, on the most visual beats. Never on the CTA's final words.
- His examples (reel 94): the 8.8M rocket take-off, and the TV-with-apps scenes.
- In full mode, SCALE UP: Clawd at u 12 to 16, props filling the tall box. Never a small scene floating in a big empty space.
- Switching between split and full needs a clean hard cut (0 frames), with Clawd continuous where possible.

## B. The five variations (Ollie: "use your own initiative")
Each variation must be clearly different, not just recoloured. The colour look already differs per vK: teal, ember, rust, night, graphite.
- **v1:** Ollie's picks, with full-screen moments on the best beats.
- **v2:** OPTION 2 from each multiple-choice set below, with different full-screen beats.
- **v3:** OPTION 3 from each set, with different full-screen beats again.
- **v4:** Ollie's picks, re-staged: different camera framing, different full vs split choices, a different Clawd entrance and props per beat.
- **v5:** a remix: the option not yet used in v4 for each section, or a fresh word-play of your own of the same quality. A different full-screen pattern from the rest.
- Sections with no options listed: invent 2 alternative word-plays yourself, as good as the picks, and spread them across v2 to v5.
- Rules unchanged: Clawd leads, words become actions, nothing cut off, no website crops, readable at phone size, no filler, no dashes.

## Option sets (picked = v1/v4)
### Reel 95
- **Perplexity.** Picked: book + detective corkboard. 2: fishing for answers (casts into a sea of pages and reels up the answer; the sources hang like caught fish). 3: library run (sprints through a pixel library and pulls 3 glowing books that stack into the answer).
- **Playwright.** Picked: road trip. 2: puppet master (works the mouse and keyboard with puppet strings). 3: robot arm (drives a big arm that clicks and types, then swings to the next site).
- **Firecrawl.** Picked: firefighter hose into a YOURS box. 2: tablecloth trick (yanks the page away and the clean data stays behind as a table). 3: vacuum (hoovers 3 competitor sites and the bag fills with price and review cards).
- **Chrome MCP.** Picked: plug + binoculars + hammock. 2: tab surfer (surfs the tab strip, fills the form sipping a drink). 3: butler (serves each finished task on a silver tray).
- **Workshop / HyperFrames / guide:** invent alternatives.

### Reel 92
- **Hook.** Picked: lockpick before launch. 2: heist crew (balaclava, cuts a glass case, Publish 3 2 1 sign). 3: crash test (rams the app on a test track before the PUBLISH gate).
- **Builder.** Picked: blinkers + burglar. 2: two pairs of glasses (builder glasses, then attacker glasses reveal glowing weak spots). 3: open back door (perfect front door with 5 locks, the back door wide open).
- **Claude Red.** Picked: paid to break in. 2: abseil the tower (red-team Clawds abseil a corporate tower). 3: mind swap (the thought bubble flips from blueprint to burglar plan with Xs).
- **Scan.** Picked: buried in paper. 2: alarm chaos (50 alarms, can't tell which is real). 3: haystack (digs through a haystack of warnings for the needle).
- **Audit.** Picked: detectives + boxers. 2: courtroom (a judge Clawd throws most findings out, one GUILTY). 3: sieve (shakes the findings, fakes fall through).
- **Holes.** Picked: scary shadows. 2: dead-end dives (bonks bricks, one hole goes through). 3: maze (top-down tunnels, one reaches the vault).
- **Raptor.** Picked: dino keys + clipboard. 2: lab test (test tubes, one bubbles over EXPLOIT, prescription-pad fix). 3: hunt (nets the dangerous bug, builds a cage = fix, "Sign here").
- **CTA.** Picked: vault opens. 2: padlocked parcel (three Clawds carry it into the DMs). 3: same as reel 95's comment-to-DM window, with the three skill Clawds cheering.

### Reel 94
- **Hook.** Picked: giant squeegee. 2: hoover (pixel vacuum sucks the app tiles off). 3: bowling (apps as pins, Clawd bowls a strike).
- **Post/typed.** Picked: rocket views + sticky note. 2: slot lever + model sticker (yanks a slot lever, peels the sticker off the TV back). 3: stadium crowd fills to 8.8M + one giant key press.
- **Wi-Fi/apps.** Picked: sonar + switchboard. 2: treasure map + 25 app lights unplugged. 3: bloodhound sniff + 25 apps evicted with suitcases.
- **Ad/home.** Picked: bouncer + painter. 2: giant SKIP AD button shatters it + builder assembles tiles. 3: trapdoor + unveiling sheet.
- **GitHub/stars.** Picked: gift box + star bucket. 2: trophy on a podium with confetti. 3: star rocket collecting stars.
- **Prompt/Apple.** Picked: balloons + skateboard. 2: treadmill diet + stopwatch sprint. 3: weeding + racecar.
- **Design/models.** Picked: words become design + TV wall. 2: magic wand + parade of 529 TVs. 3: paint by words + world map of 145 brand pins.
- **Undo/CTA.** Picked: UNDO button + DM delivery. 2: VHS rewind tape + mailbox. 3: time machine + reel 95's comment-to-DM window.
- **Never** show the unconfirmed TV model number; use the scribble.

## Process per section agent
1. v1: add full-screen moments to your sections. Quick. Report when done, because Ollie wants the reel 94 v1 final re-render FIRST.
2. Build v2 to v5 specs (reels/NN/sections/SID/vK.json) with new beat files `<prefix>_v2_*.tsx` and so on. Generate them with a script, as you did for v1.
3. Check each variation: bounds (with the FULL box), icons, carries for v1 to v5 (your joins; agree on 0-frame hard cuts), word timing. Make one contact sheet per variation, look at it, fix, and report.
4. Same ownership rules as before. Stills only. Shared lock, concurrency 1. Scratch files under `v5/.scratch/` (delete them when done).

## FULL-SCREEN SYNTAX (ready now): the mode is called "screen", NOT "full"
The kit's existing "full" mode means the face fills the frame. Do NOT use it.
- In the spec's face list (which must cover the whole section): {"t0": a, "t1": b, "mode": "screen"}. If a generator script writes your specs, keep a SCREEN list in it next to the OUT and FULL ranges.
- Beats receive panel = {mode: "screen", box: [35, 220, 1010, 1250]}. Read ({ t, props, panel }) and lay out from panel.box. Split-built beats do NOT resize themselves.
- Captions sit centred at y 1405 (band 1358 to 1452), so keep the main action in y 220 to 1340. Keep x>945 below y 1160 empty.
- clawd_bounds.py checks the screen box. rebuiltwin and presentwin default to panel.box. Details are in custom/_shared/CLAWD.md, "Screen mode".
- Example beats that lay out from panel.box: the screen mode scenes in custom/94 (kit folder ROOT/reels/_batch/v5).
