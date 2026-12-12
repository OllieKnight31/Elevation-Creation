# Covers (part of the video-editor skill)

Every command runs from `ROOT/reels/_batch`.

## The device cover
Since 2026-11-26 `thumb.py NN` draws the DEVICE cover by default (`THUMB_LAYOUT=brand` or `--brand-card` brings back the brand family described next): the sharpest face frame of the cut beside a laptop or phone showing a real screen from the reel (`thumbs/device.py`, one entry per reel in `thumbs/device_scenes.py`, which ships with a worked example for reel "01"; reference `thumbs/reference/device-66.png`). Five different covers for the five looks of one reel: `python3 out/v5_versions/_work/covers_looks.py NN` (its `PLAN` holds one example, reel "01").

## The brand family (2026-11-18)
Ollie asked for covers that match each reel's own style, plus a template anyone can use. `thumb.py NN --brand-card` draws the **brand family** (`thumbs/brand.py`). It has three layouts:

| Layout | What it shows |
|---|---|
| title | a big headline card |
| demo | a real frame of the reel's demo on a card |
| quote | one line the speaker says |

- **The style comes from the reel's `style` in takes.json.**
  - Look a: cream, with the pen stroke and flicks.
  - Look b: deep teal, with the ember dots; the speaker is graded teal to match the video.
- **For anyone else:** colours, fonts and handle come only from `brand_styles.json` (looks `custom` and `custom2`) or `brand.config.json`, written by `setup.mjs`. Nothing personal is hard-coded.
- **Fonts** load locally from `assets/fonts/`, falling back to Google only for missing families.
- **Flags:**
  - `--t <sec>` picks the speaker frame (shared `picks.json`);
  - `--use <x>` picks the option;
  - `--out <dir>` sends test renders away from `out/thumbs/`;
  - `--legacy` (or `THUMB_LAYOUT=legacy`) brings back the six old creator-style layouts described below.
- **Reels need their own cover copy** in `thumbs/scenes.py`. Without it they fall back to old copy.
- **Pick a frame where the mouth is clear**: on 13 the automatic pick had the mic over the mouth.
- **The mascot and Spark rule below applies to `--legacy` only.**

## The legacy layouts (still available)




Folder: `ROOT/reels/_batch/` (ROOT is the folder that holds `reels/`). Builder: `thumb.py`. Drawing kit: `thumbs/kit.py`. One entry per reel: `thumbs/scenes.py` (ships with one worked example, reel "01"). Official Claude Spark: `thumbs/assets/claude-spark.svg`. Reference: `thumbs/reference/device-66.png` (the device cover). The screenshots of other creators' grids that these layouts were read from are not included (their content, not ours). Output: `out/thumbs/`.

## Where the style comes from

Ollie rejected the first attempt (a flat vector cartoon on a dark panel): it looked AI-made. He pointed at thedigitalkinggg (340k followers, tech tips, mostly Claude) and asked for that style. What that grid does, read from the covers themselves on 2026-11-17:

- The cover is the reel's own opening frame: top half a title card, bottom half him talking to camera in his real room. Hard cut at the middle, no border.
- The card is type first. Two or three stacked lines of heavy condensed capitals, about three to five words in total: a small kicker ("CLAUDE JUST"), one word on a tilted orange label with a dark outline and a hard shadow ("KILLED"), one huge word ("YOUTUBE").
- The pixel Claude mascot is on almost every Claude cover, small and physical: peeking over the label, standing on a screen, carrying something. It is shaded like an object, never a flat logo.
- The proof is real: phone screens, app windows, search results. Real screens, tilted, with real shadows.
- Two backgrounds, alternated down the grid: cream paper with scattered pixel confetti, and deep navy with stars and a glow.
- The same template every time, so the grid reads as a series.

Research across thumbnail studies backs the same choices (YouTube data, observational; no Instagram grid data exists): real photographed scenes lead and illustration is the minority; four to six words is the best performing text length; eye contact and a neutral or focused face do slightly better than a big smile or a shocked face; two or three elements only. What makes a cover look real: a real frame of the creator, real screenshots, one grain over the whole image so the layers sit together, contact shadows, kept skin texture.

## The rules

1. **Every reel gets a thumbnail.** A reel is not ready to publish without one.
2. **Read the video first.** Read the transcript (`tx/<CLIP>.json` inside the take window from `takes.json`; transcribe it if it does not exist) and write one line on what the video is about as the comment above the reel's entry.
3. **Split screen, half and half.** Top (y 0 to 960): the title card. Bottom (y 960 to 1920): the speaker, a real frame from the take, eyes on the lens, mouth closed or nearly, head large.
4. **Six words at most** in the headline (kicker, label and big word, or the two lines). Capitals where the style uses them. The label is the verb or the punch word. No numbers or number words, no long dashes, UK spelling.
5. **Claude must be recognisable** on a Claude reel: the pixel mascot in the card, doing something, plus the official Spark tile in the corner. The Spark is the press kit file, never redrawn, recoloured or stretched.
6. **Real over drawn.** If the reel has a demo, the `show` layout puts a real frame of that demo on the card. Never draw fake interface, never generate an image with AI, never use a stock illustration.
7. **Survive the crop.** The profile grid keeps rows 240 to 1680 (3:4). Everything on the card stays inside x 36 to 1044, y 246 to 952; the head starts between y 980 and 1300.
8. **Alternate.** Down the grid, alternate paper and night so neighbouring covers differ.
9. **Privacy.** A demo frame on a cover follows the same rule as the reel: nothing real and sensitive, blurred if in doubt.

## Style library (in `thumbs/scenes.py`, field `layout`)

Six styles, each taken from a real AI creator's grid. Pick by what the reel's hook is, and vary them down the grid.

| Layout | Look | After | Use when | Fields |
|---|---|---|---|---|
| `slam` | Cream paper or navy stars, condensed capitals, one word on a tilted orange label, mascot peeking over it | thedigitalkinggg | the promise is the hook | `kicker`, `label`, `big`, `style` (paper, night), `arms` |
| `show` | Navy stars, headline, a real frame of the reel's demo on a tilted card, mascot standing on it, label on the corner | thedigitalkinggg | the result on screen is the hook | `kicker`, `big`, `label`, `demo`, `style` |
| `prompt` | Black with a fine dot grid, line one with one italic serif word in orange (`<em>`), line two bold and underlined, the Spark, the command typed in a prompt box; speaker in a rounded card | champmack | the reel is one command or one skill | `l1`, `l2`, `cmd` |
| `icons` | Navy with a blue glow, rounded white headline, second line on a bright pill, two glowing app tiles (the Spark and an emoji for the thing it works on), mascot between | nateherkai | Claude plus one other tool or object | `l1`, `l2`, `emoji` (HTML entity) |
| `highlight` | Soft lavender to white, a real demo frame floating with a warm glow, line one on a coloured bar, line two in a pixel face; speaker under an arch | ohyesinvest | news, "X just killed Y" | `l1`, `l2`, `demo`, `bar` (colour) |
| `editorial` | Cream, tight black headline set left, up to three ticked points, mascot in the corner | heyshrutimishra | a calm how-to or a list | `l1`, `l2`, `points` (three at most, three words each) |

`demo` is `(capture file, second or share of its length, crop w:h:x:y)`. Each reel has a list of options; `thumb.py` draws all of them as `reel-NN-thumb-a.png`, `-b.png` and so on, and the first is the one in use unless `--use` says otherwise.

Also seen and worth knowing, not built: the documentary cover (Rowan Cheung: real footage on top, the speaker in a dark studio below, no text at all) and the street interview cover with a caption pill and a score row (nateherkai). Both need footage we do not shoot.

To add a style: screenshot the grid into `thumbs/reference/` (keep such screenshots on your own machine), write down its formula in this table, add a `card_<name>` function to `thumb.py` and register it in `CARDS`. It returns the background, the top half and how the speaker sits (`full`, `inset`, `arch`).

## Steps

1. Read the transcript and the script. Write the one line. Write two options: one `slam`, one `show` if there is a demo.
2. `python3 thumb.py <NN>`. Open `out/thumbs/reel-<NN>-faces.jpg` and pick the frame for the bottom half: `--t <seconds>`.
3. Open each `out/thumbs/reel-<NN>-thumb-<x>-check.jpg`: the cover, the grid crop, and the cover at the size it has on a phone grid. At phone size the big word and the face must still read.
4. Show the options, then `python3 thumb.py <NN> --use <x>` writes the chosen one to `out/thumbs/reel-<NN>-thumb.png`.

5. `./cover.sh <NN>` (or `<NN>b`) puts the chosen cover on as the first tenth of a second of the finished video in `out/`, so the reel carries its own cover. If the cover changes later, render the reel again before running it again.

## What the builder checks

Fonts loaded; every word inside the area the grid keeps; kicker, label and big word not overlapping; six words at most; no number or long dash; the head where the crop keeps it. It exits with an error if any fail. It cannot judge taste or whether the frame of the speaker is a good one: steps 2 and 3 are for that.

## Honest limits

- The pixel mascot is drawn by hand in the kit. It is not an official asset. Anthropic's trademark guidelines ask for approval before use of its marks and forbid altered versions; creators use the logo and mascot widely to say what a video is about, but that is their risk to take. The safest reading is the unaltered Spark plus a real screenshot of Claude.
- The speaker's half is a video frame, so it is softer than a photo. A real photo taken at the desk would look better.
- No Instagram data exists on what lifts taps from the grid; the numbers above are from YouTube thumbnail studies.
