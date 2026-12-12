# Opusjake auto assets (styles oa / ob), 2026-11-25

Three pre-render tools for the opusjake grammar: real logos, real website captures, and real-life B-roll inside the top card.
All of them run BEFORE a render. Renders stay offline: scenes only read files these tools already saved.
Chrome only (never Safari). Check `df -h /` first; every download step stops itself under 1.5 GB free.

## 1. Logos and app icons: `showcase/fetch_logos.py`

```
python3 showcase/fetch_logos.py --names "Claude, ChatGPT, Higgsfield"   # by name, key or alias
python3 showcase/fetch_logos.py --reel 84                               # every brand the reel's transcript names
python3 showcase/fetch_logos.py --tx tx/C1228.json --a 7.39 --b 129.29  # any transcript
python3 showcase/fetch_logos.py --text script.txt                       # a plain script
python3 showcase/fetch_logos.py --path Claude --icon                    # the file a scene should use
python3 showcase/fetch_logos.py --path Stripe --tile                    # the SQUARE file for a tile (roster grid, logo drop, app tile)
python3 showcase/fetch_logos.py --list                                  # the registry
```

Files in `showcase/logos/`:

| File | What | Where from |
|---|---|---|
| `<key>.svg` | monochrome glyph, for tiles drawn on the brand colour | Simple Icons 13.21.0, then latest (CC0) |
| `<key>.icon.svg` or `.png` | full colour app icon, roughly square | the registry's `icon_urls` first (the brand's own favicon.svg or apple-touch-icon), then Iconify sets in the registry's order (logos CC0, thesvg-color MIT, selfhst CC BY 4.0), then the brand site's apple-touch-icon, then a press kit URL, then Wikimedia Commons |
| `<key>.wordmark.svg` | a wide mark found on the way (aspect over 1.6), for lockups | same chain |
| `_sources.json` | per file: brand, kind, source, URL, licence, trademark note, date, sha1 | written by the tool |
| `_hex.json` | Simple Icons brand colours for the registry brands | Simple Icons data |

- Square tiles: always ask for `--path NAME --tile` (or read `tile` in `caps/NN/brands.json`). It returns the app icon when it is roughly square (aspect 0.8 to 1.25), else the Simple Icons glyph, and never a wordmark; it exits 1 with `NO SQUARE LOGO` when only a wordmark is cached. Wordmark-only brands carry official square icons through `icon_urls` in brands.json: OpenAI (openai.com/favicon.svg, frozen to its dark scheme: black disc, white knot), Stripe (stripe.com favicon.svg, the current purple tile), Bloomberg (bloomberg.com apple-touch-icon, 180 px PNG: fine up to a 180 px tile, soft above). `icon_scheme` pins a favicon.svg that switches with prefers-color-scheme to one of the brand's own two schemes. An exact key or name now beats another brand's alias ("OpenAI" is OpenAI, not ChatGPT; spoken "open ai" in a transcript still maps to ChatGPT).
- Registry: `showcase/brands.json` (key, display name, Simple Icons slug, Iconify ids, domain, optional `press` URLs and `commons` title, spoken aliases). Add a brand there when a reel needs one; keep aliases unambiguous (`make.com`, never `make`).
- `--reel NN` also writes `caps/<NN>/brands.json`: each brand with its files and the time of every spoken mention (take seconds after the speed-up), so icon events land on the word. It lists capitalised words it does not know, to check for missed tools.
- An unknown brand prints `NO LOGO FOUND`. Never draw, emoji or AI-generate a logo; add a press kit URL to the registry instead. `--strict` makes that exit 1.
- Trademark rule: use a mark only to refer to the real product, never recolour or distort it, never imply endorsement. Slashed or greyed states are editorial use. selfh.st icons are CC BY 4.0: credit selfh.st in the caption notes when one is used.
- Scenes: `<img src="../../../showcase/logos/claude.icon.svg">`. The older `logo.sh` still works and reads the same folder.

## 2. Website capture: `showcase/capture_web.mjs`

```
node showcase/capture_web.mjs https://stripe.com/pricing caps/NN/web/stripe-pricing --find-re "\d+(\.\d+)?%\s*\+\s*\S+" --find "Standard"
node showcase/capture_web.mjs https://github.com/OWNER/REPO caps/NN/web/repo --github --find "REPO" --find-re "\d+(\.\d)?k"
node showcase/capture_web.mjs https://www.instagram.com/oliverknzght/ caps/NN/web/ig --profile --find "followers"
```

- Google Chrome through the editor app's puppeteer-core (the same Chrome `render.mjs` uses). Public and logged out by default, light colour scheme first (like his white cards; `--dark` keeps a dark site dark).
- Output aspect is the opusjake band card read live from `styles.py` `OPUS_STACK["panel"]` (900 x 436 today). 1440 px CSS width at DPR 2 (GitHub: 1012 px at DPR 3) so a 2x push-in stays sharp.
- `<out>.png` plus `<out>.json`: url, date, viewport, image size, and for every `--find` / `--find-re` / `--sel` the tight box of the text in image pixels and 0..1 (`rect`, `norm`, `inFrame`, in-frame hits first). Feed that rect to `SC.frame()` for the push-in and to the marker ellipse (brand orange #C45200 in oa, rust #B5451B in ob).
- `--scroll-to "text"` scrolls the text to a third of the way down first. `--clip-sel css` crops to one element and centres it on the page colour.
- `--github`: only the repo header (the "owner / repo" breadcrumb, tab row, name, Public, Notifications, Fork, Star counts), never the file list, README or code (CONTRACT rule A).
- UK by default (`--locale gb`): Accept-Language en-GB, Chrome `--lang=en-GB`, timezone Europe/London, and the site's UK page where one is known (`UK_PATHS` in capture_web.mjs: stripe.com/pricing becomes stripe.com/gb/pricing, tested live and showing 1.5% + 20p; apple.com/uk, shopify.com/uk, hubspot.com/uk added untested). If the UK page fails it falls back to the URL given. The JSON records `locale`, `url` and `urlUsed`. `--locale us` keeps the URL as given. Prices a site sets from the IP address follow this machine (UK).
- Ollie's own avatar stays sharp on his own pages (github.com/OllieKnight31/..., instagram.com/oliverknzght); `--keep-avatar NAME` does the same for another account he owns. Everyone else's avatar is still blurred.
- Privacy, automatic: emails, phone numbers, person avatars (round images, GitHub avatar-user, profile photo URLs), DM, chat and inbox panes, filled email and password inputs are blurred in the page; then `face_blur.py` blurs every face left in photos and video posters (Apple Vision faces plus the head of any upper body, and OpenCV YuNet). Extra: `--blur "css"`, `--blur-text "Name"`. The JSON lists what was blurred and where. Square organisation logos are kept.
- Consent banners are accepted or hidden; animations are frozen. A capture under 7 days old is kept unless `--force`.
- `--profile` (logged in, allowed by Ollie with blur): connects to his Chrome over CDP (`--cdp http://127.0.0.1:9222`). In this mode account menus and nav avatars are blurred too. One-time setup in section 2b.
- Read every capture before use: the page must not look like code (CONTRACT rule A, 2026-11-21). Prices follow the capture's location (stripe.com/pricing showed US pricing; use the `/gb/` page for UK figures).
- Present it inside the band card with browser chrome, a push-in and at least one annotation within 0.5 s (spec 04 section 3b).

## 2b. One-time setup: the separate Chrome debug profile (for `--profile` only)

Chrome 136+ refuses remote debugging on the normal profile folder, so logged-in captures use a second, separate Chrome profile that only this tool talks to. Ollie does this once, by hand (no agent logs in to anything):

1. Start the debug profile beside the normal Chrome (`-n` opens a second Chrome instance; a plain `open -a` would only bring the running Chrome forward and ignore the flags):
   `open -na "Google Chrome" --args --remote-debugging-port=9222 --user-data-dir="$HOME/Library/Application Support/Google/Chrome-CDP" --lang=en-GB`
2. In that new window (it opens with no bookmarks or logins), sign in by hand to the sites a reel may show logged in (Instagram @oliverknzght, Meta Business Suite, Stripe, Notion ...). The logins are saved in the `Chrome-CDP` folder only and stay for next time.
3. Check it is listening: `curl -s http://127.0.0.1:9222/json/version` prints a JSON line with `"Browser": "Chrome/..."`.
4. Capture: `node showcase/capture_web.mjs <url> caps/NN/web/<name> --profile`. The tool opens its own tab, captures, blurs, and closes only that tab.
5. Later sessions: repeat step 1 only (same folder, already logged in). Quit that Chrome window when done; port 9222 should not stay open.

Notes: the debug profile is a separate browser profile, so it never touches Ollie's main Chrome cookies. Anything on 127.0.0.1:9222 can drive that profile while it runs, so keep it closed when not capturing. Status: untested end to end (no agent may log in); the tool's connect path and its error message are in place.

## 3. B-roll inside the card: `modes/broll_card.py`

```
python3 modes/broll_card.py --reel 86                       # plan + fetch, writes work/_upgrade/modes/broll_card/86/placements.json
python3 modes/broll_card.py --reel 86 --swap 0.8 --photos 0.5 --over-demos
python3 modes/broll_card.py --search "trading desk|cinema camera operator" --n 2   # fetch only, no reel
```

- Real-life footage sits INSIDE the band card while Ollie stays on screen below it; the shot changes every 0.5 to 2 s (target `--swap`, cut on word starts). `modes/broll.py` (full-frame cutaways) stays the mode for styles a and b.
- Claude picks runs where a line names filmable things, with 2 to 4 different queries each (keyword fallback without Claude). Runs avoid the hook title frame (`--hook-guard 0.6`), the CTA, and demo scenes unless `--over-demos`.
- Sources per shot, no repeats in a reel: Ollie's `broll/` folder, then the reel library's screen demos, then Pexels landscape video, then Pexels photos (`--photos 0.4` of the Pexels shots are stills; a still carries `push: [1.0, 1.08]`).
- Each shot: `start`, `end` (take seconds after the speed-up), `file`, `kind` video or photo, `in`, `crop` to the card's aspect (0..1), `push`, licence and credit. Top level: `slot: "card"`, `rect` (the band card).
- Pexels key: `PEXELS_API_KEY` from `ROOT/ai-video-editor/app/.env` (or the optional shared env file named by `VEDIT_HOME_ENV`; never printed). Files are cached in `ROOT/broll/_pexels/cache/` with credits in `_pexels/credits.json` (Pexels licence, free commercial use).
- Not wired yet: `build_style.py` does not draw card shots. The integration step is to read `placements.json` for oa/ob reels and composite each shot into `rect` (rounded to the card radius) under the band's annotations.

## Live test results (2026-11-25, pass 3)

- UK locale: stripe.com/pricing rewritten to stripe.com/gb/pricing, "1.5% + 20p for standard UK cards" boxed, chat widget face blurred.
- `--github` on github.com/OllieKnight31/swarm: breadcrumb "OllieKnight31 / swarm", tabs and the Star row, own identicon avatar sharp; saved as `assets/oj/example-repo.png` (3036 x 1470).
- Tiles: OpenAI, Stripe, Bloomberg official square icons fetched and checked on light and dark tiles.
- `assets/oj/ollie-avatar.jpg`: his real @oliverknzght Instagram profile picture, fetched logged out in headless Google Chrome (og:image). Instagram only serves 150 px logged out, so it is Lanczos upscaled to 320 px: fine at avatar size (up to about 160 px on screen), soft if drawn larger.

## Live test results (2026-11-25)

- Logos: all 15 test brands fetched and checked by eye on a contact sheet: Claude, ChatGPT, GitHub, LinkedIn, Instagram, Stripe, Notion, Higgsfield, CapCut, Lovable, Skool, Gemini, Perplexity, Canva as app icons; Bloomberg as a wordmark only (Wikimedia Commons, public domain; no square icon found, bloomberg.com blocks the fetch).
- Captures: github.com/anthropics/anthropic-sdk-python (header only, 3 of 3 boxes found), stripe.com/pricing (price and "Standard" boxed exactly), claude.ai (redirects to the sign-in page logged out; the person in the hero video was blurred). Samples in `caps/_opus_test/web/`.
- B-roll: Pexels video and photo search live; reel 86 planned 24 card shots in 5 runs with Claude.
