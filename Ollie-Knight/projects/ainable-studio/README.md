# Ainable Studio

A screen + camera recorder and editor for macOS. Local-first: nothing leaves your machine,
no account, no cloud, no watermark.

Built as a custom equivalent of Tella, from a full sweep of Tella's public documentation
(1,659 URLs, 208 help articles, 241 changelog entries) kept in `research/`.

---

## Run it

From a fresh checkout (needs Xcode command-line tools, Node 20+, macOS 15+):

```bash
npm install
bash scripts/fetch-ffmpeg.sh   # vendor/bin/ffmpeg is too large for git
npm run native                 # the Swift capture engine
npm run dev                    # Vite + Electron with hot reload
```

Day to day:

```bash
cd ~/Jarvis/clients/Ollie/tella-clone
npm run native     # builds the Swift capture engine (once, or after native/ changes)
npm run dev        # Vite + Electron with hot reload
```

Or build the real macOS app and launch it like anything else:

```bash
npm run pack                       # -> release/mac-arm64/Ainable Studio.app
bash build/sign.sh                 # ad-hoc signs it (see Permissions below)
cp -R "release/mac-arm64/Ainable Studio.app" /Applications/
open -a "Ainable Studio"            # or npm run app, or Spotlight
```

Run the built renderer instead of the dev server (no Vite process):

```bash
npm run build:renderer && KS_DIST=1 npm start
```

Add `KS_DEBUG=1` to any of the above to log capture events, renderer console output and
ffmpeg progress to the terminal. `KS_EXPORT_TO=/path/out.mp4` skips the save panel and
exports straight to that path — handy for scripted runs.

Recordings live in `~/Movies/Ainable Studio/<project>/` by default, one folder per take; the
location is a setting (Settings → Files). Settings themselves are kept in
`~/Library/Application Support/Ainable Studio/settings.json`, outside the recordings folder,
because the recordings folder can be moved.

---

## Shipping it to other people

```bash
npm run package      # -> release/Ainable-Studio-<version>-mac-universal.zip
```

The zip holds the app and a "How to install" note. It is a universal build: it runs on any
Mac on macOS 15+, Apple silicon or Intel, with nothing else installed: ffmpeg and the speech-to-text engine
(whisper.cpp) are inside the bundle (`Contents/Resources/bin`), found through
`app/main/tools.js`. Nothing in the app reads from this developer machine's paths.

Three things are deliberately *not* baked in, and each has a place in Settings:

| | Without it | To provide it for everyone |
|---|---|---|
| **Apple Developer ID** | The zip is ad-hoc signed: the person approves it once under System Settings → Privacy & Security → Open Anyway, and re-grants permissions after each update. | Set `KS_DEVELOPER_ID` and `KS_NOTARY_PROFILE` before `npm run package`; the app is then signed, notarised and stapled, and opens on a double-click. (This path is written but has not been run — there is no Developer ID on this machine.) |
| **Google OAuth client** | Settings → Google Drive asks each person to paste their own Google client ID and secret. | Put the publisher's client in `build/drive-client.json` (`{"client_id": …, "client_secret": …}`, a "Desktop app" client with the Drive API enabled). It is bundled, and people just click **Connect Google Drive**. Sign-in asks only for `drive.file`, so no Google verification review is needed. |
| **AI key for titles** | Recordings are named from their opening words. | Per person: Settings → Captions & titles. Keys are stored in `secrets.json` (mode 600) beside the settings and never leave the Mac. |

The first launch opens **Settings → System check**, which lists the recording engine,
ffmpeg, captions, the four macOS permissions and the Drive connection with a status dot
each, so a missing permission is seen before the first recording rather than during it.

Captions download their speech model on first use (148 MB, or a 488 MB more accurate one)
into `~/Library/Application Support/Ainable Studio/models`. A Mac that already has a Python
faster-whisper install uses that instead; `KNIGHT_STUDIO_STT=builtin` forces the built-in
engine, which is what a fresh Mac gets.

Licences for the bundled programs are in `Contents/Resources/licenses`. The ffmpeg build is
GPL; shipping it means offering its source on request (see `ffmpeg.README`).

## Reaching it quickly

Ainable Studio lives in the Dock. You do not need to open the window to record:

| Action | How |
|---|---|
| Record the screen | Right-click the Dock icon → **Record screen**, or **⌘⇧7** |
| Record screen + camera | Right-click the Dock icon → **Record screen + camera**, or **⌘⇧8** |
| Stop | **⌘⇧8**, or **Stop** on the floating bar, or the Dock menu |
| Open the recorder / library | Right-click the Dock icon |

Quick recording reuses the devices from your last real recording, counts down in the
floating bar first, and puts a dot on the Dock icon while it runs. The countdown length
and whether the app stays running after login are both in **Settings → Recording**.
The Dock menu's record actions only appear while the app is running, which is why it is
set to keep running by default.

## Permissions

macOS gates each of these separately. Grant them in System Settings → Privacy & Security:

| Permission | Needed for | If missing |
|---|---|---|
| **Screen & System Audio Recording** | the screen capture itself | recording fails |
| **Accessibility** | cursor clicks and key beats | **auto-zoom silently produces nothing** |
| Camera | the camera bubble | camera is skipped, screen still records |
| Microphone | voiceover | no mic track |

Accessibility is the one people miss. Click capture is what auto-zoom is built on, so
without it you get a recording with no zooms. The recorder reports what is missing before
you start, and every clip's `events.jsonl` records the `accessibility` flag that was in
force when it was captured.

### Granting them

The recorder shows all four with a live status dot and an **Allow** button each. Camera and
microphone are asked for directly; Screen Recording and Accessibility can only be switched
on by you, so the button opens that exact System Settings pane. Nothing is requested during
a recording — grant once, up front.

### Why permissions stick

macOS pins each grant to an app's *designated requirement*. There is no Developer ID on
this machine, and an ad-hoc signature pins to the code hash — which changes on every
single rebuild, silently revoking Camera, Microphone, Screen Recording and Accessibility
each time.

`build/make-identity.sh` creates one fixed self-signed certificate in the login keychain,
and `build/sign.sh` signs with it. The requirement then becomes:

```
identifier "net.ainable.studio" and certificate leaf = H"…"
```

which does not depend on the code at all. Verified: rebuilding changed the code hash and
the app kept camera and microphone access with no prompt.

The capture engine needed the same treatment. `knightcap` runs as its own process, and as a
bare binary with no bundle identity macOS had nowhere to record a grant for it — so it
re-asked on every single recording. It now carries an `Info.plist` linked into the binary
(`native/Info.plist`) sharing the app's bundle identifier, and is signed under that
identifier, so its camera, microphone and screen requests count as the app's own.

---

## How it works

```
knightcap (Swift)          Electron main             Renderer (React)
─────────────────          ─────────────             ────────────────
ScreenCaptureKit  ──┐      spawn + JSON-lines        canvas compositor
CGEventTap        ──┼───►  project store       ◄───► auto-zoom engine
AVAssetWriter     ──┘      ffmpeg audio mux          WebCodecs encoder
```

**Rebuilding the bundled helpers.** Both are universal (`lipo -archs` → `x86_64 arm64`).

- `vendor/bin/whisper-cli` — static builds of [whisper.cpp](https://github.com/ggml-org/whisper.cpp),
  one per architecture, joined with `lipo -create`. Common flags: `-DBUILD_SHARED_LIBS=OFF
  -DCMAKE_OSX_DEPLOYMENT_TARGET=15.0 -DGGML_NATIVE=OFF`. arm64: `-DCMAKE_OSX_ARCHITECTURES=arm64`.
  Intel: `-DCMAKE_OSX_ARCHITECTURES=x86_64 -DGGML_METAL=OFF -DGGML_AVX=ON -DGGML_AVX2=ON
  -DGGML_FMA=ON -DGGML_F16C=ON`. Links only system frameworks.
- `vendor/bin/ffmpeg` — the arm64 binary from the `ffmpeg-static` package joined with the
  `ffmpeg-darwin-x64` binary from the same project's GitHub release.

**Intel caveat.** macOS 15 is the floor (microphone capture goes through ScreenCaptureKit).
The Intel half of the app has not been launched on real Intel hardware: Rosetta on the
build machine hangs on any Intel Electron, stock ones included. The Intel helpers were run
under Rosetta and work.

**`native/` — the capture engine (`knightcap`).** A standalone Swift binary. Speaks JSON
lines on stdout and takes `pause` / `resume` / `stop` on stdin, so it is testable on its own:

```bash
./native/bin/knightcap list
./native/bin/knightcap record --out /tmp/take --display 1 --fps 60 --mic BuiltInMicrophoneDevice
```

Each take produces `screen.mov` (video + system-audio + mic tracks), optional `camera.mov`,
`events.jsonl` (cursor path, clicks, scrolls, key beats) and `manifest.json`.

**Camera and audio share one clock.** Camera frames are written by the engine's own
`AVAssetWriter`, each stamped on the host clock — the clock ScreenCaptureKit stamps the
screen and the microphone with. `manifest.cameraStartOffset` is the measured position of the
first camera frame on the screen timeline, and `manifest.cameraSync` is `"host-clock"`.
See "Camera sync" below for why this matters and what happens to older takes.

**`app/shared/autozoom.js` — the zoom engine.** Clusters clicks into moments of attention,
emits zoom segments with eased ramps, and evaluates the camera transform at any time.
The preview and the exporter both call it, so what you scrub is what renders.

**`app/renderer/compositor.js` — the canvas compositor.** Background, rounded screen inset,
shadow, zoom, redrawn animated cursor, camera bubble, captions.

**Export** decodes each recording once, sequentially, through a hardware `VideoDecoder`
(`app/renderer/demux.js` reads the sample tables, `framesource.js` streams them), renders
every frame on a canvas, encodes with WebCodecs (hardware H.264), muxes MP4 in the renderer,
then ffmpeg mixes the project's audio onto it in the main process. It never seeks a `<video>`
element: a seek re-decodes from the last keyframe, and doing that twice per output frame is
what once turned a six-minute recording into an hour-long export. A six-minute 2880×1800
take now renders at roughly 180 fps — about two minutes end to end.
`node build/export-run.mjs "<project name>" /tmp/out.mp4` drives a real export through the
built app and reports the time.

---

## Camera sync

The camera used to be recorded with `AVCaptureMovieFileOutput`, with the offset taken as
"the moment `startRecording()` was called". A movie-file output starts its file when it is
ready — about a second later, by an amount that varies — and reports nothing. Every take
therefore had its camera roughly a second *ahead* of the voice.

- **New takes** are aligned by timestamp (above). Nothing to estimate.
- **Older takes** (no `cameraSync` in the manifest) are fixed the first time they are opened.
  `projects.reconcileCameraOffsets` applies a floor straight away — the two files stopped
  together, so the camera cannot start earlier than the difference in their lengths — and
  flags the clip `cameraSync: 'estimated'`. The editor then runs `app/main/camsync.js`, which
  cross-correlates movement in the camera picture against loudness in the microphone track
  and takes the lag where they line up. A confident result marks the clip `aligned`; a take
  with too little speech to lock onto is marked `approximate` and keeps floor + 0.25 s.
- **Preview playback** uses the screen recording as the clock while playing (it carries the
  sound) and slaves the camera to it with small playback-rate corrections, holding it within
  a frame. The old loop counted its own clock and only corrected at 250 ms of drift.
- **Manual override**: Layout → Camera timing nudges one clip; Settings → Recording →
  Camera delay shifts every video (for a webcam that always reports late).
  `shared/timeline.js: cameraOffset()` is the one place all three are summed.

## Three things worth knowing

**ScreenCaptureKit only emits a frame when pixels change.** A still screen produces *no
frames at all* — an idle recording would otherwise be a zero-byte file. A keepalive
re-appends the last frame at a floor rate (`--min-fps`, default 5) so files are never empty
and durations stay honest. Always work in PTS seconds, never `frameIndex / fps`.

**Retina dimensions are a trap.** `SCDisplay.width/height` are logical *points*. Capturing at
those numbers silently gives a half-resolution recording. Everything scales up to pixels
first — a 1440×900 display records at 2880×1800.

**Clicks need a CGEventTap, not NSEvent.** `NSEvent.addGlobalMonitorForEvents` never fires in
a process with no running `NSApplication`, which is exactly what a CLI helper is, so clicks
vanish silently while cursor polling keeps working. The tap is listen-only and never alters
input.

---

## What it does

**Record.** Screen or a single window, at native retina resolution, 30 or 60 fps, with
system audio and microphone on separate tracks and an optional camera. Recording happens
in *clips*: stack up take after take, drop a bad one, reorder them, and edit the result as
one video. A floating bar sits over every app with a timer, pause and stop.

**Zoom.** Every recording carries a cursor and click log, and Auto Zoom turns clicks into
eased zooms in four intensities (Subtle, Moderate, Adaptive, Intense). Zooms either follow
the cursor or hold a fixed point; drag a card on the timeline to move it, drag its edge to
retime it, and set scale and easing per zoom.

**Edit on the timeline.** The timeline shows the video as blocks with their waveform. Drag a
block's edge to trim it; **Split** (`S`) divides it at the playhead; select a section and
**Delete** (`⌫`) removes it and closes the gap; **Dead space** cuts the pauses where nobody is
speaking, read from the waveform relative to the take's own loudest moment. Every removal
leaves a scissors marker — click it to put that footage back. Each section can have its own
volume (Audio panel). `⌘Z` / `⇧⌘Z` undo and redo. Nothing on disk is ever altered: an edit is
a description laid over the take (`app/shared/timeline.js`).

**Text.** Headlines, text and blur boxes live on their own timeline track, timed against the
finished video. Drag them on the canvas to place them and on the timeline to time them.

**Folders and Google Drive.** The library sidebar groups videos into folders (drag a card onto
one). Settings → Google Drive holds a **parent folder**: every library folder is mirrored as a
folder inside it, and an export uploads into the folder its video is filed in. Nothing is
uploaded until a parent folder is set. Folders are a label on the project plus
`library.json` — recordings are not moved on disk when filed.

**Databases.** Settings → Databases connects Notion, Airtable and Supabase. Every export adds
a row to each connected one: title, video link, length, folder, file name, date and
transcript. See `app/main/databases.js`; `node build/db-check.mjs` checks all three against
a stand-in server.

**Tutorial videos.** Each connection has a narrated video beside its written guide, rendered
from `tools/walkthroughs/scenes.js` by `node tools/walkthroughs/build.js` into
`public/walkthroughs/`.

**Share pages, write-up, webhook, templates, updates (0.9.0).** `app/main/share.js` +
`share-viewer/` (the public page, hosted once for everyone), `app/main/ai.js` and
`sop.js` (summary, chapters, written SOP), `webhook.js`, `templates.js`, `updates.js`.
The sweep needs `brew install postgresql@17 postgrest` for the share-page checks;
`node build/update-check.mjs` proves the updater with two real builds.

**Sharing with people (0.10.0).** Drive-style sharing through one central service:
`cloud/` (database and switch-on checklist), `app/main/cloud.js`,
`app/renderer/views/Sharing.jsx`, and the viewer pages in `share-viewer/`.
`node build/cloud-rules.mjs` checks the access rules.

**White-labelling.** Settings → Branding sets the app name, a logo, and a colourway (or any
accent and background colour, light or dark). Every colour in the UI derives from
`--accent` and `--surface` in `styles.css`, set by `renderer/theme.js`.

**Camera placement.** Drag the camera bubble anywhere on the canvas; it stores as a
fraction of the frame so it keeps its spot when you change aspect ratio. **Snap back to
bottom right** in the Layout panel returns it to a corner preset.

**Style.** Gradient, solid and image backgrounds, padding, corner radius, shadow, border,
fill-or-fit, and seven canvas presets from 16:9 to 9:16. The cursor is redrawn from the
event log — size, smoothing, tilt, click spring and click ripple.

**Captions.** Local Whisper transcription, phrase-grouped captions, one-word-at-a-time
mode, and SRT export stamped against the exported timeline. Click a word in the transcript
to cut it out of the video, or strip every silence in one go.

**Overlays.** Timed text and blur-a-region, positioned as fractions of the canvas so they
survive a change of aspect ratio.

**Names itself.** When a take finishes, Ainable Studio thumbnails it, transcribes it
locally, and asks Claude for a title based on what was said — or, for a silent screen
recording, on a frame of what was on screen. Recordings arrive named instead of piling up
as "Untitled". A name you type yourself is never overwritten, and **Setup → Name it from
the video** re-runs it on an older recording.

**Library previews.** Each card shows a real frame from the recording, with its length.
Hovering flips through snapshots taken further in (10s, 30s, 60s — spread proportionally on
short clips) so you can tell what a recording is without opening it.

**Export.** MP4 at 30/60 fps and three bitrates, hardware-encoded, with mic, system audio
and an optional music bed mixed in — then optionally pushed straight to Google Drive with
a shareable link.

## Layout

```
native/src/          Swift capture engine
  Recorder.swift       ScreenCaptureKit -> AVAssetWriter, keepalive, pause/resume
  EventTracker.swift   CGEventTap + 60 Hz cursor poll -> events.jsonl
app/main/            Electron main: capture bridge, project store, ffmpeg export
  prefs.js             settings (brand, file locations, Drive parent, camera delay)
  projects.js          project store, library folders, moving the library
  drive.js             Google sign-in, Drive uploads and folder mirroring
  tools.js             finds the bundled ffmpeg / speech engine; ffprobe-free probing
  whisper.js           built-in speech-to-text (whisper.cpp) and its model downloads
  secrets.js           private store for API keys and the Google sign-in
  audio.js             waveform peaks for the timeline
  camsync.js           camera/voice alignment for takes that predate timestamp sync
app/shared/          auto-zoom engine and the edit model (shared by preview and export)
app/renderer/        React UI: library, recorder, editor, floating record bar
  views/Timeline.jsx   the timeline editor
  views/Settings.jsx   settings
  ui.jsx               icons, controls and the tooltip layer (`data-tip` on any element)
research/            the full Tella documentation sweep this was built from
```

## Keyboard

`Space` play/pause · `←` `→` step a frame (`Shift` for a second) · `S` split · `⌫` delete the
selected section, text or zoom · `⌘Z` undo · `⇧⌘Z` redo ·
`1` setup · `C` cut · `Y` layout · `Z` zoom · `B` style · `O` cursor · `T` text · `A` audio ·
`U` captions · `E` export
