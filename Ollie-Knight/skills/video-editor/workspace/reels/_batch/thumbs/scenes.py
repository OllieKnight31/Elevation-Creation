"""One entry per reel: the title card for the top half of its cover. Written after reading the reel's transcript.
Each reel has a list of options (a, b, ...); thumb.py draws them all and --use picks one. The first is the one in use.
layout slam: kicker, the mascot peeking over a tilted label, one huge word.  layout show: kicker, headline, a real frame of the reel's
own demo on a tilted card with the mascot standing on it and a label.  style: paper or night, alternating down the grid.
demo: (capture file, second or share of its length, crop w:h:x:y of the 1440 x 1280 capture).
Six words at most across kicker, label and big. Capitals. No numbers, no long dashes. claude: True adds the official Spark tile.
Reel "01" is a worked example for an invented take; work/_remake/merge_plan.py adds an entry to BRAND_SCENES for each new reel."""
TOP = "1440:800:0:20"

SCENES = {
    # the older paper/night family (THUMB_LAYOUT=legacy). Example for the invented reel "01": the tool clears an inbox with one command
    "01": [{"claude": True, "layout": "slam", "style": "paper", "kicker": "ONE COMMAND", "label": "CLEARS", "big": "MY INBOX"},   # slam: kicker, tilted label, one huge word
           {"claude": True, "layout": "show", "style": "night", "kicker": "INBOX", "big": "SORTED FOR ME", "label": "DONE", "demo": ("s4.mp4", 0.85, TOP)}],   # show: a frame of the reel's own demo (caps/01/s4.mp4 at 85% of its length)
}

# ---- the brand family (default since 2026-11-18): covers drawn in the reel's own look (thumbs/brand.py). One list per reel, the first
# option is the one in use. brand: title (l1, l2 on the brand box, small demo card), demo (head with one *key* word, big demo card, label tag),
# quote (quote with one *key* word, no card). Six words at most per cover, no numbers, no long dashes, sentence case.
# crop_title: the crop for the small square-ish card on the title layout (the full capture reads better small).
FULL = "1440:1280:0:0"
BRAND_SCENES = {
    # example for the invented reel "01" (replace it with your own). First option is the one in use; thumb.py --use picks another.
    "01": [{"brand": "title", "l1": "I stopped sorting", "l2": "my own inbox", "demo": ("s4.mp4", 0.85, TOP), "crop_title": FULL},   # title: two lines on the brand box, small demo card
           {"brand": "demo", "head": "My inbox, *sorted*", "label": "One command", "demo": ("s4.mp4", 0.85, TOP)},                    # demo: head with one *key* word, big demo card, label tag
           {"brand": "quote", "quote": "My inbox sorts *itself*"}],                                                                   # quote: one line with one *key* word, no card
}


def brand_fallback(old):
    """A reel with no BRAND_SCENES entry yet: reuse the copy of its first older option, in sentence case, on the title layout
    (with its demo when one exists), so every reel still gets a cover in its own look. Write a proper entry when you can."""
    if not old:
        return None
    import re as _re
    first = old[0]
    clean = lambda t: _re.sub(r"<[^>]+>", "", str(t or "")).strip()   # noqa: E731
    if "l1" in first:
        l1, l2 = clean(first["l1"]), clean(first["l2"])
    else:
        l1, l2 = clean(first.get("kicker")), (clean(first.get("label")) + " " + clean(first.get("big"))).strip()
    cap = lambda t: t[:1].upper() + t[1:].lower() if t.isupper() else t   # noqa: E731
    demo = next((o["demo"] for o in old if o.get("demo")), None)
    sc = {"brand": "title" if demo else "quote", "l1": cap(l1), "l2": l2.lower() if l2.isupper() else l2}
    if demo:
        sc.update(demo=demo, crop_title=FULL)
    else:
        sc["quote"] = f"{cap(l1)} *{sc.pop('l2')}*"
        sc.pop("l1")
    return [sc]
