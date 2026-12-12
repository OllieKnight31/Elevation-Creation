"""thumbs/device_scenes.py: one entry per reel for the DEVICE cover (thumbs/device.py), written after reading the reel's transcript
and its showcases. Fields:
  head    two lines, line two in <b>..</b> (hot orange), 2 to 5 words, uppercase is automatic
  device  "laptop" (default) or "phone"
  screen  a function returning the screen's HTML: the reel's one real result rebuilt BIG (the winning row glowing, a giant number),
          never a box of small text. Leave it out to use the hook showcase's real frame.
  badge   {"big": real number, "sub": what it is, "logo": optional logo name, "side": "right"/"left", "top": y}
  me      (width, left, bottom) of his cut-out; size  headline px; top, width  the laptop's top and width
Reference: thumbs/reference/device-66.png (Ollie's pick, 2026-11-26). Real numbers and real logos only.
Reel "01" is a worked example for an invented take: one drawn screen (ranked_list) and the real_shot helper for a real capture."""
import json  # noqa: F401
import re  # noqa: F401
from pathlib import Path  # noqa: F401
from device import icon, bar, DOTS, ORANGE, DARK, CREAM, HOT, RED, GREEN  # noqa: F401


def ranked_list():
    """Worked example of a screen function (reel "01"): the reel's one real result rebuilt BIG, three rows, the winning row glowing.
    Use the real figures from the reel. Return the HTML that sits inside the laptop or phone screen (the bar first, then the body)."""
    rows = [("Newsletters", "1,204", "cleared"), ("Receipts", "312", "filed"), ("Real people", "18", "kept")]   # name, count, what happened
    trs = ""
    for name, count, what in rows:
        win = name == "Newsletters"           # the row the headline is about: glow, scale up, bigger figure
        st = (f"background:#fff;box-shadow:0 0 0 6px {HOT},0 0 60px 10px rgba(255,138,61,.75);transform:scale(1.06);position:relative;z-index:2"
              if win else "background:#fff;opacity:.8")
        trs += f"""<div style="display:grid;grid-template-columns:1.4fr 1fr 1fr;align-items:center;padding:16px 26px;border-radius:18px;margin-top:14px;{st}">
          <div style="font:800 34px 'DM Sans';color:{DARK}">{name}</div>
          <div class="h" style="font-size:{64 if win else 44}px;color:{ORANGE if win else '#7d7168'}">{count}</div>
          <div style="font:700 28px 'DM Sans';color:{GREEN if win else '#6d655c'}">{what}</div></div>"""
    return f"""<div class="bar">{DOTS}<span style="margin-left:14px">Inbox</span></div>
    <div style="padding:20px 30px 26px">
      <div style="font:800 38px 'DM Sans';color:{DARK}">Sorted by sender</div>{trs}</div>"""


def real_shot(n, file, bar_label, title):
    """A real capture from caps/NN/real/ on the laptop screen (2026-12-04: covers show the real thing, not a rebuild)."""
    from pathlib import Path
    img = (Path(__file__).resolve().parent.parent / f"caps/{n}/real/{file}").as_uri()
    return lambda: f"""<div class="bar">{DOTS}<span style="margin-left:14px">{bar_label}</span></div>
    <div style="padding:36px 34px;background:#fff">
      <div style="font:800 44px 'DM Sans';color:{DARK};margin-bottom:24px">{title}</div>
      <img src="{img}" style="width:100%;outline:5px solid #c4561c;outline-offset:8px;border-radius:4px"></div>"""


DEVICE = {
    # Worked example for the invented reel "01" (replace it with your own). A reel with no entry still gets a device cover:
    # its hook showcase frame goes on the screen and the headline comes from thumbs/scenes.py.
    "01": {"head": "My inbox<br><b>sorts itself</b>",          # two lines, the second in <b> (hot orange)
           "device": "laptop",                                 # or "phone"
           "screen": ranked_list,                              # a function returning the screen HTML (drawn above), or
                                                               # real_shot("01", "cover.png", "Inbox", "Sorted by sender") for caps/01/real/cover.png
           "badge": {"big": "1,204", "sub": "emails cleared", "side": "right"}},   # a real number; "logo": a name from showcase/logos is optional
}

# 2026-12-08 variants (variant.py): REEL_VARIANT=NN:i writes the cover copy; the screen is the variant's hook showcase frame
try:
    import sys as _sys
    _sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
    from variant import current as _vcur
    _vn, _vs = _vcur()
    if _vn:
        from device import fit_size as _fit
        DEVICE[_vn] = {"head": _vs["head"], **({"badge": _vs["badge"]} if _vs.get("badge") else {}),
                       # phone takes are close ups: a smaller cut-out lower right, the laptop lower, the headline kept to two lines
                       "me": tuple(_vs.get("me", (720, 360, -60))), "top": _vs.get("top", 560),
                       "size": _vs.get("size", int(_fit(_vs["head"], 118) * 0.92))}
        if _vs.get("screen_img"):     # a real still of the thing itself, full screen (a showcase frame can land mid transition)
            _img = (Path(__file__).resolve().parents[1] / "caps" / _vn / "real" / _vs["screen_img"]).as_uri()
            DEVICE[_vn]["screen"] = (lambda _u=_img, _b=_vs.get("screen_bar", "Live demo"): f'<div class="bar">{DOTS}<span style="margin-left:14px">{_b}</span></div>'
                                     f'<img src="{_u}" style="display:block;width:100%;height:100%;object-fit:cover;object-position:center">')
except Exception as _e:   # noqa: BLE001
    raise SystemExit(f"variant: {_e}")
