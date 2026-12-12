# Brief: build the showcases for one reel (v4, 2026-12-04)

Use this when a reel's cut is done and only its showcase scenes need building or rebuilding. For a new reel from the card, use
`NEW-REEL-BRIEF.md` (it includes this as Phase 2).

## Read first, fully
1. **`_batch/showcase/EDITING-STANDARD.md`**: the standard; it wins over everything.
2. `_batch/showcase/CONTRACT.md`: where each tool lives.
3. Your reel: `scenes.py` SCENES["NN"] (S scenes, their one line briefs), `work/NN/words.json` (each scene's words with times from
   the scene start, and its length), `caps/NN/plan.json` (the real source of each scene), and the real material in
   the script's research folder when your task names one (`real.json`, `repo.json`, `assets/` from Reel Remake, a separate private tool that is not part of this kit; without it, everything real comes from `caps/NN/real/`).

`_batch` = `ROOT/reels/_batch`, where ROOT is the folder that holds `reels/` (wherever `workspace/` was copied). Run node and python from `_batch`.

## Make, for each S scene k
1. The real capture in `caps/NN/real/` (EDITING-STANDARD.md section 3). Run the repo or skill for real on a real input.
2. `caps/NN/show/s<k>.html` with that capture on screen, the camera landing on each word as he says it, `SC.length(seconds + 0.4)`,
   pro.js loaded after kit.js and `PRO.finish()` last. Where he explains an idea, an explainer shot built with `showcase/explain.js` (EDITING-STANDARD.md section 5a): real for what he names, animation for how it works. Never PRO.tilt/words/scramble/focusPull, icons, glow or drawn stand-in screens.
3. `showcase/render_locked.sh caps/NN/show/s<k>.html caps/NN/f<k>.mp4`.
4. Its entry in `caps/NN/sources.json`.
5. Checks: stills read against the five tests, freeze check, no-code grep, then `python3 showcase/provenance.py NN` and
   `python3 showcase/slop_review.py NN` until both print PASS. Keep `caps/NN/show/s<k>_check.jpg`.

## Limits
- Write only inside `caps/NN/` and `_batch/work/_remake/agents/NN/`. Do not edit kit.js, pro.js, render.mjs, build_style.py,
  styles.py, qc*.py, scenes.py, beats.py, takes.json or any other reel. A helper the kit lacks goes in your reel's common.js.
- Do not run render_all.sh, render_styled.sh, ingest or the editor server. One render at a time (render_locked.sh).
- UK spelling, no em or en dashes in any on-screen text.

## Report back (under 200 words)
Per scene: file, seconds, what it shows word by word, its level and evidence file, sound cues, the gate results, anything frosted
or not shown and why.
