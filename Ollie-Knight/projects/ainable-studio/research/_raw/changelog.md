> ## Documentation Index
> Fetch the complete documentation index at: https://www.tella.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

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
