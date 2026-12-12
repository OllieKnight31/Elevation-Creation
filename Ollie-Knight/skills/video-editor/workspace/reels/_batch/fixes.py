"""Per reel caption fixes (token or token@occurrence -> shown text, None hides) and tuning.

CAPTION_FIX  {reel: {token: shown text}} for the plain path (build.py). style_copy.FIXES wins on the styled path.
TUNE         {reel: {setting: value}}. Every setting is optional. All times are take seconds (after the speed-up) unless said.
  cut         [(from, to)]   repeats and false starts found by ear, taken out like a hand cut
  keep        [(from, to)]   undo a cut the retake catcher (retake.py) proposed
  retake      False          switch the retake catcher off for this reel
  no_inbeat   [beat, ...]    beats checked by ear: skip the in-beat repeat check there
  edge        [(old, new)]   any piece edge within 0.015 s of old moves to new
  trim        [(from, to)]   take exactly this out, keeping any remainder of 0.02 s or more
  pause       seconds        air kept between lines (default 0.14; a how-to reel may breathe a little more)
  noise       dB             silence threshold for the cut (default -28)
  hook_scene  scene number   1 based: the hook card plays this showcase scene (the payoff)
  head_crop, head_row        static head crop overrides (modes/longform.py and adopt.py work them out)
  geo         {kind: {key: value}}   layout overrides per scene kind (styles.py), e.g. face lower and words on the wall above
  anims, camera, punch, broll, smart_pill   False switches that layer off;  music  True switches the bed on
  transitions "default" or a name from anims/transitions/_rotation.py
Reel "01" below is a worked example (the invented take in takes.json): replace it with your own.
merge_plan.py appends hook_scene lines at the end of this file."""
CAPTION_FIX = {
 "01": {"in box": "inbox", "um": None, "sorted@2": "sorted out"},   # example: a misheard word, a hidden filler, the second "sorted" reworded
}
TUNE = {
 "01": {"cut": [(18.40, 19.05)],     # example: false start "It reads," said again straight after
        "hook_scene": 3},            # example: the hook card plays scene 3, the finished result
}
# example of a layout override: in the closing shot the hands sit under the face, so the lockup goes on the wall above the head
TUNE.setdefault("01", {})["geo"] = {"cta": {"hair": 640, "matte": True, "above": True, "block_try": list(range(1300, 229, -10))},
                                    "caption": {"hair": 760, "matte": True, "cap_try": list(range(300, 561, 20))}}

# 2026-11-24, Ollie: no half words anywhere. work/_remake/halfword.py NN --fix finds half words and stray sounds left between kept
# words and writes them to work/<NN>/autocuts.json; every one is cut here like a hand cut.
import json as _json, pathlib as _pl
for _p in sorted((_pl.Path(__file__).resolve().parent / "work").glob("*/autocuts.json")):
    for _c in _json.loads(_p.read_text()):
        TUNE.setdefault(_p.parent.name, {}).setdefault("cut", []).append((float(_c[0]), float(_c[1])))

# 2026-12-04, Ollie: "not use ai slop animations and only use high quality real life examples... nothing else will do".
# The generated motion graphics (planner overlays: kinetic text, counters, charts, cards, toasts, camera accents) are OFF for
# every reel edited to the current standard. Only real captures move on screen; transitions stay calm.
# See showcase/EDITING-STANDARD.md section 5. Add each new reel number here (or set TUNE[NN]["anims"] = True to use the planner).
for _n in ("01",):
    TUNE.setdefault(_n, {})["anims"] = False

# 2026-12-08 variants (variant.py): REEL_VARIANT=NN:i sets the hook showcase
try:
    from variant import current as _vcur
    _vn, _vs = _vcur()
    if _vn:
        TUNE.setdefault(_vn, {})["hook_scene"] = int(_vs["hook_scene"])
except Exception as _e:   # noqa: BLE001
    raise SystemExit(f"variant: {_e}")
