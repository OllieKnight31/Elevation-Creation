# Reel 95 V5 options: asset sources

> Provenance record of an example reel, kept so every asset and sound has a traceable source. The captures, footage, backups and
> one off helper scripts it names (`caps/NN/`, `public/reels/NN/`, `*.bak-*`, `reels/NN/final1210/`, `capture_*/`) are the owner's working
> files and are not part of this kit.

No new outside assets were added. Every image in `public/reels/95/assets/` is a crop or copy of a real capture in `caps/95/real/`
(see `caps/95/sources.json`); originals were not moved or edited.

| asset | from | shows |
|---|---|---|
| pplx_name / pw_name / fc_name / hf_name / cd_name .png | caps/95/real/{pplx,pw,fc,hf,cd}_head.png | the repo name row (icon, name, Public) on GitHub |
| *_star.png | same head captures | the repo's GitHub Star button and count (2.7k, 40.5k, 8k, 95.3k, 60.3k) |
| *_icon.png | same head captures | the repo's own icon as GitHub shows it |
| *_head.png | same head captures | the whole repo header (hf_head used for the 'heygen-com' org name) |
| pplx_readme.png | caps/95/real/pplx_readme_m.png | Perplexity MCP README title and first paragraph |
| pplx_tagline.png | caps/95/real/pplx_docs_m.png | Perplexity API Platform docs tagline |
| pplx_tryapis.png | caps/95/real/pplx_docs.png | the docs' 'Try Our APIs' list only (code sample cropped out) |
| cd_readme.png | caps/95/real/cd_readme_m.png | Chrome DevTools MCP README title and first paragraph |
| fc_site_hero.jpg | caps/95/real/fc_site.png | firecrawl.dev homepage hero |
| seq_pw/, seq_fc6/, seq_fc7/, seq_hfgh2/, seq_cd3/ | caps/95/real/seq_*/ (frames.json there) | the real recorded runs: Playwright MCP, firecrawl.dev FAQ, HyperFrames README film (HeyGen), Chrome DevTools MCP |
| chrome_white.svg | caps/95/real/logo_chrome.svg (Simple Icons Google Chrome mark, as logged in sources.json) | the same mark filled ink white so it reads on teal |

Logos from `shared/logos` (showcase/logos): claude.icon.svg, perplexity.icon.svg, playwright.svg.
Sounds: see "Sound pass (2026-12-09)" below (bed now off).
Credit on screen where HeyGen's film is shown: "Film by HeyGen, playing in its own GitHub README".

## Added for options v4 and v5 (2026-12-06)

All are crops or copies of real captures already in `caps/95/` (originals untouched). No outside assets.

| asset | from | shows |
|---|---|---|
| five_list.png | caps/95/real/cover_five.png (copy) | the five real GitHub repo rows (name, Public, Fork and Star counts) as GitHub shows them |
| five_r1.png .. five_r5.png | caps/95/real/cover_five.png (one row each, name and Public only) | one repo row per file, in list order |
| pplx_docs_left.png | caps/95/real/pplx_docs.png, left 1240 px only | Perplexity API docs: menu (incl. 'Perplexity API MCP') and the 'Try Our APIs' list; the code sample is cropped out |
| chip_search.png, chip_filter.png | public/reels/95/assets/pplx_tryapis.png (itself from caps/95/real/pplx_docs.png) | the docs' 'Search the web' and 'Filter your sources' rows |
| fc_feat.png | caps/95/real/fc_feat.png (copy) | github.com/firecrawl/firecrawl-mcp-server repo page with its About box and topics |
| pw_strip.jpg | seq_pw frames f030, f080, f125, f170 (from caps/95/real/seq_pw), side by side | four moments of the real Playwright MCP run: click, typed query, article, modelcontextprotocol.io |

Custom beat added: `custom/95/taskbar.tsx` (an idea explainer: a YOUR TASK progress bar with no numbers, the real Perplexity repo icon drops on it).
The week strip in s09_chrome v4 (M T W T F S S) is an idea explainer for 'every single day', not a real calendar.

## Idea explainers added 2026-12-09 (animation stage)
No new image or sound assets. These custom beats in custom/95/ are flat idea explainers built from kit tokens and the real logos already listed above (claude.icon.svg, googlechrome.svg, chrome_white.svg, the five *_icon.png): x_research (retimed), x_plug, x_handoff, x_pull, x_owndata, x_lanes, x_steps, x_keys. Job tiles, page tiles and data rows are plain bars, not real or fake product screens. Spec items carry "explainer": true.

## Sound pass (2026-12-09)

43 sounds copied from the ai-video-editor library (`app/library/catalog/sfx.json`) into `public/shared/sfx/` as 48 kHz stereo wav,
loudness matched to -20 LUFS at their loudest 150 ms (peak capped at -1 dBFS). Licences: CC0-1.0 or owned (made in house) only.
Built by `reels/95/build_sfx_palette.py`; scored by `reels/95/apply_sfx.py` (backup `sections.bak-sfx1209`). Music bed off in all 60 specs.

| file | library id | licence | source | syncAt s |
|---|---|---|---|---|
| key-press-a.wav | px-key-press-1 | owned | procedural (vedit.providers.sfx) | 0.001 |
| key-press-b.wav | px-key-press-2 | owned | procedural (vedit.providers.sfx) | 0.001 |
| key-letter-firm.wav | wz-keyboard-letter-firm | CC0-1.0 | Wyzowl SFX Kit | 0.009 |
| key-return-medium.wav | wz-keyboard-return-medium | CC0-1.0 | Wyzowl SFX Kit | 0.009 |
| ui-click-kenney.wav | kn-ui-click-2 | CC0-1.0 | Kenney ui-audio | 0.01 |
| mouse-click-kenney.wav | kn-ui-mouseclick-1 | CC0-1.0 | Kenney ui-audio | 0.014 |
| swish-slide-light.wav | px-swish-light | owned | procedural (vedit.providers.sfx) | 0.08 |
| whoosh-slide-soft.wav | wz-whoosh-fast-soft | CC0-1.0 | Wyzowl SFX Kit | 0.099 |
| whoosh-push-soft.wav | wz-whoosh-medium-soft | CC0-1.0 | Wyzowl SFX Kit | 0.229 |
| whoosh-push-fast.wav | px-whoosh-fast | owned | procedural (vedit.providers.sfx) | 0.126 |
| swipe-wipe-firm.wav | wz-swipe-medium-firm | CC0-1.0 | Wyzowl SFX Kit | 0 |
| swipe-wipe-fast.wav | wz-swipe-fast-soft | CC0-1.0 | Wyzowl SFX Kit | 0 |
| zip-lift-soft.wav | wz-zip-in-soft | CC0-1.0 | Wyzowl SFX Kit | 0.294 |
| revwhoosh-lift.wav | wz-reverse-whoosh-short-soft | CC0-1.0 | Wyzowl SFX Kit | 0.336 |
| zip-iris-out.wav | wz-zip-out-soft | CC0-1.0 | Wyzowl SFX Kit | 0.032 |
| flip-iris-slow.wav | wz-appear-flip-slow | CC0-1.0 | Wyzowl SFX Kit | 0.407 |
| whoosh-cam-medium.wav | wz-whoosh-medium-medium | CC0-1.0 | Wyzowl SFX Kit | 0.209 |
| swipe-cam-slow.wav | wz-swipe-slow-soft | CC0-1.0 | Wyzowl SFX Kit | 0 |
| zip-enter-medium.wav | wz-zip-in-medium | CC0-1.0 | Wyzowl SFX Kit | 0.233 |
| whoosh-face-deep.wav | px-whoosh-medium-deep | owned | procedural (vedit.providers.sfx) | 0.35 |
| pop-chip-in.wav | wz-pop-medium-in | CC0-1.0 | Wyzowl SFX Kit | 0.011 |
| pop-chip-bubble.wav | wz-pop-small-bubble | CC0-1.0 | Wyzowl SFX Kit | 0.01 |
| pluck-chip.wav | kn-interface-pluck-1 | CC0-1.0 | Kenney interface-sounds | 0 |
| drop-chip.wav | kn-interface-drop-1 | CC0-1.0 | Kenney interface-sounds | 0 |
| pen-highlighter.wav | wz-writing-highlighter | CC0-1.0 | Wyzowl SFX Kit | 0 |
| pen-tick-marker.wav | wz-writing-marker-tick | CC0-1.0 | Wyzowl SFX Kit | 0.15 |
| pen-tick-fine.wav | wz-writing-pen-tick | CC0-1.0 | Wyzowl SFX Kit | 0.155 |
| chalk-tick.wav | wz-writing-chalk-tick | CC0-1.0 | Wyzowl SFX Kit | 0.165 |
| marker-ring-draw.wav | wz-writing-marker-draw | CC0-1.0 | Wyzowl SFX Kit | 0 |
| count-up-short.wav | wz-data-countup-short | CC0-1.0 | Wyzowl SFX Kit | 0 |
| count-tick.wav | wz-data-tick | CC0-1.0 | Wyzowl SFX Kit | 0.008 |
| tick-kenney.wav | kn-interface-tick-2 | CC0-1.0 | Kenney interface-sounds | 0 |
| tick-wood.wav | px-tick-wood | owned | procedural (vedit.providers.sfx) | 0.001 |
| shimmer-sparkle-short.wav | wz-shimmer-short-sparkle | CC0-1.0 | Wyzowl SFX Kit | 0.012 |
| shimmer-bright-short.wav | wz-shimmer-short-bright | CC0-1.0 | Wyzowl SFX Kit | 0.013 |
| revwhoosh-reveal.wav | wz-reverse-whoosh-medium-soft | CC0-1.0 | Wyzowl SFX Kit | 0.679 |
| paper-slide-a.wav | oga-paper-2 | CC0-1.0 | OpenGameArt 100 CC0 SFX (rubberduck) | 0.19 |
| paper-slide-b.wav | oga-paper-4 | CC0-1.0 | OpenGameArt 100 CC0 SFX (rubberduck) | 0.089 |
| impact-light.wav | wz-impact-light-firm | CC0-1.0 | Wyzowl SFX Kit | 0.011 |
| impact-soft.wav | wz-impact-medium-soft | CC0-1.0 | Wyzowl SFX Kit | 0.013 |
| impact-heavy-soft.wav | wz-impact-heavy-soft | CC0-1.0 | Wyzowl SFX Kit | 0.018 |
| impact-deep-soft.wav | px-deep-impact-soft | owned | procedural (vedit.providers.sfx) | 0.003 |
| success-soft.wav | wz-notification-success-soft | CC0-1.0 | Wyzowl SFX Kit | 0 |

## Fix pass (2026-12-09, after review)
No new image or sound files. `cd_readme.png` (already listed, from caps/95/real/cd_readme_m.png) is now on screen in s09_chrome v2.
New explainer variants in existing custom beats (kit tokens and the real Claude logo only): x_handoff "c" (round plate) and "d"
(to do list), x_keys "c" (pen tracks, no stage card or box behind the Claude logo), x_lanes "c" (two upright columns).
Reel 95 entries removed from out/v5_versions/_work/substitutes.json (backup substitutes.json.bak-fix1209): every slot now plays its own spec.

## Real Playwright showcase for s04_playwright and s04_clicks, v2 (2026-12-09)

Replaces the rejected 2x2 grid of seq_pw tiles in v2 only (backups: `*/v2.json.bak-showcase1209`). New real captures, no outside assets:

| asset | from | shows |
|---|---|---|
| seq_pw2/ (192 frames, 2560x1600) | caps/95/real/pw2_run/ (raw 2x screenshots + log.json), recorded by reels/95/capture_pw2/record.py, retimed by build_seq.py | a real Playwright (headless Chromium) run on two public automation practice sites: practicesoftwaretesting.com (Toolshop demo) home, click Contact, type a demo first name, last name and a demo email address, scroll, message, Send ("Thanks for your message!"), then demowebshop.tricentis.com/contactus filled and submitted ("Your enquiry has been successfully sent to the store owner."). Demo details only; no personal data. The cursor and ember click ripple were injected into the real page during the run. |
| seq_claude_pw/ (45 frames) | caps/95/real/claude_pw2/ (one real 2x frame per typed letter), reels/95/capture_pw2/claude_rec.py | real claude.ai (dedicated reel profile, history and name blurred) typing "Send my quote request to both suppliers", not sent. The prompt wording is ours, not a line from Ollie's script. |

Custom beat `custom/95/browser.tsx`: one big window over the real frames, a plain address bar with the run's real URLs (swaps with a page slide on the hop) and a CLAUDE IS DRIVING label with the real claude.icon.svg and playwright.svg logos.

## Clawd in the Playwright showcase, v2 (2026-12-09)

Backups: `sections/s04_playwright/v2.json.bak-clawd1209`, `sections/s04_clicks/v2.json.bak-clawd1209`, `custom/95/browser.tsx.bak-clawd1209`.

| asset | from | shows |
|---|---|---|
| seq_pw3/ (192 frames, 2560x1600, frames.json with the real mouse x,y per frame) | caps/95/real/pw3_run/ recorded by reels/95/capture_pw2/record_pw3.py (record.py with no injected cursor or ripple, mouse and target boxes logged), retimed by build_seq_pw3.py (pw2 anchors mapped through the logged events) | the same real Playwright run on practicesoftwaretesting.com and demowebshop.tricentis.com, without a drawn cursor, so Clawd is the pointer |
| custom/_shared/clawd.tsx | original, our own pixel design from reels/_batch/mascot/mascot_v2_pixel.js | Clawd, the pixel Claude Code character: rect-built crisp SVG, contact shadow, idle bob and blink, jump with crouch, stretch and spring squash, run cycle, type taps, stomp, cheer, carry |
| custom/95/clawd_pw3.ts | original | his track: tied to the real run (follows the real mouse, stomps Contact and Submit, taps the fields, treadmill run on scroll, the hop between sites) |
| sfx added | public/shared/sfx: pluck-chip (Kenney CC0), zip-lift-soft and impact-light (Wyzowl CC0), tick-kenney (Kenney CC0) | his hops, landings and footsteps |

## Showcase rebuild for s01, s08, s09, s10, s11, v2 (2026-12-10)

Backups: `sections/<sec>/v2.json.bak-rebuild1210` for s01_mcps, s08_hyperframes, s08_motion, s09_chrome, s10_tabs, s11_guide.
Capture scripts: `reels/95/capture_b/` (rec_hf.py, claude_rec.py, rec_chrome.py + mcpc.py, rec_guide.py, build_seq.py). All new
captures are our own recordings; no outside images. Sounds: existing files in public/shared/sfx only (Kenney / Wyzowl CC0, owned).

| asset | from | shows |
|---|---|---|
| seq_hfs1/, seq_hfs2/, seq_hfs3/ | caps/95/real/hf_studio (rec_hf.py) | the REAL HyperFrames Studio (npm hyperframes 0.10.28, `preview`, run locally, Google Chrome) on project caps/95/real/hf_project, a 10 s "5 MCPs" motion graphic written by Claude (Claude Code) for this reel in kit colours: Play, playhead scrub along the timeline, playback at 0.5x retimed. Cursor drawn into the page during the run (same script as pw2). |
| seq_claude_hf/ | caps/95/real/claude_hf (claude_rec.py) | real claude.ai (reel profile, names blurred) typing "Use HyperFrames to make a 10 second motion graphic: 5 MCPs every Claude user needs", not sent. The project was written by Claude Code, not by that claude.ai chat. |
| seq_cd4a/, seq_cd4b/, cd4_fav_wiki.png, cd4_fav_gh.png | caps/95/real/cd4_run (rec_chrome.py) | a REAL chrome-devtools-mcp 1.16.0 run (list_pages, select_page, take_snapshot, evaluate_script scroll, click, type_text, fill, click Submit, wait_for; log in mcp_calls.json) on a STAGED Google Chrome (fresh temp profile, no accounts) with three public tabs: Wikipedia "Model Context Protocol", github.com/heygen-com/hyperframes, selenium.dev web form. The demo name in the form was pre-filled by the script to stand for your half-done work. Favicons are the sites' own. |
| custom/95/chromewin.tsx | original | one big window over seq_cd4*: tab strip and address bar DRAWN from the run's real titles, URLs and favicons (screenshots carry no browser UI); CLAUDE CONNECTED badge; Clawd carries a plug on a cable and plugs it into a socket on the window (s09). |
| seq_guide/, guide_thumb.jpg | caps/95/real/guide/guide.html (written for this reel), caps/95/real/guide_run (rec_guide.py) | the 5 MCP setup guide OUTLINE page scrolled in Chrome. No guide existed; Ollie must confirm or replace it with the real one. |
| custom/95/x_dm.tsx | original | flat comment-to-DM explainer (not Instagram's UI): comment "MCP", DM from oliverknzght, Clawd carries the guide thumbnail into the DM. |
| seq_s01_pplx/, seq_s01_fc/ | caps/95/real/pplx_run3, caps/95/real/fc_scrape_run (the other agent's real runs) | short retimes for the s01 hook cuts (Perplexity answer, Firecrawl playground scrape result). s01 also reuses seq_pw3, seq_hfs3, seq_cd4b. |

## Final pass (2026-12-10, final1210)

Backups: every `sections/*/v?.json.bak-final1210`, `custom/95/*.tsx.bak-final1210`. Specs written by `reels/95/final1210/make_final.py`
(v1, v3, v4, v5 rebuilt on the real captures; v2 patched where the tightened gate failed). Carries: `tools/check_carries.py 95 [--fix]`.
Distinctness: `reels/95/check_anim.py`. Sounds: existing files in public/shared/sfx only (listed above and in custom/_shared/CLAWD.md).

| asset | from | shows |
|---|---|---|
| seq_rb_rv/ (155 frames, 2560x1600, frames.json with the recording second per frame) | caps/95/real/fc_reviews_run2 (reels/95/capture_rb/rec.py fctable, logged out, throwaway profile), picked by final1210/build_seq_rv.py | a real firecrawl.dev playground batch run: uk.trustpilot.com/review/buffer.com, /later.com, /hootsuite.com, columns Company / TrustScore / Reviews, Enrich all. Values only (no reviewer names or review text). |
| custom/95/win.tsx, chromewin.tsx, browser.tsx (edited) | ours | page sequences accept an optional `map` [[t, frame]] (and start, speed) to skip dead frames; without it they play exactly as before |

Price and review check (live pages fetched 2026-12-10, the values on screen):
| page | on screen | live | result |
|---|---|---|---|
| buffer.com/pricing | $5/month, $10/month | Essentials $5 /month, Team $10 /month (per channel) | match |
| later.com/pricing | $18.75 USD/month, $82.50 USD/month | Starter $18.75USD/month, Scale $82.50USD/month (billed yearly) | match |
| hootsuite.com/plans | $69 per month, Custom | Essentials $69 (annual billing), Enterprise Custom | match |
| trustpilot buffer.com | 4.2, 163 | TrustScore 4.2, 163 reviews | match (a first run scraped trustpilot.com and got 4.3 / 161, a cached older copy: that run was deleted, not used) |
| trustpilot later.com | 1.4, 353 | 1.4, 353 | match |
| trustpilot hootsuite.com | 1.3, 555 | 1.3, 555 | match |
Later and Hootsuite prices are their annual billing rates as the pages show them by default.

### final1210, gate round 2 (same day)
- custom/95/chromewin.tsx: optional `tabK` [[t, k, dur]] enlarges the drawn tab strip and address bar so the open tabs read on a phone (s09 on connect, s10 on "see the tabs"). Default 1, old specs unchanged.
- custom/_shared/clawd_entrance.tsx (backup clawd_entrance.tsx.bak-final1210): optional `speed` prop plays the whole entrance faster (default 1). Reel 95 uses 2.2 so each version's entrance lands and leaves inside the first hook cuts; sound offsets are divided by the same speed (make_final.py esfx).
- Entrances now: v1 car, v2 plane (MCP banner), v3 moto (was rocket; the dizzy crash read as idle), v4 skate, v5 surf; all exit.
- s01 hook cuts rechosen so every tile is a tool's real output, readable: v1 price table (Company + price), v2 Trustpilot reviews table and zoomed HyperFrames cards, v3 price rows landing, studio + timeline, the form being typed; v5 reviews table.
- s09: on connect the tab strip grows while each tab pulses (list_pages), then the form tab comes up and "Please quote" types in (cd4b frames 75 to 90). s10: Wikipedia, GitHub, Web form flip big on "see the tabs" (cd4b frames 0, 22, 30), then the real run to Submit.
