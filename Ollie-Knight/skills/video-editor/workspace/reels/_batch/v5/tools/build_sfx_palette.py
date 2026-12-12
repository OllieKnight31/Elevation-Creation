#!/usr/bin/env python3
"""Sound palette for any reel (generalised from reels/95/build_sfx_palette.py, 2026-12-09). Copies CC0 / owned sounds from the ai-video-editor library into public/shared/sfx/
as 48 kHz stereo wav, loudness matched: each file is gained so its loudest 150 ms (catalogue lufsPeak150ms) sits at -20 LUFS,
capped so the sample peak stays at or under -1 dBFS. Never overwrites a file that exists. Writes reels/NN/sfx_palette.json
(name -> id, syncAt, durationSec, P150 after gain, licence, source) which tools/apply_sfx.py NN reads.
The palette is BASE (reel 95's 43 sounds) plus THEMES[NN] when the reel has a theme set.
Usage: python3 tools/build_sfx_palette.py NN
"""
import json, math, os, subprocess, sys
from pathlib import Path
import numpy as np

V = Path(__file__).resolve().parents[1]
# the editor app's sound library (not in this repo: see README "what is not inside"); override: VEDIT_LIBRARY
LIB = Path(os.environ.get("VEDIT_LIBRARY") or Path(os.environ.get("VEDIT_ROOT") or V.parents[2]) / "ai-video-editor/app/library")
if not (LIB / "sfx").is_dir(): sys.exit(f"build_sfx_palette.py: the sound library is missing ({LIB}/sfx). It ships separately from the editor app; the sounds already in public/shared/sfx work without it.")
OUT = V / "public/shared/sfx"
REF = -20.0

# name: (library id, trim seconds or None)
BASE = {
    # typing
    "key-press-a": ("px-key-press-1", None), "key-press-b": ("px-key-press-2", None),
    "key-letter-firm": ("wz-keyboard-letter-firm", None), "key-return-medium": ("wz-keyboard-return-medium", None),
    # clicks / ui
    "ui-click-kenney": ("kn-ui-click-2", None), "mouse-click-kenney": ("kn-ui-mouseclick-1", None),
    # transition families
    "swish-slide-light": ("px-swish-light", None), "whoosh-slide-soft": ("wz-whoosh-fast-soft", None),          # slide
    "whoosh-push-soft": ("wz-whoosh-medium-soft", None), "whoosh-push-fast": ("px-whoosh-fast", None),          # push
    "swipe-wipe-firm": ("wz-swipe-medium-firm", None), "swipe-wipe-fast": ("wz-swipe-fast-soft", None),         # wipe
    "zip-lift-soft": ("wz-zip-in-soft", None), "revwhoosh-lift": ("wz-reverse-whoosh-short-soft", None),      # lift
    "zip-iris-out": ("wz-zip-out-soft", None), "flip-iris-slow": ("wz-appear-flip-slow", None),               # iris
    # camera moves, fly-ins, face swaps
    "whoosh-cam-medium": ("wz-whoosh-medium-medium", None), "swipe-cam-slow": ("wz-swipe-slow-soft", None),
    "zip-enter-medium": ("wz-zip-in-medium", None), "whoosh-face-deep": ("px-whoosh-medium-deep", None),
    # chips and pops
    "pop-chip-in": ("wz-pop-medium-in", None), "pop-chip-bubble": ("wz-pop-small-bubble", None),
    "pluck-chip": ("kn-interface-pluck-1", None), "drop-chip": ("kn-interface-drop-1", None),
    # pen lines and rings
    "pen-highlighter": ("wz-writing-highlighter", None), "pen-tick-marker": ("wz-writing-marker-tick", None),
    "pen-tick-fine": ("wz-writing-pen-tick", None), "chalk-tick": ("wz-writing-chalk-tick", None),
    "marker-ring-draw": ("wz-writing-marker-draw", 0.65),
    # numbers
    "count-up-short": ("wz-data-countup-short", None), "count-tick": ("wz-data-tick", None),
    # ticks
    "tick-kenney": ("kn-interface-tick-2", None), "tick-wood": ("px-tick-wood", None),
    # reveals
    "shimmer-sparkle-short": ("wz-shimmer-short-sparkle", None), "shimmer-bright-short": ("wz-shimmer-short-bright", None),
    "revwhoosh-reveal": ("wz-reverse-whoosh-medium-soft", None),
    # cards
    "paper-slide-a": ("oga-paper-2", None), "paper-slide-b": ("oga-paper-4", None),
    # payoff
    "impact-light": ("wz-impact-light-firm", None), "impact-soft": ("wz-impact-medium-soft", None),
    "impact-heavy-soft": ("wz-impact-heavy-soft", None), "impact-deep-soft": ("px-deep-impact-soft", 0.7),
    "success-soft": ("wz-notification-success-soft", None),
}

THEMES = {
    "94": {   # smart TV: remote clicks, power on, channel static, toggles, chimes, loading ticks, rewind for undo
        "remote-click-a": ("wz-click-rocker-medium", None), "remote-click-b": ("wz-click-latch-medium", None),
        "remote-select": ("kn-interface-select-4", None),
        "tv-power-on": ("wz-digital-power-up", 0.8), "tv-power-blip": ("kn-digital-power-up-3", None),
        "channel-static-short": ("px-static-short", None), "channel-static-burst": ("px-static-burst", None),
        "toggle-on": ("wz-click-toggle-on-medium", None), "toggle-off": ("wz-click-toggle-off-medium", None),
        "toggle-slide-on": ("ux-minimal-toggle-on", None), "toggle-slide-off": ("ux-minimal-toggle-off", None),
        "chime-stars": ("wz-notification-success-chime", None), "notify-in": ("wz-notification-message-in-clear", None),
        "ping-found": ("wz-notification-attention-clear", None),
        "loading-soft": ("ux-minimal-loading", None), "blip-tick": ("wz-digital-blip-subtle", None),
        "rewind-undo": ("px-tape-rewind", None),
        # a quick-onset sound for push, lift and iris, so a transition on a section's first frame keeps its own family
        "whoosh-push-airy": ("px-whoosh-fast-airy", None), "swish-lift-medium": ("wz-swish-medium", None),
        "zip-iris-medium": ("wz-zip-out-medium", None),
    },
    "92": {   # security scan (Claude-Red): scanner sweeps, lock clicks, alert pings, radar blips, a stamp, a soft alarm, denied
        "scan-sweep": ("ux-soft-scanning", 0.9), "scan-digital": ("wz-digital-scan-subtle", None), "radar-sweep": ("kn-digital-phaser-up-2", None),
        "lock-click-a": ("wz-mechanical-lock-light", None), "lock-click-b": ("ux-minimal-lock", None),
        "latch-secure": ("kn-rpg-metal-latch-1", None), "lock-heavy": ("wz-mechanical-lock-heavy", None),
        "unlock-key": ("oga-key-open-1", None), "unlock-soft": ("ux-soft-unlock", None),
        "alert-ping": ("wz-notification-alert-soft", None), "alert-clear": ("wz-notification-alert-clear", None),
        "radar-blip": ("wz-digital-blip-clear", None), "radar-bong": ("kn-interface-bong-1", None),
        "stamp-thump": ("oga-wooden-2", None),
        "alarm-soft": ("ux-soft-warning", None), "alarm-minimal": ("ux-minimal-warning", None),
        "denied-soft": ("ux-soft-blocked", None), "denied-digital": ("wz-digital-denied", None), "breach-glitch": ("wz-digital-breach", 0.7),
        # reel 94's quick-onset transition sounds (files exist), so a join on a section's first frame keeps its family
        "whoosh-push-airy": ("px-whoosh-fast-airy", None), "swish-lift-medium": ("wz-swish-medium", None),
        "zip-iris-medium": ("wz-zip-out-medium", None),
    },
}


def decode(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", "48000", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


def main():
    nn = sys.argv[1].zfill(2) if len(sys.argv) > 1 else sys.exit(__doc__)
    PALETTE = {**BASE, **THEMES.get(nn, {})}
    cat = {i["id"]: i for i in json.load(open(LIB / "catalog/sfx.json"))["items"]}
    out = {}
    for name, (iid, trim) in PALETTE.items():
        it = cat[iid]
        assert it["license"] in ("CC0-1.0", "owned"), (iid, it["license"])
        src = LIB / it["path"]
        dst = OUT / f"{name}.wav"
        P = it["lufsPeak150ms"]
        x = decode(src)
        if trim: x = x[: int(trim * 48000)]
        peak = 20 * math.log10(float(np.abs(x).max()) + 1e-9)
        gain = min(REF - P, -1.0 - peak)
        if dst.exists():
            print(f"exists, kept: {dst.name}")
        else:
            af = [f"volume={gain:.2f}dB"]
            if trim: af = [f"atrim=0:{trim}", f"afade=t=out:st={trim - 0.2:.2f}:d=0.2"] + af
            subprocess.run(["ffmpeg", "-v", "error", "-n", "-i", str(src), "-af", ",".join(af), "-ar", "48000", "-ac", "2",
                            "-c:a", "pcm_s16le", str(dst)], check=True)
        dur = trim or it["durationSec"]
        out[name] = {"id": iid, "syncAt": round(min(it.get("syncAt") or 0, dur), 3), "durationSec": round(dur, 3),
                     "p150": round(P + gain, 2), "gainDb": round(gain, 2), "category": it["category"], "license": it["license"],
                     "source": it.get("source"), "sourceUrl": it.get("sourceUrl")}
    (V / f"reels/{nn}/sfx_palette.json").write_text(json.dumps(out, indent=1))
    print(f"{len(out)} sounds -> public/shared/sfx, palette at reels/{nn}/sfx_palette.json")


if __name__ == "__main__":
    main()
