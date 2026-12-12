# Brief: make reel NN at least 10 times better than the original it remakes

Ollie: "they need to be the best they possibly can be, there is zero room for average, they need to be some of the best reels on
Instagram. Analyse the original and make them 10 times better than the originals." His earlier notes still stand: full screen
showcases edge to edge (no boxes), real detail in sync with his words, no AI look (no glow cards, no big brand-colour wipes, no stock
pops for the sake of it), never any code or terminal, use the skill's own library, sound on every action.

`_batch` = `ROOT/reels/_batch`, where ROOT is the folder that holds `reels/` (wherever `workspace/` was copied). Read first: `_batch/showcase/CONTRACT.md` (all rules, A and B
included), `_batch/showcase/AGENT-BRIEF.md` (how showcases are built and checked, and its limits), and the reference builds
`_batch/caps/60/show/` and `_batch/caps/62/show/` (lanes.css, lanes.js; the owner's per reel work, not shipped in this kit).

## 1. Analyse the original (write it down before changing anything)
The original reel is `<research folder>/original.mp4` (the folder your task names; on the owner's machine it came from Reel Remake, a separate private tool), its frames in `.../frames/`, and the analysis in
`.../analysis.json` (`original_structure`, `shots`, `why_it_works`, `hook`). Measure it: duration, every cut (ffmpeg
`select='gt(scene,0.3)',showinfo`), cuts per second, how long the face is on screen versus visuals, what each visual is, on-screen
text, motion, sound. Make a contact sheet at 2 fps and READ it. Then do the same for our plan: `_batch/scenes.py` SCENES["NN"],
`_batch/work/NN/words.json` (scene lengths and words), our showcase stills (`_batch/caps/NN/show/s<k>_check.jpg`), and if one exists
our last render `_batch/out/styled/reel-NN-*.mp4` (older renders may still be the boxed look). Note where the original is stronger.

## 2. Plan the upgrade: `_batch/caps/NN/UPGRADE.md`
A table original vs ours vs target for: hook (first 1.5 s), visual change rate, face time, proof shown, clarity of each point, motion
detail, sound design, ending. Then the concrete changes. Targets: something visibly new every 1 to 2 s across the whole reel; every
claim he makes shown, not just said; the hook visual makes the payoff obvious in the first second; nothing generic.

## 3. Build it (only inside `_batch/caps/NN/`)
- Upgrade every existing showcase scene in `caps/NN/show/` to the bar above: more beats on his words, tighter camera, the real material
  at its best, code free (rule A), library icons and templates (rule B), sound cues.
- Talking head stretches that the original covered with visuals: you may turn a head scene into a full screen showcase. Build it as
  `caps/NN/show/s<k>.html` and render `caps/NN/f<k>.mp4` like the others, and list the scene numbers in `caps/NN/proposal.json` as
  `{"to_full": [k, ...], "headlines": {k: [["line1", "line2 with <em>key</em>"], ...]}, "keys": [...], "notes": "..."}` (headlines and keys
  only if you suggest better copy for the remaining face scenes; one headline per beat, two short lines, about 16 letters a line, no
  digits or number words, UK spelling, no long dashes). Scene numbering is SCENES["NN"] order from 1; the scene length and words are in
  words.json. Keep at least the hook scene, one face scene in the middle and the last (CTA) scene as face scenes.
- Explainers for things the run did not show are allowed only when built from facts he says or the real material shows, presented as an
  explainer (cards, steps, meters, before and after), never as fake app footage of a product. Never invent numbers.
- Check every scene per AGENT-BRIEF (stills read, freeze check, code grep) and keep `s<k>_check.jpg`.

Do not edit scenes.py, beats.py, style_copy.py, takes.json, build_style.py, styles.py, kit.js, qc files, or any other reel. Do not render
the reel or start the editor. One render.mjs at a time; the Mac has 8 GB and a reel may be rendering.

## Report (under 250 words)
The three biggest ways the original beat our old plan, what you changed for each, the scenes now full screen (and to_full list), any
copy proposals, which library pieces you used, and anything you could not do.
