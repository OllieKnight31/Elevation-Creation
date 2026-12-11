# Showcase gate rubric (blocking)

Ollie's rule: the top panel must show the tool actually doing what the voice says, big enough to follow on a phone. A page of text with highlighted words is not a showcase. A window that is technically real but small, empty or unreadable on a phone is not a showcase either.

Judge each window in two steps. Step A is blind: describe only what is literally on screen. Step B: read the spoken line, the word spoken at each frame and the machine measures, then score.

## What you are looking at

Every strip frame is the top panel at PHONE SIZE: the full 1080 px reel frame shown 390 px wide, as on an iPhone held in the hand. Judge legibility at exactly this size. Never zoom in, and never count text you can only decode by peering at a few pixels. You can read tiny text that a person scrolling a feed cannot. Use the grey frame label at the top of each frame ("wNN frame 1/5 +0.2s") as the size ruler: its letters are about 7 px tall. Text whose letters are no bigger than the label is SMALL. Text visibly bigger than the label (about 1.2 times or more) is READABLE.

## How to read a strip

- Frames are samples about 0.4 to 0.7 s apart. An action can fall between two frames: infer it from the change (a home page then a contact page means a click happened; a field empty then filled means typing). Do not fail a window because the exact instant of a click is not in a frame.
- Frames that show only the presenter are cutaways. Inside a window that otherwise shows a showcase, skip them: they neither pass nor fail the window.
- Windows under about 1.2 s are slices of a longer scene (often a transition into or out of it). Judge what they show; do not fail them for not finishing an action or a line within the slice.
- A lead-in line ("think of it like...", "so...") may be covered by the setup beat for the action that follows: the job being typed to Claude, the tool's window opening. Do not fail a setup beat for not yet showing the result the next line delivers.
- Judge camera and size by the showcase frames as a whole and by the frames on the key words. One wider frame between zoomed actions is fine when the cursor or character marks where the action is.

## Categories

**DEMO (pass).** The named tool visibly performing the action the line describes, or its real output or result, legible at phone size. Counts as DEMO:
- the tool's own app, studio, editor, timeline, terminal or browser session in use, or a film of it in use;
- the real result it produced (the finished animation, the filled sheet, the scraped data);
- a real screenshot, screen recording or promo film of the tool's OWN interface (its studio, editor, timeline, dashboard, browser session) or of real output it made, even when that image sits inside a README or a website. The test is what the viewer looks at: the product image is the focus, not the words around it. A still of the real interface counts; it does not have to play. A product video, launch film or its poster frame counts too when it pictures the tool's screens or what it makes (app windows, rendered scenes, cards of output); it is only a banner (LOGO/TEXT) when it is a slogan or logo with no product imagery.
- the real website or page the tool is acting on, when the line is about GIVING the tool a web address, a page or a site. The site shown whole like a browser view (nav, hero, layout visible) is the example input, even if it is the tool's own site and even if a small mark sits on one phrase. Zooming to that site's hero headline is still showing the site, and a short underline under its hero subtext does not change that. It turns into PAGE when the window zooms into a paragraph of copy, an FAQ or a feature list so the viewer is reading claims, or when the line is not about handing over a page at all.

**EXPLAINER (pass only for ideas).** An animation that depicts the action happening (things moving, filling, flowing), not just words. Allowed when the line states an idea or benefit and no single named tool action is being claimed. If the line names a tool doing something specific, an explainer alone is not enough when a real capture could show it.

**PAGE (fail).** A README, docs page, FAQ, landing or marketing page used to tell the viewer about the tool, or any page where text is highlighted, ringed, underlined or marked so the viewer reads a claim. Also an ARTICLE VIEW: a browser sitting on an encyclopedia, wiki, blog, news or docs article, where what the viewer sees is columns of paragraph text. That is a text page, even if the tool is meant to be connected to that browser, unless a visible action happens on it (see check 4). Exceptions: the line is literally about that page's content, or the page is the input the tool is being handed (see DEMO).

**LOGO/TEXT (fail).** Logos, repo name chips, star counts, badges, stamps, labels or words alone standing in for an action. Short exception: a name card of no more than about 1.5 s on the line that only introduces the tool by name ("First up, X") is NEUTRAL, not a fail, as long as the very next window shows the tool working.

**IRRELEVANT (fail).** An action is shown but not the one being said, or it is unreadable: tiles too small, a grid of mini windows, crops where the viewer cannot tell what is happening.

**NONE (neutral).** The top panel is empty or shows only the presenter. Not a showcase; report it, no fail.

## Checks on every window

1. **Phone legibility.** At phone size, can a viewer tell what kind of thing it is and what is happening? Then: is the KEY TEXT readable? Key text is the text the spoken line depends on: a typed request, a search query, an answer, table values, a result or confirmation message, an article the tool is reading. If the line's point lives in that text, it must be READABLE (by the ruler above) in the frames where it matters. If the line's point is visual and recognisable by shape (an editor with clips on a timeline, a video or animation playing, a cursor clicking a button, a form filling, boxes appearing), small labels are fine. Several small windows side by side, each under roughly half the panel width, fail.
2. **Viewer understands.** Would a viewer who has never heard of the tool understand what it does from this window alone?
3. **Action matches the words.** The motion or result matches the verb in the line (clicks, types, scrolls, pulls, writes, plays, looks up). Use the word spoken at each frame: the best windows show one action per word, landing on that word. When the line LISTS concrete things the tool handles or produces ("pages, prices and reviews", "tabs and work"), every listed thing must be visibly shown somewhere in the window. One missing item is a FAIL (IRRELEVANT). Comparisons and figures of speech are not claims and need not be shown: in "looks like it came straight out of X" or "think of it like Y", X and Y are never required on screen.
4. **Camera on the action, no white space.** The window must fill most of the top panel (machine flag FILL means it does not: FAIL). Inside the window, the content that matters (the input being typed into, the button being clicked, the rows being filled, the answer) must be big and central, zoomed if needed. FAIL when, across the window, the viewer mostly sees a big white card with the action happening in a small strip of it: a lone search box or prompt line floating in white space, a page shown at full desktop width so its text is SMALL, or a page that is mostly white while it loads. A full-size web page counts only when its layout itself is the point (a site handed over as input, a hero, a shop page being clicked through with a visible cursor). NOT white space: the white background of a form being filled field by field, when the field being typed into and its text are readable; a request being typed into a chat box when the typed words are READABLE and the box spans most of the card (that is the job being handed over, a valid beat); a rendered video or editor filling the panel. A state change shown only by a badge, pill, chip or small status light (CONNECTED, DONE, a tick) is not a visible action.
5. **Emptiness.** Only for data views that are meant to hold results: a results or answer area, table, sheet, list or feed. Editor timelines, canvases, forms being filled and chat boxes are not data views; an editor timeline with sparse clips is normal. For a data view: estimate how much of it is filled with real content. FAIL if it is more than half blank (empty rows, empty cells, a blank answer area, a spinner or loading state) in a third or more of the frames, or at the frame where the line names what it holds, or if its rows are unreadable at phone size (check 1). A table counts by its visible rows: count filled rows against all visible rows.
6. **Character.** Only when the small pixel character (a blocky orange creature) appears; the machine measures report where it is in each frame (x, y as a share of the panel; y above 0.6 is the lower part of the panel, next to the presenter). Every appearance must be one of:
   - (a) its opening entrance, running or jumping in;
   - (b) acting ON the on-screen content as a play on the spoken word at that frame: it is the cursor that clicks on "clicks", taps keys on "types", hauls the page on "pulls", pushes the plug on "plugs", presses send on "send", carries the result to where it goes on "sends it over". When it plays the cursor, standing on the field being typed into, the link or button just pressed, the page or site it just arrived on, or the result that just appeared counts as acting, in every frame of that run;
   and every mood or emote (angry, excited, cheering, sleepy, surprised) must have a visible cause on screen at that moment (it cheers because the status just turned to connected, not for nothing).
   FAIL the window when the character: sits or hovers beside the content without touching what the line is about (random placement, an idle corner); just holds or carries an object with no action that matches the word; stands in the lower part of the panel or near the presenter without acting on content there; emotes with no cause; or carries the machine flag CHAR_FACE. Frames where it is visibly moving between two actions are fine.

A window passes only if its category is DEMO, or EXPLAINER where allowed, AND checks 1 to 6 all pass. Machine flags (FILL, CHAR_FACE) are hard fails for any window that is not NEUTRAL.

## Fix wording
Concrete, in this shape: "show <tool> doing <action> on <real input>, zoomed so <key element> fills the panel". For emptiness: "start on the filled rows" or "crop to the filled rows". For a missing list item: "add <item> on the word '<item>'". For the character: "move it onto <element> on '<word>'" or "cut it".

## Output per window
`{"id", "what_is_shown" (Step A), "line", "category", "verdict": "PASS|FAIL|NEUTRAL", "legible": bool, "viewer_understands": bool, "fills_panel": bool, "not_empty": bool, "list_complete": bool, "character_ok": bool|null (null when no character), "reason" (one sentence), "fix" (concrete, see above)}`

## Calibration record (tight1210, 2026-12-10)
Orchestrator note: the window-by-window set lives in the reel's gate report, not here, so judges stay blind.
11 human verdicts, 20 phone-size windows, fresh blind two-step judges each iteration.
- Iteration 1: 7/11. Iteration 2: 9/11 (frame sampling, cutaways, short slices, data-view-only emptiness, comparisons exempt). Iteration 3: **10/11** (readable from 1.2x the label, setup beats, one wider frame allowed, character as cursor, windows up to 8 s).
- Full run on the preview with this rubric: 4/5 of its human verdicts reproduced.
