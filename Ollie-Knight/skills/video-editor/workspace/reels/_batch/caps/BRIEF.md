# Screen capture brief (read fully before starting)

Paths: `_batch` = `ROOT/reels/_batch`, where ROOT is the folder that holds `reels/`. This is the older brief for headless screen captures. Its recorder (`cap.mjs`, with `caps/probe.mjs`) is not part of this kit: write a small puppeteer scenario of your own with the same rules, or use the current tools, `node showcase/capture_web.mjs` (real page stills) and `python3 showcase/claude_real.py` (real claude.ai recordings). The format, privacy and checking rules below still apply to every capture.

You are producing the screen captures for ONE Instagram reel about one of Ollie's real AI tools. The reel is a split screen: your capture fills the TOP panel (1080x960 on a 1080x1920 phone video), Ollie talks in the bottom half. Your captures must show the real tool doing the thing he says, on real examples.

## What to deliver
For each scene listed in your task: `ROOT/reels/_batch/caps/<REEL>/s<scene>.mp4`
- 1440x1280 px (9:8), 30 fps, H.264, no audio. Length: at least the scene's approxSec plus 1.5 s. The main action should start within the first 0.6 s and be paced across the scene (what he says is given per scene; the on-screen action should match the order of his words). End on a still, readable result held for the extra time.
- Plus `caps/<REEL>/REPORT.md`: per capture, what is shown, whether it is the REAL tool UI driven live, a REPLAY of real output, or a RECREATION (say honestly which), what was frosted, and anything that could not be done.

## How to record: the headless capture tool (use this, nothing else)
`node ROOT/reels/_batch/cap.mjs <scenario.mjs> <out.mp4>` (run from any directory; put your scenario files in `caps/<REEL>/`). `cap.mjs` is not shipped in this kit (see the note at the top); what it does is described here so a replacement behaves the same.
It launches headless Chrome with a 720x640 CSS viewport at 2x, runs your scenario `export default async (page, h) => {...}` (puppeteer `page`), records from `await h.rec()` until the function returns, and writes the mp4. Helpers: `h.sleep(ms)`, `h.cur(x,y)`, `h.move(x,y,ms)`, `h.moveTo(sel,ms)`, `h.click(sel)` (visible cursor glide + click ring), `h.type(text)`, `h.frost(selector)`, `h.frostNumbers(rootSelector)`, `h.inject()` (call after every navigation, before recording, so the cursor and frost CSS exist). `caps/probe.mjs` shows a minimal scenario for screenshots (env URL, OUT, FULL, JS, DUMP).
Because the viewport is 720 CSS px wide, most web apps show their mobile layout: good, it is readable on a phone. Rules for legibility: the text that matters must be at least 22 CSS px tall at this viewport (use `document.body.style.zoom` or scroll/crop to the relevant region); do not show a whole dense desktop page. One idea per capture.
Do NOT use any `mcp__browser__*` tool, do NOT open a visible browser window, do NOT record the real screen. Headless only. Never touch port 4310 (the video editor server runs there).

## Real tool first
1. Best: drive the real tool's real UI live in the headless browser (local web apps, local dev servers on a free port, local HTML files, Electron renderers loaded as pages).
2. If the tool is a Claude Code skill or CLI (terminal output), build a terminal page (one self-contained HTML file, see style below) that REPLAYS REAL output: take the text from real past runs, logs, output folders, state files or by running the tool's read-only/dry-run mode now. Type the command with `h.type` pacing, stream the real lines. Do not invent results. Trim to the lines that matter.
3. If the real surface is a logged-in service that headless Chrome cannot reach (Notion, Discord, Google Calendar, WhatsApp, Meta, Drive): there is no login in headless Chrome and you must not try to obtain one. Pull the REAL content read-only (existing API keys in the project `.env` files, existing exports, logs) and render a faithful, clean recreation of that surface showing that real content. Mark it RECREATION in the report.
The planned shot list for your reel is given in your task (what each shot should show; ignore any camera and timing details written for a human).

## Privacy and on-screen rules (non-negotiable)
- Nothing sensitive may be readable in any frame: no real person or client names (other than "Ollie"), no emails, phone numbers, addresses, account ids, URLs with ids, tokens, bank details, message contents from other people, or anything from a client's business.
- NO NUMBER may be readable on screen: no digits, no money, percentages, dates, times, counts. Call `h.frostNumbers()` after every render/DOM change that brings new text (and before `h.rec()`), and re-call it after updates during recording (values that change live must be frosted the moment they appear: set a MutationObserver in the page that re-frosts, or frost the container). In pages you write yourself, avoid digits altogether (use words like "a few", bars, ticks) rather than frosting.
- Censor ONLY with the frosted blur (`h.frost`, class `__frost`). Never black boxes, never pixelation, never deleting the row so it looks fake. Frost the minimum: labels and structure stay readable so the viewer understands what the thing is.
- For text you generate in replays/recreations, swap real client or people names for the frosted original or a role ("the client", "setter", "closer").
- No dashes of the long kind (no em or en dash) in any text you write. UK spelling.

## Safety
Read-only. Do not send messages, post, publish, deploy, create or change anything in Notion, Discord, WhatsApp, Google, Meta, bank or any live account. Do not run a skill in a mode that writes to a live service. Local dev servers and local files are fine (stop any server you start). Do not modify the tools' source; if you need a tweak (a demo flag, bigger text), do it in the page at capture time. Disk is nearly full: keep under 60 MB total, delete temp files, never copy videos around.

## Terminal and recreation style (when you write a page)
Ainable monochrome only: night #0A0A0B, ink #0E0E10, graphite #45454A, mist #A8A8B0, bone #F5F5F7, paper #F6F6F4. Fonts: JetBrains Mono for terminal, Inter for UI, Fraunces for headings (Google Fonts link, wait for `document.fonts.ready`). Terminal: night background filling the whole 720x640 viewport, 22 to 26 px mono text, a simple prompt, a blinking block cursor, short lines (max about 44 characters, wrap by hand), generous line height. Recreations of branded apps keep the real layout but in these neutral colours (do not copy logos).

## Check your work (required)
After each capture: `ffmpeg -v error -y -i s<k>.mp4 -vf "fps=1,scale=480:-1,tile=6x2" -frames:v 1 s<k>_sheet.jpg` and Read the sheet. Confirm: text readable, the action follows the narration order, no digit readable anywhere, nothing sensitive, no blank or loading frames, duration long enough (`ffprobe`). Fix and re-record until true. Delete the sheets when done except one final sheet per capture (keep `s<k>_sheet.jpg`).
Your final message: a short list per capture (file, seconds, REAL / REPLAY / RECREATION, one line of what it shows) and any problem that needs a decision.
