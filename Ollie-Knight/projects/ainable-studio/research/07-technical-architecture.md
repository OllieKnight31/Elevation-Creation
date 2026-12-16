# Tella Clone — Technical Architecture

**Research date:** 2026-09-07
**Target machine:** macOS 26.5.1 (Tahoe, build 25F80), Apple Silicon (arm64), Node v22.14.0, npm 10.9.2
**Verified locally:** Chrome 152.0.7977.77, ffmpeg 8.0.1 (`~/.local/bin/ffmpeg`, GPL, with `h264_videotoolbox` / `hevc_videotoolbox` / `prores_videotoolbox`), ffprobe at `/opt/homebrew/bin/ffprobe`, Swift 6.3.2 + Command Line Tools at `/Library/Developer/CommandLineTools`, faster-whisper 1.2.1 (Python). **No Rust toolchain installed** (`cargo`/`rustc` not found).

Displays on this machine (as reported by ScreenCaptureKit): `Display 1` 1440x900 primary, `Display 2` 1280x800, both `backingScaleFactor = 2.0`. **Real capture resolution of Display 1 is 2880x1800.** Remember that everywhere.

> **How to read this doc.** Everything marked ✅ VERIFIED was executed on this machine during research, with the command and output reproduced. Everything marked ⚠️ UNVERIFIED is from documentation or third-party reports and should be re-checked before you depend on it.

---

## 0. TL;DR — the recommendation

Build **an Electron 44 desktop app whose entire UI is a normal Vite + React web app served over `http://localhost`**, with capture handled by a **self-owned Swift helper binary** (ScreenCaptureKit + a global mouse tap), compositing done in **WebGL2 in a canvas**, and export via a **two-tier pipeline: WebCodecs `VideoEncoder` for fast in-app exports, bundled `ffmpeg` for final/ProRes/4K masters**.

The single decision that drives all of this: **a pure browser page cannot see the mouse outside its own window.** Cursor-position and click data is the raw material for auto-zoom — it is Tella's and Screen Studio's entire trick — and there is no browser API that provides it. That one fact eliminates Option 1 for the headline feature, and everything else follows.

Because the UI is just a web app talking to a local HTTP/WebSocket daemon, **you get "a command *and* localhost" for free**: `npm run dev` gives you the editor at `http://localhost:5173` in Chrome, and the same code loads inside Electron when you want the floating record toolbar. You are not locked into Electron; it is a shell you add, not a framework you marry.

---

## A. Screen capture on macOS

### A.1 The browser route — `getDisplayMedia()`

What Chrome 152 on macOS 26.5 actually gives you:

| Capability | Reality |
|---|---|
| Resolution | You get the **logical** surface, and Chrome will happily hand you a downscaled stream. You must ask for pixels explicitly and even then it is a *hint*, not a guarantee. |
| Frame rate | `frameRate: {ideal: 60}` is a hint. Chrome throttles hard when the tab is backgrounded or the machine is thermally limited. No guarantee. |
| Cursor | Captured/omitted via the `cursor` constraint — but you only get it **burned into the pixels**. You get no coordinates. |
| System audio | ✅ Possible on this machine (Chrome 141+ on macOS 14.2+), but **only if the user ticks a checkbox in the picker**, and only for `monitor` surfaces. `systemAudio: "include"` is a hint that Chrome may ignore. |
| Tab audio | Reliable, but covers **only that one Chrome tab**. Audio from any native app is not captured. |
| Permission flow | Chrome shows its own picker every time. macOS TCC "Screen & System Audio Recording" is granted to **Google Chrome**, not to your app. |

```js
// The most you can ask for. Every value here is a HINT.
const stream = await navigator.mediaDevices.getDisplayMedia({
  video: {
    displaySurface: "monitor",
    frameRate: { ideal: 60, max: 60 },
    width:  { ideal: 3840 },
    height: { ideal: 2160 },
  },
  audio: { suppressLocalAudioPlayback: false },
  systemAudio: "include",       // Chrome 105+ — hint only
  monitorTypeSurfaces: "include", // Chrome 119+
  selfBrowserSurface: "exclude",  // Chrome 107+ — don't offer our own tab
  surfaceSwitching: "include",    // Chrome 107+
});

// Always read back what you ACTUALLY got, never assume:
const s = stream.getVideoTracks()[0].getSettings();
console.log(s.width, s.height, s.frameRate, s.displaySurface);
```

**The disqualifying gaps, in order of severity:**

1. **No global cursor coordinates.** Not "hard" — *impossible*. There is no API. This kills click-driven auto-zoom.
2. **System audio is a coin flip** — user-dependent, picker-dependent, and silently absent (you get a stream with no audio track and no error).
3. **A permanent Chrome picker + a blue "sharing" bar** in every recording session. Tella-grade UX this is not.
4. **`MediaRecorder` output is variable-frame-rate WebM with broken duration metadata** (see F.4).

**Verdict:** excellent for a v0 prototype and for the *camera* stream (`getUserMedia` is fine). Not viable as the screen-capture engine.

### A.2 The native route — ScreenCaptureKit

ScreenCaptureKit (`SCStream`, macOS 12.3+) is what Tella, Screen Studio, Cap and CleanShot all use. It gives you what the browser cannot:

- **Native retina pixel resolution** — ✅ VERIFIED 2880x1800 out of a 1440x900 logical display.
- **True system audio**, mixed by the OS, no virtual audio driver (no BlackHole/Soundflower needed) — macOS 13+.
- **Per-window and per-application capture**, including *excluding* windows — this is how you keep your own recording toolbar out of the shot.
- **Cursor inclusion/exclusion as a stream property** — record clean, draw your own cursor later.
- **Dynamic reconfiguration** of resolution/fps/pixel format mid-stream without tearing down.
- **HDR capture** (macOS 15+, `SCCaptureDynamicRange`, 10-bit YCbCr).
- **Explicit pixel format and color space** control.

`AVCaptureScreenInput` is the deprecated predecessor — do not start there. The `screencapture` CLI is genuinely useful as a zero-code fallback:

```bash
# ✅ VERIFIED on this machine: produced 2880x1800 H.264, 4.1s
screencapture -v -V 5 -D 1 out.mov
#  -v  video     -V <secs> duration     -D <n> display index
```

> ⚠️ **The retina trap.** `SCDisplay.width`/`.height` are **logical points**. If you set `SCStreamConfiguration.width/height` to those values you silently get a half-resolution capture. Always multiply by the display's scale factor:
> ```swift
> let mode = CGDisplayCopyDisplayMode(display.displayID)!
> let scale = mode.pixelWidth / mode.width   // 2 on this machine
> config.width  = display.width  * scale     // 1440 * 2 = 2880
> config.height = display.height * scale     // 900  * 2 = 1800
> ```

### A.3 ⚠️ The finding that will bite you: ScreenCaptureKit is frame-on-change (VFR)

This is the single most under-documented fact in this whole space, and it is **✅ VERIFIED empirically**:

```
# 6-second ScreenCaptureKit capture requested at 30 fps, actual output:
nb_frames=128   duration=7.566667   avg_frame_rate=3840/227  (= 16.9 fps)
frame pts_time: 0.000 0.033 0.050 0.100 0.133 0.167 0.200 2.017 2.050 2.083 ...
                                                    ^^^^^^^^^^^^^
                                          a 1.8-SECOND GAP with no frames
```

ScreenCaptureKit **only emits a frame when the screen content actually changes.** A static screen produces no frames at all. Apple's own `screencapture -v` shows the same behaviour (`r_frame_rate=60` but `avg_frame_rate=40.5`).

**Consequences you must design around:**

- Your player/editor must **hold the last frame** across PTS gaps rather than assuming frame N is at time N/fps.
- Never index frames by `frameIndex * (1/fps)`. Always work in **PTS seconds**.
- Before export, **normalise to constant frame rate**:
  ```bash
  ffmpeg -i capture.mov -fps_mode cfr -r 60 -c:v h264_videotoolbox -b:v 20M normalised.mov
  ```
- Alternatively set `SCStreamConfiguration.minimumFrameInterval` and accept duplicate frames, but CFR-ing once at export is cheaper and cleaner.

### A.4 Node bindings for ScreenCaptureKit — the 2026 landscape

Verified via `npm view <pkg> version time.modified` on 2026-09-07:

| Package | Version | Last publish | Verdict |
|---|---|---|---|
| `aperture` | 7.0.0 | **2024-03-27** | ⚠️ **Stale ~2.5 years.** Sindre Sorhus' lib behind Kap. Kap itself is effectively dormant. Do not build on it. |
| `node-mac-recorder` | **2.24.11** | **2026-09-05** (2 days ago) | ✅ Actively maintained, MIT, ScreenCaptureKit-based, and **it has a cursor+click tracker built in**. The most interesting option — but see the caveats below. |
| `screencapturekit-audio-capture` | — | — | ⚠️ Audio only, per-app. Narrow. |
| `node-macos-system-audio-recorder` | — | — | ⚠️ Audio only. |
| `mac-audio-capture` (sparticleinc) | — | — | ⚠️ Audio only, CoreAudio. |
| Electron `desktopCapturer` | Electron 44.2.0 (2026-09-04) | current | Chromium's own capture — same limits as the browser, plus it can bypass the picker. Still **no cursor coordinates**. |

#### `node-mac-recorder` — I installed and tested it. Here is the honest report.

✅ **VERIFIED working on macOS 26.5.1 / Node 22 / arm64.** It compiled from source via node-gyp (needs Xcode CLT, takes ~2-4 minutes) and produced a real recording.

What worked:

```js
const MacRecorder = require("node-mac-recorder");
const r = new MacRecorder();

await r.checkPermissions();
// ✅ { screenRecording: true, accessibility: true, microphone: true }

await r.getDisplays();
// ✅ [ {id:1,name:"Display 1",width:1440,height:900,x:0,y:0,isPrimary:true},
//      {id:2,name:"Display 2",width:1280,height:800,x:0,y:-800,isPrimary:false} ]

await r.getCameraDevices();
// ✅ FaceTime HD Camera (1280x720@30) + "Oliver's iPhone Camera" (1920x1440@60, Continuity)

await r.getAudioDevices();
// ✅ MacBook Pro Microphone (default), SpeakerAmp, ZoomAudioDevice, iPhone Microphone

await r.getWindows();
// ✅ 19 windows with real titles + app names + bounds
//    (titles are only visible WITH screen-recording permission — good permission smoke test)
```

Actual recording (✅ VERIFIED output: **2880x1800 H.264 yuv420p, retina-native**):

```js
// NOTE: absolute path is MANDATORY (see gotcha below)
await r.startRecording("/Users/you/recordings/clean.mov", {
  displayId: 0, frameRate: 60, quality: "high",
  captureCursor: true, includeSystemAudio: true, includeMicrophone: false,
});
const res = await r.stopRecording();
// { code:0, outputPath:".../clean-1788758980621.mov",
//   audioOutputPath:..., cameraOutputPath:..., recordingTime:6.152,
//   sessionTimestamp:1788758980621, syncTimestamp:1788758980853 }
```

**⚠️ Gotchas I hit, all verified:**

1. **Relative output paths silently fail.** `startRecording("./out.mov", …)` returns `{code: 0}` and a plausible `outputPath`, and **writes nothing to disk**. Absolute paths work. This cost me three test cycles. Always `path.resolve()`.
2. **It renames your file.** You ask for `clean.mov`, you get `clean-1788758980621.mov`. Read `result.outputPath`, never assume.
3. **Audio and camera come out as *separate files***, not muxed. You must combine them yourself (which is actually what you want for an editor — see C).
4. **Cursor-type detection is broken on macOS 26.** It logs `⚠️ Failed to load CGSCopyCurrentCursorName (CGS/SLS) symbol` — Apple removed the private API. `cursorType` will always report `"default"`. Cosmetic; positions and clicks still work.
5. **Cursor capture leaks state across processes.** After a crashed run I got `Cursor capture is already running` on the next start. You need `pkill` cleanup or a lockfile.
6. **It is a single-maintainer package** (aslanon) at v2.24.11 with a fast release cadence. That cadence is a good sign for liveness and a bad sign for stability.
7. Its `getDisplays()` returns **logical points** (1440x900) with `y:-800` for the secondary display — i.e. **top-left origin**, whereas AppKit's `NSScreen.frame` for the same display is `(0, 900, 1280, 800)` — **bottom-left origin**. Two coordinate systems in one stack. See A.6.

**Its cursor tracker output format** (✅ verified, richer than the README documents):

```json
{
  "x": 518, "y": 875,
  "timestamp": 6861,              // ms since recording start
  "unixTimeMs": 1788757824886,    // wall clock — use this to sync to video
  "cursorType": "default",        // always "default" on macOS 26 (broken)
  "type": "move",                 // move | mousedown | mouseup | rightmousedown | rightmouseup
  "coordinateSystem": "global",
  "recordingType": "display",
  "displayInfo": { "displayId": 1 }
}
```

**My verdict on `node-mac-recorder`:** use it to get to a working prototype in days rather than weeks, but **treat it as replaceable**. It is MIT-licensed and is a thin Swift/Obj-C wrapper — plan to fork or replace it with your own helper (A.5) once the product shape is settled. Do not let its API leak into your app code; hide it behind your own `capture` interface from day one.

### A.5 The recommended capture core: your own Swift helper binary

~300-500 lines of Swift gets you a binary you fully control, with no dependency risk, that does capture *and* input tracking in one process with one clock. This is what Screen Studio and Cap effectively do.

✅ **VERIFIED: Swift 6.3.2 compiles this on the target machine with plain `swiftc`, no Xcode project, no Rust.**

```bash
swiftc -O -o tella-capture tella-capture.swift    # ✅ builds in ~2s
```

The helper speaks **NDJSON on stdout** (events) and takes JSON commands on stdin — trivially consumable from Node, and framework-agnostic:

```swift
import Cocoa
import CoreGraphics

// --- Global mouse tracking. Emits NDJSON: one event per line. ---
let t0 = CFAbsoluteTimeGetCurrent()
setbuf(stdout, nil)   // critical: line-buffer or Node sees nothing until exit

func emit(_ type: String, _ p: CGPoint) {
    let ms = Int((CFAbsoluteTimeGetCurrent() - t0) * 1000)
    print("{\"t\":\(ms),\"type\":\"\(type)\",\"x\":\(p.x),\"y\":\(p.y)}")
}

let mask: NSEvent.EventTypeMask = [
    .mouseMoved, .leftMouseDown, .leftMouseUp,
    .rightMouseDown, .rightMouseUp, .leftMouseDragged, .scrollWheel
]

NSEvent.addGlobalMonitorForEvents(matching: mask) { ev in
    let name: String
    switch ev.type {
    case .leftMouseDown:     name = "mousedown"
    case .leftMouseUp:       name = "mouseup"
    case .rightMouseDown:    name = "rightmousedown"
    case .rightMouseUp:      name = "rightmouseup"
    case .leftMouseDragged:  name = "drag"
    case .scrollWheel:       name = "scroll"
    default:                 name = "move"
    }
    emit(name, NSEvent.mouseLocation)   // bottom-left origin, logical points
}

RunLoop.current.run()
```

Consuming it from Node is boring, which is the point:

```js
import { spawn } from "node:child_process";
import readline from "node:readline";

const proc = spawn("./tella-capture", ["--track-input"]);
const events = [];
readline.createInterface({ input: proc.stdout })
  .on("line", (line) => { try { events.push(JSON.parse(line)); } catch {} });
```

### A.6 Mouse capture: the options, and the coordinate trap

| Approach | Needs Accessibility (TCC)? | Gives clicks? | Latency | Verdict |
|---|---|---|---|---|
| `NSEvent.addGlobalMonitorForEvents` (Swift) | **Yes** for reliable delivery | ✅ Yes | Event-driven, ~0ms | ✅ **Recommended.** Simple, no event-tap fragility. |
| `CGEvent.tapCreate` (CGEventTap) | **Yes** | ✅ Yes | Event-driven | More powerful (can modify/block events) but heavier; taps get *disabled by the OS* under load and must be re-armed. Overkill here. |
| `CGEvent(source: nil)?.location` polling | **No permission at all** | ❌ No | Poll interval | ✅ **Perfect fallback.** ✅ VERIFIED returns a valid `CGPoint` with zero permissions. Poll at 60Hz for position; you lose clicks. |
| Electron `screen.getCursorScreenPoint()` | No | ❌ No | Poll interval | Same as above but from JS. Fine for position-only. |
| `uiohook-napi` (1.5.5, 2026-03-21) | **Yes** | ✅ Yes | Event-driven | Maintained, cross-platform, saves you writing Swift. ⚠️ verify arm64 + Electron 44 N-API prebuilds before committing. |

✅ **VERIFIED on this machine:** `AXIsProcessTrusted() == true` for a process launched from the terminal (the terminal itself holds the grant), and the permission-free `CGEvent(source: nil)!.location` polling path returned live coordinates.

**Design it as a graceful degradation:** try the global monitor; if `AXIsProcessTrusted()` is false, prompt once via `AXIsProcessTrustedWithOptions([kAXTrustedCheckOptionPrompt: true])`, and meanwhile **fall back to 60Hz polling** so recording still works — you just get cursor-follow zoom instead of click-triggered zoom.

> ### ⚠️ The coordinate trap — get this wrong and every zoom is in the wrong place
>
> Three different coordinate systems are in play at once, ✅ verified on this machine:
>
> | Source | Origin | Units | Display 2 reported as |
> |---|---|---|---|
> | `NSEvent.mouseLocation` / `NSScreen.frame` | **bottom-left** | logical points | `(0, 900, 1280, 800)` |
> | `CGEvent.location` / Quartz | **top-left** | logical points | — |
> | `node-mac-recorder.getDisplays()` | **top-left** | logical points | `{x:0, y:-800, w:1280, h:800}` |
> | Your recorded video | top-left | **physical pixels** | 2880x1800 for a 1440x900 display |
>
> The conversion from an `NSEvent` point to a pixel in the recording of display `D`:
>
> ```js
> function globalPointToVideoPixel(pt, display, scale) {
>   //  pt: {x, y} from NSEvent.mouseLocation — BOTTOM-LEFT origin, points
>   //  display: {x, y, width, height} in points, TOP-LEFT origin
>   //  scale: backingScaleFactor (2 on this machine)
>   const primaryHeight = 900;                    // main display height, points
>   const topLeftY = primaryHeight - pt.y;        // flip Y to top-left origin
>   const localX = pt.x - display.x;              // make relative to this display
>   const localY = topLeftY - display.y;
>   return { x: localX * scale, y: localY * scale };  // → physical pixels
> }
> ```
>
> Write a unit test for this with real numbers from both displays. It is the highest-value 20 lines of tests in the project.

---

## B. Architecture options

### Option 1 — Pure browser web app (Next.js / Vite at localhost)

**What works:** camera via `getUserMedia`; the entire editor UI; WebGL compositing; WebCodecs export; transcript editing. Zero install, zero signing, `npm run dev` and you're live. Genuinely delightful DX.

**What breaks:**
- ❌ **No global cursor/click data — auto-zoom is impossible.** Disqualifying.
- ❌ System audio is user-dependent and silently absent.
- ❌ Chrome's picker + sharing bar in every session.
- ❌ No control over capture resolution or fps; no window exclusion (your own toolbar appears in the recording).
- ⚠️ `MediaRecorder` VFR/duration bugs (F.4).

**Effort:** Low (2-3 weeks to something usable). **Export quality:** Good (WebCodecs is hardware-accelerated). **Verdict: ❌ not for the headline feature.** Excellent as the *editor half* of the real thing.

### Option 2 — Electron desktop app ✅ RECOMMENDED

**What works:** everything. Main process is Node, so it runs your Swift helper / `node-mac-recorder` for ScreenCaptureKit capture and global input hooks. Renderer is Chromium 1xx, so you get WebGL2, WebGPU, WebCodecs, and `requestVideoFrameCallback` for the editor. Ship `ffmpeg` as a binary. Floating always-on-top frameless record toolbar, click-through overlays, global hotkeys, tray icon — all native and easy.

**What breaks / costs:**
- ⚠️ ~150-250 MB app bundle.
- ⚠️ Code signing + notarization + hardened runtime needed for distribution (**not needed for personal local use** — you can run unsigned).
- ⚠️ TCC prompt on first run, and macOS often requires an **app restart** after granting screen recording.
- ⚠️ Native modules must be rebuilt against Electron's ABI (`electron-rebuild`).

**Effort:** Medium. **Export quality:** Best available — WebCodecs *and* full ffmpeg. **Verdict: ✅ recommended.**

### Option 3 — Tauri 2 (Rust)

**What works:** genuinely excellent capture story. The `screencapturekit` crate is **v9.0.1, updated 2026-08-31, 1.52M downloads** (✅ verified via crates.io API) — safe Rust bindings with system audio, zero-copy IOSurface/Metal frame delivery, async. **Cap (cap.so) is the existence proof**: Tauri 2 + SolidStart + Rust media crates, doing exactly cursor-tracked auto-zoom. Bundle ~10-20 MB.

**What breaks / costs:**
- ❌ **No Rust toolchain on this machine** — `cargo` and `rustc` are not installed. Non-trivial ramp.
- ⚠️ Tauri uses **WKWebView**, not Chromium. WebCodecs support in WKWebView is materially weaker than Chrome's, which undermines the export strategy. ⚠️ UNVERIFIED for Safari 26 — must be tested before committing.
- ⚠️ You must write the compositor/renderer in Rust (wgpu) or accept the weaker webview.
- ⚠️ Cap is **AGPLv3** (with MIT carve-outs for `scap-*` and `cap-camera*` crates) — you can read it for reference, but copying it makes your project AGPL.

**Effort:** High. **Export quality:** Potentially the best, at the highest cost. **Verdict: ⚠️ the right answer if this becomes a shipped commercial product with a Rust-comfortable team. Wrong answer for getting something great on your own Mac soon.**

### The recommendation, and why

**Electron 44 + Vite/React UI + Swift capture helper + WebGL2 compositor + WebCodecs/ffmpeg export.**

1. **It is the only option that clears the auto-zoom bar at reasonable cost.** Option 1 can't do it at all; Option 3 can, but demands a Rust rewrite of everything.
2. **Chromium in the renderer is a real technical advantage, not just familiarity.** WebCodecs + WebGL2 + `requestVideoFrameCallback` is the best video-editing substrate available anywhere right now, and Tauri's WKWebView gives you a weaker one.
3. **It satisfies "a command or hosted on my machine" literally.** Structure the app so the UI is a plain web app against a local HTTP/WS daemon and you get both: `npm run dev` → editor in Chrome at `localhost:5173`; `npm run app` → the same UI inside Electron with the floating toolbar.
4. **It keeps the exit open.** The Swift helper is a standalone binary and the UI is a standalone web app. If you later want Tauri, you replace the shell and keep both.

**Build it in this order — each phase is independently useful:**

| Phase | Deliverable | Why this order |
|---|---|---|
| 0 | Swift helper: SCK capture + NDJSON input events | The riskiest, most differentiated piece. De-risk it first. |
| 1 | Node daemon + web editor at `localhost`, WebGL compositor, manual zoom keyframes | Proves the render pipeline in the browser with zero Electron. |
| 2 | Auto-zoom from click events | The headline feature. |
| 3 | WebCodecs export + ffmpeg master export | Ship-quality output. |
| 4 | Electron shell: floating toolbar, hotkeys, tray | Polish. Pure UX, no new risk. |
| 5 | Local transcription + transcript-driven cutting | The second headline feature. |

---

## C. Rendering / compositing pipeline

### C.1 The layer stack

Composite bottom-to-top, every frame:

```
1. Background        gradient / solid / image / blurred wallpaper
2. Shadow            large soft drop-shadow beneath the screen plate
3. Screen plate      screen video, rounded corners, inset, padded,
                     transformed by the current zoom/pan matrix
4. Cursor overlay    synthetic cursor drawn from tracked coords
                     (record with cursor OFF, draw your own — smoothed,
                      with click ripples, size-independent of zoom)
5. Camera bubble     circular-masked webcam, ring border, own shadow
6. Captions          word-timed text
```

The reason to record with the cursor **off** and draw your own is decisive: a burned-in cursor becomes a fat blurry blob when you zoom to 2.5x, and you can't smooth its motion or add click ripples. Drawing it yourself keeps it crisp at any zoom and is what makes Screen Studio's output look expensive.

### C.2 Compositor: WebGL2 in a canvas ✅ RECOMMENDED

**Why not 2D canvas:** `ctx.filter = "drop-shadow(...)"` and `roundRect` both work in Chrome, and for 1080p30 preview it's fine — but `ctx.filter` is CPU-bound and collapses at 4K. Use it for the *thumbnail/scrubber*, not the main path.

**Why not Remotion:** see C.5 — the licensing and the render model both work against you here.

**Why WebGL2:** one shader pass does rounded corners, shadow, gradient and the zoom transform together, at 4K60, on the GPU that is already decoding the video. `texImage2D` accepts a `<video>` element directly — zero-copy-ish upload.

The rounded-rect + shadow is a signed-distance-field fragment shader — this is the whole trick, and it is short:

```glsl
#version 300 es
precision highp float;
in  vec2 vUV;
out vec4 outColor;

uniform sampler2D uScreen;
uniform vec2  uPlateSize;     // px
uniform float uRadius;        // corner radius, px
uniform float uShadowSize;    // blur radius, px
uniform vec3  uBgTop, uBgBottom;

// Signed distance to a rounded box centred at origin
float sdRoundedBox(vec2 p, vec2 halfSize, float r) {
    vec2 q = abs(p) - halfSize + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
    vec2 p = (vUV - 0.5) * uPlateSize;
    float d = sdRoundedBox(p, uPlateSize * 0.5, uRadius);

    vec3 bg = mix(uBgBottom, uBgTop, vUV.y);            // gradient background

    float shadow = 1.0 - smoothstep(0.0, uShadowSize, d + uShadowSize * 0.35);
    bg = mix(bg, vec3(0.0), shadow * 0.45);              // soft drop shadow

    float inside = 1.0 - smoothstep(-1.0, 1.0, d);       // AA'd plate mask
    vec3 screenPx = texture(uScreen, vUV).rgb;

    outColor = vec4(mix(bg, screenPx, inside), 1.0);
}
```

Apply zoom/pan by transforming the UVs before sampling (a `mat3` uniform), not by scaling the geometry — that keeps the plate, its corners and its shadow fixed while the *content* zooms, which is the look you want.

### C.3 Smooth zoom — the actual math

**Auto-generating keyframes from clicks.** The algorithm every good tool converges on:

```ts
type ClickEvent = { t: number; x: number; y: number };   // seconds, video pixels
type ZoomKeyframe = { t: number; scale: number; cx: number; cy: number };

const CFG = {
  zoomScale:    2.0,   // how far in
  rampIn:       0.55,  // s, zoom-in duration
  rampOut:      0.70,  // s, zoom-out duration
  hold:         1.60,  // s, minimum dwell at full zoom
  clusterGap:   2.2,   // s, clicks closer than this merge into one zoom
  clusterRadius: 420,  // px, clicks farther apart than this don't merge
  leadIn:       0.25,  // s, start zooming BEFORE the click — critical for feel
};

function keyframesFromClicks(clicks: ClickEvent[]): ZoomKeyframe[] {
  // 1. Cluster nearby clicks in BOTH time and space
  const clusters: ClickEvent[][] = [];
  for (const c of clicks) {
    const last = clusters.at(-1);
    const ref  = last?.at(-1);
    const near = ref &&
      c.t - ref.t < CFG.clusterGap &&
      Math.hypot(c.x - ref.x, c.y - ref.y) < CFG.clusterRadius;
    if (near) last!.push(c); else clusters.push([c]);
  }

  // 2. One zoom envelope per cluster, centred on the cluster centroid
  const kf: ZoomKeyframe[] = [];
  for (const cl of clusters) {
    const cx = cl.reduce((s, c) => s + c.x, 0) / cl.length;
    const cy = cl.reduce((s, c) => s + c.y, 0) / cl.length;
    const start = cl[0].t - CFG.leadIn;
    const end   = cl.at(-1)!.t + CFG.hold;

    kf.push({ t: start,                 scale: 1,              cx, cy });
    kf.push({ t: start + CFG.rampIn,    scale: CFG.zoomScale,  cx, cy });
    kf.push({ t: end,                   scale: CFG.zoomScale,  cx, cy });
    kf.push({ t: end + CFG.rampOut,     scale: 1,              cx, cy });
  }
  return mergeOverlapping(kf);
}
```

**Two details that separate "looks cheap" from "looks like Tella":**

- **Lead-in.** Start the zoom ~250ms *before* the click. The viewer's eye should already be arriving as the click lands. Zooming after the click always feels reactive and late.
- **Never zoom to the raw click point.** Clamp the centre so the plate edges never leave the frame, otherwise you get black gutters:

```ts
function clampCentre(cx, cy, scale, W, H) {
  const halfW = W / (2 * scale), halfH = H / (2 * scale);
  return {
    cx: Math.min(Math.max(cx, halfW), W - halfW),
    cy: Math.min(Math.max(cy, halfH), H - halfH),
  };
}
```

**Interpolation.** Linear interpolation between keyframes looks robotic. Use an eased cubic Bézier — `cubic-bezier(0.22, 1, 0.36, 1)` (CSS `easeOutQuint`) is the sweet spot for zoom-in; symmetric ease-in-out for zoom-out:

```ts
// Solve a CSS-style cubic-bezier(x1,y1,x2,y2) for y at a given x, by Newton-Raphson.
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const A = (a: number, b: number) => 1 - 3 * b + 3 * a;
  const B = (a: number, b: number) => 3 * b - 6 * a;
  const C = (a: number) => 3 * a;
  const calc = (t: number, a: number, b: number) => ((A(a,b) * t + B(a,b)) * t + C(a)) * t;
  const slope = (t: number, a: number, b: number) => 3 * A(a,b) * t * t + 2 * B(a,b) * t + C(a);

  return (x: number) => {
    let t = x;
    for (let i = 0; i < 8; i++) {                  // 8 iterations is plenty
      const d = slope(t, x1, x2);
      if (Math.abs(d) < 1e-6) break;
      t -= (calc(t, x1, x2) - x) / d;
    }
    return calc(t, y1, y2);
  };
}

const easeOutQuint = cubicBezier(0.22, 1, 0.36, 1);

function zoomAt(time: number, kf: ZoomKeyframe[]) {
  const i = kf.findLastIndex(k => k.t <= time);
  if (i < 0) return kf[0];
  if (i >= kf.length - 1) return kf.at(-1)!;
  const a = kf[i], b = kf[i + 1];
  const raw = (time - a.t) / (b.t - a.t);
  const e = easeOutQuint(Math.min(Math.max(raw, 0), 1));
  return {
    scale: a.scale + (b.scale - a.scale) * e,
    cx:    a.cx    + (b.cx    - a.cx)    * e,
    cy:    a.cy    + (b.cy    - a.cy)    * e,
  };
}
```

**Cursor smoothing** deserves its own pass. Raw mouse data is jittery. Apply a one-euro filter or a simple exponential smoother, and **resample to your output frame rate** (the input events are irregular):

```ts
// Critically-damped spring — follows fast moves, kills micro-jitter.
function smoothCursor(pts, fps, stiffness = 120, damping = 22) {
  const dt = 1 / fps;
  let p = { ...pts[0] }, v = { x: 0, y: 0 };
  const out = [];
  for (let t = pts[0].t; t <= pts.at(-1).t; t += dt) {
    const target = sampleAt(pts, t);                  // linear interp of raw events
    for (const ax of ["x", "y"]) {
      const a = stiffness * (target[ax] - p[ax]) - damping * v[ax];
      v[ax] += a * dt;
      p[ax] += v[ax] * dt;
    }
    out.push({ t, x: p.x, y: p.y });
  }
  return out;
}
```

### C.4 Frame-accurate playback and export

**For preview:** drive from `video.requestVideoFrameCallback()`, which hands you the frame's real `mediaTime` — essential given the VFR problem in A.3.

```js
function pump(now, meta) {
  render(meta.mediaTime);      // use the REAL pts, never a frame counter
  video.requestVideoFrameCallback(pump);
}
video.requestVideoFrameCallback(pump);
```

**For export, do NOT seek a `<video>` element.** `currentTime = t` + waiting for `seeked` is slow (~30-100ms/frame → a 3-minute 60fps export takes 30+ minutes) and, with VFR input, lands on the wrong frame. Use **WebCodecs `VideoDecoder` + a demuxer** to get exact frames in order:

```js
import { Input, ALL_FORMATS, BlobSource } from "mediabunny";

const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
const track = await input.getPrimaryVideoTrack();
const sink  = track.canvasSink({ poolSize: 4 });

for await (const { canvas, timestamp } of sink.canvases()) {
  renderComposite(canvas, timestamp);   // your WebGL pass
  encoder.encode(new VideoFrame(outputCanvas, { timestamp: timestamp * 1e6 }));
}
```

### C.5 The alternatives, and why they lose here

**Remotion (`remotion` 4.0.521, published 2026-09-05).** Superb tool, wrong shape for this job, and the licence matters. ✅ **VERIFIED: Remotion is NOT MIT.** Its licence grants a **Free License** to individuals, non-profits, and **for-profit organizations with up to 3 employees**; anyone larger **must buy a Company License**. It also forbids modifying Remotion to sell a derivative of Remotion. For KNXGHT Ltd today that is almost certainly the free tier — but it is a headcount tripwire on a core dependency, and it would become a licence cost the moment the company grows past 3 people. Technically it also renders by driving headless Chrome and screenshotting frame-by-frame, then piping to ffmpeg — robust and deterministic, but slow, and it duplicates the compositor you already need for realtime preview. You'd build the shader pipeline *twice*. Skip it.

**ffmpeg `filter_complex` alone.** Great for the deterministic parts, bad for smooth keyframed zoom. The `zoompan` filter is notorious for **integer-rounding jitter** — it rounds the crop origin to whole pixels each frame, producing a visible stutter on slow zooms, and the common `d=1` workaround doesn't fix the rounding. Workarounds (supersampling to 4x then scaling down, or `crop` with `sendcmd`) are painful. Use ffmpeg for what it's excellent at — decode, encode, mux, CFR normalisation, audio — and do the visual compositing in your shader.

A useful reference for the *static* parts of the look (rounded corners + shadow + camera bubble), which is genuinely handy for a fast CLI path:

```bash
ffmpeg -i screen.mov -i cam.mov -filter_complex "
  color=c=0x1a1a2e:s=3840x2160:d=10[bg];
  [0:v]scale=3200:-1,format=rgba,
       geq=r='r(X,Y)':a='if(gt(hypot(max(0,48-X)+max(0,X-(W-48)),
                                     max(0,48-Y)+max(0,Y-(H-48))),48),0,255)'[plate];
  [bg][plate]overlay=(W-w)/2:(H-h)/2:format=auto[withplate];
  [1:v]scale=480:480,format=rgba,
       geq=a='if(gt(hypot(X-240,Y-240),240),0,255)'[bubble];
  [withplate][bubble]overlay=W-w-80:H-h-80[out]
" -map "[out]" -c:v h264_videotoolbox -b:v 30M out.mp4
```

**Skia / node-side canvas.** `@napi-rs/canvas` and `skia-canvas` are fine for stills but you'd be doing CPU compositing and losing the GPU you already have in the renderer. No reason here.

---

## D. Transcription / captions

**Recommendation: `whisper.cpp` shelled out from Node, with `faster-whisper` as the already-installed fallback.**

The requirement that decides it is **word-level timestamps**. Transcript-driven editing ("delete this word → cut that slice of video") is unimplementable without them.

| Option | Notes |
|---|---|
| **whisper.cpp** ✅ | ✅ **VERIFIED already installed on this machine: `whisper-cpp 1.9.2` via Homebrew, MIT**, binaries at `/opt/homebrew/bin/whisper-cli` (plus `whisper-server`, `whisper-stream`, `whisper-bench`). Metal-accelerated on Apple Silicon. No Python runtime in your app bundle — a big deal for Electron packaging. ⚠️ No models downloaded yet. |
| **faster-whisper 1.2.1** (✅ installed) | Excellent accuracy, `word_timestamps=True` supported. ⚠️ CTranslate2 on Apple Silicon is **CPU-only** — no Metal/MPS backend. Fine for a 10-min recording, but it drags your Python env into the app. Use it as the zero-setup fallback since it's already here. |
| **mlx-whisper / WhisperKit** | Apple-native (MLX / Core ML), genuinely fast on M-series. ⚠️ Worth benchmarking against whisper.cpp before committing; adds a Swift or Python dependency. |
| **API (OpenAI / Deepgram / AssemblyAI)** | Faster and more accurate, but breaks the local-first promise and sends the user's screen recordings off-machine. Offer as opt-in only. |

✅ **VERIFIED flags** (from `whisper-cli --help` on this machine). Note `-dtw` — DTW-based token-level timestamps are more accurate than the `-ml 1` hack and are what you actually want:

```bash
# Download a model first (one-off)
curl -L -o ggml-large-v3-turbo.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin

whisper-cli -m ggml-large-v3-turbo.bin \
            -f audio.wav \
            -dtw large.v3.turbo \   # token-level timestamps via DTW  ← preferred
            -sow \                  # split on word, not token
            -oj -ojf \              # JSON, full detail (per-token timings)
            -osrt -ovtt \           # subtitle sidecars
            -np                      # quiet
```

Other verified flags: `-ml N` (max segment length), `-wt N` (word timestamp threshold, default 0.01), `-owts` (karaoke script), `-t N` (threads), `--suppress-nst` (suppress non-speech tokens — useful for killing `[BLANK_AUDIO]` hallucinations).

Extract audio first — always mono 16 kHz, which is what Whisper wants:

```bash
ffmpeg -i recording.mov -vn -ac 1 -ar 16000 -c:a pcm_s16le audio.wav
```

**Transcript-driven cutting** then falls out naturally: each word carries `[start, end]`; deleting words produces a keep-list of time ranges; the exporter concatenates those ranges. Snap cuts to the nearest silence (±120ms) so you don't clip consonants.

---

## E. Storage + sharing

Keep every recording as a **self-describing project directory**. Never mutate the source capture — all edits are a JSON document over immutable media.

```
~/Movies/TellaClone/
  2026-09-07T14-32-11_untitled/
    project.json          # the ONLY thing edits touch
    screen.mov            # ScreenCaptureKit, retina, VFR — never modified
    camera.mov            # webcam, separate file
    system.wav            # system audio
    mic.wav               # microphone
    input.ndjson          # cursor moves + clicks + keystrokes
    transcript.json       # word-level timings
    thumb.jpg
    exports/
      final-1080p.mp4
```

```jsonc
// project.json — the edit document
{
  "version": 1,
  "duration": 184.32,
  "source": { "screen": "screen.mov", "scale": 2, "displayBounds": {...} },
  "timeline": { "cuts": [[0, 12.4], [15.1, 184.32]] },   // keep-ranges
  "zoom": { "auto": true, "keyframes": [...] },
  "style": {
    "background": { "type": "gradient", "from": "#1a1a2e", "to": "#16213e" },
    "padding": 96, "radius": 24, "shadow": { "blur": 80, "opacity": 0.45 }
  },
  "camera": { "shape": "circle", "size": 220, "position": "bottom-right" },
  "cursor": { "draw": true, "smoothing": 0.8, "clickRipples": true }
}
```

Because edits are pure JSON, **re-rendering at a different resolution is free** and you can version/undo trivially.

**Sharing (later):** the honest sequence is (1) export mp4 → drag anywhere; (2) a `share` command that uploads to S3/R2 and returns a URL; (3) a small Next.js page with an HLS player and view tracking. Do not build (3) until (1) is boring.

---

## F. Concrete dependency list and gotchas

### F.1 The stack

| Layer | Choice | Version (verified 2026-09-07) |
|---|---|---|
| Shell | `electron` | **44.2.0** (2026-09-04) |
| Build | `electron-vite` | **5.0.0** (2026-04-12) |
| Bundler | `vite` | **8.2.2** (2026-09-02) |
| UI | React 19 + TypeScript + Tailwind | current |
| Capture | **own Swift helper** (primary) | Swift 6.3.2 ✅ verified compiles |
| Capture | `node-mac-recorder` (bootstrap) | **2.24.11** (2026-09-05) ✅ verified works |
| Input hook | Swift `NSEvent` global monitor / `uiohook-napi` | **1.5.5** (2026-03-21) |
| Demux/mux/encode | **`mediabunny`** | **1.55.7** (2026-09-04) |
| Export (master) | bundled `ffmpeg` | **8.0.1** ✅ already installed |
| Transcription | `whisper-cpp` (brew) + `faster-whisper` fallback | **1.9.2** / **1.2.1** ✅ both installed |
| Signing | `@electron/osx-sign`, `@electron/notarize` | 3.1.x |

**On `mediabunny` over `mp4-muxer`:** `mp4-muxer` (5.2.2) and `webm-muxer` (5.1.4) are still fine, but their author has folded them into **`mediabunny`**, which does muxing *and* demuxing *and* hardware-accelerated encode/decode via WebCodecs across 25+ codecs, and is more actively developed (1.55.7, four days old vs. mp4-muxer's July 2025). Start on `mediabunny`.

### F.2 Export tiers

```js
// Tier 1 — fast in-app export, hardware VideoToolbox via WebCodecs
const encoder = new VideoEncoder({
  output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
  error:  (e) => console.error(e),
});
encoder.configure({
  codec: "avc1.640034",           // H.264 High @ L5.2 — needed for 4K60
  width: 3840, height: 2160,
  bitrate: 40_000_000,
  framerate: 60,
  hardwareAcceleration: "prefer-hardware",
  latencyMode: "quality",
});
// ALWAYS check first — silent fallback to software is the classic trap:
const { supported } = await VideoEncoder.isConfigSupported(config);
```

⚠️ WebCodecs hardware encode carries per-frame overhead in Chrome; third-party reports put it well below what ffmpeg achieves with the same VideoToolbox encoder. Benchmark both on real content before promising 4K60 realtime.

```bash
# Tier 2 — quality master via ffmpeg (also fixes VFR in the same pass)
ffmpeg -i composite.mov -fps_mode cfr -r 60 \
       -c:v h264_videotoolbox -b:v 40M -profile:v high \
       -c:a aac -b:a 192k -movflags +faststart final.mp4

# ProRes master for further editing
ffmpeg -i composite.mov -c:v prores_videotoolbox -profile:v 3 master.mov
```

### F.3 Gotchas — the verified ones first

1. ✅ **ScreenCaptureKit output is variable-frame-rate with multi-second gaps.** Verified: 128 frames over 7.57s when 30fps was requested, including a 1.8s gap. Always work in PTS; always CFR before export. **This will silently desync your audio if you ignore it.**
2. ✅ **Retina: logical points ≠ pixels.** 1440x900 display → 2880x1800 capture. Multiply `SCDisplay` dimensions by the scale factor or you get a half-res recording.
3. ✅ **Three coordinate systems** (AppKit bottom-left, Quartz top-left, video pixels). See A.6. Unit-test the conversion.
4. ✅ **`node-mac-recorder` silently no-ops on relative paths** and renames your output file. `path.resolve()` everything; read `result.outputPath`.
5. ✅ **`CGSCopyCurrentCursorName` is gone on macOS 26**, so cursor-*type* detection is dead. Positions and clicks are unaffected.
6. ✅ **Running screen capture from a sandboxed process fails silently.** Both `screencapture -v` and ScreenCaptureKit returned success and wrote nothing under the sandbox; identical code worked unsandboxed. Expect confusing zero-byte results in CI or restricted contexts.
7. **TCC screen-recording permission usually needs an app restart** after the user grants it. Detect with `systemPreferences.getMediaAccessStatus("screen")` and prompt the user to relaunch — do not just fail.
8. **Accessibility permission is separate** from screen recording, and is what gates global mouse *events*. Degrade to 60Hz polling if it's absent.
9. **Exclude your own windows from the capture** via `SCContentFilter`, or your record toolbar appears in the recording.
10. **Native modules need `electron-rebuild`** against Electron's ABI; the Node build won't load.

### F.4 The `MediaRecorder` bug, and the fix

If you use any `MediaRecorder` path (browser prototype, camera capture), you will hit this: **Chrome writes WebM without a duration** (it writes the header before it knows the length), so files report `duration: Infinity` and seek badly. It is also inherently VFR.

```js
// Symptom
video.duration; // Infinity
```

Fixes, in order of preference:

```bash
# Best: remux losslessly and write the cues to the front
ffmpeg -i in.webm -c copy -cues_to_front 1 out.webm

# Normalising to CFR at the same time
ffmpeg -i in.webm -fps_mode cfr -r 60 -c:v h264_videotoolbox -b:v 20M out.mp4
```

In pure-browser contexts, `fix-webm-duration` (1.0.6, ⚠️ last published 2024-07) patches the header client-side. **The real fix is not to use `MediaRecorder` for the master** — encode with WebCodecs and mux with `mediabunny`, where you control every timestamp.

### F.5 Signing and distribution

For **personal local use you need none of this** — run unsigned, grant TCC once. If you distribute:

- Hardened Runtime is mandatory for notarization.
- Electron needs exactly one entitlement exception: `com.apple.security.cs.allow-jit` (V8 JITs). Do **not** add `allow-unsigned-executable-memory` on Electron 12+ — it widens the attack surface for no benefit.
- Add usage descriptions to `Info.plist`: `NSCameraUsageDescription`, `NSMicrophoneUsageDescription`.
- Use `@electron/osx-sign` + `@electron/notarize` 3.1.x (the scoped packages; the old unscoped ones are dead).

---

## G. Open questions to resolve before committing

1. ⚠️ **WebCodecs 4K60 throughput in Electron 44 on this M-series Mac** — benchmark encode fps against `ffmpeg -c:v h264_videotoolbox` on identical input. If WebCodecs is much slower, make ffmpeg the default export path and keep WebCodecs for previews.
2. ⚠️ **`uiohook-napi` 1.5.5 on arm64 + Electron 44** — confirm prebuilds exist for the N-API version, or plan on the Swift helper from day one.
3. ⚠️ **`node-mac-recorder` under sustained long recordings** (20+ min, 4K60) — I only tested 6 seconds. Test for memory growth, dropped frames, and file-size behaviour before trusting it beyond the prototype.
4. ⚠️ **System-audio + mic + screen A/V sync** — the recorder writes three separate files; verify drift over a 10-minute recording and decide whether to correct with `sessionTimestamp` offsets or re-mux against a common clock.
5. ⚠️ **WKWebView/WebCodecs support** — only if Tauri gets reconsidered.
