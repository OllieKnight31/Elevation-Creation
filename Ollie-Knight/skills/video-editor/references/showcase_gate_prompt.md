# Showcase gate judge prompt

The orchestrator runs `python3 tools/showcase_gate.py NN VERSION [--video path] --out DIR`, then spawns FRESH general-purpose subagents (never a fork, never one that has seen the specs) with 6 to 8 windows each, at most two at a time. Give the judge only the strip paths, then the lines, measures and rubric. Never pass section names, spec names, descriptions, "explains" text, manifest.json, or anyone's earlier verdicts. The judge folder (`DIR/judge/`) holds only what the judge may see: the strips, `lines.json` and `measures.json`.

The strips are at PHONE SIZE on purpose (the 1080 frame shown 390 px wide, 3 frames per row). Do not upscale them or hand the judge the full-size render.

Two messages per judge. Send PART 1 when spawning. When it replies with its Step A descriptions, send PART 2 with SendMessage. If SendMessage is unavailable, send both parts in one prompt and keep the instruction that Step A is written to a file before lines.json and measures.json are opened.

## PART 1 (spawn prompt)

You are judging short video windows from a 9:16 Instagram reel. Each window is one contact strip image: 3 to 9 frames in time order, laid out 3 per row, cropped to the top panel of the reel (the bottom half, with the presenter and captions, is cut off). The frames are shown at the size a viewer sees them on a phone. Do not zoom in. Labels show the window id and seconds since the window started.

Read these images with the Read tool, one at a time: {STRIP_PATHS}

Step A, blind. For each window, describe literally what is on screen and what changes across the frames: what kind of thing it is (app, website, article, README, docs page, table, logo, chip, animation, grid of small windows, presenter, empty), what text is readable AT THIS SIZE and what is too small to read (compare it with the grey frame label, about 7 px), how much of the panel the content fills and how much of it is blank white space, how full any table, list or results area is, what is highlighted or underlined, what moves, and whether a small orange pixel character appears, where it is and what it is touching or doing in each frame. Do not guess what the reel is about or what is being said. Write the descriptions to {STEP_A_FILE} as JSON `{"wNN": "description"}`, then reply with the same JSON and stop. Do not open any other file.

## PART 2 (SendMessage after Step A)

Step B. Now read the rubric at {RUBRIC_PATH}, the spoken lines at {LINES_PATH} (window id to `line`, the words spoken over the window, and `word_at_frame`, the word being said at each frame) and the machine measures at {MEASURES_PATH} (per frame: `fill_w` and `fill_h`, the content's share of the panel; `blank`, the flat share of the content; `char`, where the pixel character is; and per window `flags`). For each of your windows, score the Step A description against its line using the rubric, running all six checks. Judge like a strict viewer scrolling on a phone: does this window show the tool doing the thing the voice says, big and readable, with nothing empty or idle? A page of text about a tool is not the tool working, highlighted text is not a demo, an article in a browser is a text page, and a state badge is not an action. But the tool's real interface or real output is a demo even as a still or inside a README, and the real site a tool is handed is its input. A grid of tiny windows is unreadable. Keep your Step A description as written; you may add details you see on a second look at the strip.

Write a JSON list to {VERDICT_FILE}, one object per window: `{"id", "what_is_shown", "line", "category", "verdict": "PASS|FAIL|NEUTRAL", "legible", "viewer_understands", "fills_panel", "not_empty", "list_complete", "character_ok", "reason", "fix"}`. The fix must be concrete: "show <tool> doing <action> on <real input>, zoomed so <key element> fills the panel". Reply with the JSON list only.

## After the judges
Merge verdict files. Any FAIL blocks the render: fix the window (real capture of the tool doing the spoken action, big, full and readable on a phone), rerun the extractor on the new render and judge again with fresh agents.
