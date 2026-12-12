# Reel 94 V5 assets (public/reels/94/assets/)

> Provenance record of an example reel, kept so every asset and sound has a traceable source. The captures, footage, backups and
> one off helper scripts it names (`caps/NN/`, `public/reels/NN/`, `*.bak-*`, `reels/NN/final1210/`, `capture_*/`) are the owner's working
> files and are not part of this kit.

Every image is a copy, crop or downscale of a real capture in `caps/94/real/` (originals untouched). No new outside assets.

| asset | from | what it shows |
|---|---|---|
| xpost.png | caps/94/real/xpost_n.png (copy) | real X post by @gathint, logged out Chrome 2026-12-03, avatars blurred; text, before/after photo, '8.8m Views' |
| stock-home.jpg | caps/94/real/stock-home.jpg (copy) | repo photo docs/stock-home.jpg: stock Google TV home on his parents' TV ('Sponsored' banner, app row) |
| new-home.jpg | caps/94/real/new-home.jpg (scaled to 1600 wide) | repo photo docs/new-home.jpg: the new Apple TV style launcher on the same TV |
| gh_head.png | caps/94/real/gh_head.png (scaled to 1600 wide) | github.com/Gathin23/cleanyourtv header: name, Star 62.7k |
| gh_about.png | caps/94/real/gh_about.png (scaled to 1600 wide) | the same repo page with its About text |
| site_stats.png, site_prompt.png, site_hero.png | caps/94/real (copies) | cleanyour.tv: live stats (62,600+ stars, 529 TV models tested, from 145 brands), set up steps 01 to 03 + 'Copy the prompt', hero ('For Android TV and Google TV', 'No root. Nothing uninstalled. One command undoes it.', brand buttons) |
| slider/s013.jpg, s022 to s052.jpg, s056.jpg | caps/94/real/seq_slider/f0NN.jpg (cropped to the slider, 1000 wide) | real cleanyour.tv before/after slider dragged with a real mouse in Chrome |
| themes/*.jpg | caps/94/real/themes/*.jpg (scaled to 960 wide) | real theme screenshots from github.com/Gathin23/cleanyourtv/tree/main/themes |

Logos: `shared/logos/` claude.icon.svg, github.icon.svg, netflix.svg, instagram.icon.svg (existing showcase/logos set).
Sounds: see "Sound pass (2026-12-09)" below (bed now off).

Numbers on screen and where they come from: 8.8M views (xpost.png, logged out capture), 25 (post text 'removed 25 Xiaomi packages'),
62.7k / 62,600+ / '62,000+' (gh_head.png Star 62.7k, site_stats.png 62,600+; he says 'over 62,000'), 529 and 145 (site_stats.png; whisper heard '129', the site and his line say 529).

## Added 2026-12-06 for options v4 and v5 (build45.py)

| asset | from | what it shows |
|---|---|---|
| site_steps.png | caps/94/real/site_steps.png (copy) | cleanyour.tv 'Three steps' set up block: 01 On the TV, 02 On your computer ('Paste the prompt into your coding assistant. It finds the TV on your Wi-Fi.'), 03 Follow along |
| stock-vs-new.jpg | caps/94/real/stock-vs-new.jpg (scaled to 1200 wide) | repo photo pair: his parents' TV on the wall, stock home (top) and new launcher (bottom) |
| gh_themes_list.png | caps/94/real/gh_themes.png (cropped to the folder list, x 680 to 2024, y 0 to 1500, scaled to 1000 wide) | github.com/Gathin23/cleanyourtv/tree/main/themes folder names (retro, ruska, scenes ...) |

Crops cut at render time (custom/94/tiles.tsx, no new files): app tiles, the sponsored banner and suggestion chips from stock-home.jpg
(only things absent from the new home: tv app, Play Store, Z5, aha, banner, three chips), and clock plus Netflix, Prime Video, YouTube, JioHotstar tiles from new-home.jpg.
Other real lines used by v4/v5 come from the existing xpost.png (the post's 'sponsored ad ... Netflix' line, his reply 'Prompt, launcher source ... all here',
'works on any Android TV / Google TV', 'everything is reversible', the repo link card), gh_about.png (About text, Public badge, '62.7k stars'),
site_hero.png ('Does it work on my TV?' checker) and site_stats.png (logo, 'TV models tested / from 145 brands').
Logos: shared/logos google.icon.svg added to the set used. New custom beats: custom/94/tiles.tsx, loupe.tsx, flip.tsx (kit tokens only).
Held off every v4/v5 graphic (2026-12-06): the 8.8M view count and the TV model count. Corrected 2026-12-10: he says 529 (words.json, 38.40 s), matching site_stats.png (529 from 145 brands, 2026-12-03); '129' was an early mishearing. The 8.8m count is on the logged out xpost capture.

## Idea explainers added 2026-12-09 (animation stage)
No new outside assets. 17 flat idea explainers in `custom/94/x_*.tsx` (helpers in `custom/94/xkit.ts`), kit tokens only, every spec item
marked `"explainer": true`, at most half of its section. Real things inside them are crops of captures already listed above:
stock-home.jpg (his parents' TV, the Sponsored banner, the Netflix tile, the tv app / Play Store / Z5 / aha tiles and two suggestion chips
as "bloat"), new-home.jpg, stock-vs-new.jpg, themes/retro, glass, aurora.jpg; logos claude.icon.svg. Numbers shown: 25 (post), 529 and 145
(site_stats.png), 62,000+ (he says "over 62,000"; gh_head shows 62.7k). Device dots, switches, tiles, dials, bars, the model sticker
(number left blank), envelope and stars are plain drawn shapes, not real or fake product screens.
Placement and edits: `reels/94/apply_anim.py` (reads `sections.bak-anim1209`), checks: `reels/94/check_anim.py`.

## Sound pass (2026-12-09)

Sound effects replace the old autoSfx cues; music bed off in all 65 specs. Palette: reel 95's 43 sounds plus the 20 below, copied from the
ai-video-editor library (`app/library/catalog/sfx.json`) into `public/shared/sfx/` as 48 kHz stereo wav, loudness matched to -20 LUFS at their
loudest 150 ms (peak capped at -1 dBFS). Licences: CC0-1.0 or owned only. No existing file was overwritten.
Built by `tools/build_sfx_palette.py 94` (writes `reels/94/sfx_palette.json`); scored by `tools/apply_sfx.py 94` (reads `sections.bak-sfx1209`,
log in `reels/94/sfx_log.json`). The tools are reel 95's scripts generalised; `tools/apply_sfx.py 95 --dry` gives the same cues as `reels/95/apply_sfx.py`.

| file | library id | licence | source | syncAt s |
|---|---|---|---|---|
| remote-click-a.wav | wz-click-rocker-medium | CC0-1.0 | Wyzowl SFX Kit | 0.021 |
| remote-click-b.wav | wz-click-latch-medium | CC0-1.0 | Wyzowl SFX Kit | 0.021 |
| remote-select.wav | kn-interface-select-4 | CC0-1.0 | Kenney interface-sounds | 0 |
| tv-power-on.wav | wz-digital-power-up | CC0-1.0 | Wyzowl SFX Kit | 0 |
| tv-power-blip.wav | kn-digital-power-up-3 | CC0-1.0 | Kenney digital-audio | 0.016 |
| channel-static-short.wav | px-static-short | owned | procedural (vedit.providers.sfx) | 0 |
| channel-static-burst.wav | px-static-burst | owned | procedural (vedit.providers.sfx) | 0 |
| toggle-on.wav | wz-click-toggle-on-medium | CC0-1.0 | Wyzowl SFX Kit | 0.025 |
| toggle-off.wav | wz-click-toggle-off-medium | CC0-1.0 | Wyzowl SFX Kit | 0.035 |
| toggle-slide-on.wav | ux-minimal-toggle-on | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.002 |
| toggle-slide-off.wav | ux-minimal-toggle-off | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.002 |
| chime-stars.wav | wz-notification-success-chime | CC0-1.0 | Wyzowl SFX Kit | 0 |
| notify-in.wav | wz-notification-message-in-clear | CC0-1.0 | Wyzowl SFX Kit | 0.041 |
| ping-found.wav | wz-notification-attention-clear | CC0-1.0 | Wyzowl SFX Kit | 0 |
| loading-soft.wav | ux-minimal-loading | CC0-1.0 | uisfx (romainsimon/uisfx) | 0.047 |
| blip-tick.wav | wz-digital-blip-subtle | CC0-1.0 | Wyzowl SFX Kit | 0.011 |
| rewind-undo.wav | px-tape-rewind | owned | procedural (vedit.providers.sfx) | 0.7 |
| whoosh-push-airy.wav | px-whoosh-fast-airy | owned | procedural (vedit.providers.sfx) | 0.109 |
| swish-lift-medium.wav | wz-swish-medium | CC0-1.0 | Wyzowl SFX Kit | 0.076 |
| zip-iris-medium.wav | wz-zip-out-medium | CC0-1.0 | Wyzowl SFX Kit | 0.023 |

## Final pass 2026-12-10 (build_final.py, real recorded runs)

Real headless Chromium runs on public pages, logged out, no personal data, recorded by `reels/94/capture_rb/record94.py`
(visible cursor + orange click ripple, as reels/95/capture_pw2/record.py). Frames stay in `caps/94/real/<run>/raw` (+ log.json);
`public/reels/94/assets/rec/<run>` are symlinks to them (nothing copied). Each spec maps output seconds to recording seconds.

| run | page | used for |
|---|---|---|
| check | cleanyour.tv | s2_typed: the model number MiTV-MOOQ0 typed into 'Does it work on my TV?', the live match drops down, Check clicked (the results page with '1 of 542' is never held); s7 hop to the typed box. MiTV-MOOQ0 is a real model from the site's list picked as an example, not claimed to be his parents' TV. |
| slider | cleanyour.tv | s1 hook in all versions, s2_typed 'his parents' TV' (the site's own caption says 'My parents' TV'), s4 v1/v3/v5, s6 none, s8_apple v3, s10 v1/v3/v5, s11 v2 |
| list | cleanyour.tv/tvs | s9: the full model list scrolling (brands A to H), held still on the OS column for 'mostly Android and Google TV' with the OS labels underlined on their words; the chips and the live '542' counters are never framed |
| setup | cleanyour.tv/#setup | s7 and s11: steps 01 to 03, 'Copy the prompt' clicked, the button turns 'Copied'. The 'Your assistant, live' terminal panel is never framed (rule 9). |
| github | cleanyour.tv then github.com/Gathin23/cleanyourtv | s5: 'GitHub 64k' clicked, the repo opens, Code menu opened on Download ZIP (clone URL row kept out of frame); s6: the repo name only (under 1.5 s) |
| wall | cleanyour.tv | recorded, not used (a grid of small photos with other people's handles) |

Star count: he says 'over 62,000'. On screen the number is a dated capture, never the live 64.1k: v1/v2/v4 the real GitHub Star
button in gh_head.png (62.7k, 2026-12-03, ringed on 'stars'; v2 Clawd sits on it), v3/v5 the site's 'Live from GitHub' counter in
site_stats.png (62,600+ GitHub stars, 2026-12-03). The 529 and 145 count-ups in s9 are his spoken figures, from site_stats.png
(529 TV models tested from 145 brands). Live drift on 2026-12-10: 542 models, 148 brands, 64.1k stars.

Other real images: stock-home.jpg and new-home.jpg (the site's slider photos), stock-vs-new.jpg (the same pair stacked, s8_apple v4
pans from old to new), themes/*.jpg (s8_design, the request typed in the explainer bubble names the theme shown next), xpost.png
(s2_views in all versions, each with its own camera path to the 8.8m view count).

New flat explainers (ideas only, drawn by us, no app or terminal mock): custom/94/x_wifilist.tsx (plain WI-FI DEVICES list; the TV
row reads XIAOMI TV because the post says it removed 25 Xiaomi packages; its thumb is a crop of stock-home.jpg), x_appsoff.tsx (the
real stock home photo with the bloat switched off / back on and a count), x_tell.tsx (a plain speech bubble that types the design
request), x_dm.tsx (comment CLEAN, DM envelope; `scale` added 2026-12-10). Hosts: custom/94/win.tsx and cam.tsx (copies of
custom/95, plus raw-frame playback). Clawd: custom/_shared/clawd.tsx and clawd_entrance.tsx with the clawd-*.wav sounds listed in
custom/_shared/CLAWD.md. Entrances: v1 car, v2 plane with a CLEAN banner, v3 rocket, v4 skate, v5 lean on the HACK word.
