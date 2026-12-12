"""Per reel copy for the styled path (build_style.py). Everything here is optional: a reel with no entry still builds.

POPS   number pops. {reel: {scene number: (number, unit, small label)}}. Only where the script really says the number:
       qc_style.py fails the reel if that number is not spoken inside that scene. Demo scenes only. UK spelling, no long dashes.
KEYS   extra caption key words (italic serif in the key word colour). The italic word of each scenes.py headline and the
       label words are key words already; add the word that matters in the other sentences here. Lower case.
FIXES  caption fixes for the styled path only: {reel: {token or token@occurrence: shown text, None hides, "=" shows the word as said}}.
       They win over fixes.py. Needed where fixes.py reworded a sentence to dodge a number (numbers are allowed here).

Reel "01" is a worked example (the invented take in takes.json): replace it with your own. Keep one reel per line, four spaces in:
work/_remake/merge_plan.py and showcase/apply_proposal.py find and rewrite entries by that shape.
"""
POPS = {
    "01": {3: (1, "command", "every morning")},   # scene 3 says "I type one command every morning": the 1 pops with its unit and label
}
KEYS = {
    "01": ["inbox", "unread", "command", "sorted", "morning", "minutes", "free", "tonight"],   # one word per sentence, lower case
}
FIXES = {
    # the recogniser's spelling on the left, what the caption shows on the right. word@2 = the second time the word is said.
    "01": {"north studio": "North Studio", "in box": "inbox", "um": None, "sorted@2": "sorted out", "few": "="},
}
