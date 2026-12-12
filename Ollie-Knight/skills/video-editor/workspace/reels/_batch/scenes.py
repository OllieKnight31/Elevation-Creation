"""Scenes per reel: (kit beats merged into the scene, kind, text, capture brief).
kind head: text = (line1, line2) wall headline per beat, <em> marks the italic key word. kind split: text = seam word per beat (capitals).
No numerals or number words in any text.

One entry per reel, keyed by the reel number in takes.json; the beat numbers are the ones in beats.py. The capture brief (split scenes
only, None for head scenes) tells whoever builds the showcase what real thing to show on which words: see showcase/REAL-FIRST.md and
showcase/NEW-REEL-BRIEF.md. The last scene is the call to action: its headline starts "Comment" and its <em> word is the keyword.
Reel "01" is a worked example for an invented take: replace it with your own. Keep the shape (entry starts with one space, scenes
indented under it): adopt.py drafts entries in this shape and merge_plan.py and showcase/apply_proposal.py rewrite them in place."""
H, S = "head", "split"
SCENES = {
 "01": [([1, 2], H, [("My inbox was", "a <em>mess</em>"), ("Years of", "<em>unread</em> mail")], None),   # hook: one headline per beat, face on screen
        ([3, 4], S, ["ONE COMMAND", "SORTED BY SENDER"], "The real tool running on a real inbox (captured from the example/demo-repo README and a live run, names blurred): on 'one command' the command is typed and sent in the real window; on 'sorted by sender' the real result list scrolls with the top sender marked. Real captures only, no rebuilt mock-up, no terminal text."),
        ([5, 6], H, [("It reads", "<em>every</em> one"), ("Then it", "<em>clears</em> them")], None),
        ([7], S, ["THE RESULT"], "The real inbox after the run (example.com mail, names blurred): the unread count held on screen for at least a second and a half as he says the result."),
        ([8], H, [("Comment", "<em>DEMO</em>")], None)],                                                     # call to action: the keyword from takes.json
}

# 2026-12-08 variants (variant.py): REEL_VARIANT=NN:i swaps the hook headline
try:
    from variant import current as _vcur
    _vn, _vs = _vcur()
    if _vn and _vn in SCENES:
        _h = SCENES[_vn][0]
        SCENES[_vn][0] = (_h[0], _h[1], [tuple(_vs["hook"])], _h[3])
except Exception as _e:   # noqa: BLE001
    raise SystemExit(f"variant: {_e}")
