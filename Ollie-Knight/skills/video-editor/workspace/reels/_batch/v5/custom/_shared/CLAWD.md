# Clawd: the pixel Claude character (V5 kit)

Paths in this document are relative to the kit folder `ROOT/reels/_batch/v5` (ROOT is the folder that holds `reels/`).

Files: `custom/_shared/clawd.tsx` (sprite, tracks, moods, emotes, acting) and `custom/_shared/clawd_entrance.tsx`
(opening entrances). Every addition is optional:
a track without the new fields renders pixel for pixel as before (checked on reel 95 s02, s04, s06, s09, s11 stills).

This doc supersedes the "no mascot" line in rule 11 of `V5-STANDARD.md`: Ollie brought Clawd back on 2026-12-09 and
made him standard on 2026-12-10.

## The rules (Ollie's, never break)

1. He appears only where he INTERACTS with the content as a literal play on the spoken words (about 1 scene in 3), or in
   the opening entrance. Never random, never just holding things, never popping up next to Ollie's head.
2. Never near the face: the face is the lower half. Everything he does stays in the top panel, y 240 to 830
   (entrances clip to it by default), and clear of the hook text (the `lean` entrance leans on its edge, never over it).
3. Every mood needs a visible cause on screen, timed to it. Annoyed when a page loads slowly or he has to haul something
   heavy; excited when the task succeeds; bored or dozing while a scrape runs; startled when something pops in.
   Never a mood for decoration.
4. New reels: low quality preview first for Ollie, full quality only after he is happy.
5. No em or en dashes in any banner text. No emoji: every emote is drawn on his own pixel grid.

## Track API (inside a host such as custom/95/browser.tsx, win.tsx, chromewin.tsx, x_dm.tsx)

Hosts call `placeClawd(track, t, toBox, mouse?)` and draw `<ClawdSprite ... pose={placed.pose} />` plus `<Dust/>`.
A track is a list of segments, all plain JSON, so it can live in a section's `v2.json`:

```
{t0, t1, kind: "hold" | "jump" | "run" | "follow" | "fx", from?, to?, h?, pose?, taps?, shoves?, stomp?, ant?, dir?,
 mood?, emote?, emoteAt?, emoteDur?, flush?}
```

Original fields are unchanged (see the header of clawd.tsx). New optional fields on ANY segment:

| field | meaning |
|---|---|
| `mood` | face for that segment (list below); `"none"` clears a pose's default |
| `emote` | particle above his head; starts at `emoteAt` (default t0), lasts `emoteDur` (default to t1), fades out |
| `flush` | 0 to 1, how red he goes (angry defaults to 0.3) |
| `dir` | for the acting poses: which side the CAUSE is on (1 right, -1 left) |

Overlay segments `{kind: "fx", t0, t1, mood?, emote?, flush?}` set a mood or emote over any span without touching the
motion segments (they win over segment fields, which win over pose defaults).

### Moods (face)
`neutral` (the original slit eyes), `happy` (^ ^ squint and blush), `excited` (squint, blush, open grin), `wide`
(shocked eyes and an o mouth), `angry` (low eyes, slanted brows, gritted teeth), `strain` (> < and gritted teeth),
`sleepy` (half lidded), `closed`, `bored` (half lidded, flat mouth, looks aside), `smug` (half lidded smirk),
`worried` (raised brows, wobbly mouth), `dizzy` (X eyes).

### Emotes (particles, 1 unit pixels outlined in frame teal)
`anger` (pulsing vein), `steam` (puffs off both sides), `sweat` (drop sliding down), `sparkles`, `zzz` (rising Zs),
`exclaim` (!), `question` (?), `hearts`, `swear` (dark scribble cloud of flickering symbols, never real words),
`dots` (waiting ...).

### Acting poses (`kind: "hold", pose: ...`; each sets a sensible default mood and emote)
| pose | what he does | default mood / emote | typical cause |
|---|---|---|---|
| `stomp` | alternating angry stomps, squash on each | angry / anger | a page loads slowly, an error |
| `fume` | trembling, going redder, steaming | angry / steam | something keeps failing |
| `haul` | leans away from a load on side `dir`, braced, shaking | strain / sweat | dragging a heavy page or file |
| `tapfoot` | foot taps, arms folded, eyes on the cause | bored / dots | waiting on a spinner |
| `facepalm` | hand up to the face on side `dir`, sags | closed / sweat | a silly result |
| `shrug` | shoulders up, palms out | bored / question | "it depends", no result |
| `yawn` | squash, big stretch, mouth wide, settles sleepy | closed then sleepy | a slow scrape |
| `sleep` | sat, deep slow breaths | closed / zzz | a long wait |
| `sit` | sat down, idle breath | (none) | watching something run |
| `lean` | shoulder on a wall on side `dir`, legs crossed | smug | waiting by a window edge |
| `dangle` | sat on an edge (the `to` point IS the edge), legs swing below | (none) | perched on a window top |
| `hooray` | repeated hops, arms up waving | excited / sparkles | task succeeds |
| `fistpump` | three pumps on side `dir`, then holds | excited / sparkles | a number lands, a send works |

The original poses (`idle`, `type`, `heave`, `press`, `cheer`, `carry`) and the jump, run, follow, stomp, anticipation
and landing behaviour are untouched.

### Example: annoyed at a slow load, then thrilled when it lands
```json
"track": [
  {"t0": 4.0, "t1": 4.3, "kind": "jump", "from": [-60, 300, "card"], "to": [880, 40, "page"], "h": 90},
  {"t0": 4.3, "t1": 5.2, "kind": "hold", "pose": "tapfoot", "to": [880, 40, "page"], "dir": -1},
  {"t0": 5.2, "t1": 5.6, "kind": "hold", "pose": "stomp", "to": [880, 40, "page"]},
  {"t0": 5.6, "t1": 6.4, "kind": "hold", "pose": "hooray", "to": [880, 40, "page"]},
  {"t0": 5.6, "t1": 5.9, "kind": "fx", "emote": "exclaim"}
]
```
Time `stomp` to the frames the real page is still blank and `hooray` to the frame it renders.

### Outside a track
`makePose(t, overrides)` returns the idle pose at t; `actPose(pose, name, secondsIn, dir, t)` applies an acting pose.
`ClawdSprite` takes `shadow={false}` when he sits in or on something.

## Entrances (`clawd_entrance.tsx`)

```json
{"type": "custom", "name": "_shared/clawd_entrance", "at": 0.2, "until": 3.2,
 "props": {"variant": "plane", "at": 0.2, "x": 760, "y": 780, "banner": "COMMENT MCP"}}
```

Props: `variant`, `at`, `x`/`y` (where his feet settle; y is the ground line), `dir` (1 from the left, -1 from the
right), `end` ("settle" keeps him idling until `until`, "exit" leaves the panel), `u` (pixel size, default 5),
`idle` (pose after settling), `mood` (settled mood), `clip` ([240, 830] default). Variant extras: `banner`,
`planeY` (plane), `a`, `b`, `sag` (hammock anchors [x, y] in frame px, e.g. two window corners), `hook {x, y, w, h}` and
`side` (lean).

| variant | about | the gag | ends |
|---|---|---|---|
| `car` | 2.2 s | convertible screeches in, nose dips, he lurches (!), stands and cheers | hops out, car reverses away; or drives off |
| `moto` | 2.0 s | wheelie in with sparks, front wheel slams down, fist pump | hops off and the bike tips over (facepalm); or zooms off |
| `plane` | 2.4 s | biplane with a waving banner (reel keyword); engine sputters, dips, he sweats, recovers, fist pump | always exits |
| `rocket` | 2.3 s | rocket nose dives into the ground, hatch pops off, he tumbles out dizzy, shakes it off, hooray | rocket poofs; or both poof |
| `skate` | 2.0 s | rolls in, crouch, kickflip, lands with sparks, fist pump | rolls to a stop; or rolls off |
| `parachute` | 2.4 s | drifts down swaying, lands, the canopy drops over him, he fights out swearing and kicks it away | settles angry then idles |
| `surf` | 2.3 s | rides a pixel wave in, it breaks into spray, he leaps off, the board plants upright | settles cheering; or rides off |
| `hammock` | 2.6 s | dozing in a hammock between two anchors (Zzz), startles (!), it flips him out, dizzy, shrug | settles; hammock fades |
| `lean` | 2.2 s | hops onto the hook block's edge, leans with a coffee, sips, slips (coffee flies), recovers, smug | keeps leaning |

After its time a settled entrance freezes its props as they were (board under him, tipped bike, planted surfboard,
mug) and he idles in place, keeping the mood he ended on unless `mood` is given. Set the item's `until` to remove him.

Sound cues: `entranceSfx(variant, at)` returns `[[time, sfx, vol], ...]` to splice into the spec's `"sfx"` list
(`ENTRANCE_SFX` holds the offsets). Pick the variant that suits the reel and rotate: never the same entrance in two
reels in a row.

### Sounds added for him (public/shared/sfx, all CC0, copied from the ai-video-editor library, nothing overwritten)
| file | source (library path) | licence |
|---|---|---|
| clawd-jump.wav | sfx/opengameart/retro-512/jumping-and-landing-1.wav | CC0 1.0 (OpenGameArt Retro 512) |
| clawd-land.wav | sfx/opengameart/retro-512/impacts-2.wav | CC0 1.0 |
| clawd-fall.wav | sfx/opengameart/retro-512/falling-sounds-1.wav | CC0 1.0 |
| clawd-yay.wav | sfx/opengameart/retro-512/positive-sounds-2.wav | CC0 1.0 |
| clawd-grr.wav | sfx/opengameart/retro-512/negative-sounds-2.wav | CC0 1.0 |
| clawd-launch.wav | sfx/opengameart/retro-512/portals-and-transitions-3.wav | CC0 1.0 |
| clawd-fanfare.wav | sfx/opengameart/retro-512/fanfares-1.wav | CC0 1.0 |
| clawd-spring.wav | sfx/opengameart/100-cc0-sfx/spring-2.wav | CC0 1.0 (OpenGameArt 100 CC0 SFX) |
| clawd-splash.wav | sfx/opengameart/100-cc0-sfx/splash-1.wav | CC0 1.0 |
| clawd-boing.wav | sfx/wyzowl/bounce-spin-zoom/move-spring.wav | CC0 1.0 (Wyzowl) |
| clawd-poof.wav | sfx/wyzowl/appear-and-vanish/appear-poof.wav | CC0 1.0 (Wyzowl) |
| clawd-rumble.wav | sfx/wyzowl/booms-and-bass/bass-rumble-short.wav | CC0 1.0 (Wyzowl) |
| clawd-cloth.wav | sfx/kenney/rpg-audio/cloth-1.wav | CC0 1.0 (Kenney) |
| clawd-creak.wav | sfx/kenney/rpg-audio/creak-1.wav | CC0 1.0 (Kenney) |

Record the ones a reel uses in that reel's `ASSETS.md`. The library has no engine or horn recordings, so the car and
moto use the rumble plus 8 bit cues.

## Look

Burnt orange kit only: his body `#D27A5E`, props in INK `#F5F7F6`, RUST `#B5451B`, EMBER `#F47C4A`, PEN `#D9531E`,
TEAL `#0B5563`, outlines TEAL_D `#0B1A20`. Everything is rect built SVG with crispEdges on his 1 unit grid, so it stays
sharp at any scale. Motion uses squash and stretch, anticipation crouches, springs on every landing and overlap (emotes
and props lag the body). For a demo of every mood, emote, pose and entrance, render stills of the example beats in `custom/95` with `tools/stills.mjs` (the owner's personality sheet image is not part of this kit).

## Icon tiles (2026-12-11, fix1211)

Every brand mark in a box goes through `custom/_shared/icon.tsx`. Never put a raw logo file in a tile.
- `tools/logo_norm.py` makes `public/shared/logo_norm/<key>.png` for each mark: keyed out of opaque repo avatars
  (fc_icon, hf_icon, cd_icon), trimmed to the real alpha bounding box, matched in visual weight, glyph centre on the
  canvas centre. Keys: perplexity, playwright, firecrawl, hyperframes, chrome (the Chrome DevTools MCP mark, used for
  every Chrome MCP tile), claude, github, googlechrome, heygen. Add a mark to `LOGOS` there and rerun it.
- `normLogo(keyOrPath)` maps a key or a known raw path (shared/logos/*.svg, reels/95/assets/*_icon.png) to that PNG.
- `<IconTile logo size radius? bg? border? set />` a square plate with the glyph at `GLYPH` (0.8) of its side, centred.
  `<SvgIconTile logo x y s bg? ring? set />` the same on an SVG unit grid. `<IconGlyph logo size />` a bare mark.
- One set = one size. Give every tile in a row the same `size` and put them on one grid (equal centre spacing).
- Clawd's uniform badge is an SvgIconTile (6 x 6 units); it is counter-transformed, so breathing, lean and facing left
  never squash or mirror the mark.
- Proof: `python3 tools/icon_align_check.py NN K [--sections a,b]` (from v5/, takes the render lock itself: do not wrap
  it in locked.sh). DOM pass on every frame: equal sizes per set and equal spacing per row. Pixel pass on at-rest stills
  at full scale, each rendered with and without glyphs: glyph bbox centre within 2 px of the tile centre.

## Website windows (2026-12-11, fix1211)

Ollie's rule: never a zoomed-in crop of a real site and never a pan across a real page. Each website moment is one of:
(a) `_shared/presentwin`: the WHOLE page, fitted and centred, presenting itself; or (b) `_shared/rebuiltwin`: a clean
designed window that shows only the part being explained. Prefer (b) when the page is dense (it usually is at phone size).
Rebuilt windows use the real favicon (IconTile), the real URL, real product colours and text that matches the spoken
line or the tool's real output. No filler ("Contact us", lorem, stray UI labels).

Both share the chrome (`AddressBar`: traffic lights, favicon tile, URL with a dim path, optional MCP chip on the right)
and the entrance `presentAt`: `enter: "present"` (default) rises 36 px and settles from 94 % on a spring (~8 f) while
the shadow deepens; `"cut"`; or `{from: [x, y, w, h], dur}` grows out of a frame rect (a link chip, a torn page).
Default box is the split panel (50, 240, 980, 590); pass the face-out box (50, 232, 980, 782) only in OUT mode.
Clawd actors are drawn unclipped over the window: keep his whole box inside the panel (window y 0 is the panel top, so
a Clawd standing ON the window top edge pokes above the panel; stand him on the bar's lower edge, y >= 160 at u 5, or
on body elements). Run `tools/clawd_bounds.py`.

### rebuiltwin (custom/_shared/rebuiltwin.tsx)
props: `x, y, w, h, at, until?, enter?, url (string | [[t, url]]), favicon?, title?, chip? {logo, name, at?}, bg?,
bar? (64), radius?, punch? {at, to?, back?}, hop? [{at, dur?, dir?}] (next site slide), dim? [[t, v]], ripples?
[{at, x, y, space?}], actors?` (points `[x, y, "card"]` window px or `[x, y, "body"]` body px), `blocks?`.
Two modes:
- From TSX (a section beat draws its own body): `import { RebuiltWinView } from "../_shared/rebuiltwin";`
  `<RebuiltWinView t={t} p={props}>{(g) => <MyBody t={t} w={g.w} h={g.bodyH} />}</RebuiltWinView>` (g = {x, y, w, h, bar, bodyTop, bodyH}).
- From a spec only, with `blocks` stacked top-down (36 px padding, gap 18, each pops in on its `at`):
  heading {text, size?}, text {text, size?, color?}, chip {logo?, text}, field {label, value, t0, rate?, focusAt?} (types
  in with a caret and an EMBER focus ring), button {text, pressAt?, color?}, row {logo?, title, sub?, tickAt?}, divider,
  image {src, h} (whole image, contained).
Example (a Perplexity search being typed, a source row ticking in, Perplexity Clawd on the body):
```json
{"type": "custom", "name": "_shared/rebuiltwin", "at": 5.36, "until": 6.62, "props": {"at": 5.36, "url": "perplexity.ai/search",
 "favicon": "perplexity", "chip": {"logo": "perplexity", "name": "Perplexity", "at": 5.5},
 "blocks": [{"kind": "field", "label": "Ask anything", "value": "What AI tools launched this week?", "t0": 5.4},
            {"kind": "row", "logo": "perplexity", "title": "New AI tools launched this week", "sub": "aitop3", "at": 6.3, "tickAt": 6.4}],
 "actors": [{"id": "pplx", "u": 5, "uniform": "perplexity", "track": [{"t0": 5.36, "t1": 6.7, "kind": "hold", "to": [820, 140, "body"], "mood": "excited"}]}]}}
```

### presentwin (custom/_shared/presentwin.tsx)
props: `box? [x, y, w, h], at, until?, src | seq {dir, n, at, map?}, sw, sh (source px), url, favicon?, title?, chip?,
bar? (56), enter?, marks? [{type: underline | circle, at, x0, y0, x1 | cx, cy, rx, ry}] (source px), ripples?
[{at, x, y}] (source px), actors?, anchor? {name: [x, y]}`. No camera: the page is fitted whole,
`z = min(box.w / sw, (box.h - bar) / sh)`, and the window takes the page's aspect, centred in the box (`presentFit`).
Actor points: `[x, y, "page"]` source px, `[x, y, "card"]` window px, or `[dx, dy, "@name"]` = the named anchor plus a
screen px offset (the Clawd interaction anchor, e.g. `"anchor": {"run": [1760, 1424]}` and `"to": [0, -4, "@run"]` puts
him standing on the page's Run button).
Example:
```json
{"type": "custom", "name": "_shared/presentwin", "at": 25.04, "until": 25.76, "props": {"at": 25.04,
 "src": "reels/95/assets/fc_site_hero.jpg", "sw": 2560, "sh": 1992, "url": "firecrawl.dev", "favicon": "firecrawl",
 "anchor": {"run": [1760, 1424]}, "marks": [{"type": "underline", "at": 25.3, "x0": 1580, "y0": 930, "x1": 1960}],
 "actors": [{"id": "fc", "u": 5, "uniform": "firecrawl", "track": [{"t0": 25.04, "t1": 25.8, "kind": "hold", "to": [0, -4, "@run"]}]}]}}
```
A whole dense page is small at phone size (fc_site_hero fits at z 0.28 in split mode); check the still and switch to
rebuiltwin if the line's key text does not read.

## Screen mode: the animation fills the whole safe area (2026-12-11, fix1211)

A face segment with `"mode": "screen"` drops the face, and the panel becomes the whole Instagram safe area:
box `[35, 220, 1010, 1250]` (x 35..1045, y 220..1470). Nothing important at x > 945 below y 1160 (the button column).
(Not the same as `"full"`, which means the face FILLS the frame. `"out"` stays as before: y 232..1014.)

How a spec marks a range: list it in the spec's `face` segments, which must cover the section end to end, for example
`"face": [{"t0": 3.433, "t1": 4.928, "mode": "split", "z": 1.13}, {"t0": 4.928, "t1": 6.566, "mode": "screen"}]`.
If a generator script writes your specs, give it a SCREEN list next to its OUT and FULL ranges (the owner's generator for reel 95 did this; that script is not part of this kit).

What a beat gets: every custom beat now receives `panel = {mode, box}` next to `props` (`box` is the current panel
`[x, y, w, h]`: split [50, 240, 980, 590], out [50, 232, 980, 782], screen [35, 220, 1010, 1250]; null on a full face
frame). Beats that ignore it render exactly as before. Use `({ t, props, panel })` and size from `panel.box` while
`panel.mode === "screen"`. rebuiltwin and presentwin already default their box to `panel.box`. The kit exports
`PANELS`, `BUTTON_COL` (kit/core.ts) and `panelAt(face, t)` (kit/face.tsx).
Clawd's clip box equals the panel box, so in screen mode he may use the whole 1010 x 1250 area; `tools/clawd_bounds.py`
checks the screen box and the button column during screen ranges.

Captions in screen mode are centred at y 1405 (band about 1358..1452, `LAYOUT.capY.screen`), so lay the scene out for
the tall area like this:
- Main action in y 220..1340: scale scenes UP (Clawd u 9 to 14, windows 1010 wide, type 1.3x) and use the height
  (stack: window top, action middle, payoff low) instead of a split-sized scene floating in the middle.
- The bottom band 1340..1470 is the caption band: background, ground or floor only.
- Keep the bottom right (x > 945, y > 1160) empty of anything important: no Clawd, no text, no buttons.
- A beat built for the split box does not resize itself. Switching mid-beat means the beat reads `panel.box` (for screen mode scenes
  that do this, see the beats in `custom/94`).
