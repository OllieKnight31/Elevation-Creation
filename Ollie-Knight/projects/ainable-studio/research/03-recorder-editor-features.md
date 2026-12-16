# Tella — Recorder & Editor Feature Teardown (forensic)

**Purpose:** complete build spec source for a Tella clone. Scope = RECORDER + EDITOR + SHARING/EXPORT.
**Compiled:** 2026-09-07
**Confidence key:** `[DOC]` = stated in Tella's own help centre (docs.tella.com / tella.com/docs/help). `[API]` = taken verbatim from Tella's public OpenAPI spec (`https://www.tella.com/docs/openapi.json`) — these are the *exact* enums, ranges and defaults the product enforces. `[MKT]` = marketing site copy. `[INFERRED]` = not documented publicly; reasoned guess, flagged as such.

## Primary sources used
| Source | Why it matters |
|---|---|
| `https://www.tella.com/docs/openapi.json` (1.5 MB, 219 schemas, 68 paths) | **Highest-fidelity source.** The public API is a 1:1 mirror of editor features — every enum, min/max, and default below marked `[API]` came from here. |
| `https://www.tella.com/docs/llms.txt` → 208 help articles, each available as `<url>.md` | Full help centre in plain markdown. Bulk-fetchable. |
| `https://www.tella.com/llms.txt` + `/recorder`, `/editor`, `/sharing`, `/video-analytics`, `/auto-cut`, `/auto-zoom`, `/auto-layouts`, `/studio-voice` (each has an `/llms.txt` variant) | Marketing copy verbatim |
| `https://www.tella.com/docs/changelog`, `/changelog/mac-app`, `/changelog/windows-app` | Ship history |
| `https://www.tella.com/sitemap.xml` | 39 named feature pages |

**Reproduce the corpus:**
```bash
curl -sL https://www.tella.com/docs/openapi.json -o openapi.json
curl -sL https://www.tella.com/docs/llms.txt -o docs-llms.txt
grep -o 'https://www\.tella\.com/docs/help/[^)]*\.md' docs-llms.txt | sort -u | \
  while read u; do curl -sL "$u" -o "$(basename $u)"; done
```

---
---

# PART 1 — RECORDING

## 1.1 Recording modes

`[DOC]` (`/help/recording/choose-what-to-record`) — Tella frames modes as **toggles**, not a mode picker. Camera and mic are independent on/off buttons; screen is a separate "share screen" action. The four documented combinations, verbatim:

| Combination | Verbatim doc copy |
|---|---|
| **Screen + camera + voice** | "the most common setup for demos and walkthroughs. Your camera appears as an overlay on your screen recording." |
| **Screen + voice** | "a screen recording with voiceover, without showing your face. Toggle the camera off to use this mode." |
| **Camera + voice** | "a talking-head video, great for intros or personal messages." |
| **Screen only** (silent) | "a silent screen capture, useful for short demos you plan to narrate later or speed up as a timelapse. Toggle both the camera and microphone off." |

**Critical architectural fact** `[DOC]`: *"Tella records your camera and screen as **two separate streams** and excludes the Tella UI from the final video."* Layouts are purely an **editor** concern — *"Layouts are an editor feature — they don't affect what gets recorded. Everything you toggle on in the recorder is captured as a separate track, and you choose how to arrange those tracks later in the editor."*

Consequence, stated explicitly `[DOC]` (`/help/faq/combine-separate-recordings`): *"layouts can only overlay tracks that were captured **in the same recording**. Separate clips always play one after another, not on top of each other."* An uploaded file = one track = severely reduced layout options (see §2.4).

**The "camera bubble" is NOT a record mode.** In Tella it is a *layout* (`camera-bubble`) applied after the fact. During recording the camera is simply a second track. This is a key difference from Loom and must be replicated: **capture two tracks, compose later.**

### Clip-level scene type `[API]`
Each clip carries `layoutSceneType`, which gates which layouts it accepts:
```
LayoutSceneType = "basicSubject"  // screen-only
                | "cameraSubject" // camera-only
                | "combi"         // camera + presentation (both tracks)
```

### Recorder guardrail `[DOC]`
> "If your **camera is on**, you must also have a **microphone selected** before you can start recording. The record button stays disabled until a mic is picked — this applies whether you're recording camera only or camera + screen. Screen-only recordings don't require a mic."

## 1.2 Screen capture source options

| Recorder | Source options | Tab audio | Cursor data captured? |
|---|---|---|---|
| **Web app** | Browser's native screen-share picker: **entire screen / window / browser tab** | Yes — "Share tab audio" toggle, **browser-tab shares only** | **No** |
| **Chrome extension** | Same browser picker (tab / window / entire screen) | Yes — "Share tab audio" checkbox | **Yes, but only when sharing a browser tab.** "Cursor data is not available when you record a window or your entire screen." |
| **Mac app** | **Select Area** — "drag to select any region, or pick a specific window"; multi-monitor display picker | N/A — captures full system audio natively | **Yes** |
| **Windows app** | **Whole display only.** "Single-window capture is not available yet in the Windows app" | N/A — native system audio | **Yes** |

`[DOC]` System audio, verbatim per platform (`/help/troubleshooting/record-system-audio`):
- **Mac app:** "Click on the music note icon to enable system audio." Captures "all desktop sound (app audio, browser audio, etc.) alongside your microphone."
- **Windows app:** "Turn on **System audio** in the recording controls." Native, no extra software.
- **Web app / Chrome extension:** browser only. *"The 'Share tab audio' option only appears when sharing a **browser tab**."*

**Clone implication:** cursor-event capture and system audio are the two things a browser cannot do well. Auto Zoom and the animated cursor are **hard-gated** on having cursor data, which means desktop app or Chrome-tab capture only.

## 1.3 Device selection, audio levels, camera framing

`[DOC]`
- **Camera button** toggles webcam; **Microphone button** toggles audio capture. Both can be toggled *between clips without leaving the recorder*.
- **Dropdown arrows** next to each button switch between available cameras / microphones.
- **Mic level indicator:** "Confirm your mic is picking up sound by looking for the **green bar** on the microphone icon." (A live input-level meter on the mic icon — not a numeric gain control.)
- **No input gain control at record time.** Volume is fixed at capture and adjusted post-hoc in the editor (`microphoneVolume`, `systemAudioVolume`, range 0–2 — see §2.9).

**Camera preview framing** `[DOC]`:
- Preview **fills** its frame by default (crops edges).
- **Show full camera** toggle → "The complete camera view fits inside the preview, with black bars when needed."
- **Mirror camera** toggle in the same controls.
- "Fit and fill only change the recorder preview. Tella still captures the full camera track."
- Setting is remembered **per device**, and applies across camera-only, screen+camera, and slides+camera modes.

**Multiple cameras** `[DOC]` (`/help/faq/multiple-cameras`): **Not supported.** "Tella supports recording with **one camera at a time**." Documented workarounds: OBS virtual camera; screen-record two camera windows; iPhone Continuity Camera swapped *between clips*.

### Recording resolution picker (Chrome extension) `[DOC]`
> "The camera and screen previews each have a **resolution pill** in the corner. Click the pill to pick the resolution you want to capture at — up to **1080p** for the camera and up to **4K** for the screen."
> `[DOC changelog 19 Jun 2026]` gives the exact range: **camera 480p–1080p**, **screen up to 4K**.
> "All camera resolutions remain available in the picker. If your webcam can't capture at the exact resolution you choose, Chrome uses the nearest resolution the camera supports and the picker updates to show what's being captured."

### Camera background effects (recorder-side) `[DOC]` (`/help/recording/blur-your-camera-background`)
Availability: **web app + Chrome extension only.** *"Background effects are not supported in the Windows app or in Safari."* Mac app uses macOS-provided effects instead.

Options: **None / Blur / Color / Image**
- **Blur** — with a **"Blur amount" slider**, range **1 (min) to 20 (max)**.
- **Color** — preset swatches + recent colors.
- **Image** — preset images, or upload **JPG, PNG, WebP** (uploads saved for reuse).
- "Picking a color or image turns the background effect on automatically if it isn't already."
- **Must be set before recording starts.** "You can still use the fit and mirror controls while recording, but background options are only available during setup."
- Choice saved **per device**, persists across sessions.
- Chrome ext: "Your camera keeps showing its original feed until the effect is ready, so you never record a blank frame while it loads."

**Mac app** `[DOC]`: uses **Apple Effects** from the camera dropdown — **Portrait** (background blur); on **macOS 15+**, **Background** (color gradient / system wallpaper / own photo); **"More effects…"** opens macOS Video Effects.

## 1.4 Countdown, pause/resume, restart, cancel

| Control | Behaviour |
|---|---|
| **Countdown** | `[DOC]` **3 seconds by default.** Chrome ext: "By default, Tella shows a three-second countdown before recording starts. To skip it, open the **…** menu, choose **Settings**, and turn off **Countdown**. Tella remembers your choice." Web recorder: "Dismiss the countdown if you don't need it." |
| **Pause / Resume** | `[DOC]` **Desktop apps only (Mac + Windows). NOT available in the web app or Chrome extension.** "The paused section is seamlessly removed, so your final video plays as one continuous take." Distinct from clips: "Use pause when you need a break within a single segment, and clips when you want to re-record or change your setup between segments." |
| **Restart take** | `[DOC]` "**Restart** to quickly start over with a new countdown." Chrome ext: "Tella asks you to confirm before permanently discarding the current take. Keep recording to continue, or confirm the restart to discard it and start again." |
| **Cancel** | `[DOC]` "**Cancel** to discard the current take and return to the setup screen. Tella asks you to choose **Keep recording** or **Discard recording** first, so an accidental click won't delete your recording." |
| **Stop** | Click the red button again, or **Space** (web recorder). Chrome ext also stops via Chrome's native "Stop sharing" bar. |
| **Hide cursor** | `[DOC]` **Windows app only.** "You can choose to show or hide your cursor in recordings." |

**Web-recorder keyboard shortcuts** `[DOC]`:
`Space` = stop recording · `Escape` = open cancel confirmation (press again to close) · `⌘ + Shift + R` = record a new video · `⌘ + Shift + U` = upload a video.

**Windows app** allows **user-configurable global shortcuts** for: start/stop, pause/resume, cancel/restart, open Speaker Notes. "Tella warns you if a shortcut is already used by another app or could not be registered."

## 1.5 The CLIPS model — the defining architecture

This is Tella's single biggest differentiator. Get this right or the clone is just Loom.

### Definition `[DOC]` (`/help/recording/use-clips`), verbatim
> "Clips are individual segments of your video that you record separately and later combine into a single, cohesive video. Instead of trying to get your entire video perfect in one long take, you can record short, focused segments, and then combine them."

> "Instead of recording a long video in one go, Tella allows you to break your video into **separate clips**, making the recording process more manageable and flexible."

Stated benefits (verbatim bullets): **Easier to record** · **Less editing required** ("you only need to re-record small sections if something goes wrong, rather than redoing the entire video") · **Flexibility** ("You can mix different types of content (such as camera-only, screen-only, or both) within the same video").

### Two recording modes `[DOC]` (`/help/recording/record-faster-with-quick-mode`)
| Mode | Icon | Behaviour |
|---|---|---|
| **Quick mode** | ⚡ bolt | "each recording becomes its own standalone video" with its own share link. Stop → skips the editor → lands on the **view page** with the share link **already copied to clipboard** + a **"Link copied"** confirmation. |
| **Multiple clips** | ▤ stack | Records several clips back-to-back into ONE video, combined on the timeline. |

Where the toggle lives: **web app** = mode button on the right of the bottom toolbar; **Mac app** = mode selector on the recording setup screen; **Chrome ext** = `…` menu → Settings → **Recording mode** → Quick / Multi-clip.

`[DOC]` "There's no separate 'disable clips' setting — quick mode is the toggle." Preference is remembered.
`[DOC]` Onboarding seeds it: pick *only* "Quick video messages" as a goal → start in quick mode; pick any longer format → start in multiple clips.
`[DOC]` **Mobile is always quick mode.** "Multiple clips, the editor, speaker notes, and background blur are desktop-only."

### The clip bar (recorder UI)
`[DOC]` "Your clip will appear in the **clip bar** at the bottom of the recorder." Each new recording appends. Chrome ext shows a numeric badge ("the **one icon**", "the **two icon**"). Button to leave the recorder is **preview** (web/Mac) or **Done** (Chrome ext) → opens the editor.

### Adding clips AFTER recording — the "Add clip" dropdown `[DOC]`
At the bottom of the editor timeline, **Add clip** opens a dropdown with exactly four options:
1. **Record new clip** — "Opens the recorder so you can capture a new clip directly."
2. **Upload a clip** — "Opens a dialog where you can drag and drop or select a video file from your computer."
3. **Select from existing** — "Browse and search your entire library of clips and videos. You can search by title or transcript to quickly find the right clip. The **Only my videos** toggle is on by default so you only see your own clips — turn it off to also browse clips shared across your workspace."
4. **Restore removed clip** — "This option only appears when the video has at least one removed clip. It opens a grid of removed clips so you can preview and restore any of them back into the timeline."

### Re-recording a clip `[DOC]` (`/help/recording/re-record-clips`)
Select the clip → **Re-record** button → prompt asks **web app or Mac app** → record → "it will automatically replace the selected clip in your video timeline. The rest of your video remains unchanged."
Shortcut: **⌘ + Option + R** = "Replace clip with new recording."

### Reordering `[DOC]`
Drag clip thumbnails in the clip strip. **Important constraint:** *"dragging a clip onto the middle of another clip won't insert it there — dragging only reorders whole clips, so you need to split first."*
`[API]` `PATCH /v1/videos/{id}/clips/{clipId}` with `order` (integer ≥ 0), or a dedicated reorder endpoint.

### Splitting a clip into two clips `[DOC]`
Clip menu (right-click or `⋯`) → **Split at current time**.
- "Each half keeps its recording, transcript, subtitle edits, zooms, and layout."
- "You can split anywhere **at least 0.2 seconds** from the clip's start or end."
- Undo with `Cmd+Z`.
- **Distinct from a Cut-timeline split** (which just adds a boundary inside one clip).

### Deleting / restoring `[DOC]`
Clip `⋯` → **Remove** → a **"Clip removed"** toast with an **Undo** button. Later recovery via **Add clip → Restore removed clip**. (Whole *videos* deleted go to **Trash for 30 days** — different mechanism.)

### Duplicating / reusing `[DOC]` (`/help/editing/remix-and-reuse-videos-and-clips`)
Clip `⋯` menu offers: **Duplicate** (copy appears immediately after the original) · **Copy to Existing Video** (then `Cmd+V` in the target video) · **Copy to New Video** · **Add clip to media library** (renders the clip as reusable B-roll media; note: "Rendered media is reused as B-roll rather than as a full timeline clip, so it does not appear under **Add clip** → **Select from existing**").

### Inserting a clip mid-video `[DOC]` (`/help/editing/replace-a-section-of-your-video`)
Because drag only reorders: place playhead → clip menu → **Split at current time** → **Add clip** → drag the new clip between the two halves. To *replace* a section: split twice, delete the middle clip, drop the replacement in.

### Per-clip properties `[API]` (`Clip` schema)
```
id, videoId, name (1–255 chars, default "Clip N"), order (int ≥0),
durationSeconds (playback duration AFTER cuts),
maxDurationSeconds (total length of the underlying source),
cuts[] (time ranges removed),
layoutSceneType (basicSubject|cameraSubject|combi),
background (ClipBackground),
transition (default|smooth|hard_cut),
studioSound (bool — effective state = video switch minus clip opt-out),
animatedCursor (bool — absent when the clip has no screen recording),
microphoneVolume (0–2, null = follow video, absent = no mic audio),
systemAudioVolume (0–2, same three states),
createdAt, updatedAt
```

### Clip sources `[API]` (`ClipSource`)
```
medium ∈ { Mic, CameraMic, Screen, ScreenMic, Video, None }
dimensions { width, height }   // native pixels of the source
durationMs, url,
volume (0–2, null = inherit), effectiveVolume (0–2)
```

## 1.6 Teleprompter / speaker notes

`[DOC]` (`/help/recording/use-speaker-notes-while-recording`). Marketing name `[MKT]`: **"Stay on topic with our invisible teleprompter. No one will know you're reading from a script."**

**Web recorder:** More → **Show Speaker Notes** → a docked notes panel. Notes persist between sessions on the same device. Drag the bottom handle to resize ("Tella limits the height to keep your recording preview visible"). Minus button hides it. Height remembered per device.

**Playback (auto-scroll):** **Play** / **Pause**. "If you scroll the notes manually, playback continues from the new position. When playback reaches the end, click **Play** again to restart from the top."

**Speaker notes preferences** — exact values:
| Setting | Options |
|---|---|
| **Text size** | **Small / Medium / Large** |
| **Playback speed** | **Slow — 120 words per minute** · **Medium — 160 wpm** · **Fast — 200 wpm** |

Both remembered per device.

**Mac app:** *"a floating notepad that you can position anywhere on screen while recording. The notepad stays above your other windows and does not appear in the final recording."* — solves the single-monitor screen-share problem.
**Windows app:** separate teleprompter window, **movable**, with **adjustable transparency**. Default shortcut **Ctrl + Shift + S** (rebindable).
**Web limitation** `[DOC]`: "Speaker notes stay inside the web recorder, so they are not visible when you switch to another window." → two-monitor workaround documented.

### Standalone free teleprompter tool `[DOC]` (`tella.com/tools/teleprompter`)
No account needed, runs in-browser, works on computers/phones/tablets. Script + settings stay in **browser localStorage, never sent to Tella**. Set reading speed in **wpm** + text size; **Mirror** toggle for beam-splitter glass; **3-second countdown** on start.
Controls while reading: `Space` pause/resume · `↑`/`↓` change speed **by 10 wpm** · `←`/`→` move back/forward a few lines · `M` mirror · `R` restart · `Esc` close.

## 1.7 Limits, resolution, fps, bitrate

| Limit | Value | Source |
|---|---|---|
| **Max length per clip** | **6 hours** | `[DOC]` "A **6-hour recording limit for each clip**. You can record unlimited clips and combine them into one video." |
| **Number of clips / videos** | **Unlimited** on a paid plan | `[DOC]` |
| **Storage / bandwidth** | **No limits** on paid plans | `[DOC]` "we don't have any bandwidth or storage limitations" |
| **Max upload file size** | **5 GB** | `[DOC]` "Videos larger than 5GB need to be compressed first." |
| **Capture resolution — desktop apps** | **Up to 4K, native at display resolution** | `[DOC]` "The Mac app records natively at your display's full resolution, up to **4K**… No extra settings needed — Tella automatically captures at the highest quality your hardware supports." |
| **Capture resolution — Chrome ext** | Camera up to **1080p**, screen up to **4K** (resolution pill) | `[DOC]` |
| **Capture resolution — web app** | "Limited by browser" (no fixed figure published) | `[DOC]` |
| **Audio bitrate** | **128 kbps**, **48 kHz** sample rate, **Opus (WebM)** or **AAC (MP4)** depending on browser | `[DOC]` "128 kbps is the target bitrate Tella uses for all web recordings. In Chrome, this is also the maximum the browser allows." |
| **Capture fps** | **NOT DOCUMENTED PUBLICLY — inferred.** No recording-fps setting is exposed anywhere. Export offers 30/60 fps. Compatibility copies are "constant and clamped between **24 and 60 frames per second**". Inference: capture runs at the source's native rate (typically 30 or 60), and fps is normalised at export. | `[INFERRED]` + `[DOC]` |
| **Min upload speed** | **2.5–5 Mbps** | `[DOC]` |
| **Free disk space (desktop apps)** | **5–10 GB** before recording | `[DOC]` — recordings buffer locally before upload |

**Instant/streaming upload** `[MKT]`+`[DOC]`: "Your video is uploaded while you record. So when you're done it's ready to edit or share." Glossary: **Streaming upload** = "Tella's upload method that sends your recording to the cloud in real-time as you record."

## 1.8 Platform matrix — what's different where

### Mac app vs web app `[DOC]` (Tella's own table, verbatim)
| Feature | Mac app | Web app |
|---|---|---|
| Max resolution | 4K (native) | Limited by browser |
| System audio | Built-in | Browser tab audio only |
| Pause recording | Yes | No |
| Area selection | Drag to select any region or window | Browser screen-share picker (screen, window, or tab) |
| Speaker notes | Floating notepad (not captured) | Fixed panel |
| Auto zoom in editor | Yes | No |
| Background blur | Yes | Yes |
| Multi-monitor | Yes | Depends on browser |
| Clips | Yes | Yes |

### Windows app vs web app `[DOC]` (Tella's own table, verbatim)
| Feature | Windows app | Web app |
|---|---|---|
| Max resolution | 4K (native) | Limited by browser |
| System audio | Built-in | Browser tab audio only |
| Area selection | Whole display only | Browser screen-share picker |
| Hide cursor | Yes | No |
| Pause and resume | Yes | No |
| Speaker notes | Yes | Yes |
| Auto zoom in editor | Yes | No |
| Background blur | **No** | Yes |
| Clips | Yes | Yes |

### Chrome extension specifics `[DOC]`
- Records from any tab; pin the extension for access.
- **Cursor data captured on tab shares only** → unlocks Auto Zoom + animated cursor.
- **Resolution pills** (camera ≤1080p, screen ≤4K).
- **Countdown** toggle in Settings.
- **Picture-in-picture (Beta)** — floating window with camera preview, timer, stop button, plus **Restart** and **Cancel** below the preview. **Google Chrome only** ("The setting is hidden in other Chromium browsers such as Arc, Brave, Edge, and Opera"). **Not available for Entire screen recordings** — "While the setting is on, the share picker only offers tabs and windows." Camera-only recordings don't use it. In multi-clip mode the window stays open between clips and shows a **Preview** button with the clip count.
- Blocked-permission state shows a **"Tella is blocked"** empty state with an **Open browser settings** deep link (auto-detects Chrome, Arc, Edge, Opera, Brave).

### System requirements `[DOC]`
- **Mac app:** macOS **13.0 Ventura or later**; Apple Silicon **or** Intel native (no Rosetta). Download `https://mac.tella.tv/Tella.dmg`.
- **Windows app:** **Beta.** Windows **10 or later**. Separate installers: `TellaSetup.exe` (Intel/AMD), `TellaSetup-arm64.exe` (Surface Pro X / Snapdragon).
- **Browsers:** Chrome 111+, Safari 16.4+, Firefox 128+, Brave (Chromium 111+), Arc (Chromium 111+), Edge.
- **Mobile:** no native app. Mobile browser = quick mode only; no editor, no clip bar, no speaker notes, no background blur. iOS Safari can screen-share another Safari tab but "leaving Safari can stop the screen share."

### Recorder preference `[DOC]` (Settings → Preferences → Recording)
**Recorder** = **Always ask** / **macOS app** / **Windows app** / **Web app**. (Only shown on macOS/Windows.)
Also here: **Auto-apply zooms**, **Auto-generate chapters**, **Auto-generate titles**, **Auto-generate descriptions** (last three default ON).

## 1.9 Uploading existing video

`[DOC]` (`/help/recording/upload-existing-videos`)
- Two entry points: **Upload** button on account overview → **Select File**; or in the editor **Add clip → Upload a clip** (drag-drop or picker).
- Formats: **MP4, MOV, WebM**, including **10-bit HEVC** from Apple devices. Portrait rotation metadata preserved.
- **Requires a paid plan — not available during the free trial.**
- **5 GB max.**
- **"For uploaded clips, there are 2 layout options available."** To get the full layout set you must record both tracks inside Tella.
- Resilience: "If your connection is slow or unreliable, Tella automatically retries timed-out parts and sends fewer parts at once."

## 1.10 Recovery
`[DOC]` Deleted **videos** → Trash, **30 days**. Removed **clips** → Add clip → Restore removed clip. Crashed/cancelled recordings → not in Trash; Mac app keeps local files (**menu bar → Help → Open Video Folder**); recovery is a support action.

---
---

# PART 2 — EDITOR

## 2.0 Editor shell

`[DOC]` **Editing is desktop-only.** You must be the video's creator or an assigned editor.

### The left toolbar (fixed, cannot be collapsed)
Marketing lists the tools in order `[MKT]`: **Setup · Cut · Layout · Zoom · Effects · Style · Subs · Audio**
Help docs and shortcuts confirm the live set: **Setup · Cut · Layout · Zoom · Overlay · Adjust · Style · Subs · Audio** (+ **Script** panel on the right).

**Naming note — CONFIRMED** `[DOC]`: the **14 Aug 2026 changelog** states verbatim *"**Effect panel renamed to 'Overlay'**"*. Marketing's "Effects" is stale copy for the same panel (Media / Text / Sound Effects / Blur / Highlight). One help doc still refers to *"The Cut, Zoom, **Effect**, and Layout timelines"* — leftover. **Adjust** (crop + camera frame + mirror) is a separate tool the marketing list omits. Build both panels; treat "Effects" and "Overlay" as one.

`[DOC]` (`/help/faq/hide-or-close-editor-sidebar`): *"The left sidebar in the Tella editor … is always visible. There is no way to hide, close, minimize, or collapse it, on Mac, Windows, or the web."* Tool shortcut keys **switch** tools, they don't toggle panels.

Responsive behaviour `[DOC]`: *"On short or narrow browser windows, Tella automatically docks the editor panels and timeline against the window edges and tightens their spacing."*

### Editor tool shortcuts `[DOC]`
| Key | Opens |
|---|---|
| `1` | Setup sidebar |
| `C` | Cut sidebar |
| `Y` | Layouts sidebar |
| `Z` | Zoom sidebar |
| `S` | Subtitles sidebar |
| `A` | Adjust sidebar |
| `B` | Background (Style) sidebar |
| `O` | Layer styles (Border style) sidebar |
| `P` | Go to video view page |
| `Shift + S` | Toggle the **Script** panel |

### Setup panel `[DOC]`
"general settings for your video like its **dimensions**, **title**, and **description**."

### Low-res mode `[DOC]` (`/help/editing/low-res-mode`)
- **Flame icon** in the top toolbar. **ON by default for new videos.**
- "uses lower-resolution copies of your video while you edit… When you share or export, your viewers always see the full-quality video."
- Helps with: long videos, many clips, 4K/5K screen recordings, older machines.
- Low-res proxies generate in the background on first open; original media plays until ready; toggling is instant afterwards.

### Editor playback speed `[DOC]`
Speed indicator in the player, default `1x`. **Exact option list: 0.8x, 0.9x, 1.0x (default), 1.1x, 1.2x, 1.5x, 1.8x, 2.0x, 3.0x, 5.0x, 8.0x.**
"The audio will also adjust to match the selected playback speed." Editor-only — does not change the export.

### Command menu `[DOC]`
**Cmd+K / Ctrl+K**. Fuzzy search over actions, grouped: **Navigation · General** (light/dark/**Use system appearance**) **· Recording · Playback · Tools** (Trim, Audio, Transcript, Layout, Adjust, Zoom, Mask). Shows each action's shortcut inline. Context-sensitive — "mask-only actions only appear when you're editing a clip that supports masks."

### Undo/redo `[DOC]`
`⌘+Z` undo; `⌘+Y` **or** `⌘+Shift+Z` redo. Notably, **range and multi-card selections are themselves undoable**: "⌘ + Z can step back through those selections as well as your edits. Clicking one card to navigate does not add an undo step."

---

## 2.1 ZOOM — full spec

`[DOC]` (`/help/editing/add-a-zoom`) + `[API]` (`ClipZoom`, `AddClipZoomRequest`, `GenerateAutoZoomsRequest`).

**Hard constraint** `[API]`: a zoom applies to *the clip's screen layer only* — *"does not affect the camera"*. `[DOC]`: "They are not available on camera-only clips." Camera emphasis is done with a **Layout punch-in** instead (§2.4).

### Zoom object `[API]`
```
ClipZoom {
  id
  type: "manualZoom" | "trackingZoom"
  startTimeMs   (≥0, on the clip's PLAYBACK timeline i.e. cuts applied)
  durationMs    (≥0; 0 when the zoom's footage is entirely cut out)
  scale         (1 = no zoom … 3.5 = MAX; nullable on read, REQUIRED on create)
  focusPoint    (xPct / yPct, 0–100 of the screen recording's dimensions)
}
```
- `manualZoom` = fixed `focusPoint`. `trackingZoom` = "automatically follows the cursor in the screen recording."
- **Anchoring:** *"Internally the zoom stays anchored to the footage, so it doesn't drift when cuts change later."* — critical implementation detail: store zooms against **source** time, present them on **playback** time.

### Zoom UI modes `[DOC]`
Select a zoom card → **Mode**:
- **Manual** — "use **Target** to choose a fixed focus point, then set **Scale**."
- **Auto** — "follow the recorded cursor movement throughout the zoom."
New zooms inherit your last-used Mode.

### Auto Zoom — generate from cursor data `[DOC]`
Eligible sources only: **Tella Mac app**, **Tella Windows app**, or a **Chrome-extension browser-tab** recording. Requires the clip to have **no existing zooms**.

**Style presets (editor UI), verbatim:**
| Style | Description |
|---|---|
| **Adaptive** | "follows your clicks as you work. **This is the default style.**" |
| **Subtle** | "fewer, shallower zooms with longer durations." |
| **Moderate** | "a balance between Subtle and Intense." |
| **Intense** | "more frequent, deeper zooms with shorter durations." |

Then **Generate zooms**. *"Tella remembers the last style you chose, so your selection replaces Adaptive as the default for future videos."* Generated zooms are fully editable (move, resize, retarget, split, delete).

**API twin** `[API]` (`GenerateAutoZoomsRequest`) — reveals the real numbers:
```
intensity: "slow" | "medium" (default) | "fast"
   slow  → "fewer, longer windows"
   fast  → "shorter, tighter ones at a higher scale"
scale:  override, 1–3.5.
   DEFAULTS PER PRESET: 1.5 for slow AND medium; 2 for fast.
replaceExisting: default TRUE — "the clip's existing tracking zooms are REMOVED
   before the generated ones are added, so repeated calls regenerate instead of
   stacking… Manual zooms are never touched."
```
**Clone note:** default auto-zoom magnification is **1.5×**, punchier preset **2×**, ceiling **3.5×**.

### Auto-apply zooms after recording `[DOC]`
Settings → Preferences → Account → **Recording** → **Auto-apply zooms** ON. "Tella uses the last Auto Zoom style you selected in the editor. If you have not selected one, Tella uses **Adaptive**." Only fires when usable cursor **click** data exists; never on camera-only clips.

### Creating zooms manually `[DOC]`
- **From a selected range:** drag across time (or across transcript words) → **Add zoom** / press `Z` / right-click → **Create zoom**. **Every selected range must be ≥ 1 second.** Overlaps are resolved: "Tella trims, splits, or replaces the existing zoom so the cards do not overlap." `Shift`-drag multiple ranges → one zoom per range in a single action.
- **From the playhead (no range):** "Tella creates a zoom **up to five seconds** long, stopping sooner if it reaches another zoom or the end of the clip." Hold **Cmd/Ctrl** while clicking → action becomes **Add until end** (fills the available gap).

### Zoom timeline interactions `[DOC]`
- Zoom cards sit **over the clip's audio waveform**, with the **transcript row underneath** and a **time ruler on top**.
- Drag card body to move; drag either edge to change duration. **"While you resize it, the video previews the moving edge while the red playhead stays parked."** (Consistent across every Tella timeline — a signature UX detail.)
- `Cmd/Ctrl + click` = multi-select cards; `Cmd/Ctrl + drag` = sweep-select. Multi-selected zooms can have scale changed, be copied/cut, or deleted together.
- **Escape** clears range + card selections.
- Scroll = pan. `Cmd/Ctrl + scroll` = zoom timeline around pointer. `Shift + scroll` = zoom. `=` / `-` = zoom in/out.
- **Snapping** to: transcript word boundaries, other zoom edges, the parked playhead. **Option/Alt while dragging disables snapping.**
- **Nudging:** click a card edge or seam, then `←`/`→` moves it **1 pixel at the current timeline zoom**; `Shift + ←/→` moves **10 pixels**.

### Connected zooms → panning `[DOC]`
> "Place two zooms directly beside each other to pan between different targets without zooming out. Drag their shared **seam** to move the boundary while both cards stay connected. Hold **Option/Alt** while dragging the seam to pull them apart."

### Context menu `[DOC]`
On a zoom card: **Split at playhead** · switch manual ⇄ auto · **Delete zoom**.
On an empty gap: **Add zoom here**.
On a selected range: **Create zoom**.

### Copy / cut / paste `[DOC]`
`Cmd/Ctrl + C` / `X` / `V`. "Tella preserves each zoom's **mode, target, scale, duration, and spacing**. You can paste into another video, and Tella fits the pasted zooms around existing zooms."

### Split / delete / reset `[DOC]`
**Split:** select a zoom, put the playhead inside it, click **Split** or press `X` — "Both halves keep the original mode, target, and scale."
**Delete:** `Delete` / `Backspace` or the **Delete zoom** button.
**Reset:** **More actions → Reset all zooms** (removes every zoom on the current clip; an **Undo** appears in the confirmation toast).

### Zoom easing / speed `[DOC]`
There is **no per-zoom easing control.** Zoom motion is governed by the video-wide **Animation style** (Layout → Layout settings → Animation): **Gentle / Moderate (default) / Snappy** — see §2.5. "The chosen style applies to zoom **and** layout animations throughout your video."

### Two related video-level switches `[API]`
```
motionBlur:               default TRUE for new videos.
   "Blur fast zoom, pan, and cursor movement."
shrinkCameraDuringZooms:  default TRUE.
   "Shrink camera bubbles while a zoom is active."
```
`shrinkCameraDuringZooms` is a lovely detail worth cloning — the bubble gets out of the way when you punch in.

**Quality caveat** `[DOC]`: "Higher scales can look soft if the original screen recording is low resolution. Use the lowest scale that makes the detail clear."

---

## 2.2 BACKGROUNDS

`[DOC]` (`/help/editing/pick-a-background`). Lives in the **Style** panel (press **B**). Background options sit at the top; **Browse all** opens the full **Background Picker**.

### Picker tabs (exactly four) `[DOC]`
1. **Recents** — "the backgrounds you've recently applied, whatever their type."
2. **Image**
3. **Animated**
4. **Color**

"Hover over a built-in background to see its name. Tella **names** its preset colors, gradients, images, and animated backgrounds so you can find the same one again."

### Types `[API]` (`ClipBackground`)
```
type: "solid" | "gradient" | "image" | "video"
  solid    → color            (hex, e.g. "#000000ff" — 8-digit RGBA accepted)
  gradient → gradientColor1, gradientColor2, gradientAngle (degrees, signed int)
  image    → sourceId (uploaded) OR imageUrl (exact catalog URL)
  video    → sourceId OR videoUrl; videoDurationSeconds is read-only
```

### Image backgrounds `[DOC]`
- **Uploads** (personal): **JPEG, PNG, or WebP.** Right-click → **Delete** (personal uploads only), or hover → trash icon in the full picker.
- **Workspace backgrounds**: shared library. Members + Owners can **Add workspace image** and delete; **Viewers can apply but not add or remove.**
- **Unsplash integration**: "Browse and select free images from Unsplash." **See All** + category tags to search.

### Animated backgrounds `[DOC]`
"short looping videos that play seamlessly in the background." Hover to preview, click to apply. "New animated backgrounds are added regularly."

### Color backgrounds `[DOC]`
- **Solid:** preset swatches; **Plus (+)** opens a custom color picker; recently-used colors appear in a history row; **hex code** entry supported.
- **Gradient:** preset gradients, plus a gradient editor with **first color**, **second color**, and **angle**.

### Scope: video-wide vs per-clip `[DOC]` — important
> "By default, when you pick a background it applies to **every clip** in your video, so the look stays consistent."

**Apply to this clip only** checkbox (appears only when the video has >1 clip):
- **Unchecked (default)** — shared across every clip; changing it on any clip updates them all.
- **Checked** — scoped to the current clip only.
Toggle back off to re-sync.

### Catalog API `[API]`
`GET /v1/backgrounds` returns `categories[]`, each `{ id (e.g. "default:tella"), name (e.g. "Tella"), scope, backgrounds[] }`.
`BackgroundScope = "personal" | "workspace" | "default"`.
Each `BackgroundItem` = `{ name (e.g. "Red Horizon"), thumbnailUrl (requested at 192×108), background }`.

### Workspace default backgrounds `[DOC]` (Settings → Branding → Video backgrounds)
"Build a shared library of backgrounds — solid colors or images — available to everyone in your workspace as a quick-pick when recording… The selected default applies to **new recordings**."

---

## 2.3 BORDERS, SHADOW, SHAPE (padding / corner radius / inset)

`[DOC]` (`/help/editing/use-borders`). **Style** panel (**B**) → **Border style** row (or press **O**).

### Style options — exactly five, verbatim
| Option | Description |
|---|---|
| **None** | "Removes any border or shadow styling from your video." |
| **Subtle shadow** | "Adds a soft shadow, making your video pop against the background." |
| **Deep shadow** | "A stronger version of the shadow effect." |
| **Transparent** | "Introduces a semi-transparent border for subtle separation." |
| **Solid shadow** | "Draws a solid black border around your video with a bold, offset black shadow. Select it, then use **Direction** to place the shadow on the **left** or **right**." |

"The style thumbnails preview your selected shape and show how each border or shadow will look."

### Shape options — exactly three
**Square** ("more defined appearance with hard angles") · **Rounded** ("softer look with rounded edges") · **Circle** ("The most rounded option").

`[DOC]` "Tella remembers the last shape you selected and applies it to new layouts, including layouts that ask you to choose Media first."

### Scoping
Both **Border style** and **Shape** default to the whole video, each with its own independent **Apply to this clip only** checkbox: "a clip can have its own border style while still following the video's shape, or the other way around."

### Padding / inset / scale — how Tella actually does it
**There is NO explicit padding or corner-radius slider.** `[INFERRED]` from the docs:
- **Corner radius** is quantised to the three **Shape** presets, not a numeric value.
- **Padding / inset** is a property of the **layout** and the **canvas size**, not a control. The `autoRatio` doc `[API]` is explicit: Auto sizing *"sizes the canvas from the video's recording … **with the layout's padding equal on all sides**"* — i.e. each layout preset carries its own baked padding.
- **Free scaling/inset** is achieved by dragging a layer's corner handles on the canvas, which converts the preset into a **custom layout** (§2.4).
- The **logo** overlay is the only element with an explicit **Padding** control (§2.10).

Interaction with masks `[DOC]`: "Blur and highlight areas follow the **Shape** selected in **Style** for that layout section. In a full layout, the camera or screen frame stays square at the canvas edge, while the effect keeps your **Rounded** or **Circle** shape."

---

## 2.4 LAYOUTS — the complete taxonomy

This is the richest area of the product. `[API]` gives the exact structured shapes; `[DOC]` gives the UI names.

### The seven layout kinds `[API]` (`ClipLayoutShape`, discriminated by `kind`)

#### 1. `camera-bubble` — "Camera Bubble"
> "Floating camera bubble over the screen recording. Combi (all ratios). Position is 9-way. Set `style: full` to put the screen fullscreen behind the bubble."
```
position ∈ left | right | top | bottom | top-left | top-right |
           bottom-left | bottom-right | middle      (3×3 grid, 9 positions)
shape    ∈ circle | square | landscape | portrait
size     ∈ S | M | L
style    ∈ regular (default) | full
screenFit ∈ cover (default) | letterbox    // only honoured when style = full
```

#### 2. `camera-only` — "Camera Only"
> "Camera fills the frame or sits centered; the screen is hidden. Combi (all ratios)."
```
style ∈ fullscreen | middle
punchIn: bool (default false)   // only when style = fullscreen
shape ∈ circle | square | landscape | portrait   // REQUIRED when style = middle
   Allowed shapes vary by ratio: NO `portrait` in portrait clips,
   NO `square` in square clips.
```

#### 3. `screen-only` — "Screen Only"
```
style ∈ fullscreen | middle
screenFit ∈ cover (default) | letterbox   // only when style = fullscreen
```

#### 4. `side-by-side` — "Side by Side"
> "Camera and screen side by side. Combi (all ratios). Landscape splits horizontally (`position: left/right`, style regular/even/overlap); portrait and square split vertically 50/50 (`position: top/bottom` for the camera half, `style: even` only)."
```
position ∈ left | right      (landscape)
         | top  | bottom     (portrait & square)
style    ∈ regular | even | overlap
   regular — "weights camera and screen unevenly"
   even    — "splits 50/50"
   overlap — "lets the camera bleed over the screen edge (and requires size)"
size     ∈ S | M | L         // REQUIRED when style = overlap; ignored otherwise
```
**Important gotcha, verbatim** `[API]`: *"`regular` and `overlap` scale the whole screen recording to fit its panel; `even` fills each half edge to edge and **center-crops the screen to that half-canvas box** (roughly half its width on a landscape canvas), with no screenFit/letterbox option. **Avoid `even` for terminals, code, spreadsheets or other dense screen content** unless you check the result with a clip frame."*

#### 5. `tv-presenter` — "TV Presenter"
> "Today-show layout: presenter on one side, screen on the other. **Combi (landscape) only.**"
```
position ∈ left | right
style    ∈ regular | full | overlap
   regular — "the standard today-show framing"
   full    — "puts the screen fullscreen behind the presenter"
   overlap — "tightens the camera-screen overlap"
```

#### 6. `fullscreen` — "Fullscreen"
> "Single-layer fullscreen."
```
style ∈ regular (default) | stretch    // camera-subject clips only; stretch = stretches the subject
screenFit ∈ cover (default) | letterbox // basic-subject clips only
```

#### 7. `middle` — "Middle"
> "Centered subject."
```
shape ∈ circle | square | landscape | portrait   // REQUIRED for camera-subject clips
```

### UI names → API kinds `[DOC]`
The Layout picker's **Presets** tab lists the layouts valid for that clip's scene type. Doc-named presets:
| UI name | Maps to |
|---|---|
| **Camera Bubble** | `camera-bubble` |
| **Side-by-side 50/50** | `side-by-side` + `style: even` |
| **Perspective side-by-side** | `side-by-side` + `style: overlap` — "angles your camera and screen toward each other, with your camera in front where the panels meet" |
| **TV Presenter** | `tv-presenter` ("The 'Full' variants fill the entire canvas with your camera while the screen floats on top, giving a broadcast-style look") |
| **Screen-dominant** | `camera-bubble` regular / `side-by-side` regular |
| **Media** family | any layout with a media slot (§2.7) |

### Screen fit: Fill vs Fit `[DOC]`
UI labels are **Fill** and **Fit**; API values are `cover` and `letterbox`.
- **Fill (cover, default)** — "scales your screen recording to fill the entire canvas area. If the screen's aspect ratio differs from the canvas, the edges are cropped."
- **Fit (letterbox)** — "scales your screen recording to fit entirely within the canvas without cropping… you'll see bars (letterboxing)."
Available on fullscreen layouts + the **Full** Camera Bubble variant, under **Customize layout**. Persists across canvas-size and orientation changes. Hidden under **Auto** canvas size on the layout that *sets* the canvas ("because Fill and Fit look the same there").

### Camera size + position `[DOC]`
- **Camera size** = **S / M / L**. "Choose **S** to make yourself as small as possible." Explicit note: *"The **Camera size** control is the direct way to shrink your camera. Zoom is a separate feature for punching in on screen content during a moment — it is not how you make your camera box smaller."*
- **Position** = **3×3 grid** (four corners, four edges, centre) for Camera Bubble. **TV Presenter uses a simpler left/right control.**
- Free resize: drag the camera's corner handles on canvas → becomes a **custom layout**, savable to Favorites.
- **Mirror camera** available in the camera controls of Customize layout.
- The `⋯` menu beside Camera or Screen crops that source without leaving Layout.

### The layout timeline — base layout + sections `[DOC]`
This model is essential to clone correctly.

- **Every clip has a BASE LAYOUT.** "It fills the gaps between the layout sections you add to the timeline."
- Click a **bare gap** to select the base layout; the chosen preset gets a **"Base" badge**.
- **Apply to all clips** (Customize layout → Base layout, or right-click a gap): "Tella applies the base layout to other clips with the same compatible recording setup. Explicit layout sections that use a different layout stay in place."
- The Layout timeline shows **layout section cards over the clip's audio waveform**, transcript underneath, time ruler on top.

**Adding a section:**
1. Drag across a time range (or select transcript words) → choose a preset → a layout card is created for that range.
2. Or place the playhead and click **Add layout** → "Tella creates a short section using your last non-base layout." Hold **Cmd/Ctrl** → **Add until end**.

`[API]` `AddClipLayoutRequest`: time-ranged layouts require `startTimeMs` + `durationMs`, **minimum duration 200 ms**.
`[DOC]` "Selected ranges shorter than **0.2 seconds** are skipped."

**Multi-place application** `[DOC]`: `Shift`+drag to add ranges, or `Cmd/Ctrl`+click sections, then pick one preset → applied to every eligible target. "New sections created from eligible selected ranges stay selected as a group, so another layout pick updates the same group. Undo or redo treats the whole change as one action."

**Seams** `[DOC]`: "Where two sections touch, the shared edge becomes a **seam**. Drag the seam to move the boundary between them with both sections staying joined, or hold **Option/Alt** and drag to pull them apart and open a gap."

**Split:** select a section, position playhead inside, click **Split** or press `X`. "the new right half stays selected, so you can immediately apply a different layout to it."
**Delete:** select section → **Delete** / `Delete` / `Backspace`. *"Your video always needs a base layout, so you can't delete the base section."*
**Copy/cut/paste:** `⌘C`/`⌘X`/`⌘V` — "Tella keeps each section's duration and the spacing between selected sections. Layout styling and any media in those sections are copied too, including media framing and volume settings." If the group would overrun the clip, Tella shifts it earlier; if longer than the clip, it warns and refuses.
**Reset:** More actions → **Reset all layouts** (with Undo in the confirmation).

**Right-click menus** `[DOC]`
- On a layout section: **Customize layout**, **Split at playhead**, **Delete layout**; if it contains media, also trim / mute / adjust volume / replace / remove media.
- On a selected range: **Add layout**, **Cut selection**, plus **Create zoom** / **Add blur** / **Add highlight** when compatible.
- On a base-layout gap: **Add layout here** (or **Add layout from selection**), **Apply to all clips**, **Reset layouts**, and **Add until end** when no range is selected.

### Transitions between layouts `[DOC]` + `[API]`
"Whenever you add multiple layouts to a clip, Tella automatically inserts a **smooth transition** between them."

Per-section, under **Customize layout → Animations**:
- **Intro** ∈ **Smooth** | **Hard cut**
- **Outro** ∈ **Smooth** | **Hard cut**
- "The first layout has no editable Intro, and the last layout has no editable Outro."
- `⋯` next to Animations: **Set as default** (for future sections) or **Apply to all** (transitions in this clip).

`[API]` `LayoutTransitionStyle = "spring" (default, "the default smooth motion") | "hardCut" ("an instant cut")`.
`[API]` `TransitionStyle = "smooth" | "hard_cut"` — used for overlays, text, and the video-level `defaultClipTransition`.
`[API]` `ClipTransition = "default" | "smooth" | "hard_cut"` — per-clip override of the video's `defaultClipTransition`; "The first clip in a video has nothing to transition from."

**So there are three transition layers:** clip→clip, layout-section→layout-section, and overlay in/out.

### Custom layouts + Favorites `[DOC]` (`/help/editing/custom-layouts`)
1. Start from a preset → **Customize** panel → tweak style, camera position, screen fit.
2. Click one or both layers on the canvas and **move/resize** them freely.
3. Name it in the **Save as favorite** form → **Save layout**.
4. It appears in the **Favorites** tab of the layout picker.

Favorites management: **drag tiles to reorder**; hover for **Customize**; `⋯` menu for **Rename** (inline), **Duplicate**, **Remove from favorites** ("the underlying saved layout is not permanently deleted"), **Delete** (permanent). Updating: *"the Customize panel shows an **'Or update \<name>?'** shortcut next to the save form."*

`[DOC]` "Custom layouts preserve their design intent across different aspect ratios… one custom layout works across all your screen recordings, regardless of their dimensions." Works with camera-only clips, screen-only clips, and **all** ratios (16:9, 16:10, 4:3, 1:1, 4:5, 9:16).
`[API]` caveat: on a canvas-size change, "clips using a custom layout fall back to a standard one" in the structured API representation, and `ClipLayout.layout` is `null` "when the underlying layout isn't expressible in the public structured shape (e.g. Custom layouts created in the editor)."

Two documented creative recipes `[DOC]`:
- **Camera backdrop layout** — right-click camera layer → **Send to Back**, enlarge it to frame yourself on one side, place the screen in the remaining space.
- **50/50 split screen** — start from the TV-show layout, move camera to ~half the canvas, crop the screen to fit the rest.

### Camera punch-in `[DOC]` (`/help/tips/punch-in-zoom-in-on-your-camera`)
Explicitly **a Layout feature, not the Zoom tool**: "In Tella, this is a **Layout** option rather than the separate Zoom tool, which focuses on screen content."
Layout → drag across the moment → choose the **full-frame camera layout** (under **Camera-only** for a screen+camera recording) → enable **Punch-in** in the inline controls. Transition via Animations Intro/Outro.
`[API]` = `camera-only` + `style: "fullscreen"` + `punchIn: true`.

### AUTO LAYOUTS (AI) `[DOC]` (`/help/editing/use-auto-layouts`) — **currently in beta**
> "Auto layouts analyzes your clip's **transcript and video** and produces a sequence of layouts — camera bubbles, screen-only beats, camera cutaways, side-by-side splits, TV-presenter compositions, and optional image B-roll — tuned to your chosen editing style."

**Editing styles (UI):**
| Style | Verbatim description |
|---|---|
| **Auto** (default) | "picks the most appropriate style based on what you say and show" |
| **Product demo** | "high-energy proof + commentary; mixes screen reveals, camera cutaways, punch-ins, and B-roll for product walkthroughs, page critiques, and feature launches" |
| **Tutorial** | "procedural, step-by-step instruction where the viewer needs to follow exact clicks, typing, and configuration" |
| **Presentation** | "speaker-led talks, pitches, recaps, and lessons; includes a hosted **TV show** variant on landscape canvases that frames the speaker like a presenter" |
| **Intro & outro** | "only bookends the clip with a camera-led intro and outro and leaves the middle untouched" |

`[API]` the underlying enum is finer-grained (canvas-aware):
```
style ∈ product-demo-portrait | product-demo-round | product-demo-square |
        product-demo-wide | presentation-tv-show | presentation-portrait |
        tutorial-round | tutorial-square | intro | outro | intro-and-outro
instructions: free-form guidance, max 2000 chars
   e.g. "keep the camera visible the whole time" / "punch in whenever a menu is opened"
```
"Replaces the clip's existing layouts with the generated ones."

**Streaming UX** `[DOC]`: "Layouts start streaming in and are applied to your clip as they generate." Thumbs up / thumbs down feedback rating on the result.

**Image B-roll** `[DOC]`:
- **OFF by default.** Enable via the options menu next to **Generate** → **B-roll** → **Generate B-roll**. Preference remembered.
- Only for **product demo** and **presentation** styles.
- Inserts **AI-generated still images (never video)**, sized to canvas, "over abstract concepts, benefits, customer situations, examples, and metaphors — places where there's nothing specific on screen to inspect."
- "Placeholders show the prompt while the image is generating."
- "B-roll is skipped during clicks, typing, cursor work, code edits, and dense slide reading."
- "The **Intro & outro** style doesn't add B-roll by default."

**Supported canvases** `[DOC]`:
- **Landscape (16:9)** — two-track, screen-only, camera-only
- **Portrait (9:16)** — two-track, screen-only, camera-only
- **Square (1:1) and round** — two-track and camera-only

**Limits** `[DOC]`: **max clip length 20 minutes**; **max 10 generations per person per minute per workspace** ("If you see **Couldn't load Auto Layouts** after repeated attempts, wait a minute"); "Make all crop changes **before** running auto layouts… After cropping, you can't update the generated layouts"; "generate layouts **per clip**; layouts won't generate across an entire video in one pass."

**Pacing philosophy, verbatim:** *"overrides are used as exceptions to the base layout, so most of the clip stays on the base composition with timed accents around important moments."* — replicate this: base layout dominant, sections as accents.

### Layouts on imported clips `[DOC]`
"Uploaded videos have fewer recording-layout options because Tella receives **one combined video track**. You can still add a second visual with a Media layout, but arrangements that independently position your recorded camera and screen require recording both tracks in Tella."

---

## 2.5 ANIMATION STYLE (global easing)

`[DOC]` (`/help/editing/animation-style`). Layout → **Layout settings** (sliders icon in the panel header) → **Animation**.

| Style | Verbatim |
|---|---|
| **Gentle** | "Transitions happen more slowly. For example, zooms will ease in and out at a relaxed pace. Perfect for educational content or walkthroughs where clarity is more important than speed." |
| **Moderate** *(default)* | "Offers a middle ground, keeping the video engaging without feeling rushed or too slow." |
| **Snappy** | "Transitions are fast and punchy. Ideal for short demos, social content, or any video where you want to keep the momentum high." |

**One global setting drives both zoom and layout motion.** There is no per-effect easing curve. Underlying motion model is a **spring** (`LayoutTransitionStyle: "spring"`), so a clone should implement three spring configurations (stiffness/damping), not three bezier curves. `[INFERRED]` — the exact spring constants are not published.

## 2.5b Social safe zones `[DOC]`
Layout → **Layout settings** → **Social safe zones**. **Only on 9:16 portrait canvases.**
Platform overlays: **Instagram Reels · TikTok · YouTube Shorts · LinkedIn.**
"A high-fidelity overlay appears on the canvas showing where the platform's UI will cover your video. The overlay fades while you interact with the canvas." Preview only — "They don't get exported with your video."

---

## 2.6 CUTTING, TRIMMING, SPLITTING, AI CUT TOOLS

`[DOC]` (`/help/editing/trim-and-split-clips`, `/help/editing/edit-a-video`). Tool = **Cut** (`C`).

### Cut timeline model `[DOC]`
- Starts in a **compact view with removed ranges collapsed**.
- **More actions → Show cuts** → "see the full source, with removed waveform and transcript content **dimmed**." Toggle back with **Hide cuts**.
- "Outside the Cut tool, the timeline shows only the content that remains."
- With cuts hidden, **click a cut marker to zoom into it**; at closer zoom, click the pin labelled **"Click to undo…"** to restore that individual cut/split.
- Multiple audio sources → "their waveforms are **overlaid** on the timeline." Mic audio renders in the **primary color**, other sources (screen audio) in **muted gray**.

### Trim start/end `[DOC]`
Drag the edge handle inward. "While you drag, the video previews the moving trim edge while the red playhead stays parked at your original position."
Precision: click a handle then `←`/`→` = 1 timeline pixel; `Shift + ←/→` = 10 pixels.

### Removing ranges `[DOC]`
Drag across a range in the Cut timeline **or the Script panel** → **Delete** / `Backspace` / `Delete`.
Multi-range: `Shift`+drag adds ranges → one **Delete** removes them all "in one undoable action." Touching/overlapping ranges merge automatically. Drag inside a range to move it; drag an edge to resize.
`Shift + click` **extends** the current range (vs `Shift + drag` which adds a new one).

### Split `[DOC]`
**Split** button or `X` adds a boundary at the playhead **inside the clip** (≠ splitting a clip into two clips, §1.5).

### Cut-timeline right-click menu `[DOC]` — five actions
- **Cut selection**
- **Create zoom from selection** (eligible screen recordings / uploaded videos; each range must be ≥1s)
- **Add layout from selection**
- **Copy to new clip** — "add the selected content to this video as a separate clip"
- **Copy to new video** — "create a separate video from the selected content"

Note `[DOC]`: "**Copy to new clip** and **Copy to new video** use the **primary** selected range… **Cut selection**, **Create zoom from selection**, and **Add layout from selection** can use **every** selected range."

### Reset `[DOC]`
More actions → **Reset all cuts** — "restore all content removed with the Cut tool." Undo available in the confirmation toast.

### THE AI CUT TOOLS `[DOC]` + `[MKT]`

Marketing copy verbatim `[MKT]` (tella.com/editor):
- Mistakes: *"Find and cut mistakes in your clip"* → *"Remove mistakes"*
- Silences: *"1 silence found. Remove to save 0.8 sec."* → *"Remove 1 silences"*
- Filler words: *"2 filler words found. Remove to save 0.5 seconds."* → *"Remove 2 filler words"*
- Section headline: *"Remove filler words — You can um and ah all you like, no one will ever know. Cut every filler word with just a click."*

**Four tools in the Cut panel** `[DOC]`:
1. **Mistakes** — click **Find mistakes** → Tella identifies "places where you repeat yourself or start over" (repeated phrases, false starts, retakes) → click **Review** to inspect each suggestion in the transcript → **Remove** all, or accept individually. "Find Mistakes supports **multi-hour recordings**. Longer recordings are analyzed in sections, so suggestions may appear progressively." Error state: "the Cut panel displays the error instead of reporting that no mistakes were found."
2. **Buffers** — **Remove buffers** → "remove the silent part at the start and end."
3. **Silences** — three modes (below).
4. **Filler words** — "remove detected filler words in one action."

### Silence removal — exact thresholds `[API]` ⭐
```
RemoveSilencesRequest.mode:
  "natural" (default) — cuts pauses longer than 800 ms
  "fast"              — cuts pauses longer than 500 ms
  "faster"            — cuts pauses longer than 300 ms
```
`[DOC]` UI descriptions: **Natural** "Removes larger silences, preserving a more conversational flow" · **Fast** "Removes smaller silences for a more concise video" · **Faster** "Removes very short silences, creating the most condensed version."

After selecting a mode Tella displays **the number of silences detected** and **the total time saved**. After running Natural or Fast, "the mode selector stays available. You can choose a stricter mode to analyze the remaining pauses and remove any additional silences **without resetting your edits**."

**Multi-track silence detection — clone this exactly** `[DOC]`:
- "Tella analyzes **all non-muted audio tracks together**. A section is only marked as silent when **every audible track is silent at the same time**."
- "Layers you've muted (volume set to zero) are **automatically excluded** from this analysis."
- "Tella treats inaudible digital noise as silence, so a screen audio track that sounds silent will not prevent pauses in your microphone audio from being detected."
- **Speech-aware detection on voice tracks:** "Tella combines waveform loudness with **speech detection**." Two named benefits: **Noisy microphones** ("Constant low-level background noise — fans, HVAC, or mic hiss — no longer prevents quiet pauses from being detected") and **Quiet speech** ("Soft consonants and other low-volume speech are preserved instead of being cut"). "Loud non-speech content like music, applause, or sound effects is always kept as audio."

Fine-tuning after the fact: "Click and drag the **handles** of the split created by Tella to adjust where the silence removal begins and ends."

`[API]` helper endpoint: `GET .../silences` returns `SilenceRange[] { startTimeMs, durationMs }` "in ms on the clip's playback timeline (cuts applied) — pass ranges directly to the cut endpoint. Silences already removed by cuts are not reported."

### Cut data model `[API]`
```
CutRange { fromMs, toMs }  // on the clip's PLAYBACK timeline
"All ranges in one request are resolved against the playback timeline as it is
 when the request starts."
"Overlapping or adjacent ranges are merged into the clip's existing cuts."
```
Also: `POST .../cut-by-transcript` — **cut clip ranges by transcript word indices**. And `Clip.cuts[]` can be replaced wholesale via PATCH, with the constraint "Total cut duration must be less than `maxDurationSeconds`."

---

## 2.7 TRANSCRIPT-BASED EDITING

`[MKT]` headline: **"Edit with text — Time's up for the timeline. The transcript era is here. Edit your video just like a document."**

### The Script panel `[DOC]` (`/help/editing/edit-the-transcript-of-a-tella-video`)
- Lives on the **RIGHT** side of the editor. Toggle with the **Script** button or **Shift + S**.
- **Shows the transcripts for ALL clips at once**, each in its own labelled section; click a clip header to jump; the active clip's header is highlighted.
- Click any word → seek to that moment.
- Disabled state: "If the active clip has no audio, the **Script** button stays visible but is disabled and shows **This clip has no audio**."
- Alternative route: Cut → scroll to bottom → **Transcript → Edit**.

### Selection `[DOC]`
Click-drag across words = range. **Double-click** = one word. **Triple-click** = the whole sentence. (Exception: "If any clip in your video has a **Thai** transcript, triple-click selects only one word because sentence boundaries aren't detected for Thai yet.")

### Search `[DOC]`
- **Cmd+F / Ctrl+F**, or the magnifying-glass icon at the bottom of the Script panel.
- Live highlight as you type. "Search only includes words that **remain** in your video, so text you have cut is not returned."
- `↑`/`↓` chevrons step between matches; the video seeks to each. Match count shown as e.g. **3 / 12**. No matches → **the search field turns red**.
- Cross-clip: "When you navigate to a match in a different clip, Tella automatically activates that clip and seeks to it."
- **AI search** — a **sparkles (✨) button** on the right of the search bar. "Instead of matching exact words, AI search understands natural-language queries." Documented examples: *"Where do I talk about pricing?"*, *"Find where I mention the onboarding flow"*, *"What part explains how to get started?"* Placeholder text changes; sparkles shows a spinner while processing; "exact keyword matches are highlighted right away, and AI results are added when the search completes." Mode is remembered.

### Editing actions `[DOC]`
- **Delete words/phrases** — select → `Backspace`/`Delete` → "the corresponding section will be cut from the video timeline."
- **Keep Only This** — "All other parts of the transcript (and video) will be removed, leaving only the selected section."
- **Copy to new clip** — new clip from the selection, added to the timeline.
- **Copy to new video** — "A new video is created with the selected section, and it opens in a new tab."
- **Hide Deleted** toggle — removes deleted text from the transcript view.
- **Reset all cuts** at the bottom.

### ⚠️ Critical constraint `[DOC]`
> "**Important**: You cannot change the actual words in the transcript editor; you can only remove them."

To fix wording you go to **Subs → Edit tab**, which shows "an editable version of all the text subtitles in your video, along with timestamps." Right-click any word there for **Delete** ("hides the word from the subtitles without cutting it from the video") or **Restore**.

`[API]` corroborates: `POST .../transcript/words` — *"Word edits change the transcript, captions and subtitles only — they never change the audio or the clip's timing. Use cut-by-transcript to remove spoken words from the video."* Batch limits: **max 100 word edits per request**, "at most one per word index", applied **atomically**. "a word that is currently cut out of the clip cannot be edited."

### Script panel vs Subtitles — deliberate divergence `[DOC]` ⭐
> "**The Script panel is an editing tool.** It reflects what was actually spoken, **including filler words** like 'um', 'ah', and 'mm', along with false starts."
> "**Subtitles are what your viewers see.** To keep on-screen captions clean and readable, Tella **automatically filters out filler words and disfluencies**. They won't appear in your burned-in or downloaded subtitles even if they're still spoken in the video."
> "the Script panel is **editorial** (built for you, the editor), while subtitles are **presentational** (built for your audience)."

**This is a two-representation architecture and must be cloned as such.**

### Transcription mechanics `[DOC]`
- **106 languages supported** `[MKT]` (pricing table row: "Transcription — 106 languages", on **every plan**). Historic: 20 languages as of Mar 2024; Thai added Aug 2025.
- Transcribed **per clip**, automatically, after upload+processing ("usually within a minute or two").
- Uploaded files use the file's audio track.
- **"For clips recorded in Tella, audio playing inside a screen recording is not transcribed separately — transcription uses the microphone audio captured with the clip."**
- Failure state per clip: **"Error: Transcription failed"** (common cause: clip too short).
- **Retranscribe:** Script panel → language button bottom-left → choose language → **Update** (button shows **Updating…**). Handles "Mixed" status when clips differ.
- **NO TRANSLATION.** Verbatim: *"**Retranscribing does not translate your video.**… Tella does not translate transcripts or subtitles into other languages."* → **Tella has NO translation / dubbing feature.**

### Transcript dictionary `[DOC]`
Book/dictionary icon in the transcript toolbar (Cut panel and Subtitles panel), or Settings → Language → **Transcription dictionary**.
Add names, brands, jargon → "all future videos will automatically reference these entries." Existing videos need **Update transcript**.
**Supported languages: English, Spanish, Portuguese, French, German, Italian.** Unsupported language → a **Switch language** menu appears in the dictionary modal; picking a supported one updates the default and retranscribes automatically.
Guidance: "Add each term using the exact spelling and capitalization you want… **Do not add ordinary everyday words** — the model already knows those, and padding the dictionary makes it less accurate, not more."

### Find & Replace (subtitles) `[DOC]`
Subs tab → click the occurrence → **Find and Replace** icon (bottom-left of the subs sidebar) → type in **Replace with** → shows the instance count → arrow buttons to preview each → **Replace** updates all at once.

---

## 2.8 SUBTITLES / CAPTIONS

Tool = **Subs** (`S`). Toggle beside **Subtitles** enables them. Tabs: **Style** and **Edit**.

### The five caption styles `[API]` (`CaptionStyle`, discriminated by `name`) ⭐
| Style | Required fields |
|---|---|
| **`classic`** | `textColor`, `outlineColor` |
| **`backdrop`** | `backgroundColor`, `textColor`, **`wordLevelHighlights` (bool)** |
| **`cannes`** | `textColor`, `shadowColor` |
| **`highlight`** | `primaryTextColor`, `secondaryTextColor`, `highlightColor` |
| **`mono`** | `textColor`, `highlightColor` |

All colors: `^#(?:[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$` — `#RRGGBB` or `#RRGGBBAA`; responses return uppercase `#RRGGBBAA`.
`[API]` "Every style-specific field is required and fields from other styles are rejected."

`[DOC]` "Choose a preset to apply it immediately. Open the **settings icon** on the selected preset to customize it."

### Size, position, grouping `[API]` + `[DOC]`
```
captionSize ∈ "small" | "medium" | "large"
captionPosition { x: 0–1, y: 0–1 }   // normalized; null = automatic placement
captionGrouping ∈ "chunked" | "singleWord"
captionsDefaultEnabled: bool   // show subtitles to viewers by default
subtitlesEnabled: bool         // allow viewers to enable subtitles
```
`[DOC]` UI for position: "drag the horizontal guide in the preview to move subtitles vertically. For an exact position, enter a **percentage from 0% at the top to 100% at the bottom**."

### Word-level treatments `[DOC]` — two DIFFERENT features, explicitly distinguished
- **Word-by-word highlighting** — **Backdrop style only.** "the full subtitle line remains visible while Tella emphasizes the current word." (`wordLevelHighlights`)
- **Single-word captions** — **available for every subtitle style.** "It shows only the word currently being spoken instead of a multi-word line." Turn on via the settings icon on the selected style. (`captionGrouping: "singleWord"`) — "Use them when you want fast, social-style captions."

> `[DOC]` "**Single-word captions** and **Word-by-word highlighting** are different."

### Scope `[DOC]`
"Subtitle styles apply when viewers watch your shared video **and** when you export with burned-in subtitles." Editor preview updates immediately.

### Subtitle export `[DOC]`
Share → Download → **Type**:
- **Subtitles only (.srt)** — "the most widely supported subtitle format. Use this for YouTube, LinkedIn, most video editors, and social platforms."
- **Subtitles only (.vtt)** — "designed for the web and HTML5 video."
"The text content is identical between the two; only the formatting differs."
Alongside a video: **Subtitles** option = **Burned in** / **SRT file** (downloaded together) / **None**.
`[API]` `ExportVideoRequest.subtitles: bool` — "Burn subtitles into the video."

---

## 2.9 AUDIO

Tool = **Audio**.

### Volume model `[API]` — three-tier ⭐
```
VIDEO LEVEL:
  microphoneVolume  0–2   (1 = recorded level, 0 mutes, 2 doubles)
  systemAudioVolume 0–2   ("everything that is not microphone audio")
CLIP LEVEL (override):
  microphoneVolume  0–2 | null (= follow the video) | absent (= no such audio)
  systemAudioVolume 0–2 | null | absent
```
"Clips that set their own `microphoneVolume` keep it." Pass `null` to clear the override. A 400 is returned if the clip has no such audio to control.

### UI `[DOC]` (`/help/editing/adjust-audio-levels`)
- **Master volume** (default view) — controls mic + system audio together, for the whole video.
- **Advanced audio settings** — individual sliders for **System audio**, **Microphone**, and **Media volume** (B-roll video audio in the current layout).
- **Adjust this clip only** — per-clip mic/system/media levels; reset returns the clip to master volume.
- **Mute an entire clip** — right-click the clip or its `⋯` → **Mute audio** / **Unmute audio**. "The mute option only appears when the clip contains audio."
- **B-roll volume shortcut** — right-click a layout section containing video media → **Adjust volume** (or **Adjust screen volume** / **Adjust camera volume** when both slots have media) → opens the Audio panel focused on that slider. **Mute audio** / **Unmute audio** in the same menu.
- Nice detail `[DOC]`: "When a B-roll section uses a camera-only layout, Tella hides the source video but keeps your camera audio playing. Your voiceover continues uninterrupted while the B-roll fills the screen."

### STUDIO VOICE (AI audio enhancement) `[DOC]` + `[MKT]`
`[MKT]`: **"Audio enhancement — Studio-quality sound in one click. Remove background noise, normalize levels and more."**
`[DOC]`: "Studio Voice uses AI to enhance your audio. It **removes background noise**, **boosts its volume**, and gives it a **studio-quality finish**."

- **Requires a microphone recording.** Works on screen+camera, camera-only, screen-only *with mic*. "Studio Voice can't be used on screen-only videos where you didn't also record your microphone." Also works on uploaded files, but "optimized for enhancing speech and not other types of audio, e.g., music or sound effects."
- Toggle in the **Audio** panel. **Video-wide switch.**
- Generation: "Depending on the duration of your video, generating the enhanced audio can take a few minutes. **While it's generating you won't be able to play or edit your video**, but you can record or edit other videos while it generates in the background." Once generated, toggling on/off is instant.
- **Per-clip opt-out:** "**Disable for this clip only**" checkbox — "handy for clips that already sound the way you want — for example, ones with music, sound effects, or audio you'd rather leave untouched."
- Adding new clips to a Studio-Voice-enabled video requires waiting for regeneration before you can edit/share/export.
- Applied in shares and normal exports. Applied to mic audio in **Raw recordings with cuts (.zip)**; **not** applied in plain **Raw recordings (.zip)**.
`[API]`: "Enabling it also starts generating the enhanced audio tracks in the background; playback and exports use them once ready and **fall back to the raw audio until then**."

### BACKGROUND MUSIC `[DOC]`
- **One track per video**, applied across every clip. **Not per-clip.**
- Audio tab shows suggested tracks (play button to preview, **Add** to apply). **Browse all** → **Music library** panel.
- **Tella music preset categories: Calm · Energetic · Focused · Playful.** Plus a search box.
- Upload your own: **Upload** beside **Background music** (applies immediately), or upload into the **Personal** / **Workspace** sections of the Music library for reuse.
- **Change music** swaps the track; a remove option clears it.
- **Automatic shaping, verbatim:** "**It fades in at the start and fades out at the end** of your video… This is expected behavior for background music — it's not a glitch with your file." And "**It's mixed under your existing audio** at the music volume you set."
- **Length handling:** longer than the video → faded out at the end. Shorter → **looped**.
- `[API]` `BackgroundMusic { url (https), durationMs, volume 0–1, name }`. Endpoints `PUT`/`DELETE /v1/videos/{id}/background-music`.

### ⚠️ NO VOICEOVER TRACK `[DOC]` — repeated in two places
> "Tella doesn't support importing a standalone voiceover or narration track, or recording a voiceover over an existing clip. To narrate a recording, record your mic at the same time as your screen, or re-record the clip."

**This is a real Tella gap and a clear differentiation opportunity for the clone.**

### SOUND EFFECTS `[DOC]` (`/help/editing/sound-effects`)
Lives under **Overlay → Sound Effects** (not Audio).
- Plus button opens the **Media Library** filtered to audio.
- **Built-in catalog categories: Interface · Transitions · Reactions · Atmosphere · Everyday.** (`[API]` example preset id: `"cha-ching"`.)
- Sources: **Default** catalog · **Personal** library · **Workspace** library · **Upload** · **generate one with AI**.
- Formats accepted `[API]`: "send the audio file as-is — MP3, WAV, M4A, … — no need to wrap it in an MP4."
- Placement: at the playhead, **unless a time range is selected** — "A selected time range wins over the playhead… selecting several ranges adds one to each." "A sound shorter than the range does **not** stretch to fill it: the card ends when the sound ends. A longer sound is trimmed to the range."
- Drag-and-drop audio files onto the playbar or any timeline (Cut/Zoom/Overlay/Layout) → uploaded, saved to Personal, added at the drop point.
- Paste (`⌘V`) with the library open uploads a copied audio file.
- **Waveform shown on the timeline card.**
- **Volume: slider from 0 (silent) to 200%, default 100%.** `[API]` `volume: 0 = muted, 1 = original`, no documented upper bound in the schema (the UI caps at 200%).
- "Sound effects are mixed **on top of** your microphone audio — adding one never removes your voiceover."
- `⋯` menu: **Duplicate** ("keeps the same audio, source range, timing, and volume… starts at the same point as the original") and remove.
- Sound effects **cannot be reordered** by track: "sound effects are mixed together regardless of which track their card sits on."

### Ducking
**NOT DOCUMENTED PUBLICLY — no automatic ducking feature exists.** `[INFERRED]` Background music has fixed fades and a static volume; there is no sidechain/auto-duck against speech. A clone could add this as an improvement.

---

## 2.10 OVERLAYS — media, text, sound, blur, highlight (one multi-track timeline)

`[DOC]` (`/help/editing/overlays`). Tool = **Overlay**.

> "An **overlay** is anything you layer on top of your recording **without replacing** what's already on screen… This is different from **media (B-roll)**, which swaps out a whole slot of your layout."

**Tella's own table** `[DOC]`:
| Overlay | Use it for |
|---|---|
| **Media** | "A logo, screenshot, reaction GIF, or picture-in-picture clip" |
| **Text** | "Titles, labels, captions, and callouts typed on the canvas" |
| **Sound Effects** | "A whoosh, click, sting, or applause mixed under your voiceover" |
| **Blur** | "Hiding sensitive information on screen" |
| **Highlight** | "Drawing attention by masking everything else" |

**Universal placement rule** `[DOC]`, restated on every overlay page:
> "A selected time range wins over the playhead… selecting several ranges adds one overlay to each. Clear the selection first if you want the playhead to decide. Text, blurs, highlights, and images **fill the whole range**. A **video or sound** shorter than the range does not stretch to fill it — the card ends when the clip runs out."

### The multi-track timeline `[DOC]` (`/help/editing/multi-track-timeline`) ⭐
> "Effects are free to overlap in time, so Tella lays them out on **tracks**. **You never assign anything to a track yourself**: cards that overlap are pushed onto separate tracks so nothing is hidden, and cards that don't overlap share a track to keep the timeline compact."

- **Move/trim:** drag card body to move, drag start/end to retime. `Option/Alt` disables snapping. Edges snap to nearby card edges, the playhead, and word boundaries; **an alignment guide shows the edge Tella used**.
- **Multi-select:** `Cmd/Ctrl` + click / drag. "Tella snaps and constrains the selection as one group." `Escape` clears.
- **Split:** select cards → position playhead → **Split** / `X` / right-click **Split at playhead**. "Every selected card the playhead sits inside becomes two independently editable cards. Selected cards the playhead is outside are left untouched." Video and audio on the right half "continue from the correct point in the source instead of restarting."
- **Copy/paste groups:** `⌘C`/`⌘V` — "Pasted cards keep their durations, relative spacing, layer order, and appearance." Group is shifted earlier if it would overrun.
- **Z-order via tracks:** "The vertical track order matches how visual overlays stack on the canvas: **higher tracks appear in front of lower tracks**." Drag a card up/down; or select one visual overlay and press `Arrow Up` / `Arrow Down` to move it one track. Right-click on canvas → **Send to front** / **Send to back**.
- **Exception, verbatim:** "Blurs, highlights, and sound effects are **not** reordered this way… Blurs and highlights always apply to the recording beneath them, and sound effects are mixed together regardless of which track their card sits on."

### TEXT OVERLAYS `[DOC]` + `[API]`
Add: Overlay → **Text** → plus button → **type directly on the canvas**. Double-click to edit later.

**Canvas manipulation:** drag to move; drag corners to resize the box; **drag the rotation handle above the text box to rotate**. "Unselected text boxes have no visible border."

**Style controls** `[DOC]`: **color**, **font**, **size**, horizontal **alignment** (left / center / right). "Fonts that support it also include **weight** and **width** controls."

**Font catalog — exactly 20 families** `[API]` (`TextOverlayFontFamily`), *"the same list the editor's font picker offers"*:
```
Inter (default) · Roboto Mono · Archivo · Barlow · Caveat · DM Sans ·
Figtree · Lora · Merriweather · Montserrat · Nunito Sans · Open Sans ·
Oswald · Playfair Display · Poppins · Raleway · Roboto · Roboto Flex ·
Source Sans 3 · Space Grotesk
```
"Anything outside the catalog is rejected rather than silently falling back." (Legacy overlays may report other bundled families such as `Graphik`.)

**Variable-font axes** `[API]`:
```
fontWeight: 100 (thin) – 900 (black); DEFAULT 500. Schema range 1–1000; values
            outside the chosen font's own axis range are clamped when rendered.
fontWidth:  percentage — 100 = normal, 50 = ultra-condensed, 150 = extra-expanded;
            DEFAULT 100.
fontSize:   in ARTBOARD PIXELS (absolute, so text keeps its size relative to
            the frame). DEFAULT = 7.5% of the video's shorter side
            ("which is the editor's default and readable at any canvas size").
color:      default WHITE.
textAlign ∈ left | center | right; DEFAULT center.
```

**Background box** `[DOC]` + `[API]`:
- **Background** color picker (solid only — `[API]` "Text overlays take a solid background; the other ClipBackground variants are not supported behind text." Transparent = `#00000000`).
- **Shape**: UI = **Square / Round / Squircle** → `[API]` `TextOverlayBackgroundShape ∈ none | regular | squircle` (default `none`).
- **Box shadow**: **None / Subtle / Deep**.
- "Click the **×** beside the background color to remove the box. The Shape and Box shadow controls only appear when the text has a visible background."

**Default geometry** `[API]`: "When `point`/`dimensions` are omitted, a centered box **60% of the artboard wide and 25% tall** is used."
Positioning model `[API]`: `point { xPct, yPct }` = **top-left corner as a percentage of the canvas (0–100)** — "Relative so the anchor survives video aspect ratio changes." `dimensions { width, height }` in **artboard pixels** — "Absolute (not a percentage) so the overlay shape never distorts when the artboard dimensions change."

**Custom fonts** `[DOC]`:
- Font picker → **Upload** beside **Personal** or your workspace name → **.ttf or .otf, 20 MB or smaller**.
- **Per video: up to 16 uploaded fonts, combined ≤ 50 MB.**
- "Weight and width controls are available for supported fonts in Tella's **default library, not uploaded fonts**."
- Workspace Owners and Members can upload/delete workspace fonts; Viewers can use them but only manage their own Personal library.

**Transition** `[API]` + `[DOC]`: `smooth` fades in/out; `hard_cut` pops. **New text overlays start on `hard_cut`.**
`⋯` menu: **Duplicate** (same text/style/position/size/timing/transition, placed over the original) and **Delete**. Canvas right-click: **Send to front** / **Send to back**.

**Text as a graphic** `[DOC]`: for designed title cards, add an image overlay instead (or **generate media with AI**). "Image overlays are not editable as text."

### MEDIA OVERLAYS (image/video on top) `[DOC]` + `[API]`
- Overlay → **Media** → plus → Media Library (**upload** / **Personal** / **Workspace** / **generate with AI**).
- `[API]` upload bytes via `POST /v1/sources` (`kind: image | video`) then pass `sourceId`; "the overlay type follows the source's kind."
- **Position / rotate / size:** drag to move, corner-drag to resize, rotation handle to rotate. "The overlay keeps its position and size relative to your video frame, so it stays put across aspect ratios."
- Image overlays get contextual sidebar controls: **Ratio** (crop to original shape or a preset aspect ratio) and **Size** (width as a **percentage of the canvas**).
- **Durations:** "A video added from the Media Library uses its **full duration** unless a selected time range is shorter. A video dropped onto the timeline uses its full duration regardless of any selected range… **New image overlays start at five seconds.**"
  ⚠️ **Changed 4 Sep 2026** `[DOC changelog]`: *"Video overlays at full length (was capped at 5 seconds)."* So: **video** overlays now default to full source length; **image** overlays still default to 5 s.
- **Transparency supported:** "Transparent video overlays keep their transparent areas. This includes **WebM files encoded with VP8 or VP9** and **ProRes files with an alpha channel**."
- **Video overlays show their audio waveform** on the timeline card. "Its trimmed range is capped to the length of the source clip, so a short video won't loop."
- **Mute audio / Unmute audio** in the `⋯` menu (video overlays only).
- **Transition:** default **hard cut**; **Smooth** fades in/out. "Fades only apply to visual overlays. Audio clips are added as sound effects, which mix in without a fade."
- **Duplicate** keeps "media, position, size, timing, transition, and source trim."
- **Drag-and-drop from the desktop:** drop image/video/audio onto the playbar or the Cut/Zoom/Overlay/Layout timeline. Images+videos become media overlays, audio becomes sound effects; all saved to Personal. "Drop a file on another clip's section of the playbar to add it to that clip."
- **Paste** (`⌘V`) with the library open uploads a copied image and drops it in as an overlay in one step.

### BLUR & HIGHLIGHT `[DOC]` + `[API]` (`ClipMask`)
`[MKT]`: **"Blur sensitive info — Blur out passwords, emails, or anything sensitive with a click."**

```
ClipMask { id, type ∈ "blur" | "highlight", startTimeMs, durationMs,
           point { xPct 0–100, yPct 0–100 },        // top-left of the rect
           dimensions { widthPct 0–100, heightPct 0–100 } }
```
`[API]` "Always targets the **subject screen layer**." Anchoring: "Internally the mask stays anchored to the footage, so it doesn't drift when cuts change later."

- **Blur** — "hide sensitive information." **Highlight** — "Instead of hiding information, it masks everything except the area you want to show, so attention is pulled to the fully visible part."
- Add via Overlay → **Blur**/**Highlight** → plus button. Position/resize on canvas; retime on the timeline.
- **Multiple, overlapping masks supported** — auto-placed on separate tracks. "In the sidebar, each blur shows a **small visual preview** so you can quickly see what is being blurred and when it starts and ends."
- **Transition:** default **Hard cut**; **Smooth** fades in/out. ⚠️ "**You cannot split a blur or highlight while its transition is set to Smooth.** Change it to **Hard cut** first."
- **Split** (`X`) — "the new right half inherits the same type, position, and size."
- **Convert** blur ⇄ highlight from the three-dots menu, without recreating.
- **Duplicate** copies "type, position, size, timing, and transition."
- Interaction with zoom `[DOC]`: "When you add a blur or highlight **during a zoom**, Tella places it in the **center of the visible zoomed area**. You can then drag and resize it across the **full screen recording, including areas that extend beyond the canvas**."
- Interaction with crop `[DOC]`: crop still containing the area → mask stays anchored; crop cutting through it → "Tella adjusts it to fit inside the crop" (and resetting the crop keeps the adjusted position); crop removing the area entirely → "Tella removes that blur or highlight."
- Masks respect the **Style → Shape** setting (Square/Rounded/Circle).

### Arrows / shapes / freehand annotation
**NOT SUPPORTED — no arrow, rectangle, ellipse, line, or freehand-draw tool exists.** `[INFERRED from a complete absence across 208 help docs and 219 API schemas.]` The only annotation primitives are: **text overlays**, **image/video overlays**, **blur masks**, **highlight masks**. To draw an arrow in Tella you must import it as an image overlay. **This is a genuine product gap — worth building in the clone.**

---

## 2.11 MEDIA / B-ROLL (layout-slot media, distinct from overlays)

`[DOC]` (`/help/editing/use-media`)
> "Media lets you **replace your screen recording** with an image or video clip for part of your Tella video — what video editors call **B-roll**."

### The two-slot model ⭐
> "Every layout section has **two slots** — **Screen** (the main panel) and **Camera** (the bubble) — and each slot has its own source."

`[API]` `ClipMediaItem.slot ∈ "screen" | "camera"`. "A `camera` slot requires a layout that renders the camera (e.g. camera-bubble, side-by-side, tv-presenter)."

Each slot's **Source** is independently one of: **Recording** · **Media** · **None**. "You can set one slot to **None** to hide that part of the layout, but **at least one slot has to be active**."

Patterns `[DOC]`:
- **Screen → Media** — "media fills the main panel (classic B-roll). Your camera recording, if present, stays in the bubble alongside it."
- **Camera → Media** — "media takes over the bubble while your recording in the main panel keeps playing. Use this for inset visuals like a reaction GIF, a logo, or an illustration over your demo."
- On a **camera-only clip**: Screen→Media gives a full-frame visual with you in a bubble; Camera→Media keeps you full-frame with media beside you.
- On a **screen-only / uploaded clip**: Screen→Media replaces the screen; Camera→Media adds an inset media bubble.

### Adding media
Layout → drag a range (or select cards) → **Presets → Media family** → pick full-frame or two-slot arrangement → choose/upload/generate. "Tella creates sections for selected ranges, updates selected cards in place, and attaches the media in one action."
Or: select a card → **Customize layout** → Screen/Camera section → **Source → Media**.
Or: click directly on the empty B-roll area on the canvas to open the Media Library. "If the section already has an AI prompt saved, the placeholder shows the prompt — click it to jump back to the generator and edit it."

### Adjust media modal `[DOC]`
Right-click a media layout card → **Trim media** (or **Adjust volume**). The modal has a live preview + a timeline of the full source clip.
- **Trim inpoint/outpoint** by dragging start/end handles; the red playhead scrubs. **`Space` plays just the trimmed range.**
- Precision: double-click the duration below the track to **type a duration**; nudge a selected handle **10 ms** with arrow keys, **100 ms** with `Shift + arrow`.
- **Crop** icon in the modal footer — "narrow crops are letterboxed to match your video's aspect ratio."
- **Volume** icon in the footer — same control as **Media volume (this layout)**.
- **Apply** to save.

Constraint `[DOC]`: "A video B-roll section can't be resized longer than its media has left to play — on the timeline, the section's edges (and the seam between two sections) **stop where the media … runs out, instead of looping**. Images don't have this limit."
Split behaviour `[DOC]`: "B-roll playback continues seamlessly across a layout split. If you split a section that uses media, the second half **picks up where the first half left off** in the source clip instead of restarting."

### Swapping media `[DOC]`
**Customize layout → click the media row**, or right-click → **Replace media**.
- Replacement **shorter** → "the section shortens to match the new clip's length."
- Replacement **longer** → "the section keeps its current length."

### The Media Library `[DOC]`
- **Search** across Personal + Workspace.
- **Upload** — drop files, use the upload button, or **paste** (`⌘V`). "Each upload is added to your **Personal** library by default."
- **Move between Personal and Workspace** by dragging tiles.
- **Reorder** tiles by dragging.
- Tile `⋯` menu: **Rename, download, or delete**.
- Accepted `[DOC]`: images **PNG, JPEG, WebP, GIF**; videos **MP4, MOV, WebM, etc.**

### Generate media with AI `[DOC]`
**Generate** section at the top of the Media Library.
1. Type a prompt (examples given: *"a soft pastel gradient with abstract shapes"*, *"a person typing on a laptop, warm lighting"*).
2. Optional **reference image** — photo icon at the bottom-left of the prompt box. **PNG, JPEG, or WebP up to 10 MB.** Thumbnail shown in the composer with an **×** to remove. The `⋯` menu next to the photo icon offers **Current image as reference** "and iterate on whatever's already in the slot."
3. **Generate** → placeholder tile while processing → real tile when done. Saved to Personal library.

**Images only — no AI video generation.** `[DOC]` Auto Layouts note: "B-roll appears as a generated still image (never video)."

### Audio during media sections `[DOC]`
"Your **microphone audio keeps playing** during a media section — swapping in media doesn't remove your voiceover… changing a visual source to **None** does not mute its recording audio." Media's own audio is "**mixed in on top of** your voice"; balance with **Media volume (this layout)**.
Tip `[DOC]`: "If your voiceover sounds quiet during a media section, it's usually the media's own audio competing with it — turn down **Media volume (this layout)** rather than re-recording."

### Best practice `[DOC]`
"**Keep B-roll short.** Cutting to media for **2–5 seconds** at a time keeps the pace lively."

---

## 2.12 CROPPING & CAMERA FRAMING

Tool = **Adjust** (`A`). Shortcut **⌘ + Option + C** = crop the screen.

### Screen crop `[DOC]` (`/help/editing/crop-screen-recordings`)
- Adjust → **Crop** beside **Screen crop**.
- A **purple crop frame**, draggable and resizable, plus numeric **position** and **size** fields and an **aspect ratio** dropdown, with a live preview.
- **Aspect presets: 16:9 · 16:10 · 4:3 · 1:1 · 4:5 · 9:16 · Custom** (freeform).
- **Manual input**: "Type in exact pixel values for precision."
- **Automatic zoom:** "When your selection gets small, the preview zooms in and centers on it so the crop handles stay easy to grab. This only changes your view of the preview — your crop values stay exactly where you set them."
- **Scope selector:** **All layouts in this clip** · **All layouts in all clips**. "If your entire video has 4 clips and 37 layouts total, the crop will update all 37 layouts instantly."
- **Reset** returns to the full screen recording.
- Switch between **Screen** and **Camera** via the dropdown in the crop window title. Unsaved changes prompt **"Save crop changes?"** → **Save and switch** / **Cancel**.

### Auto crop `[DOC]` + `[API]`
`[DOC]` "use **auto crop** to let Tella find a clean crop automatically."
`[API]` `POST .../auto-crop` with `inpointMs` — "Detect and apply a crop to the clip's screen recording at a playback time. Defaults to 0." Returns a `CropBox { top, right, bottom, left }` (**crop insets in source pixels**).

### Camera frame `[DOC]` (`/help/editing/adjust-your-camera-frame`)
- Adjust → **Camera frame** → **drag the focus point** in the preview to choose "which part of the camera recording stays centered" inside layouts.
- **Apply to all clips** copies framing + crop to matching camera recordings.
- **Crop the camera** too: same tool, with preset ratios or **Custom**, exact pixel values, and a focus point *inside* the crop selection.
- **Mirror camera** below the preview; "Your crop follows the mirrored preview."
- Key insight `[DOC]`: "What's inside the crop frame is what shows inside each layout — cropping only changes what appears **within the camera shape**, so bubble and rounded camera styles keep their shape."
- Scope: **All layouts in this clip** / **All layouts in all clips**.
- "Cropping the camera doesn't touch your recording — you can click Reset at any time."

### Mirror / flip `[DOC]`
Three equivalent entry points: right-click the webcam layer on canvas → **Flip horizontally** (instant); Adjust → **Mirror camera** toggle; Layout → Customize layout → camera controls → **Mirror camera**; camera crop tool → **Mirror camera**.
**Per-clip by default**, with **Apply to all clips**. Shortcut **⌘ + Option + F**.
Warning `[DOC]`: "Be cautious if your camera layer includes text or logos, as flipping the image will also mirror these elements."

---

## 2.13 CANVAS SIZE / ASPECT RATIOS

`[DOC]` (`/help/editing/change-canvas-size`) + `[API]` (`dimensions`, `autoRatio`).
Access: **Layout** panel header → the canvas-size control (shows the current ratio, e.g. **16:9**). Also in **Setup**.

### Auto `[API]` ⭐
> "The editor's **Setup → Size → Auto**. `true` sizes the canvas from the video's recording (**the first clip with a screen recording, else the first clip's video or image**) with the layout's padding equal on all sides, and **keeps it following the recording as layouts change**; when the canvas changes ratio class, layouts are remapped like a dimensions change. `false` pins the current size. Pass either `autoRatio` or `dimensions`, not both."

`[DOC]` "In a video with multiple clips, Auto adjustments that stay in the same orientation preserve each clip's chosen layout, custom layer positions, and styling. If an adjustment changes between landscape, portrait, or square, Tella adapts the layouts to the new orientation."

### The six standard presets `[DOC]` + `[API]` (identical in both)
**Landscape**
- **16:9** — **1920 × 1080** — "standard widescreen, ideal for YouTube, presentations, and most web content"
- **16:10** — **1920 × 1200** — "slightly taller widescreen, common for laptop displays"
- **4:3** — **1440 × 1080** — "classic format, useful for slides and traditional presentations"

**Square**
- **1:1** — **1080 × 1080** — "works well for Instagram feed posts and LinkedIn"

**Portrait**
- **4:5** — **1080 × 1350** — "optimized for Instagram and Facebook feed posts"
- **9:16** — **1080 × 1920** — "full vertical, ideal for TikTok, Reels, and Stories"

### Social media presets submenu `[DOC]`
| Preset | Ratio & size |
|---|---|
| **Instagram post** or **Meta ad** | 4:5 — 1080 × 1350 |
| **Instagram story**, **Facebook story**, **TikTok**, **YouTube Shorts** | 9:16 — 1080 × 1920 |
| **YouTube** or **X post** | 16:9 — 1920 × 1080 |
| **LinkedIn post** | **1.91:1 — 1200 × 628** |
| **Pinterest pin** | **2:3 — 1000 × 1500** |

`[API]` raw dimension bounds: width and height each **min 16, max 4096**.

### Reframing behaviour on ratio change `[API]` ⭐
> "Changing it also **remaps every clip and section layout to a ratio-appropriate equivalent** (clips using a custom layout fall back to a standard one), exactly like switching size in the editor's Setup → Size. No-op when the video already has the requested size."

`[DOC]` warning: "Choose a preset canvas size **before** you start editing. Switching presets later will reposition your layouts, **even when both presets have the same orientation**, which may require adjustments."
`[DOC]` "**Your canvas size is remembered.** When you pick a ratio in the editor, Tella saves it as your default — the next new video you create will start with that same ratio automatically."
`[DOC]` multi-platform workflow: "you can **duplicate your video** and apply a different canvas size to each copy." (There is no single-video multi-ratio export.)

---

## 2.14 MOUSE CURSOR

`[DOC]` (`/help/editing/customize-animated-cursor`) + `[API]` (`CursorSettings`).
**Location: Zoom panel → Zoom settings (sliders icon) → Cursor → Animated cursor.**

**Requirement** `[DOC]`: "Animated cursors require a screen recording with **cursor data**. Tella's Mac and Windows apps capture this data. The Chrome extension captures it **when you record a browser tab**, but not when you record a window or your entire screen."

### Controls `[DOC]` (UI) mapped to `[API]` (schema)
| UI control | API field | Values |
|---|---|---|
| **Cursor style** — "choose a macOS, Windows, or touch cursor" | `style` | `mac` (pre-Tahoe) · `macTahoe` · `macGoldenGate` · `windows` · `touch` |
| **Cursor size** — "drag from **Small** to **Large**" | `size` | **0.5 – 6** (multiplier). Example value in spec: `3.05` |
| **Smooth movement** — "smooth the recorded cursor path. Use the slider to choose how strongly" | `smoothing` | bool in API; slider in UI. **Defaults OFF for new videos** |
| **Movement tilt** — "tilt the cursor as it moves horizontally… **None** to **Tilted**" | *not exposed in the public API* | switch + strength slider |
| **Click spring** — "make the cursor shrink and spring back when you click… **None** to **Strong**" | *not exposed in the public API* | switch + strength slider |
| **Click ripple** — "show a ripple around each click. Use the slider to change the ripple size" | `clickRipple` | bool in API. **Defaults OFF for new videos** |
| **Hide when inactive** | `hideWhenInactive` | "Fade the animated cursor out while inactive and back in when activity resumes." |
| **Return to start at the end** | `returnToStart` | "Move the cursor back to its opening position at the end **for cleaner loops**." |

`[API]` note: "**Movement tilt** and **Click spring** each have a separate switch and strength slider. Setting a slider to **None** removes that motion while keeping its switch on."

**Scope** `[DOC]`: "Cursor appearance settings apply **across the video** by default. Turning on **Animated cursor** enables it on the selected clip and on any clip that already has zooms… If your video has multiple clips, turn on **Adjust this clip** at the bottom of **Zoom settings** to customize the selected clip without changing the others."
`[API]` per-clip flag: `Clip.animatedCursor` (bool; 400 if the clip has no screen recording).

**Motion blur** `[API]`: video-level `motionBlur`, **default ON** — "Blur fast zoom, pan, **and cursor movement**."

### Raw mouse-event data `[API]` — worth cloning
`GET .../mouse-events` returns:
```
ClipMouseEvent {
  timestampMs   // on the clip's playback timeline (cuts applied)
  xPct, yPct    // 0–100 of the screen recording's dimensions
                // "the same coordinate space as zoom focus points"
  clicked       // "Recordings sample the button state continuously, so a drag
                //  reports true only on the initial press — the samples while
                //  the button stays held are returned as move events."
  isLocalEvent  // "True when the event happened inside Tella's own recorder UI
                //  (e.g. the recording controls) rather than the recorded content"
}
```
The `isLocalEvent` flag is a smart detail: it lets Auto Zoom ignore clicks on Tella's own controls.

**Keystroke display:** not a Tella feature. `[DOC]` recommends the third-party app **Keystroke Pro**.

---

## 2.15 INTRO / OUTRO, BRANDING, LOGO, WATERMARK

### No built-in intro/outro templates
`[DOC]` There is **no intro/outro template feature**. `/help/tips/create-engaging-video-intros` teaches you to build intros manually with layout sections. Auto Layouts has an **"Intro & outro"** style (and `[API]` `intro`, `outro`, `intro-and-outro` enums) that "bookends the clip with a camera-led intro and outro and leaves the middle untouched." Reusable intros come from **Reusable Video Clips** — `[MKT]` "Reuse your favorite intro in your next video" (via **Add clip → Select from existing**).

### Logo on video (watermark) `[DOC]` (`/help/editing/add-your-logo-to-videos`)
**Style** panel (**B**) → **Logo on video** section at the bottom.
- **Upload your logo** — **PNG, JPG, or WEBP**.
- Behaviour: "It appears in **front of all video content**. It does **not** appear on top of subtitles. It **persists across every clip**."
- **Position**: a corner grid — **top-left, top-right, bottom-left, bottom-right** (4 positions only).
- **Advanced logo settings**: **Scale** ("make the logo larger or smaller") and **Padding** ("the space between the logo and the edge of the video"). *(These are the only explicit numeric padding/scale controls in the whole editor.)*
- **Use workspace logo** option when a workspace branding default exists.
- **Don't show logo in this clip** checkbox (per-clip hide).
- Remove: hover the preview → **trash icon**; refresh icon swaps the file.

### Tella's own branding policy `[DOC]` (`/help/faq/tella-branding-on-videos`) ⭐
> "**No. Tella never adds its own logo or watermark to your video content — on any plan.**"
> "Videos you export or download are **always clean**. There is no Tella logo, watermark, or outro on the video file itself, regardless of your plan."

**There is no free plan** — every Tella plan is paid, so there is no watermarked tier.
On the **view page**, all paid plans hide the "Record your own" CTA and show your workspace name. Embeds can turn off the **"Watch on Tella"** link.

### Workspace branding `[DOC]` (Settings → Branding; **owners only**, others read-only)
| Setting | Pro | Premium |
|---|---|---|
| View-page **Logo** | square crop | **any aspect ratio** |
| **Logo (dark mode)** variant | ✓ | ✓ |
| **Logo link** (URL the logo opens) | ✗ | ✓ |
| **Favicon** (browser tab) | — | ✓ (only on a validated custom domain; "Tella does not replace the favicon on the shared tella.tv domain") |
| **View Page Theme** — brand color + background | ✓ | ✓ |
| **Auto light / dark** | ✓ | ✓ |
| **Logo on video** default | ✓ | ✓ |
| **Video backgrounds** workspace library | ✓ | ✓ |
| **Custom domain** | ✗ | ✓ |

Image upload requirements `[DOC]`: **JPEG, PNG, or WebP, between 10×10 and 4032×4032 pixels.** Crop step after upload.
**View Page Theme** has three tabs: **Primary** (brand color from curated swatches or a color picker **with eyedropper**, then a matching background palette), **Mixed** ("curated brand-and-background pairs"), and **Auto light / dark**.
**Reset to defaults** = refresh icon next to the Branding title.
Auto-branding `[DOC]`: "If you sign up with a work email, Tella tries to detect your company's icon and brand color from your email domain and pre-fills the style step."

### Templates / brand kits / presets — what actually exists
There is **no "brand kit" object** and **no video template gallery**. The reuse primitives are:
1. **Favorites** — saved custom layouts (§2.4)
2. **Workspace background library** + **Personal uploads** (§2.2)
3. **Workspace + Personal media library** (images, video, sound effects, fonts) (§2.11)
4. **Workspace + Personal music library** (§2.9)
5. **Workspace branding** (logo, colors, logo-on-video default, CTA defaults)
6. **Reusable clips** — Add clip → Select from existing
7. **Sticky defaults** — Tella remembers your last canvas ratio, last border shape, last Auto Zoom style, last layout, export settings, camera background, teleprompter size/speed
8. **Auto Layouts editing styles** — the closest thing to a template system
9. **Custom transcript dictionary** (account-level)
10. **Settings → Preferences** — the defaults new videos inherit

## 2.16 CHAPTERS `[DOC]`
Editor → video title menu (top-left) → **Chapters** (also reachable from the top-right menu).
- **Generate** (sparkle icon) → "Tella will analyze your transcript and **stream chapters as they're generated**." Then **Done** to save or **Cancel**.
- **Regenerate** (sparkles icon or three-dot menu).
- Out-of-sync detection: "When you trim your video after generating chapters… an **amber dot** appears beside **Chapters**… Open the Chapters panel to see a banner with a **Regenerate** button."
- Manual editing: **Edit** (pencil) → click a chapter to edit title/description. Delete individual chapters or **Delete all chapters**.
- Actions: **Create a clip from a chapter** · **Keep only a chapter** · **Copy as text** (`0:00 - Intro`) · **Copy with descriptions** · **Copy for YouTube** (`0:00 Intro`, no dashes).
- YouTube requirements documented: first timestamp must be **0:00** (Tella auto-adds an "Intro" chapter if needed), **at least three chapters**, each **at least 10 seconds**. Format **M:SS** under an hour, **H:MM:SS** at or over.
- **Auto-generate chapters** in Settings → Preferences, **enabled by default**.
- Viewers see chapter markers on the progress bar and a clickable chapter list.
`[API]` `Chapter { title (1–255), description (≤5000), timestampSeconds }`.

---
---

# PART 3 — SHARING, EXPORT & AI

## 3.1 Share page & access control

`[API]` `linkScope`:
```
"public"    — anyone with the link
"private"   — org members only
"password"  — requires a password
"embedonly" — only viewable when embedded
```
`[DOC]` UI names: **Anyone with the link** · **Workspace members** · **Password protected** (type your own, or click the **refresh icon** to generate a strong random one) · **Embed Only** (with a comma-separated allowed-domain list).

`[DOC]` "Tella renders videos **instantly**, so you can copy and share the link right away without waiting."
Workspace-members behaviour when embedded externally: unauthenticated viewers see a **"Video unavailable"** message with a link to watch it on Tella.

### Viewer settings `[DOC]` (`/help/sharing/viewer-settings`) — the complete list
**Video:** **Default playback speed** (1.0x / 1.2x / 1.5x / 1.7x / 2.0x — `[API]` range 0.5–2.0) · **Allow downloads** · **Raw downloads** (only visible when downloads are on)
**Viewer options:** **Subtitles** · **Reactions** · **Comments** · **Comment notifications** · **Transcript** · **Document generation** · **Publishing date** · **Copy link button** · **View counts** (paid plans; clicking it opens analytics for editors/creators)
**Call-to-action buttons:** up to **two** per video
**Link settings:** **Listed in workspace** (when access = Workspace members) · **Search engine indexing** (when access = Anyone with the link)
**Thumbnail:** **Video frame** (numeric start time in seconds — "controls both the static thumbnail and where the animated preview begins") or **Upload** (PNG/JPG/WebP, **min 1080×1080, max 4032×4032 px**)

### CTA buttons `[DOC]`
- **Up to two** per video; appear on the view page **and in embeds**.
- Three per-video options: **Keep the workspace default** ("If the workspace default changes later, the video updates automatically") · **Customize for this video** · **Remove from this video**.
- Workspace defaults: Settings → **CTA button** → **Enable default CTA 1** / **CTA 2**, each with **Link** (full URL incl. `https://`) and **Label**. Owners only. Live preview.
- **Show favicon** — "displays the small site icon from the linked website next to your button text."
- Model is **inheritance, not copy**: "A video using the workspace default **follows it**."

### Custom domain `[DOC]` — **Tella Premium only**
Settings → **Domain**. Choose **Subdomain** (recommended, e.g. `videos.yourdomain.com`) or **Root domain**.
DNS: **CNAME**, Name = your subdomain, **Target = `cname.tella.tv`**, **Cloudflare proxy DISABLED**. Then **Refresh** → **"Verified"**.
Owners only. Short links `tella.video` also supported.

### Playback & viewer UX `[DOC]`
Viewers control captions, mute, fullscreen, and (desktop only) playback speed — "in narrow players the speed control is under **More** (**…**)". "Tella automatically adjusts the audio pitch so voices still sound natural, even at faster speeds." Speed is **not shown in the mobile player**.
Viewer speed persists per-video for the session, resets on a new video.

### Comments `[DOC]`
Enabled via Viewer settings. Two kinds: **regular** and **timestamped** (click the **clock icon**). Threaded replies, emoji reactions on comments, edit/delete your own. Creators can delete any comment. Anonymous viewers appear as **"Anonymous"**. Email notification per comment (toggleable).

### Reactions `[DOC]`
**Enabled by default on new videos.** Emoji reactions placed at the current playback position, shown as **clustered emoji markers along the timeline**. "Hover over a cluster to see the individual emoji counts. Your own reactions are highlighted with an outline." Removable one at a time on the Tella page (not from embeds). Both logged-in and anonymous viewers can react. Default set in Settings → Preferences → Sharing.

## 3.2 Analytics `[DOC]` (`/help/sharing/analytics`)
**Detailed analytics collection started January 30, 2026** — pre-existing views appear in total counts but not in the detailed breakdowns.
"Watching your own video while signed in as its creator does **not** count toward views, unique viewers, watch time, or percentage viewed."
**Only editors and creators can open analytics.**

**Three levels:** per-video · workspace-wide · per-playlist.

**Core metrics:** Total views · Unique viewers · Watch time · Percentage viewed.
**Deeper insights:** Engagement over the video's duration · Views over time · Latest views (with each recent viewer's **country**, **device type**, and how far they got) · Traffic origin · Viewer locations.

**Funnel** `[DOC]`: steps = **Page opens → Played video → Completed video**, plus **Clicked CTA** as a final step "If your video has a call-to-action button with clicks." **Configure** lets you select/clear steps: "The first visible step becomes the **100% baseline**, and the remaining percentages recalculate from it. Your selection resets when you leave or refresh."

**Workspace analytics:** summary stats, views/engagement visualisations, **Top performing videos**, **Top traffic sources**, **Top locations**, with drill-downs.
**Playlist analytics:** top-performing video in the playlist, traffic sources (e.g. "embeds on a Notion page"), top locations, engagement over time.
**Plan gate:** "Analytics is available to everyone, but some advanced drill-down views are paywalled for premium users."
`[API]` webhooks: `video.viewed`, `view.milestone.reached`.

## 3.3 Export / download

### Export options `[API]` (`ExportVideoRequest`) ⭐ — the definitive list
```
resolution   ∈ "1080p" (DEFAULT) | "4k"
fps          ∈ "30" (default) | "60"      // API note: "60fps may require paid plan"
                                          // PRICING TABLE: Pro = 60 FPS "Up to 5 mins";
                                          // Premium/Enterprise = unlimited 60 FPS
speed        ∈ "0.5" | "0.75" | "1" | "1.25" | "1.5" | "1.75" | "2"
subtitles    : bool   // burn subtitles into the video
granularity  ∈ "video"  — full video
             | "clips"  — one composed file per clip
             | "tracks" — camera and screen files per clip with timeline cuts applied
             | "raw"    — original recordings without cuts
```
Export job status `[API]`: `queued | running | completed | failed`, `progress` 0–100, `downloadUrl`.
Example export id format: `Export-Story-vid_abc.../2026-01-15T10:00:00Z/Story/1920x1080/30FPS`.

⚠️ **There is no 720p export option.** Only **1080p** and **4K**.

### Download menu (UI) `[DOC]`
Editor → **Share → Download** (or the **Download** button on the view page when downloads are enabled).
**Type** options:
- Video (MP4)
- **Audio** — audio-only export. `[DOC]` verbatim: *"**Type** — video, **audio**, subtitles, a thumbnail (JPG, WebP, or animated GIF), separate edited clips, or the raw camera and screen recordings."* The **audio container/codec is NOT DOCUMENTED PUBLICLY** — `[INFERRED]` most likely MP3 or M4A/AAC.
- **Subtitles only (.srt)** / **Subtitles only (.vtt)** — `[MKT]` the Sharing page also lists **TTML** as a subtitle export format ("Subtitles export (SRT, VTT, TTML)"), though the help docs only document SRT and VTT.
- **Thumbnail (.jpg)** / **(.webp)** / **(.gif)** — animated GIF
- **Separate clips (.zip)**
- **Raw recordings (with cuts) (.zip)** *(paid plans only)*
- **Raw recordings (.zip)** *(paid plans only)*

Plus: **Subtitles** (Burned in / SRT file / None) · **Video size** · **Frame rate** · **Speed**.
`[DOC]` "Your export settings are **saved automatically and remembered between sessions**."

**While preparing** `[DOC]`: you can close the modal — "Tella keeps preparing your download… the browser download starts automatically when the file is ready. If you're signed in and export notifications are turned on, Tella also emails you a link." Shared exports are de-duplicated: "If another teammate has already started the same download with the same settings, you'll **join their in-progress export** instead of starting a new one."

### Animated GIF export `[DOC]` — exact values
Type → **Thumbnail (.gif)**:
- **Start time** — in seconds, with increment/decrement buttons
- **Duration** — slider, **0.5 seconds up to 30 seconds** ("The maximum is clamped to the remaining video length from your start time")
- **Size** — **Large (1280px)** · **Medium (640px)** · **Small (320px)**
- Live preview → **Download GIF**
Static JPG/WebP thumbnails share the start-time and size controls, minus the duration slider.

### Timelapse export `[DOC]` — **paid plan**
Share → Download → **Speed → Timelapse** → **Duration** ∈ **30s · 1m · 2m · 5m** ("Only durations shorter than your video are shown"). **Remove audio** is **on by default**; turn it off to keep sped-up audio. "Tella calculates the speed needed to fit your video into that length."

### Speed export `[DOC]` — **paid plan**
Download → select speed → Download. Separate free browser tool at `tella.com/tools/video-speed-changer`: **0.25× to 4×**, MP4/MOV/WebM in, **no watermark**, **no account**, runs locally ("your video is not uploaded to Tella"), "Speech keeps its natural pitch", optional **Remove audio**, exports MP4 (or WebM if codecs unavailable).

### Separate clips export `[DOC]`
**File type → Separate clips (.zip)** → **Clips → All clips** or pick specific ones → choose subtitle/size/fps/speed → Download.
"one MP4 for each selected clip. Files are numbered in timeline order and use the clip names, for example `01 - Introduction.mp4`." Each is "the composed, **edited** version of that clip, including its layouts, backgrounds, overlays, cuts."

### Raw recordings export `[DOC]` — **paid plan, not on free trial**
**Raw recordings (with cuts)**
- "Creates a numbered folder for each scene in timeline order, such as `01 - Intro`. Each folder contains that scene's `camera.mp4`, `screen.mp4`, or both."
- Applies within-scene cuts. Keeps each track at its **original recording resolution**. **Studio Voice remains applied** to mic audio.
- **Removes** everything else: "layouts, crop, flip, frames, overlays, zooms, subtitles, background music, volume changes, transitions, watermark, and animated cursor."
- An uploaded video clip appears as `screen.mp4`.
- ⚠️ **"renders at 30 frames per second, even if your camera or screen was recorded at a higher frame rate."**

**Raw recordings** (plain)
- Every individual recording, uncut and unedited, one file per recording, zipped, folder per clip (e.g. `Camera.mp4` + `Screen.mp4`).
- Includes attached video/audio clips (inserted clips, sound effects). **Background music from the library is NOT included.**
- Files usually come from Tella's playback compatibility copy, so codec/quality may differ from the original. Transparency-carrying videos skip conversion; `.webm` chosen only for VP8/VP9/AV1, otherwise `.mp4`.
- Keeps the playback file's frame rate; re-encoded compatibility copies are **constant and clamped between 24 and 60 fps**.

Viewers can use raw downloads only if **Raw downloads** is on in Viewer settings, and only if the *creator's* workspace is on a paid plan.

### Batch export `[DOC]`
Select videos in the library → selection toolbar → **Export** → choose **Include subtitles** → **Export**.
- **Max 50 videos per batch.**
- Result: one **zip**, emailed as a link. **Link valid 14 days.**
- "Each video is exported as an MP4 at its own dimensions, so batches with mixed aspect ratios export correctly."
- **Only one batch export can run at a time.**
- Selecting a **single** video and clicking Export opens the regular download options instead.
- The Export button only appears when you can edit **every** selected video.

## 3.4 Embedding `[DOC]` (`/help/sharing/customize-embed-settings`)

Editor → **Share → Embed**. Settings panel on the left, **live preview** on the right; "Changes update the preview and the embed code in real time."

**Embed size:** **Fixed width** ("fixed pixel width and height based on your video's dimensions, **default max 800px**") or **Responsive**.

### Settings with defaults `[DOC]`
| Setting | Default | Notes |
|---|---|---|
| **Show title** (title + creator avatar) | **On** | |
| **Show overlay** | **On** | only visible when Show title is off; "Adds a dark overlay behind the play button" |
| **Show "Record your own" button** | **On** | |
| **Autoplay** | **Off** | starts muted (browser requirement). With autoplay off, "Tella loads the thumbnail first and preloads only a short section of the video." |
| **Animated thumbnail** | **On** | short clip preview before play |
| **Loop playback** | **Off** | |
| **"Watch on Tella" link** | **On** | turn off to remove Tella branding |
| **Domain restriction** | — | **Premium only** |

⚠️ `[DOC]` "Embed settings are stored **in the embed URL itself, not on the server**. If you've already embedded your video… you'll need to copy the new embed code and update it wherever the video is embedded."

### Embed URL parameters `[DOC]` — verbatim table
Base: `https://www.tella.tv/video/{videoId}/embed`
| Parameter | Values | Default | Description |
|---|---|---|---|
| `title` | `0` or `1` | `1` | Show or hide the title and creator avatar |
| `b` | `0` or `1` | `1` | Show or hide the "Record your own" button |
| `a` | `0` or `1` | `1` | Show or hide the animated thumbnail preview |
| `loop` | `0` or `1` | `0` | Enable or disable loop playback |
| `autoPlay` | `true` | Off | Auto-play (muted) on load. Omit to disable |
| `muted` | `0` or `1` | `0` | Start the video muted |
| `t` | Seconds | `0` | Start playback at a specific time (e.g. `t=30`) |
| `wt` | `0` or `1` | `1` | Show or hide the "Watch on Tella" link |
| `o` | `0` or `1` | `1` | Show or hide the dark overlay behind the play button |
| `fullSize` | `true` | On | Fill the entire container. Omit to scale to video dimensions |

**oEmbed:** "Tella is oEmbed compatible… paste a Tella video link into a platform that supports oEmbed (such as Notion, WordPress, or Medium)". Works with `/view` links, `tella.video` short links, and custom domains.

**Domain restriction (Premium):** Access → **Embed Only** → comma-separated domain list. Blocked contexts see **"No access."** Warning `[DOC]`: "Restricting embed domains may affect link previews in Slack, messaging apps, and social media."

### Email embeds `[DOC]`
Share → **Email** → three formats:
- **Animated** — animated GIF preview. Works in all email clients.
- **Static** — still image preview. Works in all email clients.
- **Video** — HTML5 video that plays inline. **Works in Apple Mail, iOS Mail, and Superhuman**; others show a clickable thumbnail.
**Copy content** (paste into Gmail/Outlook) or **Copy code** (raw HTML).
Requires at least one prior export for the Video format, and the video must be **Anyone with the link**.

### Documented embed targets `[DOC]`
Notion · Framer · Circle · Linear · Mintlify · Google Docs/Sheets/Slides · Intercom Help Center · email.

## 3.5 Integrations `[DOC]`
**Native:** **Linear** ("Create issues from recordings and embed videos in Linear") · **Notion** ("Generate documents from videos and save them to Notion") · **Slack** ("Rich video previews when you paste Tella links in Slack" — thumbnail, title, duration; install at `tella.com/slack`) · **Intercom** ("Embed Tella videos in your Intercom Help Center articles").
**Automation:** **Zapier** · **Relay.app**.
**Agent skills:** **Tella to YouTube** ("Export a Tella recording, generate metadata, and publish it to YouTube in 4K").
**Developer:** **Public API** (`https://api.tella.com/v1`, Bearer tokens, rate limit **100 requests / 60 s**) · **Webhooks** · **MCP server** (`https://api.tella.com/mcp`).

**MCP capability list, verbatim** `[DOC]` — *"Once connected, AI assistants can: Search videos by title or transcript, and access clips, metadata, captions, thumbnails, and chapters. Upload media and create or edit videos, including **cuts, layouts, zooms, backgrounds, overlays, sound effects, and Studio Sound**. Organize videos with tags, playlists, and playlist groups. Start exports, manage webhooks, and update sharing or presentation settings."* Tella is listed in **Claude's Connector Directory** (6 Aug 2026).

**Open-source agent skills** `[DOC]` (`tella.com/skills`) — a distinct product surface worth noting for competitive positioning. *"Skills are ready-made workflows that teach your AI agent how to do a specific video editing job — cutting silences, clipping for social, adding zooms, sourcing B-roll."* Named skills: **Cut Video**, **Clipify**, **Add Zooms**, **B-Roll Finder**, **Tella to YouTube**, **Slack Assets Bot**. Key distinction, verbatim: *"**Skills** work on **video files on your computer**. They run media tools like `ffmpeg` and Whisper locally… The **Tella MCP server** connects your agent to **your Tella workspace**."* Built primarily for **Claude Code** (`git clone … ~/.claude/skills/<name>`), some also for Claude Cowork, Codex, Cursor. Cut Video and Clipify require a **Mac** (Apple hardware video decoding).
**Loom migration** `[DOC]`: Settings → **Migrate** → paste a Loom video or **public folder** URL → **Import**. Videos land in a private playlist named **"Loom Import [date]"**. Loom *Spaces* links unsupported. Switcher offer: **30% off for 12 months, code `LOOM30`**.

## 3.6 AI features — the complete inventory

| Feature | Status | Detail |
|---|---|---|
| **Auto Cut** (Mistakes / Buffers / Silences / Filler words) | ✅ | §2.6 |
| **Auto Zoom** | ✅ | §2.1 — Adaptive/Subtle/Moderate/Intense |
| **Auto Layouts** | ✅ **beta** | §2.4 — 5 UI styles, 11 API styles, AI image B-roll |
| **Studio Voice** | ✅ | §2.9 — noise removal, level boost, studio finish |
| **AI transcription** | ✅ | per clip, auto, + custom dictionary |
| **AI search of the transcript** | ✅ | sparkles button, natural-language queries |
| **AI video title** | ✅ | `[DOC]` "By default, Tella automatically generates a title for each new recording using AI." Sparkles icon on the view page regenerates. "AI-generated titles may include **one professional emoji** when your transcript makes the video's topic clear… it never chooses an emoji based on the speaker's name or identity." |
| **AI video description** | ✅ | **Auto-generate descriptions**, default ON. **Edit details** dialog has **Generate** / **Regenerate**. |
| **AI chapters** | ✅ | §2.16 — streamed as generated; **Auto-generate chapters** default ON |
| **AI image generation** (B-roll / media / sound effects) | ✅ | Media Library **Generate**; reference image ≤10 MB |
| **Document generation** (AI summaries / docs) | ✅ | View-page feature. "Creates written content from your video, such as documentation, summaries, and other text outputs." Available to **viewers** too. Outputs: download as text, copy, **Save to Notion** (video embedded at the top + native Notion blocks), **Create a Linear issue**. ON by default for new videos, OFF for pre-existing ones; account-level default in Preferences. |
| **AI support assistant** | ✅ | in-app help |
| **AI clips** (auto-select highlight clips from long video) | ❌ **DOES NOT EXIST** | No such feature in 208 docs or 219 API schemas. Manual equivalents: **Keep only this**, **Copy to new clip/video**, **Create a clip from a chapter**. |
| **Translation / dubbing / multi-language subtitles** | ❌ **DOES NOT EXIST** | `[DOC]` explicit: "Tella does not translate transcripts or subtitles into other languages." |
| **Automatic audio ducking** | ❌ | not documented |
| **AI voice cloning / eye contact correction** | ❌ | not documented |

**Marketing copy for the four flagship AI tools** `[MKT]` (tella.com/llms.txt), verbatim:
- **Auto Cut** — "Remove mistakes, silences and filler words automatically"
- **Auto Zoom** — "Add engaging zoom effects to videos"
- **Auto Layouts** — "Create dynamic videos with engaging layout changes"
- **Studio Voice** — "AI powered audio enhancement and background noise removal"

## 3.7 Playlists & organisation `[DOC]`
**Playlist** = "A collection of videos that can be shared together with a single link." **Playlist group** = "A collection of playlists, shown as a collapsible section in your sidebar… viewers never see them."
Also: **video tags** (with hex colors), bulk select, sort/filter/view, Trash (30 days).
`[API]` `PlaylistVisibility`, `PlaylistGroupVisibility`, `PlaylistLinkScope`.

---
---

# PART 4 — COMPLETE KEYBOARD SHORTCUT REFERENCE `[DOC]`

*(Press **Shift + ?** in the editor or view page to open the shortcuts panel. On Windows replace ⌘ with Ctrl and Option with Alt.)*

### General
| Shortcut | Action |
|---|---|
| `⌘ + K` | Open command menu |
| `Escape` | Close command menu |
| `⌘ + Z` | Undo |
| `⌘ + Y` or `⌘ + Shift + Z` | Redo |
| `Delete` / `Backspace` | Delete selected item |
| `L` | Copy link to video |
| `Shift + ?` | Open keyboard shortcuts panel |

### Editor navigation
`1` Setup · `C` Cut · `Y` Layouts · `Z` Zoom · `S` Subtitles · `A` Adjust · `B` Background(Style) · `O` Layer styles(Border) · `P` Video view page · `Shift + S` Script panel

### Editor playback
`Space` play/pause · `↑` speed up · `↓` slow down · `←` seek back · `Shift + ←` seek back (larger) · `→` seek forward · `Shift + →` seek forward (larger)

### Editor tools
`⌘ + Option + F` Mirror the camera · `⌘ + Option + C` Crop the screen · `⌘ + Option + R` Replace clip with new recording

### Layout editing (layer selected)
`Arrow keys` move selected layer · `Shift + Arrows` move (larger step) · `↑`/`↓` move a selected **visual overlay** up/down one timeline track

### Cut / Layout / Zoom timelines
`Cmd/Ctrl + scroll` zoom around pointer · `Shift + scroll` zoom · `scroll` pan · `=` / `-` zoom in/out · `Shift + drag` add another range · `Shift + click` extend current range · `Option/Alt + drag` drag without snapping · `Arrows` nudge selected edge/seam **1 timeline pixel** · `Shift + Arrows` nudge **10 pixels** · `Escape` clear selections

### Layout / Zoom / Overlay cards
`Cmd/Ctrl + drag` select multiple cards · `Cmd/Ctrl + click` add/remove a card from the selection · `Option/Alt + drag` no snapping / pull connected cards apart at their seam · `X` split selected cards at the playhead · `⌘C`/`⌘X`/`⌘V` copy/cut/paste

### Video player (view page)
`Space` play/pause · `S` cycle playback speed · `F` fullscreen · `T` **theater mode** · `M` mute · `C` captions · `←` back 5s · `Shift + ←` back 10s · `→` forward 5s · `Shift + →` forward 10s

### Video view page
`E` Edit video (editor/creator only) · `A` View analytics (creator only) · `D` Toggle dark/light mode

### Recording (web recorder)
`Space` stop recording · `Escape` open cancel confirmation (again to close) · `⌘ + Shift + R` record a new video · `⌘ + Shift + U` upload a video

### Windows app (user-configurable)
Start/stop · Pause/resume · Cancel/restart · Open Speaker Notes (default `Ctrl + Shift + S`)

---
---

# PART 5 — CLONE BUILD NOTES

## 5.1 Non-obvious architecture decisions to replicate

1. **Two-timeline model.** Every effect (`zoom`, `layout`, `mask`, `overlay`, `text`, `sound effect`) stores `startTimeMs`/`durationMs` on the **playback timeline** (cuts applied) but is **internally anchored to the source footage**. `[API]`, repeated verbatim across schemas: *"Internally the zoom stays anchored to the footage, so it doesn't drift when cuts change later."* Get this wrong and every edit desyncs when the user cuts something earlier.

2. **Base layout + sections, not a layout track.** Gaps use the base layout; sections are exceptions. Auto Layouts explicitly leans on this: "overrides are used as exceptions to the base layout."

3. **Auto-assigned tracks.** "You never assign anything to a track yourself: cards that overlap are pushed onto separate tracks… cards that don't overlap share a track."

4. **Parked-playhead preview.** Universal across every timeline: *"the video previews the moving edge while the red playhead stays parked."* This is the single most distinctive Tella interaction.

5. **Snapping to transcript word boundaries.** Every timeline snaps to word boundaries, card edges, and the playhead, with `Option/Alt` to disable. Range selection can be driven **from the transcript row** in the Cut, Zoom, Layout, and Overlay tools.

6. **Selected range beats playhead.** Universal rule for adding any overlay/zoom/layout, including "selecting several ranges adds one to each."

7. **Three-tier volume** (video → clip override → source override) with `null` meaning inherit and `absent` meaning "no such audio."

8. **Two text representations:** Script (verbatim, keeps fillers, editorial) vs Subtitles (cleaned, presentational). Word edits change the subtitle text only; cuts change the video.

9. **Absolute vs relative coordinates:** overlay `point` is a **percentage** (survives ratio changes) while `dimensions` are **artboard pixels** (shape never distorts). Masks use **percentages for both**. Text `fontSize` is in artboard pixels. Zoom `focusPoint` and mouse events share a 0–100 percentage space.

10. **Sticky defaults everywhere.** Last canvas ratio, last border shape, last Auto Zoom style, last layout, export settings, camera background, teleprompter size/speed, recording mode, low-res mode.

11. **Low-res proxies on by default** with instant toggle once generated.

12. **`isLocalEvent`** on mouse data so auto-zoom ignores clicks on the recorder's own UI.

## 5.2 Numeric constants cheat-sheet
```
ZOOM         scale 1.0 – 3.5 (max). Auto-zoom defaults: slow 1.5, medium 1.5, fast 2.0
             min manual zoom range 1.0 s; playhead-created zoom ≤ 5 s
LAYOUT       min section duration 200 ms (0.2 s); ranges < 0.2 s are skipped
CLIP SPLIT   ≥ 0.2 s from the clip's start/end
SILENCE      natural > 800 ms · fast > 500 ms · faster > 300 ms
CANVAS       16:9 1920×1080 · 16:10 1920×1200 · 4:3 1440×1080 · 1:1 1080×1080
             4:5 1080×1350 · 9:16 1080×1920 · LinkedIn 1200×628 · Pinterest 1000×1500
             raw bounds: 16 – 4096 px per side
CURSOR       size multiplier 0.5 – 6
AUDIO        mic/system volume 0 – 2 (1 = recorded). Music volume 0 – 1.
             Sound-effect volume 0 – 200 %, default 100 %
TEXT         fontWeight 100–900 (default 500) · fontWidth 50–150 % (default 100)
             fontSize default = 7.5 % of the shorter side
             default box 60 % wide × 25 % tall, centered
             20 catalog fonts · custom .ttf/.otf ≤ 20 MB · ≤ 16 fonts/video · ≤ 50 MB total
OVERLAY      new IMAGE overlay default duration 5 s
             new VIDEO overlay = full source length (changed 4 Sep 2026; was 5 s)
RECORD       max 6 h per clip · unlimited clips · 5 GB upload
             audio 128 kbps, 48 kHz, Opus/AAC
             countdown 3 s (toggleable) · camera blur 1–20
             Chrome ext: camera 480p–1080p picker · screen up to 4K
TRANSCRIBE   106 languages (all plans)
TELEPROMPT   Slow 120 wpm · Medium 160 wpm · Fast 200 wpm (+ "Natural" on desktop apps)
             free tool: ±10 wpm per arrow key
EXPORT       1080p | 4K · 30 | 60 fps · speed 0.5/0.75/1/1.25/1.5/1.75/2
             60 fps gating: Pro = up to 5 min clips; Premium/Enterprise = unlimited
             timelapse 30 s / 1 m / 2 m / 5 m
             GIF 0.5–30 s; sizes 1280 / 640 / 320 px
             batch ≤ 50 videos, link valid 14 days
             raw-with-cuts renders at 30 fps; compatibility copies clamped 24–60 fps
EDITOR       playback 0.8/0.9/1.0/1.1/1.2/1.5/1.8/2.0/3.0/5.0/8.0×
VIEWER       default speed 1.0/1.2/1.5/1.7/2.0× (API range 0.5–2.0)
AUTO LAYOUTS max clip 20 min · 10 generations/person/min/workspace · instructions ≤ 2000 chars
TRANSCRIPT   ≤ 100 word edits per batch; dictionary in EN/ES/PT/FR/DE/IT
THUMBNAIL    upload 1080×1080 min, 4032×4032 max (PNG/JPG/WebP)
BRANDING     logo/favicon 10×10 – 4032×4032 (JPEG/PNG/WebP)
API          rate limit 100 requests / 60 s
```

## 5.2b Suggested clone build order (derived from Tella's own 4-year ship sequence, Appendix C)

Tella built these in a specific order, and the order encodes real dependency structure.

**Phase 1 — the spine (nothing works without these)**
1. Two-stream capture (camera + screen as separate tracks) + the **clip** model + clip bar
2. Upload/streaming pipeline + per-clip transcription
3. Editor shell: left toolbar, canvas, playbar, clip strip, **Setup** panel
4. **Cut** tool: playback-vs-source timeline, trim handles, multi-range select, split, show/hide cuts, reset
5. **Layout** tool: base layout + sections, the 7 layout kinds, seams, transitions (smooth / hard cut)
6. **Style**: backgrounds (solid/gradient/image), border style + shape
7. Share link + view page + MP4 export

**Phase 2 — the reason people choose Tella**
8. **Zoom** tool (manual, scale 1–3.5, focus point, connected zooms/pans)
9. **Script** panel + transcript-driven selection and cutting
10. **Subs**: 5 caption styles, size, position, grouping
11. **Overlay** tool + the auto-assigned **multi-track** timeline (text, media, sound effects, blur, highlight)
12. **Adjust**: screen crop, camera crop, camera frame focus point, mirror
13. Canvas sizes + ratio remapping
14. Audio: 3-tier volumes, background music, mute

**Phase 3 — the AI layer (needs cursor data + transcript from Phases 1–2)**
15. **Auto Cut** (silences 800/500/300 ms → filler words → buffers → find mistakes)
16. **Auto Zoom** from cursor click data *(requires desktop capture or Chrome-tab capture)*
17. **Studio Voice**
18. **Auto Layouts** *(hardest — needs transcript + video understanding + the whole layout system already solid)*
19. AI titles / descriptions / chapters / document generation

**Phase 4 — distribution & polish**
20. Embeds + URL params + oEmbed · CTAs · password / domain restriction · custom domain
21. Analytics + funnels
22. Branding, logo watermark, workspace libraries, Favorites (saved custom layouts)
23. Animated cursor · motion blur · social safe zones · timelapse/GIF/batch export
24. Public API + MCP *(Tella shipped this late — Dec 2025 — and it now drives their agent story)*

**Two things to build EARLY that Tella retrofitted painfully:**
- **Low-res proxies** for editor playback (they added it late; it is the difference between a usable and an unusable editor on 4K footage).
- **Anchor every effect to source time, present on playback time.** Retrofitting this is a rewrite.

## 5.3 Confirmed GAPS in Tella (clone differentiation opportunities)
1. **No arrows, shapes, lines or freehand annotation** — only text, images, blur, highlight.
2. **No translation or dubbing** — explicitly ruled out in the docs.
3. **No standalone voiceover/narration track** — cannot import audio as primary audio or record VO over a clip.
4. **No multi-camera recording** — one camera at a time.
5. **No AI highlight-clip extraction** ("AI clips").
6. **No audio ducking** (music has fixed fades only).
7. **No numeric padding / corner-radius controls** — only three Shape presets and layout-baked padding.
8. **No 720p export** — 1080p or 4K only.
9. **No per-zoom easing** — one global Animation style for the whole video.
10. **Uploaded videos get only 2 layout options** (single track).
11. **Editing is desktop-only** — no mobile editor.
12. **Pause/resume is desktop-app only** — not in the web recorder or Chrome extension.
13. **Windows app cannot capture a single window** and has **no background blur**.
14. **No collapsible editor sidebar** (a documented, acknowledged request).
15. **Clips cannot be dragged into the middle of another clip** — must split first.
16. **No single-video multi-ratio export** — duplicate the video per platform.
17. **No free plan** — 7-day trial then paid.

## 5.4 Plans & gating `[DOC]` — *(full price list and complete feature matrix in **Appendix B**)*
No free plan. **7-day free trial** of Tella Pro. Tiers: **Pro** and **Premium** (+ Teams / Enterprise / Education / Nonprofit).
| Capability | Trial (7d) | Paid (Pro/Premium) | No subscription |
|---|---|---|---|
| Record | ✓ | ✓ | ✗ |
| Edit | ✓ | ✓ | ✗ |
| Export finished videos | ✓ | ✓ | ✗ |
| Export raw recordings | ✗ | ✓ | ✗ |
| Upload existing videos | ✗ | ✓ | ✗ |
| View & share existing videos | ✓ | ✓ | ✓ |

Documented **Premium-only** features: **custom domain** · **domain restriction for embeds** · **logo in any aspect ratio** · **logo link** · **workspace favicon** · **advanced analytics drill-downs**.
Documented **paid-only** features: **60 fps export** (per API note) · **change export speed** · **timelapse** · **raw recordings export** · **uploading existing videos** · **view counts on the view page**.
All paid plans: unlimited recordings (6 h/clip), unlimited storage & bandwidth, full editing suite, sharing/embedding/MP4/GIF, no Tella watermark.

---
---

# APPENDIX A — The complete VIDEO object `[API]`

Read shape (`GET /v1/videos/{id}` → `VideoDetail`):
```
id, name, description, createdAt, updatedAt
aspectRatio        e.g. "16:9", "9:16"
autoRatio          bool
dimensions         { width, height }  — canvas size in px
durationSeconds
clipIds[]          — ordered clips
chapters[]
backgroundMusic    { url, durationMs, volume 0–1, name }
thumbnails         { ... }  + ThumbnailFormats
transcript
exports[]
links              — share links
playlistIds[]
views
settings           — everything in UpdateVideoRequest below
```

### Every video-level setting (writable) `[API]` — the full editor Setup + Share surface
| Field | Type / range | Meaning |
|---|---|---|
| `name` | 1–255 chars | Video title |
| `description` | ≤ 5000 chars | Video description |
| `dimensions` | 16–4096 per side | Canvas size; changing remaps all layouts |
| `autoRatio` | bool | Setup → Size → Auto |
| `defaultClipTransition` | `smooth` \| `hard_cut` | How each clip enters from the previous |
| `motionBlur` | bool, **default true** | "Blur fast zoom, pan, and cursor movement" |
| `shrinkCameraDuringZooms` | bool, **default true** | Shrink camera bubbles during a zoom |
| `cursor` | CursorSettings | style, size 0.5–6, smoothing, clickRipple, hideWhenInactive, returnToStart |
| `studioSound` | bool | Studio Voice master switch |
| `microphoneVolume` | 0–2 | 1 = recorded level |
| `systemAudioVolume` | 0–2 | everything that isn't mic audio |
| `subtitlesEnabled` | bool | Allow viewers to enable subtitles |
| `captionsDefaultEnabled` | bool | Show subtitles by default |
| `captionStyle` | classic \| backdrop \| cannes \| highlight \| mono | + per-style colors |
| `captionSize` | small \| medium \| large | |
| `captionPosition` | `{x 0–1, y 0–1}` or null | null = automatic placement |
| `captionGrouping` | chunked \| singleWord | |
| `defaultPlaybackRate` | 0.5–2.0 | Viewers can still adjust |
| `linkScope` | public \| private \| password \| embedonly | |
| `password` | 1–255 chars | required when linkScope = password |
| `allowedEmbedDomains` | string[] | **Premium.** Empty array = all domains |
| `downloadsEnabled` | bool | |
| `rawDownloadsEnabled` | bool | |
| `commentsEnabled` | bool | |
| `commentEmailsEnabled` | bool | |
| `transcriptsEnabled` | bool | Show transcript panel to viewers |
| `viewCountEnabled` | bool | |
| `publishDateEnabled` | bool | |
| `searchEngineIndexingEnabled` | bool | |
| `customThumbnailURL` | uri | |

### Full API surface (68 paths) grouped `[API]`
**Videos** — create · list · get · update · delete · duplicate · search · timeline · storyboard · thumbnail (get/set/remove) · chapters (get/replace) · background music (set/remove) · captions download · export (start/status/list) · **apply many video edits** (batch) · collaborators
**Clips** — list · get · add from source · update · delete · duplicate · reorder · storyboard · thumbnail · sources · transcript · correct transcript words · cut ranges · cut by transcript word indices · silences · waveform · mouse events · auto-crop · **auto-generate zooms** · **auto-generate layouts** · remove filler words · remove silences · zooms (list/add/update/remove) · layouts (list/add/update/remove) · blurs (list/add/update/remove) · highlights (list/add/update/remove) · overlays (list/add/update/remove) · text overlays (list/add/update/remove) · sound effects (list/add/update/remove)
**Sources** — create upload (video or image) · streaming upload storyboard
**Backgrounds** — list available backgrounds
**Library** — list · add source · remove item
**Playlists / Playlist groups / Tags / Webhooks**
**Batch operations** `[API]`: `ApplyVideoEditsRequest` supports `BatchAdd/Update/Remove` for Blur, Highlight, Layout, MediaOverlay, SoundEffect, TextOverlay, Zoom — i.e. a single transactional multi-edit call. Worth mirroring in the clone's own edit pipeline.
**Webhook events** `[API]`: `video.created`, `video.viewed`, `view.milestone.reached`, `transcript.ready`, `export.ready`, `playlist.created`, `video.added_to_playlist`.

---
---

# APPENDIX B — PRICING & THE COMPLETE PLAN FEATURE MATRIX `[MKT]` (tella.com/pricing)

## B.1 Prices
| Plan | Monthly | Annual (per-month equivalent) | Note |
|---|---|---|---|
| **Pro** | **$26 /mo per user** | **$13 /mo per user** | "Annual (50% off)" |
| **Premium** | **$39 /mo per user** | **$19 /mo per user** | |
| **Enterprise** | Custom | Custom | "Volume discounts" |
| **Viewers** | **Free, unlimited** | — | "Viewers are always free" |
| **SSO / SAML add-on** | **$125 /month per workspace** | — | Included on Enterprise |
| **SCIM add-on** | **$125 /month per workspace** | — | Included on Enterprise |
| **Education** | **Free Pro for 6 months**, then **50% off** | — | Re-checked every 12 months; discount up to **4 years**; 1 user/workspace |

**Trial:** *"Every new account starts with a **7-day free trial** of Pro. No credit card required."* Starts at account creation, **per workspace**. Owners can **self-serve extend by 7 days, or restart an expired trial, once per workspace** at `tella.tv/extend-trial`. **There is no free plan.**
**Trial exclusions:** uploading existing videos, exporting raw recordings, timelapse, and export-speed changes all require a **paid** subscription.

## B.2 Recording
| Feature | Pro | Premium | Enterprise |
|---|---|---|---|
| Screen recording | Yes | Yes | Yes |
| Webcam recording | Yes | Yes | Yes |
| Microphone recording | Yes | Yes | Yes |
| System audio | Yes | Yes | Yes |
| Teleprompter | Yes | Yes | Yes |
| Recording resolution | Up to 4K | Up to 4K | Up to 4K |
| Recording length | 6 hours* | 6 hours* | 6 hours* |
| Transcription | **106 languages** | 106 languages | 106 languages |

\* *"Limit for one clip. Combine multiple clips for longer."*

## B.3 Editing — **every editing feature is on every plan**
Verbatim row list: *"Timeline editing, Transcript editing, AI mistakes finder, Buffer removal, Silence removal, Filler word removal, Layout editing, Auto Layouts, Zoom effects, Auto Zoom, Blur, Highlight, Backgrounds, Borders, Subtitle editing, Subtitle styling, Screen cropping, Camera reframing, Audio level editing, AI audio enhancement, Background music, Adjust canvas size, Logo overlay."*

**→ Clone implication: the entire editor is un-gated. Monetisation happens at sharing, branding, export quality and analytics depth — not at editing features.**

## B.4 Sharing & Storage
| Feature | Pro | Premium | Enterprise |
|---|---|---|---|
| Video expiry | Unlimited | Unlimited | Unlimited |
| Video hosting | Yes | Yes | Yes |
| Embedded player | Yes | Yes | Yes |
| Custom branding | Yes | Yes | Yes |
| **Custom domain** | **–** | **Yes** | **Yes** |
| Password protection | Yes | Yes | Yes |
| **Domain restriction** ("Restricts which domains embedded videos can be accessed on.") | **–** | **Yes** | **Yes** |
| **White-label** ("Remove Tella branding from video pages.") | **–** | **Yes** | **Yes** |
| Title & description *(AI generated, manually editable)* | Yes | Yes | Yes |
| Video chapters *(AI generated, manually editable)* | Yes | Yes | Yes |
| Comments · Reactions · CTA buttons · Playback speed control | Yes | Yes | Yes |
| AI document generation ("Create docs from your videos.") | Yes | Yes | Yes |

## B.5 Download
| Feature | Pro | Premium | Enterprise |
|---|---|---|---|
| Video / Audio / Separate clips / Raw recordings / Thumbnail / Subtitles export | Yes | Yes | Yes |
| Playback speed & timelapse | Yes | Yes | Yes |
| 4K | Yes | Yes | Yes |
| **60 FPS** | **Up to 5 mins** | **Yes** | **Yes** |

## B.6 Analytics
| Feature | Pro | Premium | Enterprise |
|---|---|---|---|
| Total views · Unique viewers · Watch time · Engagement · Conversion funnels | Yes | Yes | Yes |
| **Individual viewers** | **Last 5** | All | All |
| **Traffic sources** | **Top 5** | All | All |
| **Viewer locations** | **Top 5** | All | All |
| **History** | **Up to 30 days** | **All time** | **All time** |

**View milestone emails fire at 1, 10, 100 and 500 views.**

## B.7 Organization, Apps & Integrations — **all plans**
"User management, Personal playlists, Shared playlists, Team playlists, Public playlists."
"Native macOS recorder, Native Windows recorder, Chrome extension, Slack integration, Notion integration, Linear integration." (Intercom + Google Workspace embeds also exist.)

## B.8 Support & Security
| Feature | Pro | Premium | Enterprise |
|---|---|---|---|
| Email support | Yes | Yes | Yes |
| **Priority support** | – | **Yes** | **Yes** |
| **Shared Slack channel** | – | – | **Yes** |
| **SSO / SAML** | – | – | **Yes** (or $125/mo add-on) |
| **SCIM** | – | – | **Yes** (or $125/mo add-on) |
| Loom migration tool · Batch import tool | Yes | Yes | Yes |

## B.9 Plan bullets, verbatim
- **Pro** — *"Everything you need to create and share professional videos."* Record screen, cam & mic · Edit videos with AI · Share instantly · Unlimited videos (no expiry) · Transcribe in 106 languages · Export in 4K · Collaborate with your team · Track analytics · Migration support
- **Premium** — *"Advanced features for teams who need more control. Everything in Pro, plus:"* Custom domain · Domain restriction · Remove Tella branding (white-label) · Export at 60 FPS · Advanced analytics · Priority support
- **Enterprise** — *"Custom solutions for teams with specific requirements. Everything in Premium, plus:"* SSO / SAML · SCIM · Shared Slack channel · Personalized onboarding · Volume discounts

---
---

# APPENDIX C — SHIP HISTORY (what to build in what order)

Full changelog: `tella.com/docs/changelog` (**108 dated web entries, Nov 2022 → Sep 2026**), `/changelog/mac-app` (**102 versions**), `/changelog/windows-app` (**31 versions, still Beta**).

## C.1 The feature-by-feature origin timeline — the build order Tella actually used
| Date | Feature landed |
|---|---|
| Nov 2022 | New recorder · **Tella for Slack** · new Chrome extension (quick mode, multi mode, *no account needed*) · subtitle editing · camera cropping |
| Dec 2022 | **Tella for Mac** (native, system audio, 4K, live camera preview, invisible speaker notes) · **Comments** |
| Feb 2023 | Video file uploads (drag-drop MP4) · **Turbo Exports** · default sharing settings · Screen Crop: apply to all · embed options |
| Mar 2023 | **ZOOMS v1** — including "**connected zooms** … smooth transitions between different zoom points without fully zooming out" |
| Apr 2023 | **Burned-in subtitles** |
| Sep 2023 | **Video backgrounds** · **Animated backgrounds** ("we open-sourced all the original animation files") · new video renderer · screen crop |
| Nov 2023 | **Viewer downloads** · search-engine indexing |
| Dec 2023 – Jan 2024 | **MULTI-LAYOUTS** — "The biggest ever update to the editor" |
| Feb 2024 | **TRANSITIONS** — "two types … **Hard cut** … **Smooth**" |
| Mar 2024 | 13 new subtitle languages → 20 total |
| Apr 2024 | Webcam blur · re-record with Mac app · camera re-framing · **AI clip titles** · **playlists** |
| May 2, 2024 | **AI EDITING TOOLS** — Auto-Trim · **Remove Filler Words** · **Remove Silences** · Auto-Cut Start & End |
| May 8, 2024 | **TEXT-BASED EDITING** — "Edit videos by editing text" |
| May 17, 2024 | **TELLA PREMIUM** — logo, colour scheme, custom domain |
| May 30, 2024 | **Custom domains** |
| Jun 2024 | **Public playlists** |
| Jul 31 – Aug 4, 2024 | **Subtitles in the editor** · **60 FPS export** · **Subtitles 2.0** (inline edit, 2 new styles) |
| Aug 2024 | **Automatic AI Titles** |
| Sep 24, 2024 | **AUTO ZOOM v1** (Mac-only) · always-on 60 FPS recording |
| Oct 2024 | **TELEPROMPTER** ("completely invisible in screen recordings") · **internal/system audio on Mac** · camera swap mid-recording |
| Dec 2024 | **Fast Exports** ("Hour-long videos in under 3 minutes") · **Teams** |
| Feb 2025 | **Password-protected videos** · Chrome extension Manifest V3 · editor performance |
| Jun 2025 | Team collaboration (**"only one editor allowed to edit at a time"**) · playlist passwords · **upload limit 1GB → 5GB** · **"over 40 new layouts"** |
| Jul 10, 2025 | **AUTO LAYOUTS v1** — "What took 30 minutes now takes 30 seconds" · revamped screen cropping · **custom mic audio delay (XLR)** |
| Jul 22, 2025 | **AUTO CUT** — "finds mistakes, repeated lines, interruptions … removes them with a single click" · **pausing (Mac)** |
| Aug 22, 2025 | Transcript clips ("Copy to new video") · Thai · account deletion |
| Aug 26, 2025 | **STUDIO VOICE** — "like having an AI-powered sound engineer" · AI chapters · viewer transcripts · view page redesign |
| Aug 29, 2025 | **Single-key editor shortcuts** (C, Z, B) |
| Sep 5 & 24, 2025 | **AUTO ZOOM v2** — new algorithm, style presets, animation settings, drag-to-add, copy/paste zooms · **RAW file downloads** |
| Oct 24, 2025 | **LAYOUTS V2** — "Adding a layout is now a single action: click-and-drag" · editor playback speed · **command menu** · copy chapters for YouTube |
| Nov 2025 | **CUSTOM LAYOUTS** (save/reuse/rename/update/delete) · custom keyboard shortcuts (Mac) · quick link sharing (**L**) |
| **Dec 2025 — "12 Days of December"** | Comments redesign (threaded, timestamped) · **Squircles** · **Timelapse exports (1.2×–8×)** · **Transcript dictionary + Find & Replace** · **Loom migration tool** · **Background music** · **QUICK MODE** · **Public API + MCP** · Playlist organization · **Trash (30 days)** · **Auto-generated chapters** · **Blur & Highlight** |
| Jan 2026 | **AI Document Generation** · **Logo watermark** · Google Workspace embeds · animated previews · audio-only + clip + raw downloads · session management |
| Feb 2026 | **ANALYTICS launch** · **Dark mode** · **Notion + Linear integrations** · list view + keyboard shortcuts |
| Mar 2026 | **Camera background blur (web)** · **Reactions** · workspace creation · workspace backgrounds · in-app support portal |
| Apr 2026 | **New tella.com** · **NEW EDITOR DESIGN — "toolbar now lives on the left side" + persistent transcript sidebar on the right** · Side-by-side 50/50 · TV Presenter full-frame variants · Intercom · **AI support assistant** · **9-position camera-bubble 3×3 grid** · view-page background colour · view webhooks |
| May 2026 | **AUTO LAYOUTS v2** (portrait/square, structured styles, AI image B-roll) · **Clip API** · **upload via API** · social safe zones · **smarter silence detection (voice activity detection)** · second CTA · clips in media library |
| Jun 2026 | Chrome extension rebuild (**resolution pickers**, quick mode) · **Studio Voice per clip** · vertical 50/50 · transparent (alpha) uploads · **B-roll on every clip type** · static captions / word-by-word toggle · **self-serve trial extension** · restore removed clips · analytics out of beta |
| Jul 2026 | **Video tags** · **self-serve SSO/SCIM ($125/mo)** · **batch export** · camera cropping · **mobile recording** · **transcript search + AI search** · **AUTO CANVAS** · **redesigned timeline** · **Windows app: pause/resume + Auto Zoom + teleprompter** · **Variable fonts** · **PERSPECTIVE LAYOUT (3D tilt)** · **raw recordings with cuts** · skills directory · sound-effect volume |
| **Aug 4, 2026** | **TEXT LAYERS** — "Add titles, labels, captions, and callouts directly on top of your recording." |
| Aug 2026 | **Sound effects library** (Interface/Transitions/Reactions/Atmosphere/Everyday) · **custom fonts** · "Browse all layouts (dozens)" · background+borders video-wide · **Effect panel renamed to "Overlay"** · **text overlay backgrounds (Regular/Squircle + shadow)** · **ANIMATED CURSORS** (style, size, smoothing, click ripples, fade, return-to-start, motion blur, shrink-camera-during-zoom) · **multi-layer overlay editing** (multi-select, group move/split/copy, drag between tracks, alignment guides) · **mute a clip** · adaptive auto-zoom default · rebuilt recorder toolbar (camera settings popover, resizable teleprompter, 120/160/200 wpm) · **tella.com/tools** free tools · faster embeds · media library API · **Tella in Claude's Connector Directory** |
| **Sep 4, 2026** | Join your team's workspace (domain matching) · **Storyboards in API/MCP (16-frame)** · **batched video edits (up to 200 per call)** · **auto-apply zooms after recording** · **video overlays at full length** · **cursor spring controls (Movement tilt + Click spring)** |

## C.2 Notable engineering benchmarks Tella has published
- **Export speed (Dec 2024):** *"Hour-long videos in **under 3 minutes**, and quick 5-minute videos in **sub 30 seconds**."*
- **Embed weight (Aug 2026):** *"An idle embed downloads roughly **a third** of what it used to."*
- **Export A/V sync (Aug 2026):** fixed a **2-frame** audio/video drift.
- **API batch limit:** up to **200** edits per `apply_video_edits` call.
- **Background music slider:** exponential curve tuned for the *"typical **3–5%** range"*; API default volume **0.2 (20%)**.

## C.3 Desktop-app engineering details worth copying
**Mac app**
- Records **mouse AND keyboard input** alongside screen/camera/mic (v1.28), and **cursor types** (v1.81) — that's how the animated cursor renders the correct macOS artwork.
- **Per-device microphone delay in milliseconds** (v1.61) — solves XLR-mic-through-an-interface sync.
- **Audio loopback app support**: WaveLink, RODE Connect, MotivMix; can **exclude specific apps** from audio loopback and screen-recording overlays (e.g. Grammarly).
- Warns on: **macOS Voice Isolation enabled**, **virtual webcam in use**, **Low Power Mode**, **low disk space**, **720p camera**, **MacBook Pro M4 built-in camera**, **no display attached**.
- **Paused time does not count toward the recording limit** (v2.13).
- Upload Activity window (**Cmd+U**), auto-retry on failed credentials, resumes if credentials expire mid-upload.
- Recording always stops locally even if the network fails.

**Windows app (Beta)**
- **Choose your video encoder**; **quality presets Low/Medium/High/Ultra**; **manual frame-rate control**; **software-encoder fallback** when hardware encoding is unavailable.
- **Virtual camera support.**
- Warns that *"recording 4K screen plus camera together may overload an integrated GPU."*
- Camera **stall detection**; degrades gracefully on dropped frames; forces the colour sensor so Windows Hello IR cameras don't record black-and-white.
- Stays in the tray on close so uploads finish.

---
---

# APPENDIX D — MARKETING COPY BANK (verbatim, for reference/positioning)

## D.1 Positioning
> "Tella is an all-in-one screen recorder with AI video editing, that lets startups and entrepreneurs create quick video messages, social demos, and long-form videos without switching apps. **Recording, editing and sharing in one tool.**"

Meta: *"Your all-in-one screen recorder, to create incredible product demos, tutorials, courses, for Mac & Windows."*
Social proof: *"trusted by your favourite creators, like Jay Clouse, Dickie Bush and Shubham Sharma — and leading businesses, like JCDecaux, Pleo, and Hubstaff."*

Three pillars:
- **"Flexible recording:** Record your screen, camera or both at the same time. Record in the browser, with our Chrome extension, or native macOS app."
- **"AI-powered editing:** Let Tella do the editing for you with automated editing tools like Auto Cut, Auto Zoom, Auto Layouts and Studio Voice. Style your video with branding, beautiful backgrounds and animated subtitles."
- **"Powerful sharing:** Share your video instantly as a link, embed it into your site or docs, and add extra security with password protection. Publish to other platforms like YouTube, X or LinkedIn by exporting in up to 4K resolution and 60 frames per second."

## D.2 Editor page headlines
- **"Edit with speed and precision"** / *"A timeline editor built for speed. Trim, rearrange, and polish your videos with AI-powered tools that handle the tedious work for you."*
- **Dynamic layouts** — *"Switch between layouts on the fly. Side-by-side, picture-in-picture, full screen and more."*
- **Edit with text** — *"Time's up for the timeline. The transcript era is here. Edit your video just like a document."*
- **Audio enhancement** — *"Studio-quality sound in one click. Remove background noise, normalize levels and more."*
- **Remove filler words** — *"You can um and ah all you like, no one will ever know. Cut every filler word with just a click."*
- **Automatic zoom effects** — *"Tella automatically adds smooth zoom effects to your screen recordings to highlight clicks."*
- **Blur sensitive info** — *"Blur out passwords, emails, or anything sensitive with a click."*
- Design philosophy: *"Beginner friendly · Advanced control · Designed for speed · AI powered edits"*

## D.3 Recorder page
- **Teleprompter** — *"Stay on topic with our invisible teleprompter. No one will know you're reading from a script."*
- **Camera preview** — *"Monitor your camera preview while you record so you never worry about how you look on camera."*
- **Instant upload** — *"Your video is uploaded while you record. So when you're done it's ready to edit or share."*
- **Pause** — *"Pause your recording at any time and pick up right where you left off."*
- **System audio** — *"High quality system audio capture. Perfect for screen recording videos, music and other audio."*
- **Clips** — *"Record your video in smaller clips that are automatically combined. Re-do, re-arrange or remove clips after recording."*

## D.4 The four AI tools — full mechanism copy `[MKT]`
**AUTO CUT** — five sub-capabilities, verbatim:
- *"Remove Silences Automatically — Tella analyzes the recording's audio and transcript to find all the silences. Users set a minimum duration for a silence to be removed."*
- *"Remove Filler Words Automatically — …to find filler words and hesitation sounds, such as 'um', 'ah', 'uh' and others."*
- *"Remove Buffers Automatically — 'Buffers' are silent parts at the start and end of a video. At the start … when a creator might collect their thoughts before speaking. At the end … when the creator stops speaking and they look for the stop button in the Tella UI."*
- *"Find and Remove Mistakes — Tella uses AI to find mistakes such as repetitions, restarts, and other moments that disrupt the video's flow."*
- *"Edit with the Transcript — Edit videos by editing the transcript."*

**AUTO ZOOM**
- *"Zoom on clicks — Zooms are added automatically based on where users click in their screen recording. Zoom effects pan around the screen to follow the cursor's movement."*
- *"Style presets — …subtle, moderate and intense. Subtle adds shallow zooms, less frequently and intense adds deep zooms, frequently."*
- *"Fine tune — Users can adjust a zoom's scale from **100% to 350%**."* ← confirms the 1.0–3.5 API range
- *"Turn any screen recording into eye catching content with Auto Zooms. Highlight small text and important details."*

**AUTO LAYOUTS — the mechanism, verbatim (most useful single quote in the whole corpus):**
> *"Auto Layouts analyzes every second of your video to figure out the right edit, every time. It looks for **speech, gestures, eye contact** and more to determine when to emphasize the camera. It checks for **screen activity, cursor movement**, and other signals to determine screen emphasis."*
> *"Users get expert edits throughout their videos, e.g. intros, outros, cutaways, punch-ins and more."*

**STUDIO VOICE**
> *"Tella uses state-of-the-art AI models to enhance audio quality. It sends the audio track to the AI model to be enhanced. Once the enhanced version is ready the video is updated with the new audio. Users can toggle between the enhanced audio and the original. When additional video clips are added to the video Tella will automatically enhance the audio of the new clips to match the rest of the video."*
> *"There's no need to purchase expensive equipment to get professional-sounding audio."*
(Also called **"Studio Sound"** in the API/MCP surface, and "AI audio enhancement" in the pricing table.)

## D.5 Legacy SEO feature-page taglines (`/features/*`, stamped "Jul 30, 2025" — stale, describe an older editor)
| Page | Sub-headline |
|---|---|
| Video Clips | "No more single take — Save time by recording your video in multiple clips." |
| Zoom Effects | "Highlight VIP(parts) — Zoom in on your screen when necessary." |
| Multi-Layouts | "How the pros do it — Talking head, screen only, side by side...in one video." |
| AI Editing | "Magically trimmed — What used to take hours now take seconds." |
| AI Video Title | "Unique every time — No more 'My video' and other default generic titles." |
| Automated Subtitles | "Just like magic — Automatically generate transcripts for your videos, correct typos and pick the right subtitle style." |
| Custom Backgrounds | "No more boring screen recordings — Colored, gradient, image, animated backgrounds with Tella." |
| Transitions | "Keep it moving — Get viewers engaged with camera & screen transitions." |
| Splitting | "Cut it out — Slide and dice your videos in Tella." |
| Trimming | "No more hums — Remove filler words in seconds." |
| Cropping | "Remove the clutter — Crop unecessary parts of your screen for a better video." |
| Reusable Video Clips | "Don't record it again — Reuse video clips and save time with Tella." |
| Speaker Notes | "Never lose the plot — Add your script and talking points in Tella speaker notes." |
| 4K Exports | "The highest quality — Download your Tella videos in 4K and 60 FPS." |
| CTA Buttons | "Drive action — Get your viewers to do that next thing: purchase, signup, contact, etc." |
| Custom Domain | "Keep your viewers on your website — Feature your videos on your domain, without hosting them." |
| GIF Thumbnail | "For the love of Gif — Tella make your videos more shareable & increases clicks." |

## D.6 Overlays page `[MKT]` (`/overlays`)
> *"Transform your videos with text layers, image overlays, other videos, sound effects and more."*
- *"Add text & titles — Pick different fonts, colors, background styles, shadows and more."*
- *"Add images & videos — Upload images, videos and GIFs. Save them in your Media Library for easy access on any video."*
- *"Sound effects — Use the sound effect library, upload your own, or generate with AI."*
- *"Edit overlays with agents — Connect the Tella MCP and let your agents upload media, then add, position, resize, and retime overlays."*
- *"Multi-track editing — Edit overlays with a multi-track timeline to create richer designs and complex sequences."*
- *"Animations — Easy-to-use intro and outro animations for all overlay types."*

---

# APPENDIX E — CONTRADICTIONS & STALE COPY (do not be misled)

1. **Recording length** — `/teams/llms.txt` still says *"2-hour recording cap per clip"*. Pricing, the recorder page and the help docs all say **6 hours**. History: 2-hour limit added Sep 2024 (Mac v1.28) → removed for active subs Nov 2025 (v1.79) → **6-hour limit for paid users** Mar 2026 (v2.13). **6 hours is current.**
2. **Free plan** — `/features/custom-branding` FAQ says branding is on *"Free, Pro and Premium plans."* There is **no free plan**; only a 7-day Pro trial.
3. **`/premium` page is stale** — still markets analytics, 60 FPS export and advanced sharing as *"Coming soon"* and references an "early bird subscription."
4. **Auto Layouts B-roll default flipped** — "on by default" (29 May 2026) → **off by default** in the current docs.
5. **All `/features/*` pages are legacy SEO** — timestamped "Jul 30, 2025", and describe an *older editor* ("click on 'Trim'", "click on 'Zoom' in the **right** sidebar"). The current editor has the toolbar on the **left** (redesigned 16 Apr 2026) with Setup / Cut / Layout / Zoom / Overlay / Adjust / Style / Subs / Audio, and the **transcript sidebar on the right**. `/features/*.md` and `/features/*/llms.txt` both 404 — these pages exist only as HTML.
6. **Analytics gating** — the docs say vaguely "some advanced drill-down views are paywalled"; the **pricing table is the precise version** (Pro = Last 5 individual viewers / Top 5 traffic sources / Top 5 locations / 30 days history).
7. **Auto Zoom preset naming has drifted** — Sep 2025 shipped "Subtle, Moderate, or Energetic"; the current set is **Adaptive (default), Subtle, Moderate, Intense**. The API still uses `slow | medium | fast`.
8. **"Perspective" layout ambiguity** — the help doc describes *"Perspective side-by-side — angles your camera and screen toward each other, with your camera in front where the panels meet"* (which reads like `side-by-side` + `style: overlap`), but the **31 Jul 2026 changelog** announces a *"New **Perspective** layout (3D tilt on camera + screen)"* as a distinct addition. **NOT FULLY RESOLVED PUBLICLY** — `[INFERRED]` it is most likely a separate preset family with a 3D transform that the public API does not expose (consistent with `ClipLayout.layout` being `null` for layouts "not expressible in the public structured shape").
9. **`/updates`** 307-redirects to a 404. `/media` serves the `/overlays` component set.
