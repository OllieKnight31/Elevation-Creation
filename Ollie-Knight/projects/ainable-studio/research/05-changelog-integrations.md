# Tella — Changelog & Integrations (verbatim capture)

Sources (fetched 2026-09-07):
- `https://www.tella.com/docs/changelog.md` — 108 release entries, Nov 30 2022 → Sep 4 2026
- `https://www.tella.com/docs/changelog/mac-app.md` — 102 entries
- `https://www.tella.com/docs/changelog/windows-app.md` — 31 entries
- `https://www.tella.com/docs/help/integrations/*`, `/docs/mcp-server`, `/docs/webhooks`, `/docs/quickstart`, `/docs/authentication`, `/docs/rate-limiting`, `/docs/versioning`, `/docs/embed-api`, `/docs/media-library-api`, `/docs/ai-onboarding`
- Embed guides under `/docs/help/embed-videos/*` and `/docs/help/sharing/embed-*`

**Total changelog entries captured: 241** (108 web + 102 macOS + 31 Windows)

---
---

# PART 1 — WEB / PRODUCT CHANGELOG (108 entries, verbatim)

> Format note: each entry is wrapped in `<Update label="DATE">` in the Mintlify source. Reproduced verbatim below, unmodified.

# Product Changelog

> All our latest features, fixes, and improvements.

<Update label="September 4, 2026">
  ## Join your team's workspace, richer editing for agents, and steadier timeline edits

  Sign up with a work email and Tella now finds the workspace your team already uses, agents get a visual overview of your videos and can make many changes in one go, and a round of editor and playback fixes.

  * **Join your team's workspace**: Sign up with a work email that matches an existing workspace and Tella offers to join it instead of creating a new one. Owners approve or dismiss requests from Settings → Members → Requests, can let anyone on the domain join automatically from Settings → Security, and can verify the domain so new colleagues land in the right workspace. Already in Tella? Find and join matching workspaces from the workspace switcher. [Learn more](/docs/help/admin/join-an-existing-workspace)
  * **Storyboards in the API and MCP**: Get a 16-frame visual overview of a video, clip, or source over any time range, and let agents inspect publicly shared videos too. [MCP reference](/docs/mcp-server)
  * **Batched video edits**: Add, update, and remove overlays, effects, sound effects, and layouts in one request. Agents can also apply your saved favorite layouts, set transitions, and choose Auto size for a video. [MCP reference](/docs/mcp-server)
  * **Automatic zooms after recording**: Turn on **Auto-apply zooms** in Preferences to add click-based Auto Zooms as a recording finishes, using the zoom intensity you last chose. [Learn more](/docs/help/editing/add-a-zoom#apply-zooms-automatically-after-recording)
  * **Video overlays at their full length**: Adding a video from your library as an overlay now keeps as much of the clip as fits in the scene, instead of stopping after five seconds. [Learn more](/docs/help/editing/media-overlays#add-an-overlay)

  ### Updates

  * **Cursor spring controls**: Movement tilt and Click spring sliders join the animated cursor settings, each with its own on/off toggle.
  * **Faster animated backgrounds**: Animated video backgrounds now load in a fraction of the time in the editor.
  * **Specific preview guidance**: When the preview cannot start on an older Safari or without a hardware graphics adapter, the editor now says exactly what to do — update Safari or use Chrome, or enable hardware acceleration — and offers a support shortcut. [Learn more](/docs/help/troubleshooting/video-slow-to-load-editor#if-tella-cannot-show-the-video-preview)
  * **Tab titles**: The browser tab title updates when you rename a video.

  ### Bug fixes

  * **Timeline edits**: When you trim a cut, zoom, effect, or layout, the playhead now stays where you left it while the preview follows the edge you're moving. [Learn more](/docs/help/editing/trim-and-split-clips#trim-the-start-or-end)
  * **Overlays and subtitles around cuts**: Overlays fully removed by a cut no longer appear later in the video, and subtitles on audio layers now show in the editor.
  * **Sped-up playback**: Speech stays intelligible at 2x and 3x in the new editor instead of turning to mush.
  * **Playback controls**: A quick pause and play no longer leaves the video frozen, small backward seeks no longer stall the new editor, switching from Layout to Style pauses playback properly, and animated cursors always glide back to their starting position at the end of a loop.
  * **Transcript panel**: The language picker no longer covers the search bar or the Find Mistakes buttons.
  * **Account email changes**: Changing your account email now requires a confirmation code sent to the new address. [Learn more](/docs/help/account/change-email)
</Update>

<Update label="August 28, 2026">
  ## Animated cursors, multi-layer editing, and clip muting

  Give your cursor its own motion style, edit several overlays as one group, and mute a clip without touching its volume controls — plus feature requests in support chat and a round of editing, playback, and export fixes.

  * **Animated cursor controls**: Choose the cursor style and size, tune movement smoothing and click ripples, fade it while inactive, return it at the end of a loop, and add motion blur or shrink the camera during zooms. The same settings are available through the API and MCP.
  * **Edit overlays together**: Cmd/Ctrl-select several overlays to move, split, copy, and paste them as a group while keeping their timing, spacing, and stacking. Visual overlays can also be dragged between tracks or moved up and down, with clearer edge snapping and alignment guides. [Learn more](/docs/help/editing/multi-track-timeline)
  * **Mute a clip**: Right-click a clip or open its ⋯ menu to mute or unmute all of its audio in one undoable step. [Learn more](/docs/help/editing/adjust-audio-levels#mute-an-entire-clip)
  * **Request a feature in support chat**: The AI assistant now includes an **I'd like to request a feature** shortcut and a guided form, so you can send an idea directly to the support team without leaving the conversation. [Learn more](/docs/help/support/ai-assistant#requesting-a-feature)

  ### Updates

  * **Text backgrounds that follow every line**: Multiline text backgrounds now hug each line instead of drawing one large box around the whole text area, with smooth joins and shadows across the shape. [Learn more](/docs/help/editing/text-overlays#add-a-background-box)
  * **Highlights and blurs during zooms**: Add a highlight or blur while zoomed in and it now appears in the visible part of the frame, ready to drag, instead of landing off-canvas. [Learn more](/docs/help/editing/blurring-and-highlighting#use-blur-and-highlight-with-crops-layouts-and-zooms)
  * **Clearer preview failures**: If the editor preview cannot start, it now explains whether the browser, graphics, or media is the problem and offers Retry or, when available, a switch to the Classic editor instead of leaving a blank canvas. [Learn more](/docs/help/troubleshooting/video-slow-to-load-editor#if-tella-cannot-show-the-video-preview)

  ### Bug fixes

  * **Editor connection interruptions**: Brief network changes or realtime service restarts no longer block editing. The editor keeps syncing changes in the background and reconnects automatically.
  * **Remove buffers**: Removing start and end buffers no longer mistakes a pause in the middle of a clip for trailing silence and cuts into the next sentence. [Learn more](/docs/help/editing/edit-a-video#step-2-use-ai-cutting-tools-optional-faster)
  * **Cursor motion across cuts**: Animated cursors now glide across cuts using your chosen smoothing instead of jumping to the next position.
  * **Cursor icon changes**: Animated cursors now follow sustained pointer changes, such as hovering over a link, while filtering out brief icon flicker and preserving changes around clicks. Chrome tab recordings also preserve zoom-in and zoom-out pointers, and the macOS Tahoe and Golden Gate styles now use accurate system artwork, colors, and shadows.
  * **Firefox editing**: Video playback in the editor stays in order on Firefox, and unsupported video formats report a useful error instead of retrying forever. [Learn more](/docs/help/troubleshooting/video-slow-to-load-editor#if-tella-cannot-show-the-video-preview)
  * **Script and subtitle panels**: The final lines can scroll clear of floating controls, and a ready clip's script stays editable while another clip is still being transcribed. [Learn more](/docs/help/editing/edit-the-transcript-of-a-tella-video#accessing-the-transcript)
  * **Playback from the beginning**: Seeking back to the start no longer leaves the editor stuck loading or lands several seconds ahead.
  * **Exports**: Untitled videos now finish exporting and send a download email, while damaged optional overlays are skipped instead of failing the whole video. [Learn more](/docs/help/account/notification-settings#export-notifications)
  * **Smaller editor windows**: Auto Layouts keeps its Generate button available on short screens. [Learn more](/docs/help/editing/use-auto-layouts#how-to-generate-auto-layouts)
</Update>

<Update label="August 21, 2026">
  ## Adaptive zooms for everyone, a rebuilt recorder toolbar, and support in one conversation

  Auto Zoom now follows your clicks by default, the web recorder's camera controls and speaker notes have a proper home, and the AI assistant and our support team finally share one thread — plus a new set of free tools, and a round of editor and export fixes.

  * **Adaptive zooms by default**: The Adaptive auto-zoom style — zooms that follow the clicks in your recording instead of a fixed rhythm — is now available to everyone and selected by default. Subtle, Moderate, and Intense are still in the picker, and if you've already chosen one, it stays.
  * **A better web recorder**: Camera controls while sharing your screen now live in one settings popover — background effects, blur strength, fit/fill, and mirror together in the same place. Speaker notes can be resized, hidden, and brought back, and the teleprompter gains play/pause, picks up from wherever you scroll, and reads at 120, 160, or 200 words per minute. Your notes height, text size, and speed are remembered for next time.
  * **One support conversation**: Your chat with the Ask AI assistant is now saved to your account rather than a single browser, so it's there when you come back or switch devices. When you hand off to a human, the whole conversation goes with you, and the team's reply lands back in that same thread with an unread badge instead of only arriving by email. [Learn more](/docs/help/support/ai-assistant)
  * **Free tools**: A new directory at [tella.com/tools](https://www.tella.com/tools) gathers every free tool in one place, including a video speed changer, an online teleprompter, and video compressors for [Discord](https://www.tella.com/tools/video-compressor-for-discord) and [email](https://www.tella.com/tools/compress-video-for-email). They run entirely in your browser; nothing is uploaded. [Learn more](/docs/help/tips/compress-videos-for-discord-and-email)

  ### Updates

  * **Waveforms on long recordings**: The editor now draws timeline waveforms progressively for the part of the video you're looking at, instead of decoding the whole recording up front, so hours-long videos stay responsive.
  * **System appearance in the command menu**: A **Use system appearance** action lets you switch Tella back to following your device's light or dark setting without opening preferences.
  * **Sharper AI features**: Auto Layouts, video Q\&A, Find Mistakes, chapters, and titles now run on newer models.
  * **Crop on smaller screens**: The crop window's Position and Size controls move into a ⋯ menu when there isn't room for them inline, instead of wrapping.

  ### Bug fixes

  * **Exports starting black**: Exported videos now show their first frame immediately instead of opening on a brief empty moment.
  * **Audio across format changes**: Recordings that change sample rate or channel count partway through no longer drop a fragment of audio at the boundary.
  * **Blurs and highlights around cuts**: Blurs and highlights now line up with the timeline after cuts are removed, stay visible on the final frame when playback stops at the end of a scene, and one added at a playhead parked inside a cut starts where the footage resumes.
  * **Screen Fit on Auto-ratio layouts**: Fit stays available on later full-screen camera bubble sections, so you don't lose the crop you set.
  * **Upload progress**: A partly finished upload no longer reads "100%" — the percentage is rounded down, so 100% means done.
  * **Seeking during playback**: Seeking no longer waits on video segments already being downloaded, so scrubbing lands where you asked without stalling.
  * **Editing in Firefox**: Videos in formats Firefox supports now play smoothly and in the correct order in the new editor instead of appearing blank, stalling, or replaying finished frames out of order. If Firefox cannot decode a format such as HEVC, the editor now explains the problem and suggests using Chrome or the classic player.
  * **Stuck transcripts**: A recording whose transcript failed to save now reports the failure and offers to transcribe again, instead of sitting on Loading indefinitely.

  ### API & MCP

  * **Batched edits**: A new `apply_video_edits` tool and `POST /v1/videos/{id}/edits` endpoint apply up to 200 sound effects, text overlays, zooms, blurs, highlights, and media overlays as a single edit. [MCP reference](/docs/mcp-server)
  * **Accurate click events**: `get_mouse_events` now reports a click once, at the moment the button goes down, instead of repeating it for every sample of a drag. Cursor positions are unchanged.
</Update>

<Update label="August 19, 2026">
  ## Backgrounds for text overlays, and waveforms back on sound effects

  Put your text on a solid background box with its own shape and shadow, and see the waveform inside every sound effect clip again.

  * **Text overlay backgrounds**: Text overlays can now sit on a solid background, with a Regular or Squircle shape and the same shadow presets used elsewhere in the editor. The shape and shadow controls appear once a background is set, and one click removes the background again. Backgrounds carry through the preview, exports, and duplicated videos, and are available through the API and MCP.
  * **Waveforms on overlay clips**: Sound effect and video overlays draw their waveform inside the card again, so lining a sound up with what's happening on screen isn't guesswork. Sounds from Tella's library show their waveform the moment you drop them on the timeline.

  ### Bug fixes

  * **Loom imports**: Imports that spun forever and left an empty library now finish. If one of yours got stuck, run the import again.
  * **Recorder errors**: When a camera or microphone can't be opened — because another app has claimed it, or a Continuity Camera drops mid-setup — the recorder now says so instead of sitting there with no camera.
  * **Menus behind notifications**: Dropdown menus opened while a notification is on screen no longer render underneath it.
</Update>

<Update label="August 14, 2026">
  ## A sound effects library, custom fonts, and every layout in one place

  Drop in a sound from Tella's own library, bring your brand's typefaces into text overlays, and browse the full set of layouts in one sheet — plus a big round of timeline, overlay, and export improvements.

  * **Sound effects library**: The Sound Effects panel now includes a library of Tella sounds, grouped into Interface, Transitions, Reactions, Atmosphere, and Everyday. Hit play on a tile to hear it, or click the tile to drop it on the timeline at the playhead. [Learn more](/docs/help/editing/sound-effects)
  * **Custom fonts for text overlays**: Upload your own `.ttf` or `.otf` fonts to a personal or workspace library, search and preview them, and use them in any text overlay. Your fonts carry through the editor preview, duplicated videos, and exports.
  * **Browse all layouts**: A new **Browse all** button in the Presets header opens a sheet listing every layout in one scroll, grouped under the same family names, with anything new gathered at the top — dozens of layouts instead of the handful of tiles the panel has room for.
  * **Background and borders across the whole video**: Background, shape, and border style now apply to the entire video by default, with a **this clip only** checkbox when you want one clip to differ.

  ### Updates

  * **Text alignment**: Text overlays can be aligned left, center, or right, both on the canvas and in the preview.
  * **Smooth blurs and highlights**: Blurs and highlights now offer Smooth or Hard cut transitions, so they fade in and out instead of snapping on. Existing masks keep their current hard cut.
  * **Rotate overlays**: Image and video overlays can be rotated on the canvas.
  * **Timelines on long videos**: The editor timelines stay readable on hours-long recordings — the time ruler thins out as you zoom, the waveform reads as a clean silhouette instead of dense noise, and the transcript row collapses on videos with no speech.
  * **Reset all, on every tool**: Every timeline toolbar now ends with the same ⋯ menu containing a reset for that tool, and each reset shows an undo toast so one click is never a dead end.
  * **Named backgrounds**: Built-in solid, gradient, image, animated, and shader backgrounds now have real names, shown on hover in the background picker.
  * **Overlay panel**: The Effect panel is now called **Overlay**, matching what it actually holds — text, media, sound effects, highlights, and blurs.
  * **Chrome extension**: Cancelling or restarting a recording now asks for confirmation first, and tab recordings capture cursor movement and clicks alongside the video.
  * **Clearer clip upload states**: Preparing, uploading, and finished states use consistent icons and copy, including progress across multiple files.
  * **Faster Layout mode**: Editing in Layout mode no longer slows the editor to a crawl on longer videos.
  * **API and MCP**: Text overlays, microphone and system audio volumes, and transcript word corrections are now available to agents, alongside a new consolidated timeline read and clip-level mouse events. Errors also carry structured codes, so a client can tell a retryable failure from a fatal one. [MCP reference](/docs/mcp-server)

  ### Bug fixes

  * **Export sync**: Downloaded videos no longer play with the video running two frames ahead of the audio.
  * **Uploads on slow networks**: Browser uploads that used to freeze at 0–2% on slow or flaky connections now retry and finish.
  * **Find Mistakes on long recordings**: Videos longer than about an hour now return real results instead of reporting no mistakes found.
  * **Adding an existing clip**: Picking a clip through **Add clip → Select from existing** no longer fails after you've removed a clip from the video.
  * **Camera resolution**: The Chrome extension no longer hides 1080p after a momentary camera hiccup.
  * **Playback and exports**: Recordings containing an empty segment now play and export instead of failing outright.
  * **Exporting with overlays**: Export waits for overlay media to finish uploading, instead of starting without it.
  * **Short editor windows**: The layout picker and editor chrome stay usable on short screens.
  * **Comments**: Long commenter names no longer push the timestamp onto a second line, and times read compactly ("22h ago").
  * **Embeds**: Embedding and oEmbed now work with `/view` links and bare video IDs.
</Update>

<Update label="August 7, 2026">
  ## Faster embeds, snappier subtitle editing, and a media library API

  Embedded videos load quicker and pull far less data before anyone presses play, subtitle editing stays responsive in long videos, and your media library is now available through the public API and MCP.

  * **Faster embeds**: Embedded videos now load on a lean page built just for embeds, with the poster image prioritized and pre-play buffering capped. An idle embed downloads roughly a third of what it used to, and the first frame appears noticeably sooner.
  * **Snappier subtitle editing**: Clicking a word, seeking, playing, and saving edits in the subtitle editor stay fast in long, word-heavy videos instead of slowing down as the transcript grows.
  * **Media library in the API**: Browse and manage your media library through the public API and MCP. List and remove every kind of item — images, videos, sound effects, music, and LUTs — and add images, videos, and sound effects from your uploads. Anything you add is available in the editor's Media library and Sound effects panels, and can be dropped straight into a video.

  ### Updates

  * **Better AI title emoji**: Auto-generated titles now only pick an emoji that reflects what the video is about, never one inferred from the speaker's name.
  * **Page size in video listings**: Listing videos through the public API and MCP now honors the limit you ask for instead of always returning 15.

  ### Bug fixes

  * **Seeking past cuts**: Seeking in the editor now lands exactly where you asked, instead of jumping to a nearby point when the playhead crosses a cut.
  * **MCP connections**: Stricter MCP clients, including Codex CLI, can now connect to Tella's MCP server instead of failing during setup.
  * **Recording uploads**: Fixed a processing failure that could stop high-detail screen recordings from finishing their upload.
  * **Studio Voice**: Enhanced audio is now saved per recording, so a hiccup on one clip no longer re-runs enhancement on the clips that already finished.
</Update>

<Update label="August 6, 2026">
  ## Tella in Claude's Connector Directory

  Tella is now available in [Claude's Connector Directory](https://claude.ai/directory/tella). Connect your workspace without copying an MCP URL or editing a config file, then ask Claude to browse and manage videos, edit clips, organize playlists, export videos, and more.
</Update>

<Update label="August 4, 2026">
  ## Text Layers

  Add titles, labels, captions, and callouts directly on top of your recording. Type on the canvas, then customize the font, color, size, position, timing, and transition — and layer multiple pieces of text wherever you need them. [Learn more](/docs/help/editing/text-overlays)
</Update>

<Update label="July 31, 2026">
  ## Variable fonts for text overlays, a new Perspective layout, and more

  Style your text with a bigger font library and fine-grained weight and width control, reach for a new 3D-tilt layout, and frame your camera exactly how you want while recording — plus editing refinements and a batch of fixes.

  * **Variable fonts for text overlays**: Text overlays now use an expanded font library with full variable-font control. Pick a named weight (like SemiBold · 600) and width (like Condensed · 82), scrub the exact values, and see each option previewed in its own typeface.
  * **Perspective layout**: A new **Perspective** layout adds a subtle 3D tilt to your camera and screen, available in the layout picker with its own thumbnail.
  * **Frame your camera while recording**: A new fit/fill toggle in the recorder's camera preview lets you choose whether your camera fills the frame or fits inside it.

  ### Updates

  * **Confirm before cancelling a recording**: The web recorder now asks for confirmation before you cancel a recording, so you can't lose one by accident.
  * **Clearer recording storage errors**: When your browser runs out of storage mid-recording, Tella now stops cleanly and explains what happened instead of failing silently.
  * **Raw recording exports per scene**: The **Raw recordings (with cuts)** export now delivers separate camera and screen files for each scene, grouped into numbered folders.
  * **Remove uploaded backgrounds**: You can now delete your own uploaded backgrounds from the style picker.
  * **Scrubber thumbnails**: Hovering the timeline on the view and embed pages now previews the frame under your cursor.

  ### Bug fixes

  * **Transparent WebM overlays**: Transparent WebM video overlays now keep their transparency instead of rendering on a solid background.
  * **ProRes 4444 overlays**: ProRes 4444 overlays now display correctly in the editor.
  * **Exports from 10-bit sources**: Videos with 10-bit source footage no longer export as blank frames.
  * **SVG images**: SVG images now render in your video instead of dropping the frame.
  * **Silent sections**: Videos with sections that have no audio now render reliably.
  * **Playback speed shortcut**: The spacebar keeps controlling playback after you pick a playback speed.

  ### API & MCP

  * **Captions in the API**: The public API and MCP now expose caption settings and can download rendered subtitle files (SRT and VTT).
  * **Background catalog**: Browse and apply Tella's built-in backgrounds through the public API and MCP.
  * **Auto crop**: Turn on auto crop for your videos through the public API and MCP.

  ### Support

  * **Close your own tickets**: You can now mark your own support tickets as resolved from the support portal when you've sorted things out.
</Update>

<Update label="July 24, 2026">
  ## Export raw recordings, select all your videos, connect your AI tools, and more

  Export your original camera and screen recordings with cuts applied, select every video at once, and set up Tella in your favorite AI tools — plus editing improvements and a batch of fixes.

  * **Export raw recordings**: A new **Raw recordings (with cuts)** export gives you separate camera and screen video files with your timeline cuts applied and no layout, crop, overlays, or effects. Optionally keep studio sound applied.
  * **Select all videos**: A new **Select all** button in the selection bar fetches and selects every video across My videos, Workspace videos, playlists, and Trash. Press **⌘A** to select the videos already loaded on the page.
  * **Connect Tella to your AI tools**: A new **Tella MCP** settings page walks you through connecting ChatGPT, Claude, Cursor, Codex, and other MCP clients, with copy-ready setup commands. Linear and Notion now live under a dedicated **Connections** page.

  ### Updates

  * **Remembered library sort**: Your chosen library sort order now sticks across visits.
  * **Transcript selection**: In the trim transcript editor, double-click to select a word and triple-click to select a whole sentence.
  * **Media length limits**: Media and B-roll sections can no longer be dragged longer than their source, so clips stop unexpectedly looping.
  * **Requests on expired trials**: Recipients with an expired trial can still record and fulfill a pending Request from you.
  * **Export email links**: Export notification emails now include a link to your notification settings.

  ### Bug fixes

  * **Playback speed**: The view page no longer resets playback speed to 1x when the video source reloads.
  * **Volume when splitting**: Splitting a section now keeps each part's media volume.
  * **Emoji in text**: Emoji now render in text overlay layers.
  * **Subtitles in more languages**: Subtitles in scripts like Devanagari now render correctly instead of showing empty boxes.
  * **Transparent overlays**: Transparent ProRes overlays now render correctly.
  * **GIF exports**: Small GIF exports are no longer cropped at the corners.
  * **Video titles**: An empty AI-generated title no longer wipes your video's existing name.
  * **Library refresh**: Bulk delete and restore now update your library right away.
  * **Masks while zoomed**: Blur and highlight masks can be dragged onto parts of a layer that sit outside the canvas at zoomed timestamps, and stay anchored when you crop.
  * **Branding uploads**: Fixed a spinner that could get stuck when uploading branding images.
  * **White-label previews**: Social link previews for white-label videos use your own domain and drop Tella branding.

  ### API & MCP

  * **Chapters**: Read and set a video's chapters through the public API and MCP. [MCP reference](/docs/mcp-server)
  * **Webhooks**: List and update your webhook subscriptions through the public API and MCP. [MCP reference](/docs/mcp-server)
</Update>

<Update label="July 17, 2026">
  ## Sound effect volume, faster timeline editing, smarter sharing, and more

  Fine-tune sound effects, get more editing actions from a right-click, keep your preferred canvas size for new videos, plus improvements to sharing, playback, exports, and the public API.

  * **Sound effect volume**: Each sound effect now has its own volume slider, so you can balance it against speech, music, and other audio without removing it. [Learn more](/docs/help/editing/sound-effects)
  * **Cut timeline context menu**: Right-click directly in the Cut timeline to split a selection, add a zoom or layout, or copy the selection to a new clip or video.
  * **Remembered canvas size**: When you choose a canvas ratio such as 16:9, 9:16, 1:1, or Auto, Tella remembers it and starts your next video with the same choice.
  * **Better controls on narrow videos**: Portrait videos and other narrow players now move speed, captions, and volume into a **More** menu, keeping play, time, and fullscreen controls easy to reach.
  * **Custom thumbnails in email shares**: Static email thumbnails and video posters now use your uploaded custom thumbnail instead of falling back to the video's first frame.

  ### Updates

  * **Copy selections without losing cuts**: Copying a transcript selection to a new clip or video now preserves any cuts already made inside the selection.
  * **Cleaner fast playback**: Pitch-preserved audio sounds less metallic when previewing at speeds other than 1x.
  * **Chrome recording controls**: Hide the floating recording controls once and they stay hidden across every tab until the recording ends.

  ### Bug fixes

  * **Copied subtitles**: Copying all subtitles no longer adds an extra space at the start of every line.
  * **Auto Layouts**: Auto Layouts can recover automatically when prepared video files have expired instead of failing repeatedly.
  * **API uploads**: Image sources no longer stay stuck on **Processing**, and stalled video or audio sources are retried when processing never started.
  * **GIF exports**: Fixed animated GIF exports that could fail after the first frame, and made colors more consistent from frame to frame.

  ### API & MCP

  * **Custom thumbnails**: Upload an image, choose a frame, or reset a video's thumbnail through the public API and MCP. [MCP reference](/docs/mcp-server)
  * **Background music**: Set or remove a video's looping background music track through the public API and MCP. [MCP reference](/docs/mcp-server)
  * **Export status**: List a video's exports and poll an export by ID, including with the new MCP status tool. [MCP reference](/docs/mcp-server)
  * **Mute sound effects**: Sound-effect volume now accepts zero through the public API and MCP.
</Update>

<Update label="July 12, 2026">
  ## Product Update: July 2026

  <iframe src="https://www.tella.tv/video/vid_cmrexagbu013z04l77ccg750u/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Grant walks through the biggest updates from the past few weeks: automatic canvas sizing, a rebuilt cut timeline, and a wave of new features for the Windows app and Chrome extension.

  * **Auto Canvas**: Tella now sizes the canvas for you based on your screen recording and layout, instead of locking you to 16:9, 9:16, or 1:1. Pick a full-screen layout and the canvas wraps perfectly to your recording — so you can drop the background entirely.
  * **Redesigned timeline**: The cut timeline has been rebuilt from the ground up. It's faster and snappier, with a higher-resolution waveform, timestamps so you always know where you are, and a bigger workspace that makes trimming and cutting easier.
  * **Windows app**: Pause and resume mid-recording, add Auto Zoom effects in the editor (previously Mac only), and read from an invisible teleprompter with speaker notes.
  * **Chrome extension**: Blur or replace your camera background (or upload your own), turn off the countdown, and see yourself in a picture-in-picture preview while you screen record.
  * **Organize with tags and drag-and-drop**: Drag videos straight into playlists one at a time or in bulk, and add tags to organize your library however you like.
  * **Skills directory**: A new home for open-source video workflows built and tested for Claude Code, including skills to edit local files and publish your latest Tella recording to YouTube.
</Update>

<Update label="July 10, 2026">
  ## Video tags, self-serve SSO, batch export, camera cropping, and more

  Organize your library with tags, set up SSO and directory sync yourself, export videos in bulk, crop your camera in the editor, record from your phone, plus a long list of editor, playlist, and API improvements.

  * **Video tags**: Organize your library with tags. Create workspace tags your whole team can use or private tags just for you, add them to any video, and filter **My Videos** by tag. Tags also appear on video thumbnails and inside playlists. [Watch the video demo on the community](https://community.tella.tv/c/product-updates/organize-your-videos-with-tags)
  * **Self-serve SSO & directory sync**: Workspace owners can now set up single sign-on (SAML) and SCIM directory sync themselves from Settings, no back-and-forth required. Each is available as a \$125/month add-on to your workspace subscription, and both are included on Enterprise plans. [Learn more](/docs/help/admin/set-up-sso)
  * **Batch export**: Select multiple videos in your library and export them in one go. Each renders as an MP4 and you get an email with a link to download them all as a zip. [Learn more](/docs/help/export-videos/batch-export-videos)
  * **Camera crop**: You can now crop your camera and set its focus point in the editor — the same controls you already have for screen recordings and uploads — making it easy to reframe a webcam. [Learn more](/docs/help/editing/adjust-your-camera-frame)
  * **Record on mobile**: The web recorder now works on phones and tablets. Open it on mobile to capture a quick camera-and-mic video and go straight to sharing.
  * **Transcript search**: Search within a video's transcript from the script editor. Matching words are highlighted and counted, and an AI mode can find the moments you mean even when your words don't match the transcript exactly.
  * **Camera backgrounds in the Chrome extension**: The Chrome extension recorder can now blur or replace your camera background, and shows a floating picture-in-picture recording HUD with quick controls while you record. [Learn more](/docs/help/recording/blur-your-camera-background)

  ### Updates

  * **Playlist groups**: Group related playlists together in the sidebar to keep a large workspace organized.
  * **Auto aspect ratio**: A new **Auto** ratio sizes a video's canvas to its first clip automatically, so vertical and square recordings aren't boxed into 16:9.
  * **Paste to upload**: Paste image or video files with **Cmd/Ctrl+V** directly into the media library to upload them.
  * **Trim timeline**: Split a clip at the playhead, toggle **Show cuts / Hide cuts** in the timeline toolbar, and right-click a selection to copy it to a new clip or video.
  * **Faster trial extensions**: If your trial has expired, the in-app AI support chat can now extend it for you on the spot instead of opening a ticket.
  * **Public playlist view**: Choose whether a shared playlist opens in a grid or list layout by default.

  ### Bug fixes

  * **Loom imports**: Fixed imported Loom recordings that were cut off early, or played back fast or frozen on multi-clip videos.
  * **Chapters**: Fixed the chapter editor closing and discarding your changes when you pressed Enter.
  * **Camera backgrounds**: Fixed picking a white camera background when an image background was already selected.
  * **Exports**: Fixed exports that could hang on videos using looped animated backgrounds.
  * **Shared playlists**: Custom thumbnails now show correctly on shared playlist grids and lists instead of being hidden behind the hover preview.

  ### API & MCP

  * **Upload your own media**: The public API and MCP server can now upload images and other media as sources and create a video from an uploaded source, instead of relying on externally-hosted URLs. [MCP reference](/docs/mcp-server)
  * **Remove silences**: New API and MCP tools remove silences from a clip. [MCP reference](/docs/mcp-server)
  * **Video tags**: List, add, and remove a video's tags through the public API and MCP. [MCP reference](/docs/mcp-server)
  * **One playback timeline**: Overlay, sound-effect, and edit times in the public API now consistently use the playback timeline in milliseconds.
</Update>

<Update label="July 3, 2026">
  ## Camera backgrounds, ProRes uploads, smoother overlays, and more

  New camera background options in the web recorder, ProRes `.mov` playback in the editor, smoother overlay controls, plus fixes across recording, editing, embeds, and exports.

  * **Camera backgrounds**: In the web recorder, you can now choose blur, a solid color, or a preset image for your camera background. The background effect also starts more reliably and avoids black-camera fallbacks while it loads. [Learn more](/docs/help/recording/blur-your-camera-background)
  * **Cleaner screen audio**: Browser recordings now keep shared tab and system audio unprocessed, so music and product audio sound less muffled.
  * **ProRes in the editor**: ProRes `.mov` uploads now play and seek in the web editor instead of being rejected by browser playback.
  * **Media fit controls**: Media layouts now have a Cover/Letterbox control, so B-roll can fill the frame or preserve its full aspect ratio. [Learn more](/docs/help/editing/use-media)
  * **Overlay transitions**: Image and video overlays can use Smooth or Hard cut transitions, and Smooth fades are now the default for new overlays.
  * **New onboarding**: New users now see a full-screen onboarding flow for goals, style, recording, and plan selection.

  ### Updates

  * **Trim timeline polish**: The newer trimming timeline has a raised playhead, clearer cut styling, better drag feedback, real timestamp tooltips, and more useful waveforms for dense edits.
  * **Overlay waveforms**: Sound effects and video overlays now show waveforms on the timeline, making it easier to place and trim them precisely.
  * **Re-record wording**: The clip context menu now says **Re-record** instead of **Replace clip**, making the action clearer.

  ### Bug fixes

  * **Script panel actions**: Fixed the selection-toolbar menu in the script panel so **Edit subtitle text**, **Keep only this**, **Copy to new video/clip**, and **Remove all filler words** work again.
  * **Recorder device menus**: Long camera or microphone names no longer overflow the device dropdown, and tall device lists are easier to scroll.
  * **Video overlays**: Video overlays now respond correctly when you pause or seek in the editor, and trimming an overlay no longer loops past the source video's real duration.
  * **Exports and uploads**: Fixed non-16:9 videos exporting with a mismatched logo size, and improved handling for recordings, uploads, and transcripts that previously got stuck or created empty videos in edge cases.
  * **Embeds**: The embed play button is visible on light backgrounds, and full-size video embeds fit more precisely.

  ### API & MCP

  * **Generate auto layouts and auto zooms**: The public API and MCP server can now generate AI layouts and click-based zooms for a clip, and Studio Sound can be enabled for a video or disabled per clip. [MCP reference](/docs/mcp-server)
  * **Overlays and sound effects**: New API and MCP tools let you list, add, update, and remove clip overlays and sound effects. [MCP reference](/docs/mcp-server)
  * **Safer zoom creation**: Adding a zoom through the API or MCP now requires the fields needed for playback and export, so incomplete zooms are rejected instead of creating broken videos.
</Update>

<Update label="June 26, 2026">
  ## Transfer video ownership, a smarter AI support assistant, and a batch of fixes

  You can now hand a video off to a teammate, the AI support chat resolves more questions on its own, plus a long list of editor, export, upload, and viewer fixes.

  * **Transfer video ownership**: A video's creator can now transfer ownership to another workspace member — Google Docs-style. Add them as an editor, then choose **Transfer ownership** from their access dropdown; you stay on as an editor so you keep access.
  * **"My Videos" creator filter**: A new **All / Created by me / Shared with me** filter on My Videos makes it easy to see which videos you still own after transferring some away.
  * **Smarter AI support chat**: The Ask AI assistant now diagnoses your actual video status before escalating, confirms before handing off to a human, gives clearer billing and refund guidance, and is less likely to invent menus or shortcuts that don't exist. [Learn more](/docs/help/support/ai-assistant)

  ### Updates

  * **Muted audio in the B-roll trim preview**: The trim modal now reflects a clip's real (effective) volume and shows a clear muted indicator when the B-roll's audio is off. [Learn more](/docs/help/editing/use-media)

  ### Bug fixes

  * **More uploads convert reliably**: Certain Android recordings with unusual color tags that previously got stuck in processing now convert, and some HDR uploads no longer come out washed-out or crushed.
  * **Exports with external images**: Fixed exports that failed with a "broken asset" error when a video used externally-hosted images.
  * **Exporting mid-conversion**: Starting an export while one of its recordings was still finishing conversion no longer fails — we now wait for it to be ready.
  * **Lost web recordings**: Fixed a rare case where a browser recording could silently lose its footage when local storage stalled; it now falls back to a backup store so the recording is preserved.
  * **Timestamped links**: `?t=` links now jump to the right moment again on shared video pages served from cache.
  * **Embedded media fit**: Fixed full-size embeds that were cropping their media instead of fitting it.
  * **Thumbnails**: Fixed thumbnails failing to load on custom domains and embeds, and stale thumbnails not refreshing after you edit a video.
  * **Dropdown polish**: Fixed dark-mode styling on several dropdowns and a small upward jump when opening grouped sort/filter menus.

  ### API & MCP

  * **Simpler B-roll via `add_layout`**: The `layout` argument is now optional — omit it and we apply the right full-frame B-roll layout for the clip automatically, so adding B-roll is just a clip, a time range, and the media. [MCP reference](/docs/mcp-server)
</Update>

<Update label="June 19, 2026">
  ## A big Chrome extension update, regenerate titles from the view page, subtitle word editing, and more

  A faster and more capable Chrome extension, regenerating a video's AI title without opening the editor, deleting or restoring individual subtitle words, plus a long list of editor, export, and upload fixes.

  * **Chrome extension upgrade**: The extension now loads and opens dramatically faster, adds resolution pickers for your camera (480p–1080p) and screen (up to 4K), supports quick mode (stop recording and land straight on the view page), and has a friendlier permissions flow with clear guidance when camera or mic access is blocked. [Get it here](https://try.tella.com/chrome)
  * **Regenerate the title from the view page**: Creators and editors can now regenerate (or cancel) a video's AI-generated title directly on the view page — no need to jump back into the editor.
  * **Delete or restore single subtitle words**: Right-click a word in the subtitle editor for **Delete** and **Restore** actions, so you can drop a stray word or bring one back without editing the whole line. [Learn more](/docs/help/editing/edit-the-transcript-of-a-tella-video)

  ### Updates

  * **Trim B-roll clips inline**: Right-click a B-roll video and choose **Trim** to open a dedicated trim modal with a video preview, waveform timeline, draggable playhead, trim handles, and editable in/out time inputs. [Learn more](/docs/help/editing/use-media)
  * **Type exact blur & highlight timing**: Selecting a blur or highlight effect now shows editable **Start** and **End** timestamp fields, so you can type precise timing instead of only dragging the timeline handles.
  * **Full-width sidebar tabs on mobile**: The video view sidebar's tabs now use the full available width on smaller screens.

  ### Bug fixes

  * **Studio Voice per clip in the preview**: Disabling Studio Voice for a single clip now affects the editor preview audio of uploaded video clips, matching how it already worked on export. [Learn more](/docs/help/editing/studio-voice-audio-enhancement)
  * **Timeline seeking**: Clicking the timeline now lands the playhead exactly under your cursor instead of a few pixels to the right.
  * **B-roll in camera-only clips**: Fixed fit/fill of image and video B-roll in camera-only scenes, and stopped empty placeholders from lingering behind real media. [Learn more](/docs/help/editing/use-media)
  * **Custom layout exports**: Fixed exports that could hang indefinitely when a B-roll section used a Custom layout.
  * **Stuck uploads**: Fixed several cases where uploads could get stuck at "processing" — odd-dimension recordings, very small frames, certain bitstreams, and very high-bitrate source files (e.g. ProRes) now convert reliably.
  * **Filler words in exported subtitles**: Exported videos no longer show filler or false-start words in burned-in subtitles that already looked clean in the editor.
  * **Clip rename overflow**: Long names typed while renaming a clip now stay inside the clip tile.
  * **Embed autoplay**: Embedded videos with autoplay and mute parameters now reliably start playing instead of being blocked by the browser.

  ### API & MCP

  * **No more MCP re-auth loops**: MCP clients (Cursor, Claude, and others) now receive a refresh token, so connections stay authenticated silently instead of dropping and re-prompting every few minutes. [MCP reference](/docs/mcp-server)
</Update>

<Update label="June 12, 2026">
  ## Vertical 50/50 layouts, transparent uploads, B-roll on every clip, and more

  First-class Side-by-Side layouts on portrait and square videos, transparent video uploads, video dimensions in the API, and a long list of fixes.

  * **Side-by-Side 50/50 on portrait and square**: The vertical 50/50 split is now a first-class layout — adding or replacing media no longer collapses your camera into a bubble, and a new Camera **Top/Bottom** control lets you flip the halves. [Learn more](/docs/help/editing/use-layouts)
  * **Transparent video uploads**: WebM uploads with an alpha channel now keep their transparency instead of being flattened — perfect for overlay B-roll that composites cleanly over the rest of your video.
  * **B-roll on camera-only and screen-only clips**: Media sections now work on every clip type, with independent **Screen** and **Camera** source controls per section — your camera stays visible as a bubble while the B-roll plays. [Learn more](/docs/help/editing/use-media)
  * **Add a zoom until the end**: Hold **Cmd/Ctrl** on the zoom toolbar's Add Zoom button to extend the new zoom from the playhead all the way to the next zoom or the end of the clip. [Learn more](/docs/help/editing/add-a-zoom)
  * **Static captions**: A new "Word-by-word highlighting" toggle on the Backdrop caption style lets you show whole lines at full opacity — an accessibility-friendly alternative to the animated default.
  * **Play button on email thumbnails**: The Share → Email modal has a new toggle that overlays a play button on animated and static thumbnails, so recipients immediately see it's a video.

  ### Updates

  * **Self-serve trial extension**: Workspace owners can extend an active trial by 7 days — or restart an expired one — once per workspace at [tella.tv/extend-trial](https://www.tella.tv/extend-trial).
  * **Clip durations at a glance**: Hovering a clip in the editor's clip strip now shows its duration (with cuts excluded) in the tooltip.
  * **Know why a recording stopped**: If your screen share ends or your camera or mic disconnects mid-recording, the recorder now tells you exactly what happened instead of silently stopping.
  * **Faster transcript editing**: Clicking, seeking, and play/pause in the transcript editor are now instant on long videos.

  ### API & MCP

  * **Set video dimensions via `update_video`**: Pass `dimensions: {width, height}` to resize a video (e.g. 16:9 → 9:16) — every clip's layouts are remapped to the new ratio automatically, just like the editor's Size switcher, and the video response now includes the current dimensions. [MCP reference](/docs/mcp-server)
  * **Vertical side-by-side via `add_layout`**: Portrait and square clips now accept `kind: "side-by-side"` with the camera on top or bottom, and `list_layouts` round-trips these sections instead of returning `null`.
  * **Smarter thumbnail defaults**: Thumbnail endpoints now derive default dimensions from the video's own aspect ratio, so default requests on portrait and square videos no longer fail.

  ### Bug fixes

  * **ZIP exports on Windows**: Clips with characters like `?` or `:` in their names are no longer hidden or missing when opening exported ZIPs in Windows Explorer.
  * **Password-protected downloads**: Viewers can now download password-protected videos when downloads are enabled, including on custom domains.
  * **Timelapse re-exports**: Re-exporting a timelapse no longer returns the full-length video.
  * **View milestone emails**: Crossing several view milestones at once now sends a single email for the highest one instead of one per milestone.
  * **Remove silences**: Silence removal no longer leaves dead air before sentences, and Faster mode detects short pauses between words again.
  * **Zoom resize handles**: Fixed zooms that couldn't be resized when an adjacent zoom was hidden inside a cut.
  * **AI output language**: Chapters and generated documents now reliably follow the transcript's language, and document-type suggestions are back.
  * **Background music in cut mode**: Fixed background music blasting at full volume when previewing past heavy cuts in the editor.
  * **Embed scrollbars on Windows**: Fixed scrollbars flickering in embedded videos whenever a new subtitle line appeared.
</Update>

<Update label="June 8, 2026">
  ## Studio Voice per clip

  With Studio Voice enabled, you can now turn it off for individual clips while keeping it on across the rest of your video. Check **Disable for this clip** in the Studio Voice panel when a clip already sounds the way you want — handy for clips with music, sound effects, or audio you'd rather leave untouched. [Learn more](/docs/help/editing/studio-voice-audio-enhancement)
</Update>

<Update label="June 5, 2026">
  ## Restore removed clips, Tella for Windows in the recorder, and a batch of fixes

  You can now bring back clips you removed from a video, the Windows app is surfaced right in the recorder, there's a new filter for reusing only your own clips, analytics is out of beta, and a long list of editor and export fixes.

  * **Restore removed clips**: Removed a clip and want it back? The "Add clip" menu now has a **Restore removed clip** option that opens a grid of everything you've taken out, so you can drop any of them back onto the timeline. Removing a clip also shows an **Undo** toast for an instant one-click revert.
  * **Record with the Windows app from the web**: When you click record, Windows users now see a **Tella for Windows** card on the Choose screen, alongside the browser recorder. [Learn more](/docs/help/recording/record-a-video-using-the-windows-app)
  * **Set your default recorder on Windows**: The **Recorder** preference — choose the default recorder for new videos and clips — is now available on Windows, with a "Windows app" option.
  * **"Only my videos" filter for existing clips**: The "Select from existing" clip modal has a new toggle (on by default) that shows only clips from your own videos instead of everything shared across your team.

  ### Updates

  * **Analytics is out of beta**: The beta banner and related copy are gone — analytics is now a first-class part of the product.

  ### API & MCP

  * **Layouts keep your camera, screen, and audio**: Inserting video or image B-roll into a section via `add_layout` / `update_layout` no longer drops the other layers (camera, screen, narration) for that section. [MCP reference](/docs/mcp-server)

  ### Bug fixes

  * **Separate clips ZIP exports**: Fixed "Separate clips (.zip)" exports that could intermittently return the wrong clips, too few clips, or the full video. [Learn more](/docs/help/sharing/share-and-download-a-video)
  * **Silent sound effects in exports**: Fixed sound effects playing as silence in rendered videos.
  * **Add clip → Record new clip**: With the "Always ask" recording preference, this now opens the Choose screen instead of jumping straight into the browser recorder.
  * **Chapter regeneration banner**: The "regenerate chapters" banner now survives a page reload, and you can save after deleting the last chapter. [Learn more](/docs/help/editing/chapters)
  * **Color picker overlap**: Fixed the color picker dropdown overlapping or being clipped in workspace and viewer settings.
  * **Workspace name & logo**: Changing your workspace name or logo now updates the sidebar immediately.
</Update>

<Update label="May 29, 2026">
  ## Auto-layout B-roll controls, persistent AI chat, and more

  Finer control over auto-layout B-roll, an Ask AI assistant that remembers your conversation, and a few editor improvements.

  * **B-roll toggle for auto layouts**: A new switch in the auto layouts options lets you turn AI-generated image B-roll on or off. It's on by default and remembers your choice. [Learn more](/docs/help/editing/use-auto-layouts)
  * **Camera audio in camera-only B-roll**: Camera-only B-roll sections now keep your camera audio while hiding the source video. [Learn more](/docs/help/editing/adjust-audio-levels)
  * **Persistent AI support chat**: The Ask AI assistant now keeps your conversation across closing the sidebar and reloading the page, with a **New chat** button to start fresh. [Learn more](/docs/help/support/ai-assistant)
  * **Aspect-ratio B-roll placeholders**: Empty B-roll placeholders now match your story's aspect ratio, so the framing you see matches the final export.
</Update>

<Update label="May 22, 2026">
  ## Export improvements, social safe zones, B-roll volume, and more

  A bigger, more reliable export flow, a new previewing tool for portrait videos, finer audio control over B-roll, and a long list of editor and API improvements.

  * **Cancel exports and close the window**: While an export is preparing you can now close the modal and we'll keep working in the background — signed-in users get an email with the download link when it's ready. There's also a new **Cancel** button in the progress modal. If a teammate is exporting the same video, you'll both get the finished file and either of you can cancel without affecting the other. [Learn more](/docs/help/sharing/share-and-download-a-video)
  * **Social safe zones for portrait videos**: Toggle on platform-accurate overlays for Instagram Reels, TikTok, YouTube Shorts, and LinkedIn so you can see exactly where captions, buttons, and your profile chrome will sit on top of your 9:16 video. Available from the Setup sidebar on portrait stories. [Learn more](/docs/help/editing/social-safe-zones)
  * **B-roll volume controls**: New media volume sliders in the audio sidebar let you set the volume of video clips used as B-roll — at the story level or per clip — independently from your mic and system audio. [Learn more](/docs/help/editing/adjust-audio-levels)
  * **Media on the base layout**: You can now drop a media placeholder on the base layout directly. Picking Media from the base layout creates a section at the playhead and places the media there.
  * **Smarter silence detection**: Silence detection now combines waveform amplitude with on-device voice activity detection, so noisy mics no longer hide real pauses and quiet word-final consonants are no longer falsely cut.

  ### API & MCP

  * **Multi-range clip cuts**: `POST /v1/videos/{id}/clips/{clipId}/cut` now accepts `cuts: [{fromMs, toMs}, …]` so you can apply many cuts in a single call. The legacy single-range body still works. [API reference](/docs/api-reference/clips/cut-one-or-more-time-ranges-from-a-clip)
  * **Cut by transcript words**: New `POST /v1/videos/{id}/clips/{clipId}/cut-by-transcript` takes word index ranges against the uncut transcript and resolves them to exact timestamps — no need to compute milliseconds.
  * **MCP**: `cut_clip` exposes the multi-range form; new `cut_clip_by_transcript` tool wraps the transcript-word endpoint. [MCP reference](/docs/mcp-server)

  ### Updates

  * **Subtitle position input**: Set the subtitle's vertical position by typing an exact percentage, alongside drag-to-place.
  * **Sticky transcript actions**: When you've selected text in the transcript and scroll the selection out of view, the action buttons pin to the top so they stay reachable.
  * **Crop aspect ratios**: The crop tool now offers 16:10, 4:5, and 9:16 alongside the existing presets. (5:4 has been removed.) [Learn more](/docs/help/editing/crop-screen-recordings)
  * **Switch from Loom guide**: A new step-by-step migration guide at [tella.com/switch](https://www.tella.com/switch) for teams moving from Loom to Tella, with pitches to leadership and internal launch templates.

  ### Bug fixes

  * **Playlist badge on My Videos**: Videos added to shared playlists now show the playlist badge on the My Videos tab instead of "Add to playlist".
  * **B-roll crop position**: Fixed a mismatch where higher-resolution image and video B-roll could render with the wrong crop compared to what you set in the editor.
  * **HDR & 10-bit exports on Mac**: Fixed an issue where high-resolution HDR (e.g. iPhone Dolby Vision) and other 10-bit uploads could time out during processing.
</Update>

<Update label="May 15, 2026">
  ## A second CTA, clips in your media library, and more

  You can now add a second default call-to-action, reuse rendered clips across videos, and scope background changes to a single clip.

  * **Second default CTA**: Add a second call-to-action to your workspace branding. Both CTAs are inherited by new videos and shown side-by-side in the picker. [Learn more](/docs/help/admin/customize-your-branding)
  * **Clips in your media library**: Rendered clips now land in the media library so you can drop them into other videos as B-roll or intros — no re-recording needed. [Learn more](/docs/help/editing/remix-and-reuse-videos-and-clips)
  * **"Apply to this clip only" for backgrounds**: Background picks broadcast to every clip by default. Toggle the new checkbox to scope a background to just the active clip, or uncheck it to re-sync with the rest of the video. [Learn more](/docs/help/editing/pick-a-background)

  ### Updates

  * **Smoother background music slider**: The background music volume slider now uses an exponential curve, so the typical 3–5% range has real room to fine-tune instead of being crammed into the leftmost sliver of the track. [Learn more](/docs/help/editing/add-background-music-to-your-video)
  * **Calmer active chapter styling**: The active chapter in the viewer uses a lighter background, and hover/active states no longer flicker on the chapter you're already on. [Learn more](/docs/help/editing/chapters)
  * **Cleaner subtitle behavior on the viewer**: Subtitles on shared video pages can no longer be highlighted or selected by accident while watching.
  * **Settings pages always visible**: Workspace settings pages now stay visible to everyone with clearer permission states, so it's easier to see what's available on your plan and who to ask for access.
  * **Chrome extension v4.2.8**: Latest version of the Chrome recorder extension is now live. [Get it here](https://chromewebstore.google.com/detail/tella/enejkfhimljloggnimhebadbjajhgkad)
</Update>

<Update label="May 18, 2026">
  ## Auto layouts v2

  A redesigned auto layouts engine is now on by default for everyone — smarter editing decisions, more canvas support, and AI-generated image B-roll.

  * **Portrait and square support**: Auto layouts now works on portrait (9:16), square (1:1), and round canvases in addition to landscape (16:9). Landscape supports all recording types; square and round support two-track and camera-only recordings.
  * **Structured editing styles**: Product demo, tutorial, presentation (including a TV-show presenter variant on landscape), and intro & outro styles are tuned per canvas and recording type. **Auto** still picks the best style for you.
  * **Image B-roll**: Product demo and presentation styles can insert AI-generated still images over abstract concepts, benefits, and examples — automatically, when there's nothing on screen to inspect.
  * **Better pacing**: Edits use the base layout as the home shot and add timed accents (screen reveals, camera cutaways, punch-ins, B-roll) instead of covering every transcript topic. [Learn more](/docs/help/editing/use-auto-layouts)
</Update>

<Update label="May 13, 2026">
  ## Upload videos through the API

  You can now bring your own video footage into Tella programmatically — useful for ingesting recordings from another tool, adding B-roll to a layout, or building automated editing pipelines.

  * **`POST /v1/sources`**: Get a pre-signed S3 URL to upload a video file directly from your environment. Once uploaded, reference the returned `sourceId` from anywhere that accepts video media. [API reference](/docs/api-reference/sources/create-a-new-video-source-upload)
  * **Create clips from uploaded video**: `POST /v1/videos/{id}/clips` (introduced in [the May 8 Clip API](#clip-api)) now accepts a `sourceId` body parameter to create a clip from an uploaded source instead of a recorder payload. The clip goes through the same processing pipeline as recorder uploads, so transcripts, layouts, and exports work out of the box.
  * **Video media in layouts**: `add_layout` and `update_layout` now accept `{ type: "video", sourceId }` media — perfect for adding B-roll, intros, or outros over your main recording. [MCP reference](/docs/mcp-server)
  * **New MCP tools**: `create_source` and `upload_clip` so AI agents can ingest and place video content end-to-end.
</Update>

<Update label="May 8, 2026">
  ## Clip API

  The public API and MCP server now expose clips (the individual recordings inside a video) as first-class resources, so you can script the same edits you'd make in the editor.

  * **Clip CRUD**: List, create, duplicate, reorder, and delete clips on a video via `/v1/videos/{id}/clips`. The video response also includes ordered `clipIds` so you can discover clips without a second call. [API reference](/docs/api-reference/clips/list-clips-for-a-video)
  * **Cuts**: `POST /v1/videos/{id}/clips/{clipId}/cut` removes a time range from a clip (in milliseconds). Overlapping cuts are merged automatically.
  * **Transcripts**: `GET /v1/videos/{id}/clips/{clipId}/transcript` returns words in both `cut` (playback) and `uncut` (recording) timelines.
  * **Zooms, blurs, highlights**: Full CRUD for manual and tracking zooms, blur masks, and highlight masks on a clip.
  * **Layouts**: Direct CRUD over layout sections on a clip, bypassing the editor's base-layout cascade.
  * **MCP tools** for every endpoint above so agents can drive edits end-to-end. [MCP reference](/docs/mcp-server)
</Update>

<Update label="May 1, 2026">
  ## Additional branding options, and more

  A new branding option, a redesigned onboarding email series, and a long list of polish across the recorder, editor, and viewer.

  * **View page background color**: Set a custom background color for your shared video pages so the viewer matches the rest of your brand. [Learn more](/docs/help/admin/customize-your-branding)
  * **Quick mode on by default for new accounts**: New users now land in [Quick mode](/docs/help/recording/record-faster-with-quick-mode) automatically so they can hit record without configuring layouts first. Existing accounts keep their current preference.

  ### Updates

  * **Smarter human-escalation in the AI assistant**: When you ask to talk to a human, the assistant now opens a support ticket immediately, captures one quick line of context, and routes broken-behavior reports through the structured bug report form so the team has what it needs to help.
  * **Inline playback timeline in the editor**: The collapsed scrubber now sits on the same row as the play button, time, and Script toggle
  * **Faster public view pages**: Tightened up data fetching on shared video pages so cold loads and cache fills are noticeably quicker.
  * **Branding preview polish**: Empty logo slots now show a clear upload affordance, and the navbar preview falls back to your favicon when no full logo is set, matching how the actual view page renders. [Learn more](/docs/help/admin/customize-your-branding)

  ### Bug fixes

  * **Recorder layout polish**: Fixed bottom spacing under the recorder bar, dark-mode styling on the scenes bar, and a stuck "editor locked" dialog that could appear over the recorder
  * **Branding & view-page polish**: Restored dark-mode styling on the editor's video title dropdown, stopped the share/embed CTA preview from overflowing on narrow screens, and brought back the original optical size of the viewer's play/pause buttons
</Update>

<Update label="April 29, 2026">
  ## View page background color

  You can now customize the background color of your video view page. Pick from a set of curated palettes — light, dark, and color presets — or choose a custom color with the color picker or eyedropper to match any color on your site. [Learn more](/docs/help/admin/customize-your-branding)
</Update>

<Update label="April 27, 2026">
  ## View notification controls and new view webhooks

  You now have finer control over view-related emails, plus two new webhook events for building integrations around viewer activity.

  * **Independent notification toggles**: Settings → Notifications splits view emails into two independent toggles — **Milestones notifications** (email at 1, 10, 100, and 500 views) and **View notifications** (email for every view)
  * **`video.milestone` webhook**: Fires when a video crosses a view-count threshold of 1, 10, 100, or 500. [Learn more](/docs/webhooks)
  * **`video.viewed` webhook**: Fires for each view received on one of your videos, with the view's all-time rank in the payload. [Learn more](/docs/webhooks)
</Update>

<Update label="April 27, 2026">
  ## More camera bubble positions

  You can now place your camera bubble in any of nine positions on the canvas — four corners, four edges, and the center — using the new 3×3 position grid in the layout picker. The grid and Small/Medium/Large size selector work for landscape, portrait, and square stories. [Learn more](/docs/help/editing/use-layouts)
</Update>

<Update label="April 24, 2026">
  ## AI support assistant

  A smarter way to get help — plus a round of editor fixes.

  * **AI support assistant**: "Get support" now opens an AI assistant that answers questions instantly using the help center. If it can't help, you can escalate to our team without leaving the chat. [Learn more](/docs/help/support/ai-assistant)

  ### Updates

  * **Smoother layout edits**: When you create a new layout, the playhead now lands in the middle of the layout so you can preview it immediately

  ### Bug fixes

  * **404 for missing videos**: Opening a link to a deleted or renamed video now shows a proper 404 page instead of a generic error
  * **Copy to new video**: Fixed "Copy to new video" in the cut tool so selections are copied into a new video as expected
  * **Scene playback flash**: Fixed a brief black background flash when transitioning from Idle to Paused during playback
  * **Story auto-play**: Fixed story progress jumping ahead when auto-play was enabled
  * **Script panel crash**: Fixed a rare crash in the transcript sidebar when editing sentences
</Update>

<Update label="April 17, 2026">
  ## New layouts, editor improvements, and bug fixes

  New layout options and a round of quality-of-life improvements across the editor.

  * **Side-by-side 50/50 layout**: A new layout that splits the screen evenly between your screen recording and camera — horizontal in landscape, vertical in portrait. [Learn more](/docs/help/editing/use-layouts)
  * **TV Presenter full-frame variants**: New "Full" variants of the TV Presenter layout where your camera fills the entire canvas while the screen floats on top. [Learn more](/docs/help/editing/use-layouts)

  ### Updates

  * **Helpful tooltips on disabled tools**: Disabled sidebar buttons now explain why they're unavailable instead of just showing the tool name
  * **Dark mode for Auto Cut**: The mistakes toolbar and highlighted errors in Auto Cut now display correctly in dark mode
  * **Cleaner trimming mode**: Trim-only controls like "hide deleted words" and "reset all cuts" now only appear when you're actively trimming, keeping the editor uncluttered during other tasks
  * **Better comment editing**: Comment textareas now auto-size to fit existing content when you enter edit mode, and long comments scroll instead of pushing controls out of view

  ### Bug fixes

  * **Blur and highlight masks during zooms**: Fixed masks drifting out of position when a zoom is applied — they now follow the video correctly. [Learn more](/docs/help/editing/blurring-and-highlighting)
  * **Dark mode upgrade button**: Fixed the upgrade button's text becoming unreadable on hover in dark mode
</Update>

<Update label="April 16, 2026">
  ## New website

  We've launched a brand new [tella.com](https://www.tella.com). A fresh design, clearer messaging, and a faster experience — the new site better reflects what Tella is today and where it's headed.
</Update>

<Update label="April 16, 2026">
  ## New editor design & transcript sidebar

  <iframe src="https://www.tella.tv/video/vid_cmnyfb7tz00re04jm8tebdkwz/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  We've refreshed the Tella editor with a new look. The toolbar now lives on the left side with redesigned icons, and the overall UI is cleaner and lighter — borders removed, less visual noise, more focus on your video. Moving the toolbar to the left also makes room for a new persistent transcript sidebar on the right, so you can navigate and edit straight from your script without flipping panels.
</Update>

<Update label="April 14, 2026">
  ## Intercom integration

  Embed Tella videos directly in your Intercom Help Center. Walk customers through features, troubleshoot issues, or onboard new users with rich video content — right where they're looking for help. [Learn more](/docs/help/integrations/intercom-integration)

  <iframe src="https://www.tella.tv/video/embed-tella-videos-in-intercom-1s4s/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />
</Update>

<Update label="April 10, 2026">
  ## Workspace deletion, and sharing improvements

  New features and quality-of-life improvements across the editor and sharing experience.

  * **Email sharing with video embed**: Share videos via email directly from the share modal, complete with an embedded video preview
  * **Workspace deletion**: Workspace owners can now delete their workspace directly from settings. [Learn more](/docs/help/admin/delete-workspace)

  ### Updates

  * **Export settings remembered**: Your export settings (format, quality, etc.) are now saved between sessions — no need to reconfigure each time
  * **Smarter transcript trimming**: Cutting words from the transcript now also trims surrounding silence for cleaner results
  * **Email change confirmation**: Changing your email now requires you to type the new address twice for added safety
  * **Improved view page layout**: The view page has been refined with better breakpoints, spacing, and chapter interactions across screen sizes

  ### Bug fixes

  * **Burned-in subtitles**: Fixed an issue where burned-in subtitles could go missing from exported videos
  * **Email styling**: Fixed notification emails picking up dark mode styles when they shouldn't
  * **CTA button picker**: Fixed the CTA picker showing an empty state when no workspace-level CTA was configured
  * **Editor downloads**: Fixed workspace editors being unable to download videos in certain sharing configurations
  * **Share modal access state**: Fixed the share modal not correctly displaying the "Private" access state
  * **Zoom crop position**: Fixed zoom crop calculations using the wrong coordinate space, which could cause misaligned zooms
  * **Subtitle hover**: Fixed subtitles shifting position when hovering near the top of the video player
</Update>

<Update label="April 3, 2026">
  ## Sharing & collaboration improvements

  A batch of updates to make sharing, collaborating, and viewing videos smoother.

  * **Copy chapters with descriptions**: A new "Copy with descriptions" option in the chapters menu includes chapter descriptions alongside titles — handy for sharing detailed outlines. [Learn more](/docs/help/editing/chapters)
  * **Upgrade viewers to editors from the share modal**: Workspace owners can now upgrade a viewer to an editor seat directly from the share modal — no need to go to workspace settings first
  * **Editors can manage roles**: Editors on a shared video can now change collaborator roles, not just the video creator
  * **Workspace favicon on all plans**: Your workspace favicon now appears on video view pages for all plans, not just Premium
  * **Copy link for playlist viewers**: Viewers on a playlist now see a simple "Copy link" button instead of the full sharing interface
  * **Embed domain warnings**: When restricting embed domains, you'll now see a warning that this may affect link previews in Slack, messaging apps, and social media. [Learn more](/docs/help/sharing/domain-restriction-for-embedded-videos)
  * **Improved view page sidebar**: Video titles are no longer cut off, descriptions show more text before collapsing, and the date shown reflects when the video was last updated

  ### Bug fixes

  * **Blur and highlight masks**: Fixed a mismatch where blur and highlight masks could appear in slightly different positions in the rendered video compared to the editor preview. [Learn more](/docs/help/editing/blurring-and-highlighting)
  * **Chrome extension**: Fixed compatibility issues on sites using Tailwind v4 and certain React frameworks — the extension now loads reliably across more pages
  * **Safari video playback**: Fixed an issue where videos could get stuck in a loading state when Safari blocks autoplay
  * **Silence detection on older videos**: Fixed silence detection spinning indefinitely on videos recorded before waveform generation was available
  * **Custom layout filtering**: Custom layouts saved at one resolution no longer incorrectly appear when editing at a different resolution with the same aspect ratio
  * **Download filenames**: Fixed garbled download filenames in Safari for videos with special characters in the title
</Update>

<Update label="March 26, 2026">
  ## Reactions

  <iframe src="https://www.tella.tv/video/vid_cmn7mchos003204l8a25ihfxx/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Add reactions to your videos. Viewers can now respond with emoji reactions while watching — a lightweight way to get feedback and engagement without requiring comments.
</Update>

<Update label="March 18, 2026">
  ## Background Blur

  Camera background blur is now available in the web app. Keep the focus on you while recording — no need to worry about what's behind you.
</Update>

<Update label="March 17, 2026">
  ## In-App Support Portal

  Manage your support tickets directly inside Tella. View your full conversation history, reply with file attachments, and track ticket status — all without leaving the app. Access it from the help button, settings menu, or at [tella.tv/support](https://tella.tv/support).
</Update>

<Update label="March 17, 2026">
  ## Workspace Backgrounds

  Upload backgrounds once and share them across your entire workspace. Any member can add or remove shared backgrounds, and they'll appear in the background picker for everyone on the team.
</Update>

<Update label="March 16, 2026">
  ## Create Workspaces

  Create additional workspaces directly from Tella. Organize your videos by team or client — all from one account.
</Update>

<Update label="March 9, 2026">
  ## Copy Link Button

  Control whether viewers see the copy link button on your videos. Find the new toggle under Viewer options in your video's share settings.
</Update>

<Update label="March 4, 2026">
  ## Dark Mode

  <iframe src="https://www.tella.tv/video/vid_cmmbwpbf1000c04kzf58x7rti/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Tella now has dark mode. Switch between light and dark themes in your settings, or let it follow your system preference. The entire editor and dashboard adapt to your chosen theme.
</Update>

<Update label="February 26, 2026">
  ## Linear Integration

  <iframe src="https://www.tella.tv/video/vid_cmm3b72m9005704le24o43u46/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Tella now integrates with Linear through Document Generation. Record a video of a bug and file a bug report in Linear directly from Tella — ready for an agent or teammate to pick up.
</Update>

<Update label="February 26, 2026">
  ## Notion Integration

  <iframe src="https://www.tella.tv/video/vid_cmm1b236i006004l5e69wcoar/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Tella now integrates with Notion through Document Generation. Record a product update or recap and create a Notion page directly from Tella — no copy-pasting required.
</Update>

<Update label="February 10, 2026">
  ## Analytics

  <iframe src="https://www.tella.tv/video/vid_cmlgjxiht009104icaya7bkz2/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Today we're launching video analytics. Track views, viewers, total watch time and average duration. Monitor view counts over time, video engagement, and conversion from video open to CTA click. See who viewed your videos, where they're located, and how they found your video. Compare stats across your videos and time periods, and switch between video, playlist and account level analytics.
</Update>

<Update label="February 6, 2026">
  ## List View & Keyboard Shortcuts

  <iframe src="https://www.tella.tv/video/vid_cmlb4e6v400sf04l81hizff6n/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Toggle between grid view and a compact list view for your videos. New keyboard shortcuts make bulk actions faster: Command+A to select all, Shift+Click for range selection, and Escape to deselect.
</Update>

<Update label="January 23, 2026">
  ## AI Document Generation

  <iframe src="https://www.tella.tv/video/vid_cmkr02hvr01ak04jlhr0k56y4/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Generate text-based content directly from your videos. Create summaries, documentation, or ideas with a single click. Available on your video's view page, and your viewers can use it too.
</Update>

<Update label="January 21, 2026">
  ## Google Workspace Embeds & Video Sorting

  <iframe src="https://www.tella.tv/video/vid_cmkn9pajx00ks04le7y0s39lf/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Embed Tella videos in Google Docs, Slides, and Sheets as smart clips.

  ### Also in this update

  * **Sort and filter videos**: Sort your videos alphabetically, by last modified, or creation date. Filter by all videos or videos not in a playlist.
</Update>

<Update label="January 20, 2026">
  ## Logo Watermark

  <iframe src="https://www.tella.tv/video/vid_cmkn4hffm01qs04gydee839y0/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Add your own logo to videos. Position it in any corner, adjust size and padding, and choose to hide it on specific clips.
</Update>

<Update label="January 12, 2026">
  ## Animated Previews & Mobile Access

  <iframe src="https://www.tella.tv/video/vid_cmkb5rttw00pr04l8egvdco3b/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Every Tella video has an animated preview based on the first few seconds. Now you can pick which timestamp the animated preview is based on. It shows up on embedded videos, share links, and in your library.

  ### Also in this update

  * **Mobile access**: Browse all your videos and access settings from your phone.
</Update>

<Update label="January 7, 2026">
  ## New Year Updates

  A batch of improvements to kick off the new year.

  * **Chapters in embeds**: Video chapters now work in embedded videos
  * **Keyboard shortcuts on embeds**: Navigate embedded videos with keyboard shortcuts
  * **Resume playback**: Videos resume where you left off
  * **Embed settings memory**: Tella remembers your embed settings between sessions
  * **Auto-generated passwords**: Automatically generate secure passwords for protected videos
  * **Audio-only downloads**: Download just the audio from your video
  * **Clip downloads**: Download individual clips from the timeline
  * **Raw recording downloads**: Editors can now download raw recordings
  * **Custom thumbnails**: Custom thumbnails now display on the videos page
  * **Logo redirect**: Premium users can set a URL for where the logo links on video pages
  * **Session management**: Sign out of active sessions and see which devices are signed in
  * **Sign-in alerts**: Get email alerts for sign-ins from unrecognized devices
</Update>

<Update label="December 24, 2025">
  ## Blurring and Highlighting

  <iframe src="https://www.tella.tv/video/vid_cmjjy6ve500pi04l5hg0c7ii1/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 12, we shipped blurring sensitive information and highlighting parts in screen recordings into beta.
</Update>

<Update label="December 23, 2025">
  ## Auto Generated Chapters

  <iframe src="https://www.tella.tv/video/vid_cmjirc5p300n804lefu1bfxg0/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 11, we shipped auto-generated chapters, with the ability to create new videos from individual chapters.
</Update>

<Update label="December 22, 2025">
  ## Trash

  <iframe src="https://www.tella.tv/video/vid_cmjheofu500h204l8apqwad1d/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 10, we shipped a trash can which sends deleted videos to a trash bin instead of being permanently removed. Videos are permanently deleted after 30 days.
</Update>

<Update label="December 19, 2025">
  ## Playlist Organization

  <iframe src="https://www.tella.tv/video/vid_cmjcr9hw5002e04jx7axncg9q/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 9, we shipped playlist organization which allows you to drag-and-drop to reorder playlists and sort videos by date, name, or custom order.
</Update>

<Update label="December 18, 2025">
  ## API and MCP

  <iframe src="https://www.tella.tv/video/vid_cmja8p3dt00k004l7049ng5y9/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 8, we shipped our public API and MCP, which allows you to access videos, transcripts, and playlists via API — with an MCP server, SDK, and Zapier/Relay integrations.
</Update>

<Update label="December 17, 2025">
  ## Quick Mode

  <iframe src="https://www.tella.tv/video/vid_cmj9yeclb004004l51rzv9jin/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 7, we shipped quick mode which allows you to stop a recording and open the view page immediately with the link copied to share.
</Update>

<Update label="December 16, 2025">
  ## Background Music

  <iframe src="https://www.tella.tv/video/vid_cmj8jk5ks000504l7grcv5t87/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 6, we shipped the ability to add built-in tracks or your own files with independent volume controls for music, mic, and system audio.
</Update>

<Update label="December 15, 2025">
  ## Migration Tool

  <iframe src="https://www.tella.tv/video/vid_cmj7f42di001504lb3m3ochiq/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 5, we shipped the ability to migrate videos directly from Loom into Tella by pasting a public video or folder link. Map migrated videos into the correct Tella playlist. You can also batch-upload video files from your desktop.
</Update>

<Update label="December 12, 2025">
  ## Transcript Dictionary, Find and Replace

  <iframe src="https://www.tella.tv/video/cmj0824yr000604l84vl19ywu/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 4, we shipped a word dictionary for better transcriptions along with find and replace to fix mistakes in bulk.
</Update>

<Update label="December 11, 2025">
  ## Timelapse Exports

  <iframe src="https://www.tella.tv/video/cmiyqvz6u003r04jsdg14doxv/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 3, we shipped Timelapse Exports, which allows you to export videos at faster playback speeds from 1.2x to 8x with optional audio removal.
</Update>

<Update label="December 10, 2025">
  ## Squircles

  <iframe src="https://www.tella.tv/video/cmiynxhmj004104l1bzld03n3/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 2, we shipped Squircles, which give your webcam smooth rounded corners across all layouts.
</Update>

<Update label="December 9, 2025">
  ## Comments Redesign

  <iframe src="https://www.tella.tv/video/cmiyi26zy008u04l5fnk9fkwr/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Over 12 days in December, we shipped a new feature every day.

  On day 1, we redesigned and rebuilt comments from the ground up. Threaded replies, timestamped comments, extra admin control for deleting viewer comments, and improved comment notifications and settings.
</Update>

<Update label="November 20, 2025">
  ## Custom Layouts

  <iframe src="https://www.tella.tv/video/cmi4tg61d002t04l8594odzyj/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Create, save and reuse your own layouts. With Custom Layouts you can be more creative and make videos that are unique to you. Create, save, reuse, rename, update and delete your very own custom layouts.

  ### Also in this update

  * **New backgrounds**: A beautiful set of hazy, colorful blends and gradients by Will Neeteson
  * **Viewer referrals**: When someone watches your video they can share it from the view page with a single click
  * **Tella YouTube channel**: We're restarting the Tella YouTube channel with new tutorials and tips
</Update>

<Update label="November 11, 2025">
  ## 2025 Quality of Life

  <iframe src="https://www.tella.tv/video/cmbs4ljvh000z0dlj1ythg5po/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  * **Custom Keyboard Shortcuts**: Customize keyboard shortcuts in the Mac app.
  * **Fullscreen Window Support**: Tella for macOS now works with fullscreen windows during presentations.
  * **UI Changes**: Aspect Ratio and Edit options moved under Settings for a cleaner editor interface.
  * **Quick Link Sharing**: Press L in the editor to instantly copy the share link.
  * **Setup Panel**: New setup panel for configuring your recording setup.
  * **Download GIF**: Download GIFs of your Tella videos instead of just copying to clipboard.
</Update>

<Update label="October 24, 2025">
  ## Layouts V2

  <iframe src="https://www.tella.tv/video/cmh4r8r58002f04l1b2lc6yp6/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  The next evolution of Layouts dramatically simplifies how you add and edit layouts. Adding a layout is now a single action: click-and-drag. What used to be three clicks and a lot of mousing around the screen has become a single click.

  ### Also in this update

  * **New Auto Layout templates**: A new category of Auto Layout templates for intros and outros
  * **Editor playback speed**: Adjust playback speed during editing — useful for reviewing long recordings
  * **Command menu**: A new command menu for quick access to editor actions
  * **Copy chapters for YouTube**: Copy chapter markers in YouTube format for easy pasting into video descriptions
</Update>

<Update label="September 24, 2025">
  ## Auto Zooms V2

  <iframe src="https://www.tella.tv/video/cmfxjxwdt00100cl59tdo8vyb/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  A big update to automatic zooms with a new algorithm, style presets, animation settings and more.

  ### Features

  * **Style presets**: Choose between subtle (less zooms, less movement) and intense (more zooms, more extreme movement)
  * **Animation control**: Adjust the animation style for zooms and layout transitions — pick snappy for fast-paced or gentle for mellow
  * **Drag to add**: Add a zoom exactly where you want it by hovering over the timeline and clicking and dragging
  * **Remember last configuration**: When adding zooms one-by-one Tella remembers your last configuration
  * **RAW file downloads**: Download the original, unedited video and audio files from your recordings
</Update>

<Update label="September 5, 2025">
  ## Zoom Controls, Performance Boosts & UI Refinements

  <iframe src="https://www.tella.tv/video/cmf6qx1g4003d0blg2me87avo/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  We've shipped improvements to zoom editing, increased processing capacity, and refined the interface design. The editor is now more stable with several bug fixes addressing timeline, transcription, and media handling issues.

  ### Features

  * **Auto-zoom intensity preferences**: Videos remember your preferred zoom intensity (Subtle, Moderate, or Energetic) across sessions, with click-based zooms automatically matching your selected style
  * **Copy/paste for zoom effects**: Copy zoom effects between scenes using standard keyboard shortcuts, with intelligent handling of overlapping effects
  * **View page meta descriptions**: Shared links now display descriptions in social media previews and search results for better discoverability

  ### Bugfixes

  * **Zoom panel stability**: Fixed crashes when no subject layer was selected - the panel now handles empty states properly
  * **Timeline scrollbar on Windows**: Removed unwanted vertical scrollbar that was causing accidental scrolling disruptions
  * **Subtitle editor layering**: Editor now displays above other UI elements instead of being hidden behind components
  * **Video seek accuracy**: Playhead now maintains correct position when switching between trimming, clip editing, and other modes
  * **Audio waveform permissions**: Fixed permission errors that prevented waveform generation for media files
  * **Text wrapping in transcripts**: Words no longer break awkwardly mid-line in transcripts and story panels
  * **Sidebar title alignment**: Corrected misaligned titles that were affecting interface consistency
  * **Fallback thumbnails**: Videos display alternative thumbnails when primary versions fail to load
</Update>

<Update label="August 29, 2025">
  ## Editor shortcuts & performance updates

  We've added keyboard shortcuts for faster editing and improved performance across the platform.

  ### Features

  * **Faster editing with shortcuts**: Use single keys like C for Cut, Z for Zoom, and B for Background to jump straight into tools.

  ### Performance

  * **Faster social media shares**: Previews and thumbnails generate more efficiently, so shared links load quicker.

  ### Fixes & Improvements

  * **Clearer trial ending**: Expired trial users now see a status message instead of being redirected away.
  * **Smarter AI chapters**: Chapter titles now match your transcript's language automatically.
</Update>

<Update label="August 26, 2025">
  ## Studio Voice & View Page

  <iframe src="https://www.tella.tv/video/cmesh67ml001y0blihkmdd9s2/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Studio Voice is like having an AI-powered sound engineer work on every video you make. It removes background noise, boosts volume, and enhances the quality. Record from almost anywhere — with any microphone — and never worry about bad audio.

  ### Also in this update

  * **AI-generated video chapters**: Video chapters make it easier to navigate your video. Create them by hand or generate them from the transcript using AI
  * **Viewer transcripts**: Video transcripts are now shareable and accessible to viewers, making it easy to repurpose content
  * **View page redesign**: The video view page has been redesigned with a wider layout and easier navigation
</Update>

<Update label="August 22, 2025">
  ## Transcript clips, Thai language support, and account management

  We've added the ability to create clips directly from transcript selections and introduced Thai language support. Account deletion is now available for all users, along with numerous performance improvements and fixes.

  ### Features

  * **Create clips from transcript selections**: Select any portion of your transcript and instantly create a new video clip from it. Highlight the text, right-click, and choose 'Copy to new video' to extract key moments or create shorter versions.
  * **Thai language support**: Full support for Thai language detection, proper font display, and text handling that respects Thai's unique sentence structure for transcriptions.
  * **Account deletion**: Permanently delete your account and all associated data from the Profile page.

  ### Bugfixes

  * **Video player controls**: Controls now correctly appear when the player is idle, fixing the issue where controls wouldn't show when expected.
  * **Tooltip performance**: Tooltips appear faster and more reliably, fixing delays and failures to display.
  * **Invite referral system**: The 'invite a friend' feature now sends referral invites correctly after a period of malfunction.
  * **Duplicate email handling**: Clearer error messages when changing to an existing email, with helpful links to resolution articles.
  * **Large video conversion**: Videos larger than 4K now maintain proper aspect ratios during conversion, fixing distortion in ultra-wide or tall videos.

  ### Performance Improvements

  * **Video playback switching**: Videos load more reliably when switching between clips or stories with improved content handling.
  * **Enhanced video viewer**: Faster loading with duration displayed upfront and improved player interface adaptation.
  * **Video page optimization**: Faster page loads with optimized chapter display and smoother transitions.
</Update>

<Update label="July 22, 2025">
  ## Auto Cut

  <iframe src="https://www.tella.tv/video/cmdefeyqu001o0bjsfa7w1i2h/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Auto Cut is a new way to edit that improves how you record. It analyzes your video to find mistakes, repeated lines, interruptions and more, then removes them with a single click. Auto Cut eliminates annoying editing so you can record in peace.

  ### Also in this update

  * **Pausing**: Pause your recording in situations where you don't want to restart or add another clip — now available in the Tella macOS app
  * **Improved timeline zooming**: Zooming in on the timeline now keeps you at your current position instead of jumping to the start
</Update>

<Update label="July 10, 2025">
  ## Auto Layouts

  <iframe src="https://www.tella.tv/video/cmcxibme1000t0bl46i0l7nn8/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  With Auto Layouts, Tella does the editing for you. Just pick a template then hit Generate. Tella will apply layouts and transitions throughout your video with a little help from AI. What took 30 minutes now takes 30 seconds.

  ### Also in this update

  * **Revamped screen cropping**: More accurate cropping with aspect ratio presets, fine-tune position and size, and every layout re-aligns perfectly
  * **Custom audio delay**: Set a custom audio delay for your microphones in the Mac app — useful for XLR mics with audio interfaces
</Update>

<Update label="June 6, 2025">
  ## Collaboration and playlist security

  <iframe src="https://www.tella.tv/video/cma3y94hg000s0bjv73935ity/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Email updates, password-protected playlists & more layouts:

  * Invite your team to collaborate on video editing (note: only one editor allowed to edit at a time)
  * Password-protect entire playlists
  * Update your email address directly from account settings
  * Upload files up to 5GB (increased from 1GB)
  * Choose from over 40 new layouts
  * Stay tuned - you're going to love our next updates!
</Update>

<Update label="May 13, 2025">
  ## Search Results Redesign

  <iframe src="https://www.tella.tv/video/cmamofgr300000cl74a9zg3ft/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Redesigned search results UI for finding your videos faster.
</Update>

<Update label="February 19, 2025">
  ## Chrome extension update & editor performance

  <iframe src="https://www.tella.tv/video/cm796ydds002e0aiecwdw33jb/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Tella for Chrome is now compatible with Chrome's Manifest V3. This update to the extension also includes:

  * Record multi-clip videos simply by stopping the current clip then starting a new one
  * Record quick videos by pushing "Preview" either during the recording (this will also stop the recording) or after you've already stopped the recording
  * Improved device (camera, mic) selection — should be a lot more stable

  We've also made a major update to the performance of the editor. Working on long videos with extensive edits is a lot more performant (faster). Navigating throughout the video and adding additional edits will feel smoother and responsive.

  In this update we also fixed a bug with how audio was being captured in screen-only recordings.
</Update>

<Update label="February 19, 2025">
  ## Editor Performance & Chrome Update

  <iframe src="https://www.tella.tv/video/cm7c1cjo800000al2211sej23/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  One big new feature, two nice improvements, and a couple of fun updates.

  ### Features

  * **Editor performance**: The editor is way faster — working on long videos with lots of edits is now just as snappy as short videos
  * **Tella for Chrome**: Spring cleaning for the Chrome extension with improved stability and performance
</Update>

<Update label="February 13, 2025">
  ## Password protected videos

  <iframe src="https://www.tella.tv/video/cm73fdx4y00150al22cpxhwgh/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Protect your videos with a password. With this update you can:

  * Share video links publicly, but behind a password
  * Add, remove or update passwords at any time
  * Copy the password to your clipboard (easier to share with viewers)
  * Use passwords on embedded videos

  We also fixed a bug in the trim mode sidebar and added a warning when you attempt to add a video background larger than 75MB.
</Update>

<Update label="December 20, 2024">
  ## Fast Exports & Teams

  <iframe src="https://www.tella.tv/video/cm4wksmgr003q0al15na36oup/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  The fastest video exporter in the world? Hour-long videos in under 3 minutes, and quick 5-minute videos in sub 30 seconds.

  ### Also in this update

  * **Faster editing**: Performance improvements for the editor to handle longer and more elaborate videos
  * **Teams**: Collaborate with your team on Tella — share videos, manage members, and work together
</Update>

<Update label="October 10, 2024">
  ## Teleprompter & Mac Improvements

  <iframe src="https://www.tella.tv/video/cm2300niw000703l25xetegvh/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Four big improvements to Tella for Mac, including a teleprompter and quick-access preferences.

  ### Features

  * **Teleprompter**: Write a whole script then play it back line-by-line. Move it wherever you want, adjust width, text size and playback speed — and it's completely invisible in screen recordings
  * **Quick preferences**: See and change resolution, system audio and cursor preferences at the top of the app before recording
  * **Internal audio**: Record system audio on Mac — capture the sound of the app you're recording alongside your mic
  * **Camera swap**: Switch between multiple connected cameras without restarting your recording
</Update>

<Update label="September 24, 2024">
  ## Auto Zoom

  <iframe src="https://www.tella.tv/video/cm1gdwjo9000003lg2s7gajl8/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Tella's Auto Zoom applies zooms for you. It analyzes clicks and cursor movement in your video to figure out where the action is and what to zoom into. Whether it's a 15-second demo or a 15-minute tutorial, your viewers will get a close-up of all the important stuff, automatically. Auto Zoom is available on videos recorded with Tella for Mac.

  ### Also in this update

  * **AI-powered Help Center**: A revamped Help Center with new articles, videos, and an AI-assisted way to find answers
  * **Always-on 60 FPS**: 60 FPS is now available for all recordings, not just screen recordings
</Update>

<Update label="August 5, 2024">
  ## Summer 2024 Updates

  * **Multi-Select Videos**: Select multiple videos at once to bulk-add them to playlists or delete them.
  * **Automatic Titles**: AI-powered video title suggestions from your transcription.
</Update>

<Update label="August 4, 2024">
  ## Subtitles 2.0

  <iframe src="https://www.tella.tv/video/clz5k90jv000009kyemfp3eo3/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  We released the first of a series of improvements to our subtitles feature. Now you can:

  * Edit subtitles in the editor
  * Edit subtitles inline (no more separate input field)
  * Completely disable subtitles when you don't want or need them
  * Choose from 2 new and improved styles
  * …and customize the appearance of those styles
</Update>

<Update label="July 31, 2024">
  ## Subtitles in the Editor

  <iframe src="https://www.tella.tv/video/clz8xb2dv000009lagrwrg09a/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Subtitles are officially in the editor. Customize your subs in the same place you customize the rest of your video. New styles and an improved editing experience make eye-catching subtitles possible without exporting to another app.

  ### Also in this update

  * **60 FPS export**: Buttery smooth exports at 60 frames per second
  * **Video trimming**: Trim the start and end of your video right from the editor
</Update>

<Update label="June 13, 2024">
  ## Public Playlists

  Playlists can now be made public, letting you share multiple videos at once. Premium users get custom branding and custom domain on public playlists.
</Update>

<Update label="May 30, 2024">
  ## Custom Domains

  <iframe src="https://www.tella.tv/video/clws49cvc04ly09lcfncmfinp/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Custom domains for all Tella Premium customers. Connect a domain with a few simple steps, then start sharing your videos as a seamless part of your brand.
</Update>

<Update label="May 17, 2024">
  ## Tella Premium

  <iframe src="https://www.tella.tv/video/clwah6nrl005409mb03jrd642/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Tella Premium is a new way to host and share videos that look and feel like your own brand. Add your logo, color scheme and custom domain to share and embed videos as a native component of your brand.

  ### Also in this update

  * **AI editing**: AI-powered editing features to speed up your workflow
  * **Timeline zoom**: Zoom into the timeline for more precise editing
  * **Playback speed**: Adjust playback speed during editing
</Update>

<Update label="May 8, 2024">
  ## Text-Based Editing

  <iframe src="https://www.tella.tv/video/clvxzgvzj01pb0cid14ty1npf/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Edit videos by editing text. Scan the transcript, click to cut words, phrases, or sentences, and work clip-by-clip.
</Update>

<Update label="May 2, 2024">
  ## AI Editing Tools

  <iframe src="https://www.tella.tv/video/clvl5q5td00qn0clbfa0lamvg/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  * **Auto-Trim Recording**: Automatically trim the moments at the start and end where you're starting or stopping the recording.
  * **Remove Filler Words**: Automatically detect and cut filler words like ums and ahs.
  * **Remove Silences**: Automatically cut silences from your videos.
  * **Auto-Cut Start & End**: Automatically cut quiet buffers at the start and end.
</Update>

<Update label="April 30, 2024">
  ## 5 Features in 5 Days

  <iframe src="https://www.tella.tv/video/clvlhu39v00uv0djuhyweg6v3/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  A shipping spree — 5 features in 5 days.

  ### Features

  * **Webcam blur**: Blur your webcam background to hide the mess
  * **Re-record with Mac app**: Launch re-recordings and add new clips in the editor using the Tella macOS app
  * **Camera re-framing**: Re-frame and zoom into your webcam after recording — useful when recording from a distance or wanting to crop to the shoulders
  * **AI clip titles**: AI-generated titles for each clip in your video, making it easier to navigate long recordings
  * **Playlists**: Organize your videos into playlists to create courses, series, or collections
</Update>

<Update label="March 22, 2024">
  ## More languages

  <iframe src="https://www.tella.tv/video/clu2w9byw025s0fl6f8pf1ezf/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  We've got 13 new subtitle languages now available in Tella, bringing the total to 20 supported languages. The new languages include Hindi, Japanese, Chinese, Korean, Finnish, Ukrainian, Polish, Russian, Turkish, Vietnamese, along with Australian English, British English, and American English. You can also select your preferred default subtitle language in your account settings.
</Update>

<Update label="February 28, 2024">
  ## Transitions

  <iframe src="https://www.tella.tv/video/clt5ga3lb01r70fjn63s41j61/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Transitions are the latest game-changer in how you craft your videos with Tella. Now, every new video you create will have smooth transitions between layouts, automatically bringing your content to life. To retrofit this magic onto your old videos, just hit the "Transitions" button in Layout mode, and voila, your videos are instantly upgraded. For now, we're rolling out with two types of transitions. Hard cut keeps things sharp and direct. Smooth introduces sleek, automatic transitions that glide your audience from scene to scene effortlessly.
</Update>

<Update label="January 15, 2024">
  ## Audio pops

  Some of you noticed (and told us) that every now and then tiny annoying pops and glitches would show up in the audio of your videos. Today we are happy to tell you that they should never show up again!

  Note: old videos and exports won't automatically have this fix applied, you'll have to re-render your videos to fix them. Re-rendering can be done by making a small change in the editor.
</Update>

<Update label="January 9, 2024">
  ## Multi-Layouts

  <iframe src="https://www.tella.tv/video/clr6ao4td00000fjw1239b6j3/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  The biggest ever update to the editor. Multi-Layouts lets you create story-propelling, multi-shot videos with just a few clicks. Switch between layouts throughout your video to keep viewers engaged and drive your story forward.

  ### Also in this update

  * **Twitter/X video embeds**: Share Tella videos directly on Twitter/X with native video embeds
  * **Video library improvements**: Browse and manage your videos more easily with the updated library
</Update>

<Update label="December 20, 2023">
  ## Multi-layouts

  <iframe src="https://www.tella.tv/video/clqdnpyen00000fjygdqjehpk/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Multi-layout is a new way of editing your videos in Tella. It lets you combine multiple layouts, and multiple shots in a single clip so that you can make more dynamic videos, more engaging videos, way faster. You can switch from a shot of your camera to just a shot of your screen, and then maybe you can switch to a shot of your screen and camera side by side. You can just repeat this process throughout your clip as many times as you want to get the effect that you want. And the cool thing about it is that you don't need to worry about it at all during the recording. You can just quickly make these edits after you've done the recording, so you can just focus on doing your best demo, doing your best pitch, whatever it is.
</Update>

<Update label="November 28, 2023">
  ## Gear Guide & Viewer Downloads

  <iframe src="https://www.tella.tv/video/clphgzbhx00000gjvgkygdsbe/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  New features and resources including an interactive video gear guide and the new viewer download feature.

  ### Features

  * **Viewer downloads**: Let viewers download your videos directly from the view page
  * **Video gear guide**: An interactive guide to help entrepreneurs set up their on-screen setup
  * **Video course**: New tutorials on looking good on camera and making great tutorials
</Update>

<Update label="November 21, 2023">
  ## Search engine indexing

  <iframe src="https://www.tella.tv/video/clqf8phi800pj0fk1f42d06w3/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Many of you share your Tella videos on the web, posting them on websites and including them in documents. This helps search engines like Google find and list your videos. But if you want to make your videos even easier to find, you can use the 'search engine indexing' feature. When you turn this on, it sends a message to Google asking them to add your video to their search results. After a while, Google should start showing your video when people search for it. If you turn off this feature, your video gets a tag that tells search engines not to show it in search results. This way, you can control whether your video appears in Google searches or not.
</Update>

<Update label="November 1, 2023">
  ## Viewer downloads

  <iframe src="https://www.tella.tv/video/clofsz0gg003a0fjp44km7s9a/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Viewer downloads allow viewers of your videos to download them directly. Simply enable the 'Allow Downloads' option in the view settings of your video. Once this is done, anyone watching your video will have the option to download it in various formats, including subtitles and 4K quality. For added convenience, we've included an option in your account settings to allow downloads by default for all new videos. Please use this setting carefully, as it means all your new videos will be downloadable by anyone you share them with.
</Update>

<Update label="September 29, 2023">
  ## Animated Backgrounds

  <iframe src="https://www.tella.tv/video/cln3e6xjh002m0fmg08k75uvk/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Animated backgrounds are short videos that loop perfectly behind your main content. They look great and add extra engagement to your videos — an effect normally found in videos from top YouTubers, now available with the click of a button. We also open-sourced all the original animation files, free to use however you like.

  ### Also in this update

  * **New video renderer**: A completely rebuilt video renderer for faster and higher quality exports
  * **Screen crop**: Crop your screen recordings to focus on the important parts
</Update>

<Update label="September 25, 2023">
  ## Video backgrounds

  <iframe src="https://www.tella.tv/video/clmqdgg7r006l0gl30zkz9nwn/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  Our new video background section is in its first version, currently offering a limited selection of video backgrounds, with plans to expand this collection significantly over the coming weeks. These backgrounds are designed to loop perfectly, adding dynamic visuals to your videos. We also upgraded our background & color picker. It now includes a 'Recently Used' section, allowing you to browse through and quickly switch to images you've used before. We've also introduced a section for macOS wallpapers, featuring selections from recent operating systems, with potential additions from classic ones in the future. The color picker now provides a more extensive library for your saved colors and gradients.
</Update>

<Update label="April 18, 2023">
  ## Burned-in subtitles

  <iframe src="https://www.tella.tv/video/clgm2dwsi013f0fjjdl6l5rdu/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  The subtitles you see in your videos are automatically transcribed by Tella and now can be included in your exported video file. When you're ready to download your video, there's an option to burn the subtitles into the export. Turn on this feature in your next export and your video will include the subtitles, perfectly formatted and ready to share on platforms like YouTube or Twitter.
</Update>

<Update label="April 18, 2023">
  ## Mac App Updates

  * **Performance**: Significantly reduced memory usage for better stability.
  * **Window to Front**: The Mac app brings the selected recording window to the front automatically.
  * **New UX**: Simplified recording interface by removing recording modes.
  * **Improved Window Selection**: Window outline makes it easier to confirm the right window is selected.
</Update>

<Update label="March 23, 2023">
  ## Zooms

  <iframe src="https://www.tella.tv/video/clfl82pi700c50fl36woy0jgv/embed?b=0&title=0&a=1&t=0&muted=0&wt=0&o=1" style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

  You can now add zoom-in and out effects in Tella videos. To use it, simply click on 'Zoom' in the editor. This feature also allows 'connected' zooms, meaning smooth transitions between different zoom points without fully zooming out. Zooms adapt to different canvas sizes, making them suitable for mobile or square video formats. It's flexible and integrates well with other Tella features like multiple clips, clip styles, and layout adjustments.
</Update>

<Update label="February 14, 2023">
  ## February 2023 Updates

  * **Video File Uploads**: Upload video files directly to Tella by dragging and dropping MP4 files.
  * **Turbo Exports**: Accelerated export pipeline for 1080p and 4K — the biggest improvement to export speed since 4K support launched.
  * **Default Sharing Settings**: Set default preferences for subtitles, views, and comments visibility that apply to all new videos.
  * **Screen Crop: Apply to All**: Apply screen crop settings to every clip at once with a single click.
  * **New Embed Options**: Configure video embeds with title visibility, autoplay, animated thumbnails, and looping.
</Update>

<Update label="December 7, 2022">
  ## Comments

  Leave, edit, and delete comments on videos. Email notifications when someone comments on your video.
</Update>

<Update label="December 6, 2022">
  ## Tella for Mac

  A fully native Mac app for screen, camera, or screen+camera recording. Includes system audio recording, 4K support, live camera preview, invisible speaker notes, and multi-mode recording. All hooked up to the Tella web app for editing, sharing, and export.
</Update>

<Update label="November 30, 2022">
  ## Fall 2022 Updates

  * **New Recorder & Slack App**: Brand new recorder with a fresh UI, better quality recordings, and faster final renders. Plus: Tella for Slack is now live on the Slack App Directory.
  * **New Chrome Extension**: Biggest Chrome extension update with a phone-camera-inspired UI, quick mode for fast sharing, multi mode for step-by-step videos, and no account needed.
  * **Subtitle Editing**: Edit auto-generated subtitles directly in Tella.
  * **Subtitle Timestamps & Links**: See timestamps for each caption and copy a shareable link that starts playback from that point.
  * **Camera Cropping**: Crop your camera to adjust the frame and focus on what matters.
</Update>


## Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Notification settings](/docs/help/account/notification-settings.md)
- [Auto layouts](/docs/help/editing/use-auto-layouts.md)
- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Create your custom transcript dictionary](/docs/help/editing/create-your-custom-transcript-dictionary.md)

---
---

# PART 2 — macOS APP CHANGELOG (102 entries, verbatim)

# Mac App

> What's new in the Tella macOS app.

<Update label="August 19, 2026">
  ## 2.31

  * Fixed problems resizing Chrome windows when setting up a recording
</Update>

<Update label="July 21, 2026">
  ## 2.30

  * Warns you when your disk is almost full instead of starting a recording that can't be saved
  * Stops a recording safely if space runs out while you're recording, so you don't end up with a corrupted file
</Update>

<Update label="July 14, 2026">
  ## 2.29

  * Added a setting to control automatic update checks
  * The app window now snaps to your camera's aspect ratio while resizing
  * Clearer error message when window resizing fails
</Update>

<Update label="June 24, 2026">
  ## 2.28

  * Uploads now recover automatically if credentials expire mid-upload
  * Warns when you start recording while Low Power Mode is on
</Update>

<Update label="June 18, 2026">
  ## 2.27

  * Fixed screen recording resolution limits for non-16:9 displays
</Update>

<Update label="June 16, 2026">
  ## 2.26

  * More reliable recording stop/finish handling during server errors
  * Added a new "Natural" teleprompter speed option
</Update>

<Update label="June 10, 2026">
  ## 2.25

  * Fixed the microphone level meter for multi-channel audio interfaces
</Update>

<Update label="June 3, 2026">
  ## 2.24

  * Microphone selection can now recover a session that failed to start
  * Device warnings only show for devices actually being recorded
  * Camera and microphone button labels now reflect your selection more accurately
  * Prevents starting a recording with no valid device selected
</Update>

<Update label="June 1, 2026">
  ## 2.23.1

  *Stability and performance improvements.*
</Update>

<Update label="May 27, 2026">
  ## 2.23

  *Stability and performance improvements.*
</Update>

<Update label="May 26, 2026">
  ## 2.22

  * Camera preview now switches to mini mode automatically when the camera is disabled
  * Settings now explain how Quick mode works
</Update>

<Update label="May 19, 2026">
  ## 2.21

  * Refined camera preview design
  * Fixed Studio Display cameras that failed to start
  * Fixed a feedback loop when rapidly toggling Center Stage
  * Added a portrait effect toggle for the camera
  * Improved camera resolution switching
</Update>

<Update label="May 12, 2026">
  ## 2.20

  * Quick mode preference now syncs across devices
  * Prevents selecting cameras with no usable video format
</Update>

<Update label="May 6, 2026">
  ## 2.19

  * Fixed a crash when canceling a recording before it fully started
  * Fixed a crash during screen capture in certain conditions
</Update>

<Update label="April 14, 2026">
  ## 2.18

  * Reduced memory usage when uploading recordings
</Update>

<Update label="April 7, 2026">
  ## 2.17

  * Fixed a launch crash when the Uploads folder couldn't be created
  * Fixed a crash caused by concurrent update checks
</Update>

<Update label="March 25, 2026">
  ## 2.16

  * Fixed stream availability incorrectly resetting when the device list changed
</Update>

<Update label="March 24, 2026">
  ## 2.15

  * Added a status bar menu with recording controls
  * Fixed upload streams incorrectly showing as done during active recording
  * Fixed Upload Activity summary bar clipping under the title bar
  * Window size now persists across quit and relaunch
  * Added a Video Effect button to open the system video effects menu
</Update>

<Update label="March 16, 2026">
  ## 2.14

  * Added an Upload Activity window to track upload progress (Cmd+U to toggle)
  * Shows clear error messages when uploads fail or credentials can't be fetched
  * Upload streams now show recording labels
  * Failed upload credentials are retried automatically on reconnect
</Update>

<Update label="March 6, 2026">
  ## 2.13

  * Upload streams now show device names
  * Recording-interruption alerts now float above other windows
  * Paused time no longer counts toward the recording limit
  * Added a 6-hour recording limit for paid users
</Update>

<Update label="March 3, 2026">
  ## 2.12

  *Stability and performance improvements.*
</Update>

<Update label="March 3, 2026">
  ## 2.11.1

  *Stability and performance improvements.*
</Update>

<Update label="March 2, 2026">
  ## 2.11

  * Fixed an upload reliability issue affecting file transfer tracking
</Update>

<Update label="February 25, 2026">
  ## 2.10

  * Fixed external cameras spontaneously flipping to portrait format
  * Help menu now opens the Tella help center
  * Moved the display label position in the cover view
</Update>

<Update label="February 23, 2026">
  ## 2.9

  * Fixed window resizing when opening or closing the settings overlay
</Update>

<Update label="February 18, 2026">
  ## 2.8.2

  *Stability and performance improvements.*
</Update>

<Update label="February 11, 2026">
  ## 2.8.1

  *Stability and performance improvements.*
</Update>

<Update label="February 5, 2026">
  ## 2.8

  *Stability and performance improvements.*
</Update>

<Update label="January 28, 2026">
  ## 2.7.1

  *Stability and performance improvements.*
</Update>

<Update label="January 27, 2026">
  ## 2.7

  * Fixed the menu not appearing over full-screen windows
  * Fixed window size and position not being restored correctly
</Update>

<Update label="January 20, 2026">
  ## 2.6

  * Tella's window is now resizable, with the UI adjusting responsively
  * Fixed toggling your camera off and back on
  * Removed camera landscape mode
</Update>

<Update label="January 16, 2026">
  ## 2.5

  * Added a submenu to quickly switch workspaces, with an overlay shown while switching
</Update>

<Update label="January 14, 2026">
  ## 2.4

  * Added a warning when using a virtual webcam
  * Improved error messages
</Update>

<Update label="December 11, 2025">
  ## 2.3

  * Added a warning when recording without a display
  * Fixed a bug that could slow down display recording
</Update>

<Update label="December 11, 2025">
  ## 2.2.1

  * Added Quick Mode for faster screen recording
  * Improved cursor detection accuracy
</Update>

<Update label="December 9, 2025">
  ## 2.1

  * Improved detection of macOS cursors
  * Countdown animation is smoother, and you can now cancel a recording during the countdown
  * Screen crop now snaps to the pixel grid for sharper recordings
</Update>

<Update label="December 3, 2025">
  ## 2.0.1

  * You can now drag a window by its label
</Update>

<Update label="December 3, 2025">
  ## 2.0

  * New countdown view with sounds, and a keyboard shortcut to cancel it
  * Windows now center themselves while resizing
  * Added a maximize button to the resize menu
  * Added the option to dim the screen around your selected display
  * Fixed the menu position on secondary displays
  * Fixed the scale factor for cropped display recordings
</Update>

<Update label="November 28, 2025">
  ## 1.81

  * Recorded cursor types are now sent along with mouse events
  * Added a warning for lower-resolution (720p) camera recording
</Update>

<Update label="November 28, 2025">
  ## 1.80

  * Added a warning for the MacBook Pro M4 built-in camera
</Update>

<Update label="November 19, 2025">
  ## 1.79

  * Active subscriptions no longer have a recording time limit
  * Recording now waits for the display/window list to load instead of failing to start
</Update>

<Update label="October 28, 2025">
  ## 1.78

  * New borderless design with bigger, easier-to-hit buttons
  * Your camera now locks in place when starting a session or switching devices
</Update>

<Update label="October 21, 2025">
  ## 1.77

  * Uploads now use a new, more reliable storage location
</Update>

<Update label="October 15, 2025">
  ## 1.76

  * Improved camera format selection for better quality and orientation handling
</Update>

<Update label="October 13, 2025">
  ## 1.75

  * Fixed paywall styling on older macOS versions
</Update>

<Update label="October 8, 2025">
  ## 1.73

  * Hid the small purple ScreenCaptureKit indicator on macOS Tahoe
  * Displays are now sorted by their on-screen position
  * Fixed the landscape camera preview height on Tahoe
  * Fixed toggles jumping on hover on macOS Tahoe
  * Added a menu option to reset tokens
</Update>

<Update label="October 1, 2025">
  ## 1.72

  * Fixed the window shifting down when toggling mini mode on macOS 26
  * Camera preview now matches the active recording configuration
</Update>

<Update label="September 26, 2025">
  ## 1.71

  *Stability and performance improvements.*
</Update>

<Update label="September 25, 2025">
  ## 1.70

  * Added a new app icon for macOS Tahoe, with a fallback on older versions
  * Fixed top menu appearance on Tahoe
  * Cropping a display recording can no longer extend past the edge of the screen
  * Screen crop now snaps to the pixel grid
  * Fixed corner radius rendering on Tahoe
</Update>

<Update label="September 24, 2025">
  ## 1.69

  * Recording setup now remembers your last used display and camera
  * Added a progress indicator for slow app startup
</Update>

<Update label="August 28, 2025">
  ## 1.67

  * Fixed an issue that could cause partial uploads of recording segments
</Update>

<Update label="July 25, 2025">
  ## 1.66.3

  * Fixed a crash related to microphone audio
</Update>

<Update label="July 25, 2025">
  ## 1.66.2

  * Added a workaround for a microphone audio crash some users experienced
</Update>

<Update label="July 23, 2025">
  ## 1.66.1

  * Fixed a default app visibility setting
</Update>

<Update label="July 23, 2025">
  ## 1.66

  * Fixed crashes related to pausing recordings
  * Quick Preferences now shows top options in mini mode
  * Improved upload reliability when only some parts finish
</Update>

<Update label="July 23, 2025">
  ## 1.65.2

  * Fixed pausing issues
  * Added MotivMix to the list of supported audio loopback apps
</Update>

<Update label="July 17, 2025">
  ## 1.65.1

  * Fixed an issue with out-of-order video frames
</Update>

<Update label="July 17, 2025">
  ## 1.65

  *Stability and performance improvements.*
</Update>

<Update label="July 16, 2025">
  ## 1.64

  * Added a keyboard shortcut to pause and resume recording
  * Improved the pause overlay and resume button styling
  * Simplified the recording timer display
</Update>

<Update label="July 7, 2025">
  ## 1.62

  * Fixed an error where cancelling an upload could fail with a missing file error
</Update>

<Update label="June 30, 2025">
  ## 1.61.2

  *Stability and performance improvements.*
</Update>

<Update label="June 30, 2025">
  ## 1.61.1

  *Stability and performance improvements.*
</Update>

<Update label="June 24, 2025">
  ## 1.61

  * Renamed Preferences to Settings
  * Prevented camera format changes while recording
  * Added microphone delay settings, adjustable in milliseconds and saved per device
  * Advanced microphone options now only appear when applicable
</Update>

<Update label="June 4, 2025">
  ## 1.60

  * Fixed a crash that could occur when taking a screenshot of a window
  * Fixed incorrect timestamps in mouse event tracking
  * The app now displays your configured app name instead of a hardcoded name
</Update>

<Update label="May 27, 2025">
  ## 1.58

  * Enabled window recording through the improved recording engine
  * Clip status now shows the name of longer clips without overflowing
  * Fixed a crash that could occur from recording state changes
</Update>

<Update label="May 22, 2025">
  ## 1.57

  * Fixed an issue with multichannel microphones
</Update>

<Update label="May 21, 2025">
  ## 1.56

  * Fixed an issue with multichannel microphones
</Update>

<Update label="May 20, 2025">
  ## 1.55

  * Kept the green recording border visible when the app isn't active
  * Fixed an issue where the app could open off-screen when starting without a camera preview
  * Added the ability to exclude specific apps from audio loopback and screen recording overlays
</Update>

<Update label="May 12, 2025">
  ## 1.54

  * Improved reliability of screen, camera, and microphone recording
  * Applied maximum video dimensions when recording the camera
  * Fixed incorrect quality labels for camera settings
  * Added the ability to exclude Grammarly from screen recordings
</Update>

<Update label="May 6, 2025">
  ## 1.53

  * The main app window can now appear above fullscreen apps
</Update>

<Update label="May 1, 2025">
  ## 1.52

  * Added an alert when login fails
  * Improved logout handling on authentication errors
</Update>

<Update label="April 29, 2025">
  ## 1.51

  * Fixed menu button styling on macOS 13 Ventura
  * The countdown, cropper, speaker notes, and border windows can now appear above fullscreen apps and on all Spaces
  * Fixed Quick Settings styling on macOS 13 Ventura
</Update>

<Update label="April 17, 2025">
  ## 1.50

  * The app no longer alerts or logs an error when you manually stop screen recording from macOS's system controls
  * Fixed "Select Area" button styling
  * Added an animation to the record button when toggling states
</Update>

<Update label="April 16, 2025">
  ## 1.49

  * Redesigned the Preview button and its behavior
  * Added an audio indicator in the top bar while recording
  * Added a timer and clip status to the top bar
  * Updated the recording button design
</Update>

<Update label="April 14, 2025">
  ## 1.48.4

  *Stability and performance improvements.*
</Update>

<Update label="April 14, 2025">
  ## 1.48.2

  * The app now logs out automatically if your session becomes invalid
  * Fixed a hover bug affecting mouse interactions
  * Added a low disk space warning if a recording fails to save
</Update>

<Update label="April 9, 2025">
  ## 1.48

  * Added support for beta app updates
  * Added a live screen preview showing what's being captured, with a preview toggle in Settings
  * Improved screenshot rendering for the screen/window selection picker on macOS 13
</Update>

<Update label="April 2, 2025">
  ## 1.47.1

  * Fixed camera preview flickering
</Update>

<Update label="April 2, 2025">
  ## 1.47

  * Improved the hover state and styling of Quick Preferences
  * The app can now be launched via URL even if no main window is open
  * The app no longer closes the main window when launched at login
</Update>

<Update label="March 26, 2025">
  ## 1.46

  * Added a low disk space alert when stopping a recording
  * Fixed an issue where stopping a screen recording could loop while resending frames
</Update>

<Update label="March 25, 2025">
  ## 1.45

  *Stability and performance improvements.*
</Update>

<Update label="March 24, 2025">
  ## 1.44

  * Added customizable keyboard shortcuts for common actions.
  * Fixed recording start/stop via keyboard shortcut triggering before your camera, microphone, and screen were ready.
  * Server errors now show full details in the alert.
  * Minor UI polish to the settings button and transitions.
</Update>

<Update label="March 10, 2025">
  ## 1.43.4

  * Fixed an issue where a stale sample from a previous microphone could incorrectly affect the silent-microphone warning.
</Update>

<Update label="February 28, 2025">
  ## 1.43.3

  * Fixed a bug that could cause recordings to be silent right after previewing the microphone.
</Update>

<Update label="February 18, 2025">
  ## 1.43

  * Show the correct error message when aborting a recording.
  * Fixed a microphone preview issue.
</Update>

<Update label="February 17, 2025">
  ## 1.42

  * Recording now aborts cleanly if a critical error occurs while writing the file.
  * Switched support from live chat to email.
  * Added an audio level indicator to the microphone button.
  * Fixed the audio level indicator going out of bounds.
</Update>

<Update label="February 11, 2025">
  ## 1.41

  * Improved keeping your Mac awake during recording.
</Update>

<Update label="February 6, 2025">
  ## 1.40

  *Stability and performance improvements.*
</Update>

<Update label="January 20, 2025">
  ## 1.39

  * Added an audio level indicator to the microphone button.
  * Fixed the audio level indicator going out of bounds.
  * Improved the audio level indicator's appearance.
</Update>

<Update label="January 10, 2025">
  ## 1.38.2

  *Stability and performance improvements.*
</Update>

<Update label="December 19, 2024">
  ## 1.38.1

  *Stability and performance improvements.*
</Update>

<Update label="December 18, 2024">
  ## 1.38

  * Fixed the "Uploads in progress" prompt showing when there was nothing left to upload.
</Update>

<Update label="December 11, 2024">
  ## 1.37

  * Recording now checks for a valid session before starting.
</Update>

<Update label="November 26, 2024">
  ## 1.36

  * Added a warning when macOS Voice Isolation is enabled on Sequoia, since it can affect recordings.
  * Fixed the camera getting stuck when its format couldn't be changed.
</Update>

<Update label="November 12, 2024">
  ## 1.35

  *Stability and performance improvements.*
</Update>

<Update label="October 31, 2024">
  ## 1.34

  * Fixed the microphone not being detected when the MacBook lid is closed.
</Update>

<Update label="October 31, 2024">
  ## 1.33

  * Uploads now retry automatically after a failure.
</Update>

<Update label="October 30, 2024">
  ## 1.32

  * Fixed device buttons so clicking the right side re-enables that device.
  * Added a "gather logs" option to the Help menu.
</Update>

<Update label="October 23, 2024">
  ## 1.31

  *Stability and performance improvements.*
</Update>

<Update label="October 15, 2024">
  ## 1.30

  * Fixed handling of a device disconnecting during the countdown or start of a recording.
  * Show a clearer error message when a recording stops due to a network error.
  * Requests that fail due to network errors are now automatically retried.
  * Recordings now always stop locally, even if the network request fails.
</Update>

<Update label="October 7, 2024">
  ## 1.29

  * Added speaker notes with an auto-scrolling teleprompter, adjustable text size and transparency.
  * Added a screen highlight option to visually mark the selected screen while recording, with a full-screen selector.
  * Added a recording status pill showing idle and in-progress states.
  * Added options to skip the countdown or choose which screen it appears on.
  * Added a warning before discarding a recorded video.
  * Fixed the speaker notes transparency default and a crash when notes were larger than the view.
</Update>

<Update label="September 25, 2024">
  ## 1.28

  * Introduced Quick Preferences and a redesigned Preferences window, including launch-at-login and countdown sound options.
  * Added support for recording your mouse and keyboard input alongside screen, camera, and microphone.
  * Added clip re-recording and a two-hour recording limit.
  * Added audio loopback support for WaveLink and RODE Connect, plus a warning when no microphone sound is detected.
  * Added a Presenter Overlay, colored recording borders, and support for recording a specific window.
  * Various camera, upload, and stability fixes.
</Update>


## Related topics

- [Mac app system requirements](/docs/help/mac-app/mac-app-system-requirements.md)
- [Record a video using the Mac app](/docs/help/recording/record-a-video-using-the-mac-app.md)
- [I can't edit the video I just recorded on the Tella Mac app](/docs/help/troubleshooting/cant-edit-video-recorded-with-mac-app.md)
- [Why do I see the low disk space warning on the Mac app?](/docs/help/mac-app/mac-app-low-disk-space-warning.md)
- [Record camera only on Mac](/docs/help/recording/record-camera-only-on-mac.md)

---
---

# PART 3 — WINDOWS APP CHANGELOG (31 entries, verbatim)

# Windows App

> What's new in the Tella Windows app.

<Update label="August 19, 2026">
  ## 0.12.0

  * Your camera now always records from its color sensor, so cameras with a Windows Hello infrared sensor no longer record in black and white
  * Fixed recordings that ended up with no camera video on those devices
</Update>

<Update label="July 28, 2026">
  ## 0.11.0

  * You can now set your own keyboard shortcuts for starting and stopping, pausing and resuming, canceling, and restarting a recording, and for opening speaker notes
  * Tella tells you when a shortcut is already taken by another app, and lets you know if one couldn't be registered
</Update>

<Update label="July 22, 2026">
  ## 0.10.0

  * Warns you when your disk is almost full instead of starting a recording that can't be saved
  * Stops a recording safely if space runs out while you're recording, so you don't end up with a corrupted file
  * Fixed crashes that could happen when a recording was canceled or stopped unexpectedly
</Update>

<Update label="July 15, 2026">
  ## 0.9.6

  * The app now stays running in the tray when you close the window, so uploads keep going in the background
  * Canceling or re-recording now properly stops the in-progress upload
  * Fixed the recording countdown and overlay sometimes showing up inside screen recordings
  * Tray icon now shows recording status, a first-run tip, and confirms before quitting
</Update>

<Update label="July 10, 2026">
  ## 0.9.5

  * Added a Speaker Notes teleprompter window, with a transparency option and a Ctrl+Shift+S shortcut
  * Recordings now recover a partial clip instead of being lost if the camera fails or drops
  * Fixed a crash with system audio capture on certain audio devices
  * Fixed pause/resume sometimes dropping microphone audio after resuming
  * Fixed the app hanging when restarting or canceling a recording
  * Fixed settings occasionally resetting after being saved
  * Fixed a freeze that could occur during long recordings of an unchanging screen
  * Renamed "Mic off" to "Microphone off" on the mic button
</Update>

<Update label="July 3, 2026">
  ## 0.9.4

  * Recordings now open directly into quick share mode when finished
  * Pause/resume and mouse-click recording are now enabled by default
  * Fixed camera-related crashes during recording, including when the GPU changes mid-recording
</Update>

<Update label="June 30, 2026">
  ## 0.9.3

  * Camera white balance no longer locks during recording, so lighting changes are handled better
</Update>

<Update label="June 30, 2026">
  ## 0.9.2

  * Uploads now recover automatically from expired credentials with smarter retry timing
  * Camera auto-exposure now stays active during recording instead of being capped
</Update>

<Update label="June 25, 2026">
  ## 0.9.1

  * Fixed the bottom control bar flickering when resizing the window
  * Smoother, correctly-ordered transition when toggling the camera or entering mini mode
  * Refined the main control bar with a bigger chevron hover target and a simpler pause button
  * Window controls now hide while Settings is open
</Update>

<Update label="June 23, 2026">
  ## 0.9.0

  * Redesigned the bottom bar with a frosted acrylic look and new Fluent-style device and recording controls
  * Recording controls now stay visible during the countdown so you can cancel it
  * Added a warning that recording 4K screen plus camera together may overload an integrated GPU
  * Fixed crashes and hangs when canceling a recording or when the camera preview failed
  * Camera recording now degrades gracefully instead of aborting when frames drop
</Update>

<Update label="June 19, 2026">
  ## 0.8.0

  * Added support for choosing your video encoder
  * Added virtual camera support, with a smoother preview and improved recording timing
  * Screen capture now scales by actual pixel area instead of a fixed 16:9 box
  * Added a "Natural" teleprompter speed option between Slow and Medium
  * Fixed the camera list jumping when re-sorted, and handled virtual cameras that report "not streaming" more gracefully
</Update>

<Update label="June 12, 2026">
  ## 0.7.2

  * Added mini mode, which collapses the recorder window when no camera is active
  * Reworked the recording countdown and record button to match the Mac app
  * Restyled the top bar with a cleaner hamburger menu, title, and floating timer
  * Fixed controls sometimes needing two clicks when the window wasn't focused
  * Fixed the window restoring off-screen after being saved while minimized
  * Fixed crashes when canceling a recording or re-recording after canceling the countdown
  * Cleaned up microphone names shown in the device list
</Update>

<Update label="May 27, 2026">
  ## 0.7.1

  * Fixed the recording countdown sometimes appearing at the start of recordings
  * More stable software-encoded recording, plus manual frame-rate control
</Update>

<Update label="May 26, 2026">
  ## 0.7.0

  *Stability and performance improvements.*
</Update>

<Update label="May 19, 2026">
  ## 0.6.6

  *Stability and performance improvements.*
</Update>

<Update label="May 19, 2026">
  ## 0.6.5

  * Added quality level presets (Low/Medium/High/Ultra) matching the Mac app
  * Added a dim-around-selected-screen option and highlight overlays when choosing a display
  * The recording countdown now shows on the selected display
  * Settings panel can now be closed with Esc
  * Fixed camera preview issues when switching formats
</Update>

<Update label="May 13, 2026">
  ## 0.6.4

  * Fixed webcam recording appearing upside down
  * Removed the "hide app from capture" setting from the UI
</Update>

<Update label="May 11, 2026">
  ## 0.6.3

  * Fixed microphone and system audio recording being blocked when no camera was selected
</Update>

<Update label="April 30, 2026">
  ## 0.6.2

  * Added system audio recording, with a toggle in Settings
  * Your computer no longer sleeps or dims the display during recording
  * Added a screen plus microphone recording mode that doesn't require a camera
  * Fixed a crash when stopping a recording
  * Fixed the UI freezing when canceling a recording
  * Fixed a "camera unavailable" message briefly flashing at the start of recording
</Update>

<Update label="April 28, 2026">
  ## 0.6.1

  * Improved screen-capture compatibility with older Windows versions, including Windows 10
</Update>

<Update label="April 24, 2026">
  ## 0.6.0

  *Stability and performance improvements.*
</Update>

<Update label="April 23, 2026">
  ## 0.5.5

  * Fixed a screen-recording issue caused by a frame-size mismatch
</Update>

<Update label="April 22, 2026">
  ## 0.5.3

  * Recording now falls back to a software encoder when hardware encoding isn't available
</Update>

<Update label="April 19, 2026">
  ## 0.5.2

  * Fixed recording issues on computers set to non-English regional formats
  * System audio recording is now off by default
</Update>

<Update label="April 17, 2026">
  ## 0.5.1

  * Improved camera and screen recording sync at start
  * Fixed a trailing-frame timing issue in recordings
</Update>

<Update label="April 17, 2026">
  ## 0.5.0

  * Added camera stall detection that stops the recording and offers a fix when the camera freezes
  * Added a camera memory setting to help with stalls on certain systems
  * Fixed an issue that could produce corrupted recording files
</Update>

<Update label="April 16, 2026">
  ## 0.4.1

  * Fixed settings sometimes being lost when saved
</Update>

<Update label="April 15, 2026">
  ## 0.4.0

  * Fixed camera recording duration and timing issues
</Update>

<Update label="April 10, 2026">
  ## 0.3.1

  * Improved sync across camera, microphone, and screen when recording multiple sources together
</Update>

<Update label="April 10, 2026">
  ## 0.3.0

  * Added camera, microphone, and screen recording with automatic upload
  * Recording quality and system audio options are temporarily disabled while stabilizing
</Update>

<Update label="March 26, 2026">
  ## 0.2.3

  * Added the initial Tella for Windows app: sign in, camera/mic recording, and upload to Tella
  * Added auto-update support
  * Redesigned recording controls, device buttons, and window chrome to match the Mac app
  * Added workspace switching and a full settings panel
  * Window position and size are now remembered across launches
</Update>


## Related topics

- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)
- [Why is my video taking so long to upload?](/docs/help/troubleshooting/why-is-my-video-taking-so-long-to-upload.md)
- [Windows app system requirements](/docs/help/windows-app/windows-app-system-requirements.md)
- [Low disk space in the Windows app](/docs/help/windows-app/windows-app-low-disk-space-warning.md)
- [Record a video using the Windows app](/docs/help/recording/record-a-video-using-the-windows-app.md)

---
---

# PART 4 — INTEGRATIONS


---

## Integrations overview

`https://www.tella.com/docs/help/integrations/overview`

# Integrations

> Connect Tella with the tools your team already uses.

Tella integrates with popular tools so you can share recordings, file bugs, generate documents, and automate workflows without leaving your stack.

## Native integrations

<CardGroup cols={3}>
  <Card title="Linear" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/linear.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=1f74b4649d2e6a8b8801c3f0d05a9164" href="/docs/help/integrations/linear-integration" width="24" height="24" data-path="help/images/integrations/linear.svg">
    Create issues from recordings and embed videos in Linear.
  </Card>

  <Card title="Notion" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/notion.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=e3999da1c48013411d8a1617b937b8d1" href="/docs/help/integrations/notion-integration" width="40" height="42" data-path="help/images/integrations/notion.svg">
    Generate documents from videos and save them to Notion.
  </Card>

  <Card title="Slack" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/slack.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=1b01e585bf215e39b2a0b16c03c76bcb" href="/docs/help/integrations/slack-integration" width="40" height="40" data-path="help/images/integrations/slack.svg">
    Rich video previews when you paste Tella links in Slack.
  </Card>

  <Card title="Intercom" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/intercom.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=5b839b8624a2286d2ab1360a94a22598" href="/docs/help/integrations/intercom-integration" width="44" height="45" data-path="help/images/integrations/intercom.svg">
    Embed Tella videos in your Intercom Help Center articles.
  </Card>
</CardGroup>

## Automation

<CardGroup cols={2}>
  <Card title="Zapier" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/zapier.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=74dae324ec695bf47f1e7ee373b8e852" href="/docs/help/integrations/connect-tella-with-zapier" width="24" height="24" data-path="help/images/integrations/zapier.svg">
    Connect Tella to thousands of apps with automated workflows.
  </Card>

  <Card title="Relay.app" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/relay.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=d1bbd4e7c8dea3cc36eb465dba00d05a" href="/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app" width="40" height="40" data-path="help/images/integrations/relay.svg">
    Build advanced automations with human-in-the-loop review.
  </Card>
</CardGroup>

## Agent skills

<CardGroup cols={2}>
  <Card title="Tella to YouTube" icon="https://mintcdn.com/tella/4VCQrWpU8rtgB3bk/help/images/integrations/youtube.svg?fit=max&auto=format&n=4VCQrWpU8rtgB3bk&q=85&s=be787479a3508655b92f29a92239d2e4" href="/docs/help/integrations/tella-to-youtube-agent-skill" width="24" height="24" data-path="help/images/integrations/youtube.svg">
    Export a Tella recording, generate metadata, and publish it to YouTube in 4K.
  </Card>
</CardGroup>

## Developer tools

<CardGroup cols={2}>
  <Card title="Public API & Webhooks" icon="code" href="/docs/help/integrations/public-api-and-webhooks">
    Programmatic access to your Tella workspace.
  </Card>

  <Card title="MCP Server" icon="microchip" href="/docs/help/integrations/mcp-server">
    Connect AI assistants like Claude to your Tella workspace.
  </Card>
</CardGroup>


## Related topics

- [Notion integration](/docs/help/integrations/notion-integration.md)
- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Slack integration](/docs/help/integrations/slack-integration.md)
- [Intercom integration](/docs/help/integrations/intercom-integration.md)
- [Actions and triggers available in Tella-Zapier integration](/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md)
---

## Notion integration

`https://www.tella.com/docs/help/integrations/notion-integration`

# Notion integration

> How to connect Notion to Tella and save AI generated documents from your videos straight into your workspace.

Tella integrates with Notion through Document Generation. Record a video and use AI to create a document from it, then save it directly to your Notion workspace as a new page - no copying and pasting required.

## Connect Notion

1. Go to **Settings** → **Integrations**.

2. Find the **Notion** card and click **Connect**.

3. A new tab will open asking you to authorize Tella in your Notion workspace. Select the pages you want Tella to access, then click **Allow access**.

4. Once authorized, the Notion card will show a green **Connected** badge.

To disconnect, return to **Settings** → **Integrations** and click **Disconnect** on the Notion card.

## Save a document to Notion

1. Open a video that has a transcript.

2. Go to the **Ask** tab.

3. Type a prompt in the **Document generation** panel (for example, "Write a summary of this video" or "Create meeting notes"), or click one of the suggested prompts.

4. Once the AI generates the document, click the **Create…** dropdown button.

5. Select **Save to Notion**.

Tella will create a new page in your Notion workspace. A toast notification will appear with a link to the page. The page also opens in a new tab automatically.

## What gets created in Notion

The Notion page includes:

* An **embed of your Tella video** at the top of the page, so viewers can watch the original recording.

* The **full AI-generated document** below the video, converted into native Notion blocks (headings, paragraphs, lists, code blocks, and more).

The page title is automatically set from the first heading in the generated document. The page is created at the root of your Notion workspace — you can move it to any location in Notion after it's created.

## Troubleshooting

### Connection needs to be refreshed

If you see a warning that says **"Your Notion connection needs to be refreshed"**, this means the authorization token has expired or was revoked from Notion's side. Click **Reconnect Notion** to re-authorize, or go to **Settings** → **Integrations** and reconnect from there.

### I don't see the Save to Notion option

The Notion integration is available for workspace members. Make sure you are part of a Tella workspace and that the integration has been enabled for your account.


## Related topics

- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [Product Changelog](/docs/changelog.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)
---

## Embed Tella videos in Notion

`https://www.tella.com/docs/help/sharing/embed-tella-videos-in-notion`

# Embed Tella videos in Notion

> How to embed a Tella video in a Notion page so it plays inline.

<iframe src="https://www.tella.tv/video/ckqmjhwrr000208l5co8290jn/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

1. Go to your Tella video and copy the link to it

2. Go to Notion and paste the link to your Tella video and select "Create Embed"

3. And you're done!


## Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
---

## Slack integration

`https://www.tella.com/docs/help/integrations/slack-integration`

# Slack integration

> How to install the Tella Slack app so your links unfurl with a thumbnail, title, and duration.

Tella's Slack integration adds rich video previews to your conversations. Paste any Tella link into Slack and it automatically unfurls with a thumbnail, title, and duration — your team can watch without leaving the conversation.

## Install the Slack app

1. Visit [tella.com/slack](https://www.tella.com/slack) and click **Add to Slack**.

2. Authorize Tella in the popup window to grant access to your Slack workspace.

3. Once installed, Tella links shared in Slack will automatically show rich previews.

## Uninstall

To remove the Tella app from your Slack workspace, go to your Slack workspace settings under **Manage apps** and remove Tella.


## Related topics

- [Integrations](/docs/help/integrations/overview.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Automate help desk articles with Tella and Relay](/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md)
- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)
---

## Linear integration

`https://www.tella.com/docs/help/integrations/linear-integration`

# Linear integration

> How to turn a Tella recording into a Linear issue in seconds, complete with an AI generated summary.

Tella's Linear integration lets you turn Tella recordings into Linear issues in seconds. Record a bug, generate an AI summary, and file it directly to Linear - ready for an agent or teammate to pick up.

## What you can do

* **Create Linear issues from AI-generated documents**: Record a video, generate a summary with Tella's AI, and create a Linear issue with one click. The video link is automatically included in the issue description.

* **File bug reports instantly**: Use the bug report flow to record a bug, let AI generate a structured report, and push it straight to Linear.

* **Set a default team**: Choose a default Linear team so issues are created without extra steps.

* **Embed Tella videos in Linear**: Paste any Tella video link into Linear issues, comments, or documents and it embeds automatically. [Learn more](/docs/help/integrations/embed-tella-videos-in-linear "/help/integrations/embed-tella-videos-in-linear").

## Connect your Linear account

1. Go to **Settings → Integrations** in Tella

2. Find **Linear** and click **Connect**

3. Authorize Tella in the popup window

4. Once connected, you'll see a "Connected" badge and can select a default team

## Create a Linear issue from a video

1. Open a Tella video and use **AI Ask** to generate a document (bug report, summary, meeting notes, etc.)

2. In the generated document modal, click **Create Linear issue**

3. Select a team if you haven't set a default

4. The issue is created with the document content and a link to your video

5. Click the link to open the issue in Linear

## Bug report flow

1. Record a video of the bug you want to report

2. Click **Bug Report** in the AI suggestions

3. Tella generates a structured bug report from your recording

4. The report is filed as a Linear issue automatically, with the video embedded for context

## Set a default team

To skip team selection each time you create an issue:

1. Go to **Settings → Integrations**

2. Under **Linear**, use the **Default team** dropdown to pick your team

You can change or remove this at any time.

## Disconnect Linear

To disconnect your Linear account, go to **Settings → Integrations** and click **Disconnect** next to Linear.


## Related topics

- [Product Changelog](/docs/changelog.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)
---

## Embed Tella videos in Linear

`https://www.tella.com/docs/help/integrations/embed-tella-videos-in-linear`

# Embed Tella videos in Linear

> Tella links unfurl automatically in Linear issues, comments, and documents. Here is how it works.

Tella videos now automatically embed in Linear, making it easy to share screen recordings, walkthroughs, and video updates directly in your Linear issues and documents.

## How it works

When you paste a Tella video link into a Linear issue description, comment, or document, you are given the option to embed the video and then it becomes playable inline. No extra steps required - just paste and go.

## Adding a Tella video to Linear

1. Copy the share link from your Tella video

2. Paste it into any of these locations in Linear, then select embed:

   * Issue descriptions

   * Issue comments

   * Project documents

3. The video will automatically embed and display a preview

<iframe src="https://www.tella.tv/video/vid_cmk3tkf0x013z04ky42ioeop8/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

## Use cases

Here are some ways you can use this integration:

* **Bug reports**: Record your screen with Tella to show exactly what's happening, then drop the link into the issue. Developers can watch the video without leaving Linear.

* **Feature demos**: Share quick walkthroughs of new functionality with your team by embedding videos in project documents or milestone updates.

* **Design reviews**: Walk through mockups or prototypes with voiceover, making async feedback more personal and clear.

* **Standups and updates**: Record brief video updates and embed them in relevant issues to keep everyone in the loop.

You can find Tella on Linear's integration library [here](https://linear.app/integrations/tella "https://linear.app/integrations/tella").


## Related topics

- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
---

## Intercom integration

`https://www.tella.com/docs/help/integrations/intercom-integration`

# Intercom integration

> How to embed Tella videos in your Intercom Help Center articles to walk customers through features and fixes.

Embed Tella videos directly in your Intercom Help Center articles. Walk customers through features, troubleshoot issues, or onboard new users with rich video content — right where they're already looking for help.

<iframe src="https://www.tella.tv/video/embed-tella-videos-in-intercom-1s4s/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "12px" }} allow="autoplay; fullscreen" loading="lazy" />

## Embed a Tella video in Intercom

1. Open the video you want to embed in Tella and click **Share**
2. Go to the **Embed** tab and copy the embed code
3. In Intercom, open the Help Center article you want to add the video to
4. Click the **+** button in the article editor and select **HTML**
5. Paste the Tella embed code and save the article

Your video will appear inline in the article, and visitors can watch it without leaving your Help Center.

## Tips

* **Size the embed**: You can adjust the `width` and `height` in the embed code to fit your article layout
* **Hide the title**: Toggle off the title in Tella's embed settings for a cleaner look
* **Track views**: Video views from your Intercom Help Center are tracked in Tella's analytics just like any other embed


## Related topics

- [Product Changelog](/docs/changelog.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)
- [Linear integration](/docs/help/integrations/linear-integration.md)
- [Slack integration](/docs/help/integrations/slack-integration.md)
---

## Connect Tella with Zapier

`https://www.tella.com/docs/help/integrations/connect-tella-with-zapier`

# How to connect Tella and Zapier and create Zaps

> How to connect Tella to Zapier and build your first Zap, step by step.

<iframe src="https://www.tella.tv/video/vid_cmjhe7jpl000504l1b0ithkdt/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Connecting Tella to Zapier allows you to automate various workflows between Tella and other software. This guide walks you through authenticating your Tella account with Zapier.

## Why authenticate Tella with Zapier?

Authenticating Tella with Zapier enables you to:

* Automate tasks and data transfer between Tella and other apps.

* Create custom workflows tailored to your needs.

* Leverage the extensive integration capabilities of Zapier.

## Step-by-step instructions to authenticate

Follow these steps to connect your Tella account to Zapier:

1. **Start a New Zap:**

   * Log in to your Zapier account.

   * Click on the "Create" button to begin creating a new Zap.

2. **Select Tella as Your Trigger App:**

   * In the Zap editor, click on the "Trigger" section.

   * Search for "Tella" in the app search bar and select it from the list.

3. **Connect Your Tella Account:**

   * Under the "Account" section for the trigger, click on "Connect new account."

   * You will be prompted to log in to your Tella account. If you have multiple Tella accounts connected, you may need to select the specific workspace you wish to use.

   * Follow the on-screen prompts to authorize Zapier to access your Tella account.

   * Once authentication succeeds, Zapier redirects you back to the Zap editor.

4. **Build Your Workflow:**

   * With your Tella account connected, you can now configure the trigger event.

   * Set up the action for your Zap in another app, using the triggers and data from Tella.

## More resources

For more detailed information on specific use cases and advanced configurations, please explore the Tella Help Center for additional guides and examples.

You can also find Tella listed on Zapier's integrations page [here](https://zapier.com/apps/tella/integrations "https://zapier.com/apps/tella/integrations").


## Related topics

- [Actions and triggers available in Tella-Zapier integration](/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md)
- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Welcome to Tella](/docs/help/introduction/welcome.md)
- [Integrations](/docs/help/integrations/overview.md)
- [AI onboarding](/docs/ai-onboarding.md)
---

## Zapier — actions and triggers

`https://www.tella.com/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration`

# Actions and triggers available in Tella-Zapier integration

> The full list of triggers and actions available in Tella's Zapier integration, for building your own automations.

Through the Tella-Zapier integration, you can create triggers and actions. The following triggers and actions are currently supported:

### Triggers

* New Playlist Created

* New Video Created

* Transcript Ready

* Video Added to a Playlist

### Actions

* Add Video to Playlist

* Create Playlist

* Delete Video

* Update Video

* Find Playlist

* Find Video

* List Playlists

* List Videos

## Resources

* You can find Tella listed on Zapier's integrations page [here](https://zapier.com/apps/tella/integrations "https://zapier.com/apps/tella/integrations").

* You can learn how to connect Tella with Zapier [here](/docs/help/integrations/connect-tella-with-zapier "/help/integrations/connect-tella-with-zapier").


## Related topics

- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)
- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Automate help desk articles with Tella and Relay](/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md)
- [Notion integration](/docs/help/integrations/notion-integration.md)
---

## Zapier — automate help-center article creation

`https://www.tella.com/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier`

# Automate help center article creation from Tella videos using Zapier

> How to use Zapier to turn a Tella recording into a help center article automatically.

<iframe src="https://www.tella.tv/video/vid_cmjav38sb000h04jsb3f77cok/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

This guide walks you through setting up an automated workflow that turns Tella videos into help articles using Zapier.

## Prerequisites

* A Tella account

* A Zapier account

## Step-by-step guide

1. **Create a new Zap:**

   Log in to your Zapier account and click on "Create Zap" in the dashboard.

2. **Set up the trigger:**

   * **App:** Select "Tella".

   * **Event:** Choose "Video Added to Playlist".

   * **Account:** Connect your Tella account. If you haven't already, you'll be prompted to log in to Tella and authorize Zapier access for your organization.

   * Click "Continue" and then "Test Trigger" to ensure Zapier can retrieve data from your Tella account, such as playlist names and video IDs.

3. **Filter videos for the Workflow:**

   * Add a "Filter" step to ensure this workflow only processes videos added to specific playlists.

   * **Condition:** Set the condition to "Playlist Name" "contains" "Help Center". This ensures only videos relevant to your help center are processed.

   * Click "Continue" and "Test Filter" to confirm it works correctly.

4. **Fetch video transcript:**

   * Add another step and select "Tella" as the app.

   * **Action Event:** Choose "Find Video".

   * **Account:** Ensure your Tella account is selected.

   * **Video ID:** Use "Custom Value" and map the "Video ID" from the trigger step (Step 1).

   * Click "Continue" and "Test Step". This action retrieves detailed information about the video, including its transcript. Verify that the "transcript status" is "ready".

5. **Generate help article content with AI:**

   * Add an "Action/Event" step and choose an AI application (e.g., "Write by Zapier" or a specific AI model like Google's Gemini 2.5 Flash).

   * **AI Model:** Select your preferred AI model.

   * **Input Fields:** Map the "Transcript Text" from the "Find Video" step (Step 4) into the AI's input field.

   * **Knowledge Sources (Optional but Recommended):** To improve the AI's output and ensure it matches your brand's tone, you can add existing help articles as knowledge sources. For example, copy the text from a relevant article on [tella.com/docs](https://tella.com/docs) and add it here.

   * **Prompt:** Customize the prompt for the AI. You can instruct it to generate an "Article Body" based on the provided transcript and knowledge sources. Utilize features like "Improve prompt" and "Generate Preview" to refine the output.

6. **Implement human review:**

   * Add a "Human in the Loop" step, such as "Request Approval".

   * **Instructions:** Write clear instructions for the reviewer, e.g., "Please review the following help article."

   * **Fields:** Include the "Article Title" and "Article Body" generated by the AI step.

   * **Approve/Decline Labels:** Define labels like "Approved" and "Declined".

   * **On Decline:** Configure the workflow to "Stop the run" if the article is declined.

   * **Notification:** Set up a notification to alert the reviewer. For instance, use Slack to send a message.

     * **App:** Select "Slack".

     * **Event:** Choose "Send Channel Message" or "Send Direct Message".

     * **Account:** Connect your Slack account.

     * **Message Content:** Map the "Article Title" and "Article Body" from the AI step to the Slack message.

   * Click "Test and Send" to verify the notification.

7. **Publish to your help center:**

   * This step involves sending the approved article to your help center platform (e.g., Zendesk, Intercom, or a custom solution).

   * If your help center platform is not directly integrated with Zapier, you may need to configure a custom HTTP request to send the data to your help center via API.

8. **Publish and test your Zap:**

   * Once all steps are configured, click "Publish" to activate your Zap.

   * To test, add a video to a playlist in Tella that contains "Help Center" in its name.

   * Check your Zapier "Run History" to monitor the workflow's execution.

   * Verify that you receive the review notification (e.g., in Slack).

   * Click the approve or decline button. If approved, and the help center integration is set up, the article will be published.


## Related topics

- [Automate help desk articles with Tella and Relay](/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app.md)
- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)
- [How to hide video creation date](/docs/help/sharing/hide-video-creation-date.md)
- [Record a video using the web app](/docs/help/recording/record-a-video-using-the-web-app.md)
- [Actions and triggers available in Tella-Zapier integration](/docs/help/integrations/actions-and-triggers-available-in-tella-zapier-integration.md)
---

## Relay.app — automate help desk articles

`https://www.tella.com/docs/help/integrations/automate-help-desk-articles-with-tella-and-relay-app`

# Automate help desk articles with Tella and Relay

> How to use Relay to turn Tella recordings into help desk articles automatically.

<iframe src="https://www.tella.tv/video/vid_cmjubkfdo007o04jv8htwa1z2/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

In this guide, you’ll learn how to build a Relay app workflow that uses videos recorded with Tella to instantly draft help desk articles. This is the same approach we use at Tella: **when we add a new video to a help center playlist, a workflow uses the video transcript to write a draft help article, creates that draft in Plain, and then notifies a teammate in Slack to review before publishing.**

## What you’ll build

You will create a Relay workflow that:

1. Triggers when a video is added to a Tella playlist

2. Checks whether the playlist is intended for help center content

3. Uses an AI step to write a help article from the video transcript

4. Drafts the article in Plain using Plain's API

5. Sends a Slack message so you can review the draft before it is published

## Step 1: Create the trigger in Relay app

1. Create a new workflow in Relay app.

2. Select an instant trigger.

3. Choose the Tella trigger **video added to playlist**.

This trigger runs every time a video is added to any playlist.

## Step 2: Add a path or filter for help center playlists

Because the trigger fires for every playlist, you’ll want to ensure the workflow only runs for help center videos. In our case, the videos that go on our help center are placed in a playlist containing "Help Center."

Set up a conditional path such as:

* Continue only if the **video playlist name** contains **help center**.

If the playlist name does not contain “help center”, the workflow should stop (or take a different path).

## Step 3: Write the help article with AI using the transcript

1. Add an AI step (we're using GPT 5.2).

2. Provide instructions for the article format and content.

3. Pass the **video transcript** into the AI step so the article is written based on what is said in the video.

In our workflow, we prompt the AI to write a help center article based on the video name and transcript. We also include additional guidance so the output matches what we need for the next step (creating the article via Plain's API).

## Step 4: Draft the article in Plain using Plain's API

1. Add a step that calls Plain’s API.

2. Use the AI output as the content for the help article.

3. Create the article as a **draft** so it can be reviewed before publishing.

This step creates the help article inside Plain automatically, without manual copying and pasting.

## Step 5: Send a Slack notification to review the draft

1. Add a Slack step after the draft is created.

2. Send a message to yourself or your team to let them know a new AI-drafted article is ready for review.

This final step keeps a human in the loop, so you can quickly review and publish the article when it looks good.


## Related topics

- [Automate help center article creation from Tella videos using Zapier](/docs/help/integrations/automate-help-center-article-creation-from-tella-videos-using-zapier.md)
- [How to record system audio (desktop sound) in Tella](/docs/help/troubleshooting/record-system-audio.md)
- [Intercom integration](/docs/help/integrations/intercom-integration.md)
- [Integrations](/docs/help/integrations/overview.md)
- [How to connect Tella and Zapier and create Zaps](/docs/help/integrations/connect-tella-with-zapier.md)
---

## Agent skills guide

`https://www.tella.com/docs/help/integrations/agent-skills`

# Agent skills guide

> Install Tella's open-source agent skills and use ready-made prompts to cut, clip, zoom, source B-roll, and publish your videos with an AI agent.

Skills are ready-made workflows that teach your AI agent how to do a specific video editing job — cutting silences, clipping for social, adding zooms, sourcing B-roll — so you get a consistent result without writing a long prompt every time.

Tella's skills are open source and free. Install one, then ask for what you want in plain language.

<Card title="Browse the Skills directory" icon="wand-magic-sparkles" href="https://www.tella.com/skills" horizontal>
  See every skill, what it does, and its install command.
</Card>

## How skills and the MCP fit together

These are two different things, and most people want both:

* **Skills** work on **video files on your computer**. They run media tools like `ffmpeg` and Whisper locally. Depending on the skill and agent, selected images or video frames may be sent to your AI model provider for analysis.
* The [**Tella MCP server**](/docs/help/integrations/mcp-server) connects your agent to **your Tella workspace** — the videos you've already recorded — so it can cut, lay out, and zoom them in Tella itself.

You don't need the MCP to use a skill, and you don't need a skill to use the MCP.

## What you need

* An AI agent that supports skills. Most skills below are built and tested for **Claude Code**; several also run on Claude Cowork, Codex, or Cursor.
* The tools listed by each skill, commonly `ffmpeg` and `python3`. Platform support varies: Cut Video and Clipify lean on Apple's hardware video decoding and need a Mac. B-Roll Finder can fall back to CPU transcription, while Add Zooms, Tella to YouTube, and Slack Assets Bot aren't tied to one platform.
* Each skill's repository has its exact requirements and setup steps.

## Install a skill

Most skills install by cloning them into your agent's skills folder. For Claude Code:

```bash theme={null}
git clone https://github.com/louisedesadeleer/cut-video.git ~/.claude/skills/cut-video
```

Restart your agent, and `/cut-video` is available as a slash command. Swap the repository URL and folder name for any other skill.

<Tip>
  You don't have to memorize the slash command. Once a skill is installed, asking in plain language — "tighten up this recording" — is usually enough for the agent to pick the right one.
</Tip>

<Note>
  A few skills install differently — Tella to YouTube is a Claude Code plugin, and Slack Assets Bot needs a one-time Slack app setup. The exact command for each skill is on its page in the [Skills directory](https://www.tella.com/skills).
</Note>

## Cut Video

<Card title="Install Cut Video" icon="github" href="https://www.tella.com/skills/cut-video" horizontal>
  Install command, features, and source code.
</Card>

Tightens a long recording. It removes silences, filler words, false starts, and repeated takes, while deliberately keeping laughs and comedic pauses. A typical talking-head recording comes out 40–60% shorter.

It's more accurate than cutting from a transcript alone: it uses forced alignment to find word boundaries to within \~10–20ms, so cuts land between words instead of clipping them.

#### ⚡ Prompt it now

* *Cut the silences and ums out of this recording*
* *Tighten this video — aggressive, but keep the laughs*

<Tip>
  Pick a tone when you ask. `aggressive` is the default and matches fast social pacing; ask for `documentary` when long pauses are doing real work.
</Tip>

## Clipify

<Card title="Install Clipify" icon="github" href="https://www.tella.com/skills/clipify" horizontal>
  Install command, features, and source code.
</Card>

Turns a long video into social-ready clips. It scans the transcript for punchlines, reversals, and audio peaks, proposes candidate clips with timestamps, reframes 16:9 → 9:16, and burns word-by-word captions.

For two-person footage it can follow whoever is speaking with hard-cut pans, or stack both faces in a split screen.

#### ⚡ Prompt it now

* *Find the best moments in this podcast and clip them for TikTok*
* *Cut this into 9:16 clips with captions*

<Tip>
  If you want a particular caption look, paste a screenshot of one you like and ask it to match — it will copy the font, size, weight, color, and position.
</Tip>

## Add Zooms

<Card title="Install Add Zooms" icon="github" href="https://www.tella.com/skills/add-zooms" horizontal>
  Install command, features, and source code.
</Card>

Adds emphasis motion to a flat talking-head clip: hard-cut punch zooms on emphasised words, a ratcheting zoom that steps up through a list, and slow Ken Burns pushes on your key line. It's non-destructive and writes a new file.

#### ⚡ Prompt it now

* *Add punch zooms to this clip*
* *Add some energy to this hot-take — zoom on the emphasised words*

<Tip>
  Zooms land best when they're rationed. Long stretches at normal scale are what make each punch register, so resist asking for one on every line.
</Tip>

## B-Roll Finder

<Card title="Install B-Roll Finder" icon="github" href="https://www.tella.com/skills/b-roll-finder" horizontal>
  Install command, features, and source code.
</Card>

Sources B-roll for a talking-head video and places each cutaway on the exact word. It reads your transcript, works out what each line is about, searches trusted sources, and hands back a short list of vetted candidates.

It proposes; you pick. The final choice is a taste call, and the skill is built to narrow the options rather than decide for you.

#### ⚡ Prompt it now

* *Find B-roll for this video*
* *Source cutaways for the intro and show me the options*

<Tip>
  It works best on scripts full of proper nouns and checkable claims — products, companies, events. Abstract lines have no obviously correct footage, so it will defer to you.
</Tip>

## Slack Assets Bot

<Card title="Install Slack Assets Bot" icon="github" href="https://www.tella.com/skills/slack-assets-bot" horizontal>
  Install command, features, and source code.
</Card>

Keeps your asset library within reach. Drop files, YouTube links, or image URLs into a Slack DM and they land sorted into folders on your machine, renamed so you and your agent can find them later.

#### ⚡ Prompt it now

* *Use the reaction meme I saved yesterday in this edit*
* *Add the sound effect from my sounds folder*

<Tip>
  Screenshots with names like `CleanShot 2026-01-04` get a descriptive name automatically, so you can search your library by what's actually in the image.
</Tip>

## Tella to YouTube

<Card title="Install Tella to YouTube" icon="github" href="https://www.tella.com/skills/tella-to-youtube" horizontal>
  Install command, features, and source code.
</Card>

Takes your latest Tella recording, drafts a title and description from the transcript and chapters, and uploads it to YouTube in 4K.

#### ⚡ Prompt it now

* *Publish my latest Tella recording to YouTube*
* *Upload that demo to YouTube — draft a title from the transcript*

<Warning>
  The generated metadata defaults to a **public** upload. Ask for **unlisted** or **private** first if you want to review the video before it goes live.
</Warning>

See the [full setup guide](/docs/help/integrations/tella-to-youtube-agent-skill) for connecting your Tella API key and Google account.

## Edit your Tella videos by prompt

If you've connected the [Tella MCP server](/docs/help/integrations/mcp-server), you can edit videos already in your workspace by asking — no skill needed. Your agent can cut clips, remove silences and fillers, switch layouts, add zooms, highlights, and blurs, then export.

#### ⚡ Prompt it now

* **Clean up a recording:** *Take my latest Tella video, remove the filler words, and cut any silence longer than a second.*
* **Cut by transcript:** *Find where I fumble the intro in this video and cut it — keep the second take.*
* **Layouts:** *Switch to camera-only fullscreen when I'm talking to the viewer, and side-by-side when I'm demoing. Use a spring transition.*
* **Zooms:** *Add zooms on the parts where I'm clicking through the settings panel — nothing on the talking-head sections. Preserve any existing hand-tuned zooms.*
* **Redact:** *Blur the email address that's visible in the top-right while the dashboard is on screen.*
* **A social cut:** *Duplicate this video, keep only my best reactions, and export it as a 20-second clip with captions on.*

<Tip>
  Ask the agent to show you a thumbnail at a given moment to check its work before you export — it renders the frame with layouts and zooms applied.
</Tip>

<Note>
  MCP edits remain adjustable in the Tella editor, but some operations replace matching edit state. Automatic zoom generation replaces existing tracking zooms by default. Ask the agent to preserve existing zooms (using `replaceExisting: false`) or duplicate the video before experimenting.
</Note>

## Tips for best results

* **Be specific about the moment.** "Cut the bit where I lose my train of thought in the intro" beats "clean this up".
* **Say what to protect.** Skills cut hard by default. If a pause is a joke landing, say so.
* **Review before you publish.** Ask for the plan or a preview frame first, especially on a long recording.
* **Iterate in the same conversation.** "Too aggressive, keep more of the pauses" is faster than starting over, since the transcript and proxy are already there.
* **Combine skills.** A common chain is Cut Video → Add Zooms → Clipify: tighten the recording, give it motion, then cut it for social.

## FAQ

<AccordionGroup>
  <Accordion title="Do I need a paid Tella plan to use skills?">
    No. The skills are open source and run on your own machine — they work on any video file. You only need a Tella account for the skills and prompts that touch your Tella workspace, like Tella to YouTube or editing through the MCP.
  </Accordion>

  <Accordion title="Does my footage get uploaded anywhere?">
    Core transcription and rendering happen on your machine. Depending on the skill and agent, selected images or verification frames may be sent to your AI model provider for analysis. Skills that publish or source footage — Tella to YouTube, B-Roll Finder — also reach the internet by design.
  </Accordion>

  <Accordion title="Can I use these outside Claude Code?">
    Sometimes. A skill is a `SKILL.md` file plus a few scripts, so any agent that can read instructions and run shell commands can use one — Claude Cowork, Codex, and Cursor generally work. The install steps and slash commands in each repository assume Claude Code.
  </Accordion>

  <Accordion title="Can I change how a skill behaves?">
    Yes. Each skill's `SKILL.md` holds its defaults in plain English — pacing, zoom strength, which sources to trust. Fork the repository and edit it to match your own style.
  </Accordion>

  <Accordion title="Something went wrong or a skill isn't installing.">
    Check the skill's GitHub repository first, since setup instructions there are always current. For anything Tella-specific, contact us at [support@tella.com](mailto:support@tella.com).
  </Accordion>
</AccordionGroup>


## Related topics

- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Publish Tella videos to YouTube with an agent skill](/docs/help/integrations/tella-to-youtube-agent-skill.md)
- [AI onboarding](/docs/ai-onboarding.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
---

## Tella to YouTube agent skill

`https://www.tella.com/docs/help/integrations/tella-to-youtube-agent-skill`

# Publish Tella videos to YouTube with an agent skill

> Use the Tella to YouTube agent skill to export a recording, generate its metadata, and publish it to YouTube in 4K.

The open-source **Tella to YouTube** agent skill turns a Tella recording into a published YouTube video. It exports your video in 4K, uses the transcript and chapters to draft a title and description, and uploads the result through the YouTube Data API.

<Card title="View Tella to YouTube" icon="youtube" href="https://www.tella.com/skills/tella-to-youtube">
  See the skill's features, installation commands, and source code.
</Card>

## What you need

* Python 3
* A [Tella API key](/docs/authentication#getting-your-api-key)
* A Google OAuth Desktop client with the YouTube Data API v3 enabled
* An agent that can use the skill, such as Claude Code, Claude Cowork, Codex, or Cursor

<Note>
  This community skill was created by Tom Granot. Its source code and current setup instructions are available in the [GitHub repository](https://github.com/TomGranot/tella-to-youtube).
</Note>

## Install the skill

#### Claude Code

Run these commands in Claude Code:

```text theme={null}
/plugin marketplace add TomGranot/tella-to-youtube
/plugin install tella-to-youtube@tella-skills
```

#### Other agents

For Claude Cowork, Codex, Cursor, or manual installation, follow the instructions in the [skill repository](https://github.com/TomGranot/tella-to-youtube#install). The repository includes `AGENTS.md` and `SKILL.md` files that compatible agents can read directly.

## Connect Tella and YouTube

The skill checks your setup when you run it for the first time and guides you through connecting both services. If you installed it manually, you can start the interactive wizard from the cloned repository:

```bash theme={null}
python3 skills/tella-to-youtube/scripts/tella2yt.py setup
```

The setup wizard:

1. Installs the required Google libraries.
2. Stores your Tella API key locally.
3. Copies your Google OAuth `client_secrets.json` file.
4. Opens the YouTube authorization flow in your browser.

Your credentials are stored in `~/.config/tella-to-youtube/`. You can check the setup at any time by running:

```bash theme={null}
python3 skills/tella-to-youtube/scripts/tella2yt.py doctor
```

<Warning>
  Keep your Tella API key and Google OAuth credentials private. Do not commit them to a repository or share them in a prompt.
</Warning>

## Publish a video

1. Run `/tella-to-youtube:tella-to-youtube` in your agent.
2. Choose your latest Tella video, provide a video ID, or ask the skill to list recent videos.
3. Give the agent an angle or target keyword, or let it draft metadata from the transcript.
4. Review and choose a proposed title.
5. Confirm the description, chapter timestamps, tags, and YouTube visibility before uploading.

<Warning>
  The generated metadata defaults to a **public** YouTube upload. Ask for **unlisted** or **private** before uploading if you want to review the video first.
</Warning>

The skill uses resumable uploads and returns the YouTube video URL and Studio link when the upload completes.

## Optional tools

The core workflow only exports, generates metadata, and uploads. You can also ask the skill to:

* Separate camera and screen tracks for reuse in other videos. This requires `ffmpeg`.
* Generate a thumbnail with the OpenAI Images API. This requires an `OPENAI_API_KEY`.
* Enhance audio with an Auphonic preset. This requires `ffmpeg`, an `AUPHONIC_API_KEY`, and an Auphonic preset.

See the [GitHub README](https://github.com/TomGranot/tella-to-youtube#optional-add-ons) for setup and command details.


## Related topics

- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [AI onboarding](/docs/ai-onboarding.md)
---

## YouTube chapters

`https://www.tella.com/docs/help/export-videos/youtube-chapters`

# YouTube chapters

> How to copy your Tella chapters in the format YouTube turns into clickable chapter markers.

Tella lets you copy your video's chapters in a format that YouTube automatically turns into clickable chapter markers. This is useful when you download a Tella video and upload it to YouTube.

For general information on creating and editing chapters, see [Chapters](/docs/help/editing/chapters "/help/editing/chapters").

## How it works

Tella offers three copy formats for chapters: **Copy as text**, **Copy with descriptions**, and **Copy for YouTube**. To copy for YouTube, open the three-dot menu in the Chapters panel and select **Copy for YouTube**. This copies your chapters in YouTube's required format:

```
0:00 Intro
0:45 Getting started
2:30 Advanced settings
5:12 Wrap up
```

Paste this into your YouTube video's description field. YouTube will automatically create clickable chapter markers on the video progress bar.

<Note>
  YouTube requires timestamps without dashes. If you use **Copy as text** instead, the format includes dashes (`0:00 - Intro`) which works for general use but may not be recognized by YouTube.
</Note>

## Copy chapters for YouTube

1. Open your video in the Tella editor.

2. Open the video title menu in the top-left corner and select **Chapters**.

3. Click the three-dot menu and select **Copy for YouTube**.

4. Go to your YouTube video and paste the text into the **description** field.

5. Save the YouTube description. Chapter markers will appear on the progress bar.

## YouTube chapter requirements

For YouTube to recognize chapters, your description must meet these requirements:

* The first timestamp must be **0:00**. Tella handles this automatically — if your first chapter starts after 0:00, Tella adds an "Intro" chapter at the beginning when you save.

* You need at least **three chapters**.

* Each chapter must be at least **10 seconds** long.

## Timestamp format

Tella formats timestamps based on your video's length:

* Videos under one hour use **M:SS** format (e.g., `0:00`, `2:30`, `14:05`).

* Videos one hour or longer use **H:MM:SS** format (e.g., `1:02:30`).

Both formats are recognized by YouTube.

## Tips

* Keep chapter titles short and descriptive. YouTube displays them in the progress bar, so long titles get cut off.

* You can [generate chapters with AI](/docs/help/editing/chapters "/help/editing/chapters") or add them manually before copying.

* If you enable **Auto-generate chapters** in Settings > Preferences, chapters are created automatically after each recording's transcription completes.


## Related topics

- [Publish Tella videos to YouTube with an agent skill](/docs/help/integrations/tella-to-youtube-agent-skill.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Chapters](/docs/help/editing/chapters.md)
- [Product Changelog](/docs/changelog.md)
- [Integrations](/docs/help/integrations/overview.md)
---

## Post videos to X / Twitter

`https://www.tella.com/docs/help/sharing/post-videos-to-twitter`

# How to post videos to Twitter

> Two ways to post your Tella video to Twitter, and which one to use depending on how you want it to play.

<iframe src="https://www.tella.tv/video/clv5clt6z03880gmnekqn8aqp/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

Here are two ways that you can post your Tella videos on Twitter.

The first is to **download your video.**

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/downloads.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0cbdda39def11a4c800b05124eb74f2b" alt="Downloads.png" width="2400" height="1350" data-path="help/images/sharing/downloads.png" />

If you want to download your video in **4K**, you can toggle the **4K Resolution** switch. Note that Twitter only supports up to 1080p.

If you want to burn in subtitles, which is usually a good idea for Twitter, toggle the **Burned-in Subtitles** switch and then click **Download**.

Compose your tweet, click the media icon, and select your video to upload it.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/sharing/tweet.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=6bb5806e75cae5d5bb55b7250377e86a" alt="Tweet.png" width="2400" height="1350" data-path="help/images/sharing/tweet.png" />

Once the upload finishes, type your tweet text and click **Post**.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/sharing/upload.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=90e1967d112aaa7d788cde062ca2cad2" alt="Upload.png" width="2400" height="1350" data-path="help/images/sharing/upload.png" />

The second way to post your Tella video on Twitter is to **copy the video link**, paste it into your tweet, and Twitter displays a preview that viewers can play inline.

<img src="https://mintcdn.com/tella/vYt7miVnTICBcDJU/help/images/sharing/post.png?fit=max&auto=format&n=vYt7miVnTICBcDJU&q=85&s=6ca72e17f8e1c41cd4b9b38d9b26be13" alt="Post.png" width="2400" height="1350" data-path="help/images/sharing/post.png" />

This saves time because you don't have to download and re-upload the video. Most Twitter clients can play the video directly inline.

In some cases, viewers may need to click the link to watch it on **Tella**, but most viewers can play it directly from the tweet.


## Related topics

- [Product Changelog](/docs/changelog.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Create a video](/docs/api-reference/videos/create-a-video.md)
- [Crop screen recordings](/docs/help/editing/crop-screen-recordings.md)
- [Set a video's thumbnail](/docs/api-reference/videos/set-a-videos-thumbnail.md)
---

## Embed in Google Docs, Sheets and Slides

`https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-google-docs-sheets-and-slides`

# Embed Tella videos in Google Docs, Sheets, and Slides

> How to embed a Tella video in Google Docs, Sheets, and Slides so it plays right inside the document.

<iframe src="https://www.tella.tv/video/vid_cmkn9pajx00ks04le7y0s39lf/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can embed Tella videos directly in Google Docs, Google Sheets, and Google Slides using the Tella add-on from the Google Workspace Marketplace. This is useful when you want to add extra context to a document you are sharing, or keep video updates and explanations inline with your work.

## Install the Tella add-on

You can install the add-on from the Google Workspace Marketplace [here](https://try.tella.com/smart-chips "https://try.tella.com/smart-chips"), or from inside Google Docs.

1. Open **Google Docs**.

2. Go to **Extensions** → **Add-ons** → **Get add-ons**.

3. Search for **Tella**.

4. Click to install the add-on.

5. Grant access so Tella can embed videos in your Docs, Sheets, and Slides.

### Embed a Tella video as a smart chip

1. Copy the link to the Tella video you want to embed.

2. Paste the link into your Google doc, sheet, or slide.

3. Press **tab** to convert the pasted link into an embedded smart chip.

Once embedded, you can hover over the smart chip to see more context, like the video thumbnail, author, and duration. You can also select the option to watch the full video on Tella.

<Note>
  Smart chips only work with `tella.tv` and `tella.video` links. If your
  workspace uses a custom domain, links copied on that domain won't convert.
  Swap the domain for `www.tella.tv` and keep the rest of the link the same
  (for example, `https://videos.yourcompany.com/video/my-video` becomes
  `https://www.tella.tv/video/my-video`), then paste that link and press
  **tab**.
</Note>

### Where this works

This embedding flow works in:

* Google Docs

* Google Sheets

* Google Slides


## Related topics

- [Product Changelog](/docs/changelog.md)
- [Record a slideshow presentation](/docs/help/recording/record-slideshow-presentation.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Switch from Google to email and password login](/docs/help/account/switch-from-google-to-email-password-login.md)
- [How to generate a document from your Tella video](/docs/help/sharing/document-generation.md)
---

## Embed in Mintlify

`https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-mintlify`

# Embed Tella videos in Mintlify

> How to embed a Tella video in your Mintlify docs with an iframe, for walkthroughs and feature explainers.

Mintlify docs are written in MDX, so you can embed Tella videos directly with an `<iframe>` tag. This is great for product walkthroughs, onboarding, and feature explainers inside your docs.

## Embed a Tella video

1. Open the Tella video you want to embed and click the **Share** icon to open the embed settings.

2. Toggle the options you want (autoplay, branding, title, etc.), then copy the embed code.

3. Open the `.mdx` file in your Mintlify docs project where you want the video to appear, and paste the iframe.

A typical embed looks like this:

```mdx theme={null}
<iframe
  src="https://www.tella.tv/video/VIDEO_ID/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0"
  width="100%"
  style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }}
  allow="autoplay; fullscreen"
  allowFullScreen
/>
```

Replace `VIDEO_ID` with the ID from your Tella share link (or paste the full embed code from Tella).

The result looks like this:

<iframe src="https://www.tella.tv/video/vid_cmkn9pajx00ks04le7y0s39lf/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" allowFullScreen />

## Tips

* Set `style={{ aspectRatio: "16/9" }}` so the iframe scales correctly on all screen sizes — using a fixed `height` will crop or letterbox the video.

* Wrap the iframe in Mintlify's `<Frame>` component if you want a caption underneath:

  ```mdx theme={null}
  <Frame caption="Watch the 2-minute overview">
    <iframe
      src="https://www.tella.tv/video/VIDEO_ID/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0"
      width="100%"
      style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }}
      allow="autoplay; fullscreen"
      allowFullScreen
    />
  </Frame>
  ```

* To fine-tune what viewers see (hide the avatar, hide the title bar, autoplay, loop, start time, etc.), tweak the toggles in Tella's embed settings — the query parameters in the iframe URL update automatically.

See [Customize embed settings](/docs/help/sharing/customize-embed-settings) for a full reference of the available embed options.


## Related topics

- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
---

## Embed in email

`https://www.tella.com/docs/help/embed-videos/embed-tella-videos-in-email`

# Embed Tella videos in email

> Learn how to add animated, static, or inline video previews to emails and customize how recipients see your Tella video.

You can embed your Tella video directly in an email, so recipients see a preview of it right in their inbox instead of a bare link. Tella generates the embed content for you — no HTML knowledge needed.

## Embed a video in an email

1. Open your video in the editor.

2. Click **Share** in the top right, then click **Email**.

3. Choose an embed type:

   * **Animated** — an animated GIF preview of your video. Works in all email clients.
   * **Static** — a still image preview. Works in all email clients.
   * **Video** — an HTML5 video that plays inline. Works in **Apple Mail**, **iOS Mail**, and **Superhuman**. Other email clients show a clickable thumbnail that links to the video.

4. Customize the embed (see options below), then copy it:

   * **Copy content** — copies the rendered preview so you can paste it straight into your email compose window (Gmail, Outlook, and most other clients). Available for Animated and Static embeds.
   * **Copy code** — copies the raw HTML snippet, for email tools that accept HTML directly.

5. Paste into your email and send.

Whichever type you choose, the embed links back to your video on Tella, so recipients can always click through to watch the full video.

## Customize your embed

* **Frame start-time** — for Animated embeds and Static embeds without a custom thumbnail, choose the second of the video the preview starts from, so the thumbnail shows the right moment.

* **Show play button** — for Animated embeds and Static embeds without a custom thumbnail, overlay a play button on the thumbnail to make it obvious the image is a video.

* **Message** — add an optional text message above the video in the email.

* **Link text** — change the text of the link below the video (defaults to "Watch on Tella.tv").

## Requirements for the Video embed type

<Note>
  The Video option requires that your video has been [exported](/docs/help/sharing/share-and-download-a-video#download-your-video) at least once. If no export is available, you will see a message prompting you to export first.
</Note>

<Warning>
  For the Video embed to play, your video must be set to **Anyone with the link**, with **Gate this video** set to **Off**. Email clients and their media proxies cannot authenticate or pass an email or payment gate.
</Warning>

## Which embed type should I use?

* Sending to a broad audience or a mailing list? Use **Animated** — it grabs attention and works everywhere.
* Want a clean, lightweight email? Use **Static**.
* Know your recipient uses Apple Mail or Superhuman? Use **Video** for inline playback without leaving the inbox.

For sharing options beyond email, see [Share & download](/docs/help/sharing/share-and-download-a-video).


## Related topics

- [Share & download](/docs/help/sharing/share-and-download-a-video.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
---

## Embed in Framer

`https://www.tella.com/docs/help/sharing/embed-tella-videos-in-framer`

# Embed Tella videos in Framer

> How to embed a Tella video on your Framer website, with the options available for each layout.

<iframe src="https://www.tella.tv/video/clorkuyg800kl0il8fjkh4aa6/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

If you have a website in **Framer**, there are a couple of ways to embed video from **Tella**.

For example, you can embed it inline, which means the Tella video loads directly on your webpage.

To do that, you need the **Insert** and **Embed** components.

First, click **Insert**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/1-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=611a8c82a659f99a2d172f36b70fced4" alt="1 2.png" width="2400" height="1350" data-path="help/images/sharing/1-2.png" />

Then **Utility.**

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/2-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0a7fd53ac613bf47c9324b6b3ca5d416" alt="2 2.png" width="2400" height="1350" data-path="help/images/sharing/2-2.png" />

And go to **Embed**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/3-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f8b461c7a4fca758e8ed7f5683509098" alt="3 2.png" width="2400" height="1350" data-path="help/images/sharing/3-2.png" />

Drag the **Embed** icon to the center and you will see a little placeholder.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/4-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f682628262113f6df67d4857d5f3997f" alt="4 2.png" width="2400" height="1350" data-path="help/images/sharing/4-2.png" />

Select the placeholder and on the right side, you have the **Embed Options**.

You have two options: **URL** and **HTML**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/5-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0c02ddccc90ca13ff14a507b5f8945bb" alt="5 2.png" width="2400" height="1350" data-path="help/images/sharing/5-2.png" />

## URL option

For the URL option, head to Tella and select a video that you want to embed.

Copy the link from the address bar.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/6.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=a2bd0f9a389131da2494c7b1f490f3b4" alt="6.png" width="2400" height="1350" data-path="help/images/sharing/6.png" />

Switch back to Framer and paste it into the **URL** spot.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/7-2.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=c36cedb98ed1ad9284d23d4e3a79de90" alt="7 2.png" width="2400" height="1350" data-path="help/images/sharing/7-2.png" />

After pasting, replace the word "**view**" with "**embed**".

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/8.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=a42694849f5291ad2b2b0b3b52393e18" alt="8.png" width="2400" height="1350" data-path="help/images/sharing/8.png" />

And now you can see that the video is showing up.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/9.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=2a973865a065da9141a76254ee4cef0a" alt="9.png" width="2400" height="1350" data-path="help/images/sharing/9.png" />

You can also adjust the size of the embedded component to your liking.

## HTML Option

If you want to modify the videos you want to embed, like removing the **Avatar Name** and **Record your own** button, all you need to do is to use the HTML option.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/10.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=667b86680b62af5457d104be3fb7e84b" alt="10.png" width="2400" height="1350" data-path="help/images/sharing/10.png" />

Go back to Tella and click the **share icon** to open the **Embed settings**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/11.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=ac60669258ae281ac4dbe6a19552c888" alt="11.png" width="2400" height="1350" data-path="help/images/sharing/11.png" />

Here you can see options that you can toggle on and off when you use the embed code.

When you just grab the URL, these things don't apply but when you get the full iframe, you can set all these properties.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/12.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=37270dc42cf69a09d700e00e80acda3a" alt="12.png" width="2400" height="1350" data-path="help/images/sharing/12.png" />

Once you've toggled the desired properties, preview the **iframe** using the **eye icon** to see all the details, then **copy the embed code.**

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/13.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=d3f729107918c11cd7e3948f649017d1" alt="13.png" width="2400" height="1350" data-path="help/images/sharing/13.png" />

Go back to **Framer** and paste the embed code in the **HTML spot**. You'll see your video with the changes you made.

## Overlay feature

Sometimes, you want more control over the video and how it looks and works on your webpage. However, sometimes, it's just not possible to directly embed an iframe in the part of the page you want to have a video.

That's where Framer's **overlay feature** can help.

In this example, the play button has an animated hover state that viewers can click.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/14.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=9e8d83f4d83dad21785950f382b20a30" alt="14.png" width="2400" height="1350" data-path="help/images/sharing/14.png" />

And once clicked, the video auto-plays in an overlay.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/15.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=0e5fb49d18944433743d8dc18bbc2adf" alt="15.png" width="2400" height="1350" data-path="help/images/sharing/15.png" />

Overlays separate the playback experience from the preview, which can grab attention.

You can also compress the preview file for faster load times, since it doesn't need to load a full iframe.

When you have your video that is not an embedded component, you can add it on the **Insert menu**, **media,** and then **video**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/16.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=eb7f098a21f43587a17c11c96efb9064" alt="16.png" width="2400" height="1350" data-path="help/images/sharing/16.png" />

Once added, you can adjust the properties to create a polished preview effect.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/17.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=dee6e839dc556d02cf3bd2a9806b49ba" alt="17.png" width="2400" height="1350" data-path="help/images/sharing/17.png" />

You can set it to autoplay, loop, mute, or hide the controls depending on the output that you want.

To add the overlay, click Overlay and select the Fixed option.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/18.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=2a9b08c23585bba0f50f6750537d9b6c" alt="18.png" width="2400" height="1350" data-path="help/images/sharing/18.png" />

It will add an overlay behind the video and the menu.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/19.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=f18df9aed1a0719e8c3eca3e4d0dbcef" alt="19.png" width="2400" height="1350" data-path="help/images/sharing/19.png" />

Next, change the **Z index** value to **9**, enough to get a black overlay over the top.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/20.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=49e49713577183c9f91e5a8a610f89da" alt="20.png" width="2400" height="1350" data-path="help/images/sharing/20.png" />

After that, you can still play with the properties if you prefer.

The next thing you're going to do is to get the video on the overlay to repeat the process of embedding HTML.

Copy the embed code and paste it to the **HTML spot** on **Framer**.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/21.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=502fc8fa7f2f84242c2e53b9b38f0b18" alt="21.png" width="2400" height="1350" data-path="help/images/sharing/21.png" />

Once pasted, you just need to fix the size according to your liking or play around with its position and you can hit done.

You can then click the preview to see the process that you did.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/22.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=a4153fac6cf64026ca835ecbf2466dd8" alt="22.png" width="2400" height="1350" data-path="help/images/sharing/22.png" />

Hover, open it and it autoplays.

<img src="https://mintcdn.com/tella/Isiu-Cd8qYEzKYhq/help/images/sharing/23.png?fit=max&auto=format&n=Isiu-Cd8qYEzKYhq&q=85&s=9b1fb89d92201d07df4443f7e91d5076" alt="23.png" width="2400" height="1350" data-path="help/images/sharing/23.png" />

Those are the main ways to embed Tella videos in Framer.


## Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Circle](/docs/help/sharing/embed-tella-videos-in-circle.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
---

## Embed in Circle

`https://www.tella.com/docs/help/sharing/embed-tella-videos-in-circle`

# Embed Tella videos in Circle

> How to embed a Tella video in a Circle community post or space.

<iframe src="https://www.tella.tv/video/cm7elln6700070al58bwd6xdl/embed?b=0&title=0&a=1&loop=0&t=0&muted=0&wt=0" width="100%" style={{ aspectRatio: "16/9", border: "none", borderRadius: "8px" }} allow="autoplay; fullscreen" />

You can embed your Tella video into a Circle post, or into a course you're hosting in Circle. Follow the steps below to do this.

### 1. Open your Tella video

* Start by opening the Tella video you want to embed.

### 2. Prepare the embed code

* Click on the "Share" button on your Tella video.

* Select "Share as Embed."

* To hide any links to the Tella view page (if embedding in a course), disable everything except for the animated thumbnail option.

* Switch to the "Responsive" option for better compatibility.

* Click "Show Code" to reveal the embed code.

### 3. Copy the embed URL

* In the embed code, find the `src` URL.

* Highlight the URL and copy it by pressing `Command+C` (Mac) or `Control+C` (Windows).

### 4. Embed the video in a Circle course

* Go to your Circle course and open it.

* Select **Edit Lessons**.

* Click **Add a New Lesson** or edit an existing one.

* In the lesson editor, type `/` to bring up the block options, then choose “Video.”

* Paste the embed code into the video section.

* Save your changes.

* Once saved, you should be able to view the Tella video within the course.

### 5. Embed the video in a Circle post

* To embed the video in a Circle post, click **New Post**.

* In the post editor, type `/` to bring up the block options, then select "Video."

* Paste the embed code to include your Tella video in the post.

### 6. Preview the video

* Once the video is embedded, you can preview it by clicking **View**. The video should now appear within the Circle post or course.


## Related topics

- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
- [Embed Tella videos in email](/docs/help/embed-videos/embed-tella-videos-in-email.md)
- [Embed Tella videos in Notion](/docs/help/sharing/embed-tella-videos-in-notion.md)
- [Embed Tella videos in Linear](/docs/help/integrations/embed-tella-videos-in-linear.md)
---

## MCP server (help article)

`https://www.tella.com/docs/help/integrations/mcp-server`

# Tella MCP Server

> Connect AI assistants like Claude to your Tella workspace with the Tella MCP server. Fix MCP authentication problems: OAuth login loop, mcp-remote stuck reconnecting, callback never completes, stale credentials, can't connect to Tella MCP, reset MCP login.

Tella offers an MCP (Model Context Protocol) server that lets you connect AI assistants like Claude directly to your Tella workspace.

## What can you do with the Tella MCP server?

Once connected, AI assistants can:

* Search videos by title or transcript, and access clips, metadata, captions, thumbnails, and chapters.
* Upload media and create or edit videos, including cuts, layouts, zooms, backgrounds, overlays, sound effects, and Studio Sound.
* Organize videos with tags, playlists, and playlist groups.
* Start exports, manage webhooks, and update sharing or presentation settings.

## Getting started

For full setup instructions, configuration options, and available commands, see our MCP documentation:

[**tella.com/docs/mcp-server**](https://tella.com/docs/mcp-server)

You can also pick up a skill from the [Tella Skills directory](https://www.tella.com/skills) — open-source, ready-made workflows, built and tested for Claude Code, that teach your AI agent how to edit videos on local files and publish your latest Tella recording to YouTube. Our [agent skills guide](/docs/help/integrations/agent-skills) walks through installing each one, with example prompts.

## Troubleshooting authentication

Connecting to the Tella MCP server runs an OAuth sign-in flow in your browser. When that flow gets stuck — the login never finishes, the AI client keeps reconnecting, or it worked before and suddenly stopped — it's almost always one of the two issues below.

### OAuth / callback loop

If clients like Claude Desktop connect through [`mcp-remote`](https://www.npmjs.com/package/mcp-remote), authorizing opens a browser tab that hands a code back to a local callback. The connection hangs in a loop when that callback can't complete.

Try these in order:

<Steps>
  <Step title="Finish the sign-in in your browser">
    When the AI client starts, a browser tab should open asking you to authorize Tella. Complete that sign-in fully and wait for the "you can close this tab" confirmation before switching back. If no tab opened, your client may have suppressed it — check the client's logs for an authorization URL and open it manually.
  </Step>

  <Step title="Make sure the local callback isn't blocked">
    The browser has to redirect back to a local callback URL on your machine. A VPN, proxy, or another process already using the callback port can break the handoff, leaving the client stuck reconnecting. Quit any other AI client that might be running the same MCP connection, then try again.
  </Step>

  <Step title="Fully restart the AI client">
    Quit the client completely (not just close the window) and reopen it so it starts a fresh connection rather than reusing a half-open one.
  </Step>

  <Step title="Authenticate the mcp-remote wrapper once from a terminal">
    If your client uses `mcp-remote` and restarts it before browser sign-in finishes, run `npx mcp-remote https://api.tella.com/mcp` in a terminal, complete the sign-in, wait for the confirmation page, then stop the command with Ctrl+C. The wrapper caches credentials in `~/.mcp-auth` for the next connection. Codex supports Tella's HTTP endpoint directly and does not need this workaround; follow the current command in the [MCP setup documentation](https://tella.com/docs/mcp-server).
  </Step>
</Steps>

### Reset stale credentials

If a client connected through `mcp-remote` used to work and is now stuck — for example after changing your password, switching workspaces, or a token expiring — the wrapper's cached credentials may need to be cleared so the next connection re-runs the full sign-in.

The `mcp-remote` credential cache lives in your home directory at `~/.mcp-auth`. Delete that folder — for example, run `rm -rf ~/.mcp-auth` in a terminal, or remove it in your file manager — to force a clean re-authentication on the next connection. Do this only for connections that use the wrapper; native HTTP clients manage credentials themselves.

<Note>
  `~/.mcp-auth` is in your **home** directory (the `~` matters). It is not `/.mcp-auth` at the filesystem root.
</Note>

After clearing the cache, fully restart your AI client and complete the browser sign-in again.

## What is MCP?

Model Context Protocol is an open standard that allows AI assistants to securely connect to external tools and data sources. It was created by Anthropic and is supported by Claude and other AI applications.


## Related topics

- [AI onboarding](/docs/ai-onboarding.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Agent skills guide](/docs/help/integrations/agent-skills.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Notification settings](/docs/help/account/notification-settings.md)
---

## Public API and webhooks (help article)

`https://www.tella.com/docs/help/integrations/public-api-and-webhooks`

# Public API and webhooks

> Create, edit, organize, export, and monitor Tella videos programmatically with the public API and webhooks.

Tella's Public API lets you build complete video workflows programmatically. You can:

* Upload source files, create videos, and save reusable media to a private or workspace library.
* Add or edit clips, cuts, layouts, zooms, masks, overlays, sound, captions, backgrounds, thumbnails, and chapters.
* Search video titles and transcripts, read metadata, organize videos with tags and playlists, and start exports.
* Subscribe to webhooks for activity in Tella, including video, playlist, transcript, and view events.

See the [developer documentation](https://tella.com/docs/introduction) for authentication, quickstarts, endpoint reference, MCP tools, and webhook payloads. To automate reusable B-roll and sound effects, start with the [media library API guide](/docs/media-library-api).


## Related topics

- [Set up webhooks](/docs/help/integrations/set-up-webhooks.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Integrations](/docs/help/integrations/overview.md)
- [Webhooks](/docs/webhooks.md)
- [Create a webhook endpoint](/docs/api-reference/webhooks/create-a-webhook-endpoint.md)
---

## Create and manage API keys

`https://www.tella.com/docs/help/integrations/api-keys`

# Create and manage API keys

> Create, copy, and revoke the API keys that authenticate the Tella public API, MCP server, and agent skills.

An API key authenticates requests to Tella on your workspace's behalf. You need one for the [public API and webhooks](/docs/help/integrations/public-api-and-webhooks), the [Tella MCP server](/docs/help/integrations/mcp-server), and [agent skills](/docs/help/integrations/agent-skills).

To manage keys, click your avatar, go to **Settings**, then **API Keys** under **Other**.

<Note>
  Members with the Viewer role cannot open this page. Ask a workspace owner or member to create a key for you.
</Note>

## Create a key

1. Go to **Settings → API Keys**.
2. Click **Create API key**.
3. Give the key a name that says where it will be used — for example, `Production API key`. The name is only a label for you; it does not affect what the key can do.
4. Click **Create**.
5. Copy the key straight away and store it somewhere safe.

<Warning>
  The full key is shown once, at the moment you create it. Tella cannot show it to you again. If you lose it, revoke the key and create a new one.
</Warning>

## Read the key list

Each key in the table shows:

* **Name** — the label you gave it.

* **Key** — the first few characters of the key. This prefix is enough to tell keys apart, but it is not the key itself.

* **Created** — when the key was made.

* **Last used** — when a request last used it, or **Never** if nothing has used it yet.

**Last used** is the quickest way to find keys you can safely retire: anything that says **Never**, or that has not been used in months, is a good candidate to revoke.

## Revoke a key

1. Find the key in the table.
2. Click **Revoke**.
3. Confirm.

Revoking takes effect immediately, and **any application still using that key stops working**. If a script or integration breaks right after you revoke, that is why — issue a new key and update the integration with it.

## Keep keys safe

* Treat a key like a password. Anyone holding it can act on your workspace through the API.

* Do not commit keys to a repository, paste them into a prompt, or share them in chat.

* Use a separate key per integration, so you can revoke one without breaking the others.

## Use your key

For how to send the key with a request, see the [authentication guide](/docs/authentication) in the developer documentation.


## Related topics

- [Set up webhooks](/docs/help/integrations/set-up-webhooks.md)
- [AI onboarding](/docs/ai-onboarding.md)
- [Create a webhook endpoint](/docs/api-reference/webhooks/create-a-webhook-endpoint.md)
- [Authentication](/docs/authentication.md)
- [Quickstart](/docs/quickstart.md)
---

## Set up webhooks (help article)

`https://www.tella.com/docs/help/integrations/set-up-webhooks`

# Set up webhooks

> Send real-time notifications to your own systems when videos, exports, transcripts, playlists, and views happen in Tella.

Webhooks push a message to a URL you control the moment something happens in Tella — a video finishes recording, an export is ready, a viewer watches. Use them when you want your own system to react to Tella without polling the API.

To set them up, click your avatar, go to **Settings**, then **Webhooks** under **Other**.

<Note>
  Webhooks are available to workspace owners and members. Viewers do not see this page. If you see "Webhooks are not available for your account," ask a workspace owner to set them up.
</Note>

## Add an endpoint

1. Go to **Settings → Webhooks**.
2. Add a new endpoint.
3. Paste the URL that should receive the events. It must be a publicly reachable HTTPS URL — a service running only on your laptop will not receive anything unless you expose it with a tunnel.
4. Choose which events to subscribe to. Subscribe only to what you actually handle; every extra event is a request your endpoint has to answer.
5. Save the endpoint.

## Events you can subscribe to

| Event                  | Fires when                                  |
| ---------------------- | ------------------------------------------- |
| `video.created`        | A new video is created in your workspace    |
| `video.viewed`         | Someone watches a video                     |
| `video.milestone`      | A video passes a view milestone             |
| `export.ready`         | An export finishes and is ready to download |
| `transcript.ready`     | A video's transcript finishes processing    |
| `playlist.created`     | A new playlist is created                   |
| `playlist.video_added` | A video is added to a playlist              |

For the exact payload each event sends, see the [webhooks reference](/docs/webhooks) in the developer documentation.

## Test and debug

The webhooks page is a full management portal, not just a list. From it you can:

* **Send a test event** to confirm your endpoint is reachable before you rely on it.

* **See delivery attempts** for every message, including the response your endpoint returned.

* **Replay a failed message** once you have fixed the problem on your side, instead of waiting for the event to happen again.

If deliveries are failing, check the attempt log first — it usually shows the exact status code and body your endpoint returned.

## Verify the messages you receive

Each message is signed, so you can confirm it genuinely came from Tella and was not forged by someone who guessed your URL. Verify the signature before acting on a payload. The signing secret and verification steps are in the [webhooks reference](/docs/webhooks).

## Related

* [Public API and webhooks](/docs/help/integrations/public-api-and-webhooks) — what you can build with the API.

* [Create and manage API keys](/docs/help/integrations/api-keys) — authenticating your own calls back to Tella.


## Related topics

- [Quickstart](/docs/quickstart.md)
- [Webhooks](/docs/webhooks.md)
- [Set up SSO](/docs/help/admin/set-up-sso.md)
- [How to fix audio sync for XLR microphones](/docs/help/troubleshooting/fix-audio-sync-for-xlr-microphones.md)
- [Add your custom domain](/docs/help/admin/add-your-custom-domain.md)

---
---

# PART 5 — PUBLIC API SURFACE


---

## API introduction

`https://www.tella.com/docs/introduction`

# Introduction

> Welcome to the Tella Public API documentation

# Welcome to Tella API

The Tella Public API allows you to programmatically access your videos and playlists, including transcripts, chapters, and thumbnails.

## What you can do

<CardGroup cols={2}>
  <Card title="List Videos" icon="video">
    Retrieve all videos in your workspace with metadata, thumbnails, and links.
  </Card>

  <Card title="Access Transcripts" icon="closed-captioning">
    Get full transcripts with word-level timestamps for search and
    accessibility.
  </Card>

  <Card title="Manage Playlists" icon="list">
    Organize videos into playlists and manage playlist membership.
  </Card>

  <Card title="Update Metadata" icon="pen">
    Update video and playlist names and descriptions programmatically.
  </Card>

  <Card title="Export Videos" icon="download">
    Start a video export, poll its status, and download the rendered file.
  </Card>
</CardGroup>

## Prerequisites

Before you begin, you'll need:

1. A [Tella account](https://www.tella.tv) with an active workspace
2. An API key generated from your [account settings](https://www.tella.tv/settings/api-keys)

## Base URL

All API requests should be made to:

```
https://api.tella.com/v1
```

## Need help?

* Check out the [Quickstart Guide](/docs/quickstart) to make your first API call
* Working with an AI agent? Start with [AI onboarding](/docs/ai-onboarding)
* Learn about [Authentication](/docs/authentication) and API key management
* Understand [Rate Limiting](/docs/rate-limiting) to optimize your requests
* Explore the API Reference in the Developers tab for detailed endpoint documentation


## Related topics

- [Insta360 Link Controller Issues](/docs/help/specific-cameras/resolving-issues-with-insta360-link-controller-on-mac.md)
- [Record a video using the Chrome extension](/docs/help/recording/record-a-video-using-the-chrome-extension.md)
- [Export clips separately](/docs/help/export-videos/export-separate-clips.md)
- [Layouts](/docs/help/editing/use-layouts.md)
---

## Quickstart

`https://www.tella.com/docs/quickstart`

# Quickstart

> Make your first API call in minutes

# Quickstart

Get up and running with the Tella API in just a few minutes.

## Step 1: Get your API key

1. Go to your [Tella account settings](https://www.tella.tv/settings/api-keys)
2. Click **Create key**
3. Copy your new API key (it starts with `tella_pk_`)

<Warning>
  Keep your API key secure. Never share it publicly or commit it to version
  control.
</Warning>

## Step 2: Make your first request

To list all videos in your workspace, make the following request:

<CodeGroup>
  ```bash cURL theme={null}
  curl -H "Authorization: Bearer tella_pk_your_api_key" \
    https://api.tella.com/v1/videos
  ```

  ```javascript JavaScript theme={null}
  const response = await fetch("https://api.tella.com/v1/videos", {
    headers: {
      Authorization: "Bearer tella_pk_your_api_key",
    },
  });

  const data = await response.json();
  console.log(data);
  ```

  ```python Python theme={null}
  import requests

  response = requests.get(
      'https://api.tella.com/v1/videos',
      headers={'Authorization': 'Bearer tella_pk_your_api_key'}
  )

  print(response.json())
  ```
</CodeGroup>

## Step 3: Explore the response

A successful response looks like this:

```json theme={null}
{
  "videos": [
    {
      "id": "abc123xyz",
      "name": "Product Demo",
      "description": "A walkthrough of our new feature",
      "views": 1234,
      "durationSeconds": 125.5,
      "aspectRatio": "16:9",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z",
      "links": {
        "viewPage": "https://www.tella.tv/video/abc123xyz/view",
        "embedPage": "https://www.tella.tv/video/abc123xyz/embed"
      }
    }
  ],
  "pagination": {
    "nextCursor": null,
    "hasMore": false
  }
}
```

## Step 4: Get video details

To get full details including the transcript:

<CodeGroup>
  ```bash cURL theme={null}
  curl -H "Authorization: Bearer tella_pk_your_api_key" \
    https://api.tella.com/v1/videos/abc123xyz
  ```

  ```javascript JavaScript theme={null}
  const response = await fetch("https://api.tella.com/v1/videos/abc123xyz", {
    headers: {
      Authorization: "Bearer tella_pk_your_api_key",
    },
  });

  const video = await response.json();
  console.log(video.transcript);
  ```
</CodeGroup>

## Next steps

<CardGroup cols={2}>
  <Card title="Authentication" icon="key" href="/docs/authentication">
    Learn about API key management and security best practices.
  </Card>

  <Card title="Rate Limiting" icon="gauge" href="/docs/rate-limiting">
    Understand rate limits and how to handle them.
  </Card>

  <Card title="Webhooks" icon="webhook" href="/docs/webhooks">
    Set up webhooks to receive real-time event notifications.
  </Card>
</CardGroup>


## Related topics

- [Introduction](/docs/introduction.md)
- [Public API and webhooks](/docs/help/integrations/public-api-and-webhooks.md)
---

## Authentication

`https://www.tella.com/docs/authentication`

# Authentication

> Secure your API requests with Bearer tokens

# Authentication

The Tella API uses Bearer token authentication. Every request must include your API key in the Authorization header.

## Getting your API key

1. Sign in to [Tella](https://www.tella.tv)
2. Navigate to **Settings** > **API Keys**
3. Click **Create key**
4. Copy and securely store your key

<Warning>
  API keys are shown only once when created. If you lose your key, you'll need
  to generate a new one.
</Warning>

## Using your API key

Include your API key in the `Authorization` header of every request:

```bash theme={null}
Authorization: Bearer tella_pk_xxxxx...
```

### Example request

```bash theme={null}
curl -H "Authorization: Bearer tella_pk_your_api_key" \
  https://api.tella.com/v1/videos
```

## API key format

Tella API keys follow this format:

```
tella_pk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

* Prefix: `tella_pk_` (identifies it as a Tella public API key)
* Suffix: 32 random alphanumeric characters

## Security best practices

<AccordionGroup>
  <Accordion title="Never expose your API key">
    * Don't commit API keys to version control
    * Don't include them in client-side code
    * Use environment variables to store keys
  </Accordion>

  <Accordion title="Use environment variables">
    ```bash theme={null}
    # Set the environment variable
    export TELLA_API_KEY="tella_pk_your_api_key"

    # Use it in your code
    curl -H "Authorization: Bearer $TELLA_API_KEY" \
      https://api.tella.com/v1/videos
    ```
  </Accordion>

  {" "}

  <Accordion title="Rotate keys regularly">
    Generate new API keys periodically and revoke old ones. This limits the impact
    if a key is compromised.
  </Accordion>

  <Accordion title="Use separate keys for different environments">
    Create separate API keys for development, staging, and production environments.
  </Accordion>
</AccordionGroup>

## Error responses

### 401 Unauthorized

Returned when the API key is missing or invalid:

```json theme={null}
{
  "error": "unauthorized",
  "description": "Invalid API key"
}
```

**Common causes:**

* Missing `Authorization` header
* Incorrect API key format
* Revoked or expired API key

### 403 Forbidden

Returned when the API key doesn't have permission for the requested resource:

```json theme={null}
{
  "error": "forbidden",
  "description": "Access denied to this resource"
}
```

### 404 Not Found

Returned when the API path doesn't exist:

```json theme={null}
{
  "error": "not_found",
  "message": "API endpoint not found",
  "resolution": "Use the OpenAPI description to find a supported path and method.",
  "docsUrl": "https://api.tella.com/openapi.json"
}
```

Use the [`docsUrl`](https://api.tella.com/openapi.json) value to find the supported endpoint and method.

## Revoking API keys

To revoke an API key:

1. Go to **Settings** > **API Keys**
2. Find the key you want to revoke
3. Click **Revoke**

Revoked keys immediately stop working for all requests.


## Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Tella MCP Server](/docs/help/integrations/mcp-server.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Mac App](/docs/changelog/mac-app.md)
- [Quickstart](/docs/quickstart.md)
---

## Rate limiting

`https://www.tella.com/docs/rate-limiting`

# Rate limiting

> Understand the shared API and MCP rate limit and learn how to handle it.

# Rate limiting

The Tella public API and MCP server implement rate limiting to ensure fair usage and protect the service for all users.

## Current limits

| Limit               | Value                       |
| ------------------- | --------------------------- |
| Requests per minute | 100                         |
| Scope               | Per user within a workspace |

<Info>
  All API keys and external MCP connections used by the same user in a workspace
  share one 100-request-per-minute limit.
</Info>

## Rate limit headers

Every REST API response includes headers with rate limit information:

| Header                  | Description                                           | Example                   |
| ----------------------- | ----------------------------------------------------- | ------------------------- |
| `RateLimit-Policy`      | Named quota, request limit, and window in seconds     | `"public-api";q=100;w=60` |
| `RateLimit`             | Remaining quota and seconds until the window resets   | `"public-api";r=95;t=42`  |
| `X-RateLimit-Limit`     | Maximum requests per window                           | `100`                     |
| `X-RateLimit-Remaining` | Remaining requests in the current window              | `95`                      |
| `X-RateLimit-Reset`     | Unix timestamp in milliseconds when the window resets | `1704067200000`           |

`RateLimit-Policy` and `RateLimit` use the structured HTTP rate-limit fields. The `X-RateLimit-*` headers remain available for compatibility with existing integrations.

### Example response headers

```http theme={null}
HTTP/1.1 200 OK
RateLimit-Policy: "public-api";q=100;w=60
RateLimit: "public-api";r=95;t=42
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1704067200000
Content-Type: application/json
```

## Handling rate limits

### REST API requests

When a REST API request exceeds the limit, you'll receive a `429` status code:

```json theme={null}
{
  "error": "rate_limited",
  "message": "Too many requests",
  "docsUrl": "https://docs.tella.com/"
}
```

The response also includes `Retry-After` with the number of seconds to wait before retrying.

### MCP tool calls

When an MCP tool call exceeds the limit, the server returns a tool error instead of an HTTP `429` response. The result includes the number of seconds to wait and marks the error as retryable:

```json theme={null}
{
  "isError": true,
  "structuredContent": {
    "errorCode": "rate_limited",
    "retryable": true
  }
}
```

Wait for the duration in the first text content block before retrying the tool call.

### Best practices

<AccordionGroup>
  <Accordion title="Check remaining requests">
    Monitor the `X-RateLimit-Remaining` header and slow down before hitting the limit.

    ```javascript theme={null}
    const response = await fetch('https://api.tella.com/v1/videos', {
      headers: { 'Authorization': `Bearer ${apiKey}` }
    });

    const remaining = response.headers.get('X-RateLimit-Remaining');
    if (parseInt(remaining) < 10) {
      console.log('Approaching rate limit, slowing down...');
    }
    ```
  </Accordion>

  <Accordion title="Respect retry timing">
    When you receive a REST API `429`, respect `Retry-After`. For a retryable MCP error, wait for the duration in its text content before retrying:

    ```javascript theme={null}
    async function fetchWithRetry(url, options, maxRetries = 3) {
      for (let i = 0; i < maxRetries; i++) {
        const response = await fetch(url, options);

        if (response.status === 429) {
          const retryAfter = Number(response.headers.get('Retry-After') ?? 1);
          const waitTime = retryAfter * 1000;
          console.log(`Rate limited. Waiting ${waitTime}ms...`);
          await new Promise(r => setTimeout(r, waitTime));
          continue;
        }

        return response;
      }
      throw new Error('Max retries exceeded');
    }
    ```
  </Accordion>

  <Accordion title="Use the reset timestamp">
    The `X-RateLimit-Reset` header tells you exactly when your limit resets, in Unix epoch milliseconds:

    ```javascript theme={null}
    const resetTime = response.headers.get('X-RateLimit-Reset');
    const waitMs = parseInt(resetTime) - Date.now();

    if (waitMs > 0) {
      console.log(`Waiting ${waitMs}ms until rate limit resets`);
      await new Promise(r => setTimeout(r, waitMs));
    }
    ```
  </Accordion>

  <Accordion title="Batch requests efficiently">
    Instead of making many small requests, use pagination efficiently:

    ```javascript theme={null}
    // Instead of fetching videos one by one
    // Fetch them in batches using the list endpoint
    let cursor = null;
    const allVideos = [];

    do {
      const url = cursor
        ? `https://api.tella.com/v1/videos?cursor=${cursor}`
        : 'https://api.tella.com/v1/videos';

      const response = await fetch(url, { headers });
      const data = await response.json();

      allVideos.push(...data.data);
      cursor = data.pagination.next_cursor;
    } while (cursor);
    ```
  </Accordion>
</AccordionGroup>

## Rate limit scope

Rate limits are calculated per user within an organization:

* All API keys and external MCP connections used by the same user share the same 100 requests per minute limit
* Different users in the same organization have independent limits
* REST API requests and MCP tool calls draw from the same limit

## Need higher limits?

If your use case requires higher rate limits, please [contact us](mailto:support@tella.com) to discuss your needs.


## Related topics

- [Quickstart](/docs/quickstart.md)
- [Introduction](/docs/introduction.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Export raw camera and screen recordings](/docs/help/export-videos/export-raw-recordings.md)
- [Delete a webhook endpoint](/docs/api-reference/webhooks/delete-a-webhook-endpoint.md)
---

## Versioning & deprecation

`https://www.tella.com/docs/versioning`

# API versioning and deprecation

> Learn how Tella versions its public API and announces deprecated endpoints and sunset dates.

# API versioning and deprecation

The Tella Public API is versioned in the URL. The current version uses the `/v1` base path:

```text theme={null}
https://api.tella.com/v1
```

## Compatibility

Tella may add backward-compatible fields, endpoints, and optional parameters to the current API version without changing the version number. Breaking changes are released under a new version.

## Deprecation process

When Tella deprecates an API version or operation, we:

1. Document its replacement and mark the affected operation as deprecated in the [OpenAPI specification](/docs/openapi.json).
2. Include the standard `Deprecation` header in responses from the deprecated endpoint.
3. Publish the removal date in the documentation and include a `Sunset` header once that date is scheduled.
4. Keep the deprecated endpoint available through its published sunset date.

## Migrating from a deprecated endpoint

Monitor the `Deprecation` and `Sunset` response headers, then move to the documented replacement before the sunset date. Contact [Tella support](mailto:support@tella.com) if you need help planning a migration.


## Related topics

- [Embed API](/docs/embed-api.md)
- [Public API and webhooks](/docs/help/integrations/public-api-and-webhooks.md)
- [Media library API](/docs/media-library-api.md)
- [Create and manage API keys](/docs/help/integrations/api-keys.md)
- [Set up webhooks](/docs/help/integrations/set-up-webhooks.md)
---

## Webhooks (developer reference)

`https://www.tella.com/docs/webhooks`

# Webhooks

> Receive real-time notifications when events happen in your workspace

# Webhooks

Webhooks allow your application to receive real-time HTTP notifications when events occur in your Tella workspace. Instead of polling the API for changes, webhooks push updates to your server as they happen.

## Setting up webhooks

1. Sign in to [Tella](https://www.tella.tv)
2. Navigate to **Settings** > **Webhooks**
3. Add your endpoint URL and select the events you want to receive

## Managing webhooks via API

In addition to the web interface, you can manage webhook endpoints programmatically through the API.

Webhook endpoints are scoped to the authenticated API key's user, not shared across the workspace. Creation and playlist events (`video.created`, `playlist.created`, `playlist.video_added`) are routed to the user who performs the action — `playlist.video_added`, for example, is delivered to the user who adds the video, who may be a playlist editor rather than its owner. Video activity events (`video.viewed`, `video.milestone`) are instead routed to the video's owner, even when someone else (a teammate or an anonymous viewer) triggers them.

### Create an endpoint

```bash theme={null}
curl -X POST https://api.tella.com/v1/webhooks/endpoints \
  -H "Authorization: Bearer $TELLA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com/webhooks/tella",
    "filterTypes": ["video.created", "export.ready"]
  }'
```

Response:

```json theme={null}
{
  "id": "ep_abc123def456",
  "secret": "whsec_xyz789..."
}
```

<Warning>
  The signing secret is only returned once when creating the endpoint. Store it
  securely.
</Warning>

### List endpoints

```bash theme={null}
curl "https://api.tella.com/v1/webhooks/endpoints?limit=20" \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

Use the response's `nextCursor` as the `cursor` query parameter to retrieve the next page.

### Update an endpoint

Only include the fields you want to change. You can update the delivery URL, subscribed event types, or pause delivery with `disabled`.
Set `filterTypes` to `null` to remove event filtering and deliver every event type.

```bash theme={null}
curl -X PATCH https://api.tella.com/v1/webhooks/endpoints/{id} \
  -H "Authorization: Bearer $TELLA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "filterTypes": ["video.created", "export.ready"],
    "disabled": false
  }'
```

### Delete an endpoint

```bash theme={null}
curl -X DELETE https://api.tella.com/v1/webhooks/endpoints/{id} \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

### Get endpoint secret

If you need to retrieve the signing secret again:

```bash theme={null}
curl https://api.tella.com/v1/webhooks/endpoints/{id}/secret \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

### List recent messages

View recently sent webhook messages for debugging:

```bash theme={null}
curl "https://api.tella.com/v1/webhooks/messages?limit=10&event_types=video.created" \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

### Get a specific message

```bash theme={null}
curl https://api.tella.com/v1/webhooks/messages/{id} \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

## Event types

See the [Webhooks API Reference](/docs/api-reference/videos/video-created) for detailed payload schemas for each event type:

* **video.created** - New video created in workspace
* **video.viewed** - A view was received on one of your videos (includes the all-time view rank)
* **video.milestone** - A video crossed a view-count threshold of 1, 5, 10, 25, 50, 100, or 500
* **export.ready** - Video export completed and ready for download
* **transcript.ready** - Video transcript generated and ready
* **playlist.created** - New playlist created in workspace
* **playlist.video\_added** - Video added to a playlist

## Webhook delivery

Webhooks are delivered as HTTP POST requests to your configured endpoint with the event payload as JSON in the request body.

### Retry policy

If your endpoint returns a non-2xx status code, delivery will be automatically retried with exponential backoff.

### Timeout

Your endpoint must respond within 30 seconds. If it times out, the delivery will be retried.

## Verifying signatures

All webhook requests are signed to ensure authenticity. You should verify the signature before processing any webhook.

The signature is included in the following headers:

* `svix-id` - Unique message identifier
* `svix-timestamp` - Unix timestamp of when the message was sent
* `svix-signature` - The signature to verify

Your webhook signing secret can be found in **Settings** > **Webhooks** under your endpoint configuration.

For signature verification, you can use the [Svix webhook verification libraries](https://docs.svix.com/receiving/verifying-payloads/how) available for most languages.

## Best practices

<AccordionGroup>
  <Accordion title="Respond quickly">
    Return a 2xx response as soon as you receive the webhook. Process the payload
    asynchronously if needed to avoid timeouts.
  </Accordion>

  {" "}

  <Accordion title="Handle duplicates">
    Webhooks may occasionally be delivered more than once. Use event-specific IDs
    to deduplicate.
  </Accordion>

  {" "}

  <Accordion title="Verify signatures">
    Always verify the webhook signature before processing to ensure the request is
    authentic and hasn't been tampered with.
  </Accordion>

  <Accordion title="Use HTTPS">
    Only configure HTTPS endpoints to ensure webhook payloads are encrypted in transit.
  </Accordion>
</AccordionGroup>


## Related topics

- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [Delete a webhook endpoint](/docs/api-reference/webhooks/delete-a-webhook-endpoint.md)
- [Update a webhook endpoint](/docs/api-reference/webhooks/update-a-webhook-endpoint.md)
- [Create a webhook endpoint](/docs/api-reference/webhooks/create-a-webhook-endpoint.md)
- [List webhook endpoints](/docs/api-reference/webhooks/list-webhook-endpoints.md)
---

## Embed API

`https://www.tella.com/docs/embed-api`

# Embed API

> Control embedded Tella videos with JavaScript

# Embed API

The Tella Embed API allows you to control embedded videos using JavaScript's `postMessage` API. This enables you to build custom video experiences, synchronize playback with your application, and respond to playback events.

## Quick start

```html theme={null}
<iframe
  id="tella-player"
  src="https://www.tella.tv/video/YOUR_VIDEO_ID/embed"
  allow="autoplay; fullscreen"
></iframe>

<script>
  const iframe = document.getElementById("tella-player");

  // Wait for the player to be ready
  window.addEventListener("message", (event) => {
    if (event.data.type === "ready") {
      console.log("Player is ready!");
      // Now you can send commands
      iframe.contentWindow.postMessage(
        { type: "play" },
        "https://www.tella.tv",
      );
    }
  });
</script>
```

## Commands

Send commands to the embedded player using `postMessage`. All commands are sent as JSON objects with a `type` field.

<Note>
  Always wait for the `ready` event before sending commands to ensure the player
  is initialized.
</Note>

### Play

Start video playback.

```javascript theme={null}
iframe.contentWindow.postMessage({ type: "play" }, "https://www.tella.tv");
```

### Pause

Pause video playback.

```javascript theme={null}
iframe.contentWindow.postMessage({ type: "pause" }, "https://www.tella.tv");
```

### Seek

Jump to a specific time in the video.

| Parameter | Type   | Description                |
| --------- | ------ | -------------------------- |
| `time`    | number | Time in seconds to seek to |

```javascript theme={null}
// Seek to 30 seconds
iframe.contentWindow.postMessage(
  { type: "seek", time: 30 },
  "https://www.tella.tv",
);
```

### Mute

Mute the video audio.

```javascript theme={null}
iframe.contentWindow.postMessage({ type: "mute" }, "https://www.tella.tv");
```

### Unmute

Unmute the video audio.

```javascript theme={null}
iframe.contentWindow.postMessage({ type: "unmute" }, "https://www.tella.tv");
```

### Set volume

Set the video volume level.

| Parameter | Type   | Description                                    |
| --------- | ------ | ---------------------------------------------- |
| `volume`  | number | Volume level from 0 (muted) to 1 (full volume) |

```javascript theme={null}
// Set volume to 50%
iframe.contentWindow.postMessage(
  { type: "setVolume", volume: 0.5 },
  "https://www.tella.tv",
);
```

## Events

The embedded player sends events to the parent window. Listen for these events using `window.addEventListener`.

```javascript theme={null}
window.addEventListener("message", (event) => {
  // Verify the message is from Tella
  if (event.origin !== "https://www.tella.tv") return;

  const { type, ...data } = event.data;
  console.log("Event:", type, data);
});
```

### Ready

Sent once when the player is initialized and ready to receive commands.

```json theme={null}
{
  "type": "ready"
}
```

### Playback state

Sent when the playback state changes (play, pause, stop, etc.).

| Field         | Type   | Description                                                                    |
| ------------- | ------ | ------------------------------------------------------------------------------ |
| `state`       | string | Current state: `idle`, `playing`, `paused`, `stopped`, `seeking`, or `stalled` |
| `currentTime` | number | Current playback position in seconds                                           |
| `duration`    | number | Total video duration in seconds                                                |

```json theme={null}
{
  "type": "playbackState",
  "state": "playing",
  "currentTime": 15.5,
  "duration": 120.0
}
```

### Time update

Sent approximately every 250ms during playback to report the current time.

| Field         | Type   | Description                          |
| ------------- | ------ | ------------------------------------ |
| `currentTime` | number | Current playback position in seconds |
| `duration`    | number | Total video duration in seconds      |

```json theme={null}
{
  "type": "timeUpdate",
  "currentTime": 16.25,
  "duration": 120.0
}
```

## Complete example

Here's a complete example showing how to build a custom video controller:

```html theme={null}
<!DOCTYPE html>
<html>
  <head>
    <title>Custom Tella Player</title>
  </head>
  <body>
    <iframe
      id="player"
      src="https://www.tella.tv/video/YOUR_VIDEO_ID/embed"
      width="640"
      height="360"
      allow="autoplay; fullscreen"
    ></iframe>

    <div id="controls" style="display: none;">
      <button id="playBtn">Play</button>
      <button id="pauseBtn">Pause</button>
      <input type="range" id="progress" min="0" max="100" value="0" />
      <span id="time">0:00 / 0:00</span>
    </div>

    <script>
      const iframe = document.getElementById("player");
      const controls = document.getElementById("controls");
      const progress = document.getElementById("progress");
      const timeDisplay = document.getElementById("time");

      let duration = 0;
      const origin = "https://www.tella.tv";

      function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
      }

      function send(message) {
        iframe.contentWindow.postMessage(message, origin);
      }

      // Listen for events from the player
      window.addEventListener("message", (event) => {
        if (event.origin !== origin) return;

        switch (event.data.type) {
          case "ready":
            controls.style.display = "block";
            break;

          case "playbackState":
          case "timeUpdate":
            duration = event.data.duration;
            const current = event.data.currentTime;
            progress.value = (current / duration) * 100;
            timeDisplay.textContent = `${formatTime(current)} / ${formatTime(
              duration,
            )}`;
            break;
        }
      });

      // Wire up controls
      document.getElementById("playBtn").onclick = () => send({ type: "play" });
      document.getElementById("pauseBtn").onclick = () =>
        send({ type: "pause" });

      progress.addEventListener("change", () => {
        const time = (progress.value / 100) * duration;
        send({ type: "seek", time });
      });
    </script>
  </body>
</html>
```

## Security considerations

<Warning>
  Always verify the `event.origin` when receiving messages to ensure they come
  from `https://www.tella.tv`.
</Warning>

When sending commands, you can use either the specific origin or `'*'`:

```javascript theme={null}
// Recommended: specify the exact origin
iframe.contentWindow.postMessage({ type: "play" }, "https://www.tella.tv");

// Also works but less secure
iframe.contentWindow.postMessage({ type: "play" }, "*");
```

## Embed URL parameters

You can customize the initial embed behavior using URL parameters:

| Parameter  | Values  | Description                       |
| ---------- | ------- | --------------------------------- |
| `autoPlay` | `true`  | Auto-play the video on load       |
| `loop`     | `1`     | Loop the video when it ends       |
| `muted`    | `1`     | Start the video muted             |
| `t`        | seconds | Start playback at a specific time |

```html theme={null}
<!-- Auto-play muted, starting at 30 seconds -->
<iframe
  src="https://www.tella.tv/video/ID/embed?autoPlay=true&muted=1&t=30"
></iframe>
```


## Related topics

- [Product Changelog](/docs/changelog.md)
- [Customize embed settings](/docs/help/sharing/customize-embed-settings.md)
- [Default embed domains](/docs/help/admin/default-embed-domains.md)
- [Embed Tella videos in Mintlify](/docs/help/embed-videos/embed-tella-videos-in-mintlify.md)
- [Embed Tella videos in Framer](/docs/help/sharing/embed-tella-videos-in-framer.md)
---

## Media library API

`https://www.tella.com/docs/media-library-api`

# Media library API

> Upload reusable media, browse Tella's curated sound effects, and reuse both across your videos.

The media library API lets you keep images, videos, and sound effects available independently of any one video. You can also browse Tella's curated sound effects without uploading your own audio. Library items appear in the same **Media library** and **Sound effects** panels used in the Tella editor.

## Upload and save media

Saving new media is a three-step process:

1. Create a source with `POST /v1/sources`.
2. Upload the file bytes to the returned `uploadUrl` before it expires.
3. Save the returned `sourceId` with `POST /v1/library`.

#### Create a source

Include `width` and `height` for an image or video. Include `duration` in seconds for a video or audio file.

```bash theme={null}
curl -X POST https://api.tella.com/v1/sources \
  -H "Authorization: Bearer $TELLA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "kind": "video",
    "width": 1920,
    "height": 1080,
    "duration": 12.4
  }'
```

The response contains a `sourceId`, an `uploadUrl`, and the time when that upload URL expires.

#### Upload the file

Upload the original file as a single `PUT` request. Common image, video, and audio formats are accepted.

```bash theme={null}
curl -X PUT "UPLOAD_URL" --upload-file ./intro.mp4
```

#### Add the source to the library

Use `private` for media only you can access, or `workspace` to share it with everyone in your workspace. If you omit `scope`, the item is saved to your private library.

```bash theme={null}
curl -X POST https://api.tella.com/v1/library \
  -H "Authorization: Bearer $TELLA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "sourceId": "su_abc123def456",
    "name": "Product intro",
    "scope": "workspace"
  }'
```

Tella infers whether the item is an image, video, or sound effect from the source. You can optionally send `type` to verify the expected type; the request fails if it does not match the source.

<Note>
  Adding items to a workspace library requires an owner or member role. Workspace viewers can list shared items but cannot add or remove them.
</Note>

## List saved media

List the private and workspace libraries separately by setting the required `scope` query parameter:

```bash theme={null}
curl "https://api.tella.com/v1/library?scope=workspace&type=video&limit=24" \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

You can filter by `image`, `video`, `sound-effect`, `music`, or `lut`. When the response includes a `cursor`, pass it in the next request and continue until no cursor is returned.

<Note>
  `limit` is a target page size. A response can contain slightly more items because Tella reads a storage page before filtering unavailable items. Follow `cursor` rather than relying on the item count.
</Note>

## Browse curated sound effects

Set `scope` to `default` to list the same curated sound effects available in the editor:

```bash theme={null}
curl "https://api.tella.com/v1/library?scope=default&type=sound-effect" \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

Each item includes a `presetId`, `category`, `durationMs`, and a public `url` you can use to preview the audio. The catalog is returned as one page without a `cursor`.

Use the `presetId` to add an effect to a clip without creating or uploading a source:

```bash theme={null}
curl -X POST \
  "https://api.tella.com/v1/videos/vid_abc123/clips/cl_abc123/sound-effects" \
  -H "Authorization: Bearer $TELLA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "presetId": "cha-ching",
    "startTimeMs": 2000,
    "durationMs": 1680
  }'
```

Pass exactly one of `presetId` or `sourceId`. Use the item's `durationMs` to play the full effect.

<Note>
  The default catalog contains sound effects only and is read-only. Use `private` or `workspace` when adding or removing your own library items.
</Note>

## Reuse a library item

Items added through the API include a `sourceId`. Pass it to any compatible endpoint, including clips, layouts, overlays, backgrounds, and sound effects. API-added images also include a hosted `url`, but use their `sourceId` when placing them in a video.

Images added in the editor may return only a hosted `url`. Without a `sourceId`, those images can be used in the editor but cannot be placed through the public API. Saved videos and sound effects include a `sourceId`; curated sound effects use `presetId` instead. Music and LUT items return a hosted URL instead of a source ID.

<Tip>
  Save a source to the library as soon as you want to reuse it. A source that is not saved still exists after its video is deleted, but it may no longer be discoverable through the API.
</Tip>

## Remove a library item

Pass both the library item ID and its scope:

```bash theme={null}
curl -X DELETE \
  "https://api.tella.com/v1/library/media_abc123def456?scope=workspace" \
  -H "Authorization: Bearer $TELLA_API_KEY"
```

Removing a library item removes only its entry from the library. Existing clips and videos that use the underlying source continue to work.

<Card title="Library API reference" icon="photo-film" href="/docs/api-reference/library/list-library-items">
  Review all request parameters and response fields for the library endpoints.
</Card>


## Related topics

- [Public API and webhooks](/docs/help/integrations/public-api-and-webhooks.md)
- [Product Changelog](/docs/changelog.md)
- [Add media (B-roll)](/docs/help/editing/use-media.md)
- [Remix & reuse videos and clips](/docs/help/editing/remix-and-reuse-videos-and-clips.md)
- [List library items](/docs/api-reference/library/list-library-items.md)
---

## AI onboarding

`https://www.tella.com/docs/ai-onboarding`

# AI onboarding

> Everything you need to onboard your AI agent to Tella.

If you're working with an AI agent, Tella offers several resources to get it productive in your video library quickly.

## Prerequisite: connect an account

A human must create the Tella account and choose how the agent authenticates:

* **OAuth** (recommended for chat assistants): when the agent's client connects to the MCP server, a browser opens, you sign in to Tella, and you pick a workspace (or your default one is used). Nothing to copy.
* **API key** (for clients that can't open a browser, scripts, and CI): create one under **Settings → API Keys** and pass it as a Bearer token. See [Create and manage API keys](/docs/help/integrations/api-keys).

<Info>
  One connection sees one workspace. OAuth binds the agent to the workspace you chose; an API key belongs to the workspace it was created in. The agent has exactly the signed-in user's permissions: it can read what they can see and edit what they can edit.
</Info>

## Tella MCP Server

MCP is an open protocol that standardizes how applications provide tools and context to LLMs. Tella hosts its MCP server, so most clients can connect with just the URL:

```
https://api.tella.com/mcp
```

The server covers the library and the editor: find videos, read transcripts and timelines, cut clips, add zooms, layouts, B-roll, text and sound, upload new material, and export finished files.

<CardGroup cols={2}>
  <Card title="Add Tella to Claude" icon="plug" href="https://claude.ai/directory/tella">
    One-click install from Claude's connector directory. Select **Connect**, sign in, and authorize your workspace.
  </Card>

  <Card title="MCP Server" icon="microchip-ai" href="/docs/mcp-server">
    Setup for Claude, Claude Code, ChatGPT, Claude Desktop, Cursor, and Codex, plus the full tool reference.
  </Card>
</CardGroup>

Connection trouble (OAuth login loop, `mcp-remote` stuck reconnecting, stale credentials)? See [Tella MCP Server troubleshooting](/docs/help/integrations/mcp-server).

## Tella docs for agents

You can hand your agent current docs in three ways:

1. **Markdown docs**

   Every page has a markdown version. Append `.md` to any URL.

   ```
   Docs for the MCP server: https://www.tella.com/docs/mcp-server.md
   ```

2. **Full llms.txt**

   Give your agent the index, or every page in one file.

   ```
   Index: https://www.tella.com/docs/llms.txt
   Everything: https://www.tella.com/docs/llms-full.txt
   ```

3. **Docs MCP server**

   For structured search over the docs from Cursor, Codex, Claude Code, or any MCP client.

   ```
   https://www.tella.com/docs/mcp
   ```

## Skills for agents

Skills give agents specialized knowledge for a task. Tella has two kinds.

### Official skill

The `tella` skill in [tellahq/skills](https://github.com/tellahq/skills) is maintained by Tella. It drives the MCP server: it teaches the agent how to connect the server if it isn't set up yet, how to inspect a video before editing it, which tool fits which edit, and how to verify the result before reporting back. Install it into Claude Code, Codex, Cursor, or any other [skills-compatible agent](https://agentskills.io):

```bash theme={null}
npx skills add tellahq/skills
```

Once installed, ask for an edit directly:

```
/tella Tighten the pacing of my latest video and make it 9:16 for mobile
```

If your agent doesn't support skills, hand it the [MCP server reference](/docs/mcp-server) as markdown instead: `https://www.tella.com/docs/mcp-server.md`.

### Community skills

The [Skills directory](https://www.tella.com/skills) collects open-source workflows for editing local video files — cutting dead air, adding zooms, finding B-roll, and publishing your latest Tella recording to YouTube. Most are built by Louise de Sadeleer on the Tella team, with community contributions alongside. They run on the files on your machine rather than through the MCP server, so they don't need a Tella account.

<Card title="Browse the Skills directory" icon="wand-magic-sparkles" href="https://www.tella.com/skills" horizontal>
  Install a skill with one command and start editing videos with your agent in minutes.
</Card>

## Example prompts

Once connected, you can ask your agent things like:

* "Find the video where I talk about pricing and cut the part where I misspoke"
* "Add zooms to my demo wherever I clicked, put a title on the first five seconds, then export it in 4K"
* "Blur the email address in the bottom-left of the screen between 12s and 18s"

The [MCP server guide](/docs/mcp-server#example-prompts) has many more.


## Related topics

- [Introduction](/docs/introduction.md)
- [Edit with the transcript](/docs/help/editing/edit-the-transcript-of-a-tella-video.md)
- [Model Context Protocol (MCP)](/docs/mcp-server.md)
- [AI assistant](/docs/help/support/ai-assistant.md)
- [Getting started with Tella](/docs/help/introduction/getting-started.md)

---
---

# PART 6 — REST API REFERENCE INDEX (every documented operation)

`https://api.tella.com/v1` — OpenAPI spec at `https://www.tella.com/docs/openapi.json`

**111 documented operations across 9 resource groups.**

### backgrounds (1)

- **list available backgrounds** — `https://www.tella.com/docs/api-reference/backgrounds/list-available-backgrounds` (raw markdown: `https://www.tella.com/docs/api-reference/backgrounds/list-available-backgrounds.md`)

### clips (51)

- **add a blur to a clip** — `https://www.tella.com/docs/api-reference/clips/add-a-blur-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-blur-to-a-clip.md`)
- **add a clip from an uploaded source** — `https://www.tella.com/docs/api-reference/clips/add-a-clip-from-an-uploaded-source` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-clip-from-an-uploaded-source.md`)
- **add a highlight to a clip** — `https://www.tella.com/docs/api-reference/clips/add-a-highlight-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-highlight-to-a-clip.md`)
- **add a layout to a clip** — `https://www.tella.com/docs/api-reference/clips/add-a-layout-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-layout-to-a-clip.md`)
- **add a sound effect to a clip** — `https://www.tella.com/docs/api-reference/clips/add-a-sound-effect-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-sound-effect-to-a-clip.md`)
- **add a text overlay to a clip** — `https://www.tella.com/docs/api-reference/clips/add-a-text-overlay-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-text-overlay-to-a-clip.md`)
- **add a zoom to a clip** — `https://www.tella.com/docs/api-reference/clips/add-a-zoom-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-a-zoom-to-a-clip.md`)
- **add an overlay to a clip** — `https://www.tella.com/docs/api-reference/clips/add-an-overlay-to-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/add-an-overlay-to-a-clip.md`)
- **auto crop a clips screen recording** — `https://www.tella.com/docs/api-reference/clips/auto-crop-a-clips-screen-recording` (raw markdown: `https://www.tella.com/docs/api-reference/clips/auto-crop-a-clips-screen-recording.md`)
- **auto generate layouts with ai** — `https://www.tella.com/docs/api-reference/clips/auto-generate-layouts-with-ai` (raw markdown: `https://www.tella.com/docs/api-reference/clips/auto-generate-layouts-with-ai.md`)
- **auto generate zooms from mouse activity** — `https://www.tella.com/docs/api-reference/clips/auto-generate-zooms-from-mouse-activity` (raw markdown: `https://www.tella.com/docs/api-reference/clips/auto-generate-zooms-from-mouse-activity.md`)
- **correct transcript words** — `https://www.tella.com/docs/api-reference/clips/correct-transcript-words` (raw markdown: `https://www.tella.com/docs/api-reference/clips/correct-transcript-words.md`)
- **cut clip ranges by transcript word indices** — `https://www.tella.com/docs/api-reference/clips/cut-clip-ranges-by-transcript-word-indices` (raw markdown: `https://www.tella.com/docs/api-reference/clips/cut-clip-ranges-by-transcript-word-indices.md`)
- **cut one or more time ranges from a clip** — `https://www.tella.com/docs/api-reference/clips/cut-one-or-more-time-ranges-from-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/cut-one-or-more-time-ranges-from-a-clip.md`)
- **delete a clip** — `https://www.tella.com/docs/api-reference/clips/delete-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/delete-a-clip.md`)
- **duplicate a clip** — `https://www.tella.com/docs/api-reference/clips/duplicate-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/duplicate-a-clip.md`)
- **get a clip** — `https://www.tella.com/docs/api-reference/clips/get-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-a-clip.md`)
- **get a clip storyboard** — `https://www.tella.com/docs/api-reference/clips/get-a-clip-storyboard` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-a-clip-storyboard.md`)
- **get a clip thumbnail or animated preview** — `https://www.tella.com/docs/api-reference/clips/get-a-clip-thumbnail-or-animated-preview` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-a-clip-thumbnail-or-animated-preview.md`)
- **get a source thumbnail or animated preview** — `https://www.tella.com/docs/api-reference/clips/get-a-source-thumbnail-or-animated-preview` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-a-source-thumbnail-or-animated-preview.md`)
- **get clip transcript** — `https://www.tella.com/docs/api-reference/clips/get-clip-transcript` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-clip-transcript.md`)
- **get silent ranges in a clip** — `https://www.tella.com/docs/api-reference/clips/get-silent-ranges-in-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-silent-ranges-in-a-clip.md`)
- **get the audio waveform json for a source** — `https://www.tella.com/docs/api-reference/clips/get-the-audio-waveform-json-for-a-source` (raw markdown: `https://www.tella.com/docs/api-reference/clips/get-the-audio-waveform-json-for-a-source.md`)
- **list blurs on a clip** — `https://www.tella.com/docs/api-reference/clips/list-blurs-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-blurs-on-a-clip.md`)
- **list clips for a video** — `https://www.tella.com/docs/api-reference/clips/list-clips-for-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-clips-for-a-video.md`)
- **list highlights on a clip** — `https://www.tella.com/docs/api-reference/clips/list-highlights-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-highlights-on-a-clip.md`)
- **list layouts on a clip** — `https://www.tella.com/docs/api-reference/clips/list-layouts-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-layouts-on-a-clip.md`)
- **list mouse events on a clip** — `https://www.tella.com/docs/api-reference/clips/list-mouse-events-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-mouse-events-on-a-clip.md`)
- **list overlays on a clip** — `https://www.tella.com/docs/api-reference/clips/list-overlays-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-overlays-on-a-clip.md`)
- **list sound effects on a clip** — `https://www.tella.com/docs/api-reference/clips/list-sound-effects-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-sound-effects-on-a-clip.md`)
- **list sources for a clip** — `https://www.tella.com/docs/api-reference/clips/list-sources-for-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-sources-for-a-clip.md`)
- **list text overlays on a clip** — `https://www.tella.com/docs/api-reference/clips/list-text-overlays-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-text-overlays-on-a-clip.md`)
- **list zooms on a clip** — `https://www.tella.com/docs/api-reference/clips/list-zooms-on-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/list-zooms-on-a-clip.md`)
- **remove a blur** — `https://www.tella.com/docs/api-reference/clips/remove-a-blur` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-a-blur.md`)
- **remove a highlight** — `https://www.tella.com/docs/api-reference/clips/remove-a-highlight` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-a-highlight.md`)
- **remove a layout** — `https://www.tella.com/docs/api-reference/clips/remove-a-layout` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-a-layout.md`)
- **remove a sound effect** — `https://www.tella.com/docs/api-reference/clips/remove-a-sound-effect` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-a-sound-effect.md`)
- **remove a text overlay** — `https://www.tella.com/docs/api-reference/clips/remove-a-text-overlay` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-a-text-overlay.md`)
- **remove a zoom** — `https://www.tella.com/docs/api-reference/clips/remove-a-zoom` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-a-zoom.md`)
- **remove an overlay** — `https://www.tella.com/docs/api-reference/clips/remove-an-overlay` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-an-overlay.md`)
- **remove filler words from a clip** — `https://www.tella.com/docs/api-reference/clips/remove-filler-words-from-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-filler-words-from-a-clip.md`)
- **remove silences from a clip** — `https://www.tella.com/docs/api-reference/clips/remove-silences-from-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/remove-silences-from-a-clip.md`)
- **reorder a clip** — `https://www.tella.com/docs/api-reference/clips/reorder-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/reorder-a-clip.md`)
- **update a blur** — `https://www.tella.com/docs/api-reference/clips/update-a-blur` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-blur.md`)
- **update a clip** — `https://www.tella.com/docs/api-reference/clips/update-a-clip` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-clip.md`)
- **update a highlight** — `https://www.tella.com/docs/api-reference/clips/update-a-highlight` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-highlight.md`)
- **update a layout** — `https://www.tella.com/docs/api-reference/clips/update-a-layout` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-layout.md`)
- **update a sound effect** — `https://www.tella.com/docs/api-reference/clips/update-a-sound-effect` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-sound-effect.md`)
- **update a text overlay** — `https://www.tella.com/docs/api-reference/clips/update-a-text-overlay` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-text-overlay.md`)
- **update a zoom** — `https://www.tella.com/docs/api-reference/clips/update-a-zoom` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-a-zoom.md`)
- **update an overlay** — `https://www.tella.com/docs/api-reference/clips/update-an-overlay` (raw markdown: `https://www.tella.com/docs/api-reference/clips/update-an-overlay.md`)

### library (3)

- **add a source to the library** — `https://www.tella.com/docs/api-reference/library/add-a-source-to-the-library` (raw markdown: `https://www.tella.com/docs/api-reference/library/add-a-source-to-the-library.md`)
- **list library items** — `https://www.tella.com/docs/api-reference/library/list-library-items` (raw markdown: `https://www.tella.com/docs/api-reference/library/list-library-items.md`)
- **remove a library item** — `https://www.tella.com/docs/api-reference/library/remove-a-library-item` (raw markdown: `https://www.tella.com/docs/api-reference/library/remove-a-library-item.md`)

### playlist-groups (4)

- **create a playlist group** — `https://www.tella.com/docs/api-reference/playlist-groups/create-a-playlist-group` (raw markdown: `https://www.tella.com/docs/api-reference/playlist-groups/create-a-playlist-group.md`)
- **delete a playlist group** — `https://www.tella.com/docs/api-reference/playlist-groups/delete-a-playlist-group` (raw markdown: `https://www.tella.com/docs/api-reference/playlist-groups/delete-a-playlist-group.md`)
- **list playlist groups** — `https://www.tella.com/docs/api-reference/playlist-groups/list-playlist-groups` (raw markdown: `https://www.tella.com/docs/api-reference/playlist-groups/list-playlist-groups.md`)
- **rename or reorder a playlist group** — `https://www.tella.com/docs/api-reference/playlist-groups/rename-or-reorder-a-playlist-group` (raw markdown: `https://www.tella.com/docs/api-reference/playlist-groups/rename-or-reorder-a-playlist-group.md`)

### playlists (9)

- **add a video to a playlist** — `https://www.tella.com/docs/api-reference/playlists/add-a-video-to-a-playlist` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/add-a-video-to-a-playlist.md`)
- **create a new playlist** — `https://www.tella.com/docs/api-reference/playlists/create-a-new-playlist` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/create-a-new-playlist.md`)
- **delete a playlist** — `https://www.tella.com/docs/api-reference/playlists/delete-a-playlist` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/delete-a-playlist.md`)
- **get playlist details** — `https://www.tella.com/docs/api-reference/playlists/get-playlist-details` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/get-playlist-details.md`)
- **list all playlists** — `https://www.tella.com/docs/api-reference/playlists/list-all-playlists` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/list-all-playlists.md`)
- **playlist created** — `https://www.tella.com/docs/api-reference/playlists/playlist-created` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/playlist-created.md`)
- **remove a video from a playlist** — `https://www.tella.com/docs/api-reference/playlists/remove-a-video-from-a-playlist` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/remove-a-video-from-a-playlist.md`)
- **update a playlist** — `https://www.tella.com/docs/api-reference/playlists/update-a-playlist` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/update-a-playlist.md`)
- **video added to playlist** — `https://www.tella.com/docs/api-reference/playlists/video-added-to-playlist` (raw markdown: `https://www.tella.com/docs/api-reference/playlists/video-added-to-playlist.md`)

### sources (2)

- **create a new source upload video or image** — `https://www.tella.com/docs/api-reference/sources/create-a-new-source-upload-video-or-image` (raw markdown: `https://www.tella.com/docs/api-reference/sources/create-a-new-source-upload-video-or-image.md`)
- **get a streaming upload storyboard** — `https://www.tella.com/docs/api-reference/sources/get-a-streaming-upload-storyboard` (raw markdown: `https://www.tella.com/docs/api-reference/sources/get-a-streaming-upload-storyboard.md`)

### tags (7)

- **add a tag to a video** — `https://www.tella.com/docs/api-reference/tags/add-a-tag-to-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/tags/add-a-tag-to-a-video.md`)
- **create a new tag** — `https://www.tella.com/docs/api-reference/tags/create-a-new-tag` (raw markdown: `https://www.tella.com/docs/api-reference/tags/create-a-new-tag.md`)
- **delete a tag** — `https://www.tella.com/docs/api-reference/tags/delete-a-tag` (raw markdown: `https://www.tella.com/docs/api-reference/tags/delete-a-tag.md`)
- **list a videos tags** — `https://www.tella.com/docs/api-reference/tags/list-a-videos-tags` (raw markdown: `https://www.tella.com/docs/api-reference/tags/list-a-videos-tags.md`)
- **list all tags** — `https://www.tella.com/docs/api-reference/tags/list-all-tags` (raw markdown: `https://www.tella.com/docs/api-reference/tags/list-all-tags.md`)
- **remove a tag from a video** — `https://www.tella.com/docs/api-reference/tags/remove-a-tag-from-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/tags/remove-a-tag-from-a-video.md`)
- **update a tag** — `https://www.tella.com/docs/api-reference/tags/update-a-tag` (raw markdown: `https://www.tella.com/docs/api-reference/tags/update-a-tag.md`)

### videos (27)

- **add a collaborator to a video** — `https://www.tella.com/docs/api-reference/videos/add-a-collaborator-to-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/videos/add-a-collaborator-to-a-video.md`)
- **apply many video edits** — `https://www.tella.com/docs/api-reference/videos/apply-many-video-edits` (raw markdown: `https://www.tella.com/docs/api-reference/videos/apply-many-video-edits.md`)
- **create a video** — `https://www.tella.com/docs/api-reference/videos/create-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/videos/create-a-video.md`)
- **delete a video** — `https://www.tella.com/docs/api-reference/videos/delete-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/videos/delete-a-video.md`)
- **download video captions** — `https://www.tella.com/docs/api-reference/videos/download-video-captions` (raw markdown: `https://www.tella.com/docs/api-reference/videos/download-video-captions.md`)
- **duplicate a video** — `https://www.tella.com/docs/api-reference/videos/duplicate-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/videos/duplicate-a-video.md`)
- **export ready** — `https://www.tella.com/docs/api-reference/videos/export-ready` (raw markdown: `https://www.tella.com/docs/api-reference/videos/export-ready.md`)
- **get a video storyboard** — `https://www.tella.com/docs/api-reference/videos/get-a-video-storyboard` (raw markdown: `https://www.tella.com/docs/api-reference/videos/get-a-video-storyboard.md`)
- **get a video thumbnail or animated preview** — `https://www.tella.com/docs/api-reference/videos/get-a-video-thumbnail-or-animated-preview` (raw markdown: `https://www.tella.com/docs/api-reference/videos/get-a-video-thumbnail-or-animated-preview.md`)
- **get a videos timeline** — `https://www.tella.com/docs/api-reference/videos/get-a-videos-timeline` (raw markdown: `https://www.tella.com/docs/api-reference/videos/get-a-videos-timeline.md`)
- **get video chapters** — `https://www.tella.com/docs/api-reference/videos/get-video-chapters` (raw markdown: `https://www.tella.com/docs/api-reference/videos/get-video-chapters.md`)
- **get video export status** — `https://www.tella.com/docs/api-reference/videos/get-video-export-status` (raw markdown: `https://www.tella.com/docs/api-reference/videos/get-video-export-status.md`)
- **get video information** — `https://www.tella.com/docs/api-reference/videos/get-video-information` (raw markdown: `https://www.tella.com/docs/api-reference/videos/get-video-information.md`)
- **list all videos** — `https://www.tella.com/docs/api-reference/videos/list-all-videos` (raw markdown: `https://www.tella.com/docs/api-reference/videos/list-all-videos.md`)
- **list video exports** — `https://www.tella.com/docs/api-reference/videos/list-video-exports` (raw markdown: `https://www.tella.com/docs/api-reference/videos/list-video-exports.md`)
- **remove a videos custom thumbnail** — `https://www.tella.com/docs/api-reference/videos/remove-a-videos-custom-thumbnail` (raw markdown: `https://www.tella.com/docs/api-reference/videos/remove-a-videos-custom-thumbnail.md`)
- **remove background music** — `https://www.tella.com/docs/api-reference/videos/remove-background-music` (raw markdown: `https://www.tella.com/docs/api-reference/videos/remove-background-music.md`)
- **replace video chapters** — `https://www.tella.com/docs/api-reference/videos/replace-video-chapters` (raw markdown: `https://www.tella.com/docs/api-reference/videos/replace-video-chapters.md`)
- **search videos** — `https://www.tella.com/docs/api-reference/videos/search-videos` (raw markdown: `https://www.tella.com/docs/api-reference/videos/search-videos.md`)
- **set a videos thumbnail** — `https://www.tella.com/docs/api-reference/videos/set-a-videos-thumbnail` (raw markdown: `https://www.tella.com/docs/api-reference/videos/set-a-videos-thumbnail.md`)
- **set background music** — `https://www.tella.com/docs/api-reference/videos/set-background-music` (raw markdown: `https://www.tella.com/docs/api-reference/videos/set-background-music.md`)
- **start a video export** — `https://www.tella.com/docs/api-reference/videos/start-a-video-export` (raw markdown: `https://www.tella.com/docs/api-reference/videos/start-a-video-export.md`)
- **transcript ready** — `https://www.tella.com/docs/api-reference/videos/transcript-ready` (raw markdown: `https://www.tella.com/docs/api-reference/videos/transcript-ready.md`)
- **update a video** — `https://www.tella.com/docs/api-reference/videos/update-a-video` (raw markdown: `https://www.tella.com/docs/api-reference/videos/update-a-video.md`)
- **video created** — `https://www.tella.com/docs/api-reference/videos/video-created` (raw markdown: `https://www.tella.com/docs/api-reference/videos/video-created.md`)
- **video viewed** — `https://www.tella.com/docs/api-reference/videos/video-viewed` (raw markdown: `https://www.tella.com/docs/api-reference/videos/video-viewed.md`)
- **view milestone reached** — `https://www.tella.com/docs/api-reference/videos/view-milestone-reached` (raw markdown: `https://www.tella.com/docs/api-reference/videos/view-milestone-reached.md`)

### webhooks (7)

- **create a webhook endpoint** — `https://www.tella.com/docs/api-reference/webhooks/create-a-webhook-endpoint` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/create-a-webhook-endpoint.md`)
- **delete a webhook endpoint** — `https://www.tella.com/docs/api-reference/webhooks/delete-a-webhook-endpoint` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/delete-a-webhook-endpoint.md`)
- **get a specific webhook message** — `https://www.tella.com/docs/api-reference/webhooks/get-a-specific-webhook-message` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/get-a-specific-webhook-message.md`)
- **get endpoint signing secret** — `https://www.tella.com/docs/api-reference/webhooks/get-endpoint-signing-secret` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/get-endpoint-signing-secret.md`)
- **list recent webhook messages** — `https://www.tella.com/docs/api-reference/webhooks/list-recent-webhook-messages` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/list-recent-webhook-messages.md`)
- **list webhook endpoints** — `https://www.tella.com/docs/api-reference/webhooks/list-webhook-endpoints` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/list-webhook-endpoints.md`)
- **update a webhook endpoint** — `https://www.tella.com/docs/api-reference/webhooks/update-a-webhook-endpoint` (raw markdown: `https://www.tella.com/docs/api-reference/webhooks/update-a-webhook-endpoint.md`)


---
---

# PART 7 — MCP SERVER TOOL CATALOGUE

Endpoint: `https://api.tella.com/mcp` (Streamable HTTP). Server card: `https://api.tella.com/mcp/server-card`. AI catalog: `https://www.tella.com/.well-known/ai-catalog.json`.

Every tool exposed by the Tella MCP server, grouped as in the docs:

#### Videos

- `list_videos` — List all videos in your workspace with pagination support. **Parameters:**
- `search_videos` — Search your direct video library by title or indexed transcript sentences. Use `searchIn` to restrict the search to `title` or `transcript`; otherwise title results are returned before transcript results. Results include ordinary video summaries, plain-text snippets, matched tokens, and cursor pagination. Transcript matches also carry `startSeconds` and `endSeconds`, so you can jump straight to the moment a phrase was spoken. To keep latency predictable, each transcript search considers the 2,000 highest-relevance matching sentences. **Parameters:**
- `get_video` — Get video information. Returns summary fields by default. Use include flags for additional data. **Parameters:**
- `get_timeline` — Get an ordered outline of a video's complete timeline in one call. Start here when reading or editing a video: the default response identifies every clip, its position and playback duration, and counts its cuts, layouts, effects, overlays, sound effects, and transcript words. Use `include` only for the details needed next, instead of calling every per-clip list tool. **Parameters:**
- `create_video` — Create a new video from an uploaded source. Call `create_source` first (`kind: "video"`), `PUT` the bytes to the returned `uploadUrl`, then pass the `sourceId` here — it becomes the new video's first clip. **Parameters:**
- `update_video` — Update video metadata and settings. **Parameters:**
- `get_captions_file` — Get ready captions as SRT or WebVTT text. Returns `format`, `fileName`, and `content`. **Parameters:**
- `delete_video` — Delete a video (moves to trash). **Parameters:**
- `duplicate_video` — Create a copy of a video. Supports trimming to extract a time range or specific chapter. **Parameters:**
- `export_video` — Start a video export. Use `get_export_status` to poll until the export completes or fails. **Parameters:**
- `get_export_status` — Get an export's current status and progress. Poll this after `export_video` until `export.status` is `completed` or `failed`; `export.downloadUrl` appears when the export is ready. **Parameters:**
- `add_collaborator_to_video` — Add a collaborator to a video. The user must be a member of your workspace. **Parameters:**
- `update_collaborator_on_video` — Change a collaborator's role on a video. **Parameters:**
- `remove_collaborator_from_video` — Remove a collaborator from a video. **Parameters:**

#### Playlists

- `list_playlists` — List all playlists in your workspace. **Parameters:**
- `create_playlist` — Create a new playlist. **Parameters:**
- `get_playlist` — Get detailed information about a playlist. **Parameters:**
- `update_playlist` — Update playlist metadata and settings. **Parameters:**
- `delete_playlist` — Delete a playlist. **Parameters:**
- `add_video_to_playlist` — Add a video to a playlist. **Parameters:**
- `remove_video_from_playlist` — Remove a video from a playlist. **Parameters:**
- `list_playlist_groups` — List sidebar playlist groups. **Parameters:**
- `create_playlist_group` — Create a sidebar group to organize playlists into. **Parameters:**
- `update_playlist_group` — Rename a playlist group, change its icon, or move it within its sidebar section. **Parameters:**
- `delete_playlist_group` — Delete a playlist group. **Parameters:**
- `move_playlist_to_group` — Move a playlist into a group, or remove it from its group. **Parameters:**

#### Tags

- `list_tags` — List all tags visible to you: the workspace's shared tags plus your private tags.
- `create_tag` — Create a tag for categorizing videos. When no color is given, one is derived from the name. **Parameters:**
- `update_tag` — Update a tag's name, color, and/or description. Private tags can only be updated by their creator. **Parameters:**
- `delete_tag` — Permanently delete a tag and remove it from all videos. **Parameters:**
- `list_video_tags` — List the tags on a video that are visible to you. **Parameters:**
- `add_video_tag` — Tag a video. Requires edit access to the video. Adding a private tag only affects your own library. **Parameters:**
- `remove_video_tag` — Untag a video. Requires edit access to the video. **Parameters:**

#### Webhooks

- `list_webhooks` — List your webhook subscriptions, with cursor pagination. **Parameters:**
- `update_webhook` — Update a webhook subscription's URL, event filters, or delivery status. Provide at least one of `url`, `filterTypes`, or `disabled`. **Parameters:**

#### Sources

- `create_source` — Create a new source upload. Returns a `sourceId` and a pre-signed `uploadUrl` — `PUT` the file bytes to `uploadUrl` (the URL expires after 1 hour). Once uploaded, the `sourceId` can be used by `create_video` (video only, to create a new video), by `upload_clip` (video only, to add a new clip), by `add_layout` / `update_layout` (as B-roll media), by `add_overlay`, by `update_clip` (as an image/video background), by `set_background_music` (audio only), or by `add_sound_effect` (audio only). **Parameters:**

#### Library

- `list_library` — List placeable media for one scope. Items added through the API include a `sourceId` you can pass straight to `add_overlay`, `add_layout`, `add_sound_effect` or `upload_clip` — images included, alongside their hosted `url`. Items added in the editor have no source and expose only a `url`, so they can't be placed through the API. Media still being generated is omitted. **Parameters:**
- `add_library_item` — Save an uploaded source to the library. Call `create_source` first, `PUT` the bytes to the returned `uploadUrl`, then pass the `sourceId` here. **Parameters:**
- `remove_library_item` — Remove an item from the library. This removes the library entry only — clips already using the underlying source keep working. **Parameters:**

#### Backgrounds

- `list_backgrounds` — List available backgrounds in named categories. Each item includes a descriptive `name`, a `thumbnailUrl` for previewing, and a `background` object for applying to a clip. Built-in names, such as `Red Horizon` or `Plum Horizon`, match the names shown when you hover over backgrounds in the editor. **Parameters:**

#### Chapters

- `get_chapters` — Get every chapter on a video, ordered by timestamp. **Parameters:**
- `set_chapters` — Replace every chapter on a video. Timestamps must be non-negative, ascending, and within the video duration. Pass an empty `chapters` array to clear all chapters. **Parameters:**

#### Clips

- `upload_clip` — Add a new clip to a video from an uploaded source. Call `create_source` first, `PUT` the bytes to the returned `uploadUrl`, then pass the `sourceId` here. **Parameters:**
- `list_clips` — List clips in a video, ordered by their position. **Parameters:**
- `get_clip` — Get a single clip's details. **Parameters:**
- `update_clip` — Update a clip's name, ordering, cuts, background, transition, Studio Sound opt-out, audio volumes, or animated cursor. **Parameters:**
- `delete_clip` — Remove a clip from its video. **Parameters:**
- `duplicate_clip` — Duplicate a clip. The copy is inserted right after the original by default. **Parameters:**
- `reorder_clip` — Move a clip to a new position; other clips shift to stay contiguous. **Parameters:**
- `cut_clip` — Cut one or more time ranges from a clip in a single call. Overlapping or adjacent ranges are merged into the clip's existing cuts. To clear all cuts, call `update_clip` with `cuts: []`. **Parameters:**
- `cut_clip_by_transcript` — Cut one or more ranges from a clip by referencing word indices in the transcript. The server resolves each word's exact start/end ms — no padding is applied. Use `get_transcript` to look up word indices. **Parameters:**
- `get_silences` — Detect silent ranges in the clip's audio, in ms on the clip's playback timeline (cuts applied) — pass them directly to `cut_clip`. Silences already removed by cuts are not reported. **Parameters:**
- `remove_fillers` — Auto-detect and cut filler words ("um", "uh", etc.) from the clip's transcript. **Parameters:**
- `remove_silences` — Auto-detect and cut silent pauses from the clip's audio, like the editor's Remove silences tool. **Parameters:**
- `list_sources` — List the underlying recordings (camera, screen, mic) the clip was cut from, each with the volume it plays at in this clip: `volume` is the clip's own override (`null` when it inherits) and `effectiveVolume` is what actually plays. Read these to inspect a mix; change it with `update_clip`'s `microphoneVolume`/`systemAudioVolume`. **Parameters:**
- `get_clip_frame` — Get a rendered frame from a clip's playback timeline (cuts applied), including the clip's layouts, b-roll media, zooms, and masks. For `jpg`, `png`, or `webp`, returns inline image content the model can see, plus a signed URL. For `gif`, returns the signed URL only (vision models don't read animation, so the bytes aren't inlined). **Parameters:**
- `get_clip_preview` — Get an MP4 preview from a clip's rendered playback timeline. It returns a signed URL rather than inline video content. **Parameters:**
- `get_video_frame` — Get a rendered frame from an entire video's playback timeline. It returns the same processing results and accepts the same frame format and sizing options as `get_clip_frame`. **Parameters:**
- `get_video_preview` — Get an MP4 preview from an entire video's rendered playback timeline. It returns a signed URL rather than inline video content. **Parameters:**
- `get_storyboard` — Get a fixed 4×4 WebP storyboard whose 16 tiles are sampled evenly across the requested window (`durationMs`/16 apart; every 5 seconds for the default 80s window). It returns inline WebP image content the model can inspect, plus JSON with the signed `url`, `columns`, `rows`, and `intervalMs` — tile `i` (row-major) shows the frame at `startTimeMs + i * intervalMs`. Pass `videoId` alone for the full story, `videoId` with `clipId` for a rendered clip/scene, or `sourceId` alone for a streaming upload. **Parameters:**
- `set_video_thumbnail` — Set a video's thumbnail. Two modes, mutually exclusive: **Parameters:**
- `remove_video_thumbnail` — Remove a video's custom thumbnail (uploaded image or picked frame) and revert to the default auto-generated thumbnail. **Parameters:**
- `get_source_thumbnail` — Get a thumbnail of a specific source recording. For `jpg`, `png`, or `webp`, returns inline image content plus a signed URL; for `gif` or `mp4`, returns the signed URL only. **Parameters:**
- `get_source_waveform` — Get the waveform data for a source recording's audio track. **Parameters:**
- `get_transcript` — Transcript for the clip (cuts applied — what the viewer hears). Word indices are stable identifiers for `cut_clip_by_transcript`; they don't shift when cuts change. To see words that were cut out, clear the cuts first (`update_clip` with `cuts: []`) — cuts are always undoable. **Parameters:**
- `update_transcript_words` — Fix what the transcript says. Each edit addresses one word by its `index` from `get_transcript` and sets either `text` (the corrected wording, which also unhides the word) or `hidden` (whether the word shows up in captions and subtitles) — never both. Corrections apply to the transcript, captions and subtitles together; the audio and the clip's timing are untouched, so use `cut_clip_by_transcript` to actually remove spoken words. Send every correction for a clip in one call, at most one edit per word and at most 100 words. Hiding and showing a word leaves its wording alone, so the two can be combined in any order. Returns the edited words in their new state. **Parameters:**

#### Layouts

- `list_saved_layouts` — List your saved Favorite layouts. Each result includes an ID, name, scene type, and whether it is a preset or custom layout. Custom layouts also report the canvas ratio they require.
- `apply_saved_layout` — Apply one of your saved Favorite layouts to a clip. Omit the time range to set the clip-spanning base layout, or provide both `startTimeMs` and `durationMs` to apply it to part of the clip. **Parameters:**
- `list_layouts` — List the layouts on a clip, including the synthetic base layout (the layout that spans the whole clip). **Parameters:**
- `add_layout` — Add a layout to a clip. Pass `startTimeMs` + `durationMs` for a time range, or omit both for a clip-spanning layout. To add b-roll, give a time range and set `media` — you can omit `layout` and the server applies a full-frame b-roll layout suited to the clip automatically (screen-only for combi clips, fullscreen for basic/camera-subject clips). To use a specific layout instead, pass `layout` with a `kind` valid for the clip's scene type (see the table above). **Parameters:**
- `update_layout` — Update a layout on a clip. Only provided fields change. **Parameters:**
- `remove_layout` — Remove a non-base layout from a clip. Use `update_layout` to change the base layout. **Parameters:**
- `generate_auto_layouts` — Let AI watch the clip and lay it out — the same as the editor's "Auto layouts". The AI picks an editing style (or follows `style`), sets the clip's base layout, and adds time-ranged layout changes. Generation watches the actual video, so this can take on the order of a minute for longer clips. **Parameters:**

#### Cropping

- `auto_crop` — Automatically crop a clip's screen recording based on the content visible at a selected frame. The result includes the applied crop, confidence, detected aspect ratio, and the resolved source frame. **Parameters:**

#### Background Music

- `set_background_music` — Set or replace the video's background music track. Call `create_source` first (`kind: "audio"` with the track's duration), `PUT` the audio bytes to the returned `uploadUrl`, then pass the `sourceId` here. **Parameters:**
- `remove_background_music` — Remove the video's background music track. **Parameters:**

#### Zooms

- `list_zooms` — List zooms on a clip. **Parameters:**
- `add_zoom` — Add a zoom to a clip. **Parameters:**
- `update_zoom` — Update an existing zoom. Only provided fields change. **Parameters:**
- `remove_zoom` — Remove a zoom from a clip. **Parameters:**
- `generate_auto_zooms` — Automatically generate tracking zooms from the mouse clicks in the clip's screen recording — the same as the editor's "Generate zooms". Every click opens a zoom window; nearby windows are merged. Requires the clip to contain a screen recording; returns an empty list when it has no usable mouse clicks. **Parameters:**

#### Mouse events

- `get_mouse_events` — Get the mouse events from the clip's screen recording. Move events are sampled (clicks are always kept); events during cut-out footage are dropped. Returns an empty list when the recording has no mouse data (camera-only clips, uploads, older recorder versions). **Parameters:**

#### Blurs and highlights

- `list_blurs` — List blur masks on a clip. **Parameters:**
- `add_blur` — Add a blur mask to a clip. **Parameters:**
- `update_blur` — Update an existing blur. **Parameters:**
- `remove_blur` — Remove a blur from a clip. **Parameters:**
- `list_highlights` — List highlight masks on a clip. **Parameters:**
- `add_highlight` — Add a highlight mask to a clip. **Parameters:**
- `update_highlight` — Update an existing highlight. **Parameters:**
- `remove_highlight` — Remove a highlight from a clip. **Parameters:**

#### Overlays

- `list_overlays` — List the image and video overlays on a clip. **Parameters:**
- `add_overlay` — Add an image or video overlay on top of a clip. Call `create_source` first (`kind: "image"` or `kind: "video"`), `PUT` the bytes, then pass the returned `sourceId` — the overlay type follows the source's kind. When `point`/`dimensions` are omitted, a centered box is computed from the source. **Parameters:**
- `update_overlay` — Update an existing overlay. Only provided fields change. **Parameters:**
- `remove_overlay` — Remove an overlay from a clip. **Parameters:**

#### Text overlays

- `list_text_overlays` — List the text overlays on a clip. Image and video overlays are listed separately by `list_overlays`. **Parameters:**
- `add_text_overlay` — Add a text overlay on top of a clip. **Parameters:**
- `update_text_overlay` — Update an existing text overlay — its copy, font, text color, background, timing, position, size, or transition. Only provided fields change. **Parameters:**
- `remove_text_overlay` — Remove a text overlay from a clip. **Parameters:**

#### Sound effects

- `list_sound_effects` — List the sound effects on a clip. **Parameters:**
- `add_sound_effect` — Add a sound effect to a clip, from Tella's curated library or from your own audio. **Parameters:**
- `update_sound_effect` — Update an existing sound effect. Only provided fields change. **Parameters:**
- `remove_sound_effect` — Remove a sound effect from a clip. **Parameters:**
