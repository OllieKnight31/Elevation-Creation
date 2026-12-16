# tp-main: Teleprompter main-process lifecycle

Code reading only. No source file changed, no app launched, no API called.
Line numbers are `app/main/index.js` unless another file is named.
"Pre-existing" means the same flaw is in `backups/pre-teleprompter-api-20261205-1049.tgz`
(extracted to scratch and diffed); the teleprompter makes it newly visible or worse.

## Recording paths checked (pass/fail)

| # | Path | Teleprompter result | Verdict |
|---|------|--------------------|---------|
| 1 | In-app record: Recorder `begin()` shows it during countdown, then `record:start` | shown at 203 of Recorder.jsx, `reset:false` then `play` at 474-478 | PASS (see F6 for a load-hang edge) |
| 2 | quickRecord from Dock / Cmd+Shift+7 / Cmd+Shift+8 | shown at 647, plays at 476-477 | PASS on the happy path |
| 3 | Overlay countdown Cancel (Overlay.jsx:70 calls `record.stop()` with no session) | `stopRecording` returns null at 484; quickRecord loop keeps counting and STARTS the take anyway, script rolls | FAIL (F1) |
| 4 | Hotkey pressed again during the countdown (or Dock + hotkey, or API start during a take) | second `startRecording` throws "already running", catch at 658-659 hides the overlay AND teleprompter of the live take | FAIL (F2) |
| 5 | Start failure, thrown before spawn (`binaryPath()` throws) | Recorder.jsx:223 / 659 hide it: PASS. But `session` stays set (assigned 454, `start()` at 464), app wedged | FAIL (F4, pre-existing) |
| 6 | Start failure after spawn (no permission, window not found: knightcap `Log.fail` exits 1) | nothing listens for the exit; teleprompter keeps rolling, overlay timer runs, no renderer listens to `record:error`; user reads the whole script into nothing | FAIL (F3) |
| 7 | Take with no frames | `hideTeleprompter()` at 491 runs before the frames check at 508 | PASS |
| 8 | Pause / resume during a take | 721-722 send pause/play | PASS. Without a session they still roll the prompter (F8, low) |
| 9 | Stop | hidden at 491, but only after `session.stop()` resolves (up to 30 s) | PASS with nit (F9) |
| 10 | App quit mid-take | window dies with the app; knightcap gets `stop` then stdin EOF and finalises (main.swift:100-112) but the clip is never added to the project (1684-1689 does not await) | PASS for the teleprompter; pre-existing orphan-take issue (F10) |
| 11 | User closes/hides the teleprompter mid-take (x button, Esc, Cmd+W) | `teleprompter:hide` -> `hideTeleprompter`; `closed` handler at 196-199 nulls the ref; recording unaffected; next show recreates | PASS (state not broadcast on `closed`, F11 nit) |
| 12 | `showTeleprompter` race (page loading / already loaded) | already-loaded: shows at once, PASS. Loading: waits for `did-finish-load` with no fail/timeout path, and React listeners may not be mounted yet | FAIL edge (F5, F6) |
| 13 | Bounds restore across displays | 151-156 accept saved bounds only if top-left lies on a current display, else default under the menu bar of the primary display | PASS |
| 14 | Multi-display recording, prompter on the recorded display | `SCContentFilter(display:excludingApplications:)` (Recorder.swift:115) excludes the app on whichever display is filtered | PASS (inference, plus lead's live single-display test) |
| 15 | Window-capture mode | `SCContentFilter(desktopIndependentWindow:)` (Recorder.swift:101) captures only that window's own content, occluding windows are not composited | PASS in the UI (own windows filtered at index.js:312-318); API can still target the prompter window id (F7) |
| 16 | `--exclude-pid` covers all Electron windows | main PID passed (458); NSWindows live in the Electron browser (main) process, helpers own none | PASS (inference), with a fail-open risk (F12) |
| 17 | `setContentProtection(true)` | not part of our exclusion; only affects other apps' captures | No bug; do not rely on it (F13) |

## Findings, most severe first

### F1 (high) Overlay "Cancel" during quick-record countdown does not cancel; the take starts and the script rolls
- Where: `app/renderer/views/Overlay.jsx:70` -> `record:stop` -> `stopRecording()` index.js:483-484 (`if (!session) return null`); `quickRecord()` loop 648-655 has no cancel check.
- What happens: user clicks Cancel at "Recording in 2...". Nothing stops. 0.7 s later `startRecording` runs, the main window hides, the teleprompter starts playing. The user thinks they cancelled and is recorded.
- How I know: code path (fact). The no-op Cancel is pre-existing (backup Overlay.jsx:67 same Cancel, backup index.js:335 same `if (!session) return null`); the teleprompter now also stays up and starts rolling.
- Patch (index.js):
```js
let countdownCancel = null   // set while quickRecord is counting down

async function quickRecord ({ withCamera } = {}) {
  if (session) return stopRecording()
  if (countdownCancel) return cancelCountdown()        // second press = cancel (fixes F2 too)
  let cancelled = false
  const mine = () => { cancelled = true }
  countdownCancel = mine
  try {
    // ... existing camera lookup, overlay.show() ...
    if (teleprompterWanted()) await showTeleprompter().catch(() => {})
    if (cancelled) return null
    for (let i = seconds; i > 0; i--) {
      if (cancelled) return null
      send('record:countdown', { n: i })
      await new Promise(r => setTimeout(r, 700))
    }
    if (cancelled) return null
    send('record:countdown', { n: 0 })
  } finally { if (countdownCancel === mine) countdownCancel = null }
  // ... existing try { return await startRecording(...) } catch ...
}

function cancelCountdown () {
  countdownCancel?.()
  countdownCancel = null
  overlayWindow?.hide()
  hideTeleprompter()
  send('record:countdown', { n: 0 })
  return null
}

async function stopRecording () {
  if (!session) return countdownCancel ? cancelCountdown() : null
  // ...
```
(Overlay.jsx resets on `record:countdown n:0`; the bar is hidden anyway.)

### F2 (high) A second start while a take is running hides the live take's teleprompter and overlay
- Where: `quickRecord` catch 656-661 and Recorder.jsx:222-223 call `hideTeleprompter()` / `teleprompter.hide()` on ANY start error, including "a recording is already running" (434).
- Trigger: press Cmd+Shift+7 again during the 2.1 s countdown (natural "cancel" reflex, since the hotkey only stops once `session` exists, 633), or Dock "Record screen" twice, or `POST /v1/record/start` while recording. The first countdown starts the take; the second throws; its catch hides overlay + teleprompter of the running take. Script gone mid-take, Stop button gone.
- How I know: code path (fact). Overlay half is pre-existing; teleprompter half is new.
- Patch: the F1 `countdownCancel` guard stops the double countdown. Also make every failure cleanup conditional:
```js
  } catch (e) {
    send('record:error', { message: e.message })
    if (!session) { overlay.hide(); hideTeleprompter() }   // never tear down a live take
    throw e
  }
```
and in Recorder.jsx `begin()` catch (preload `record.state` exists, app/preload/index.js:36): `if (!(await window.knight.record.state()).recording) window.knight.teleprompter.hide().catch(() => {})`.

### F3 (high) Capture dies after spawn: teleprompter keeps rolling, no error shown, the performance is lost
- Where: `startRecording` 461-462 wires `event` and `capture-error` only; nothing listens to the session `closed` event (capture.js:98-105). No renderer subscribes to `record:error` or `record:event` (grep `record.on(` in app/renderer: only countdown/complete/failed/paused at Overlay.jsx:20-38, Recorder.jsx:61,69, App.jsx:57).
- Trigger: Screen Recording permission off, chosen window gone (Recorder.swift:97 `window not found`), writer open failure: knightcap prints `{"event":"error"}` and `exit(1)` (Log.swift `fail`). The app keeps the overlay timer running and the teleprompter scrolling. The user reads the full script, presses Stop, and only then gets "The recording did not produce a video file."
- How I know: code path (fact). Overlay half pre-existing; the teleprompter turns a silent failure into a wasted full take.
- Patch (startRecording, after `session.on('capture-error', ...)`):
```js
  const thisSession = session
  thisSession.once('closed', () => {
    // knightcap exited on its own (start failure, crash): end the take now,
    // so the overlay and teleprompter do not keep going over nothing.
    if (session === thisSession && !thisSession.stopRequested) stopRecording().catch(() => {})
  })
```
and in capture.js `stop()` set `this.stopRequested = true` before `#send('stop')`. `stopRecording` then resolves at once (`this.stopped` true), hides the teleprompter and sends `record:failed`, which Recorder.jsx already shows.

### F4 (medium, pre-existing) Spawn failure leaves `session` set forever; app wedged until restart
- Where: 454-464. `session = new CaptureSession(...)` is assigned before `session.start()`; `start()` calls `binaryPath()` which throws when knightcap is missing (capture.js:14). `spawn` errors (EACCES) are emitted as `error` on the child with no listener (capture.js:80), an uncaught exception in main.
- Effect: every later start says "a recording is already running"; Stop calls `session.stop()` whose `#send` is a no-op and whose promise never resolves (`child` null, `closed` never fires). Teleprompter was hidden by the catch, but the hotkey now goes straight to the dead `stopRecording`.
- Patch:
```js
  const s = new capture.CaptureSession({ outDir: dir, ...settings, excludePids: [process.pid] })
  try { s.start() } catch (e) {
    try { fs.rmSync(dir, { recursive: true, force: true }) } catch {}
    throw e
  }
  session = s
  sessionMeta = { projectId: project.id, clipId, dir, startedAt: Date.now() }
```
and in capture.js `start()`: `this.child.on('error', e => { this.emit('capture-error', e); this.stopped = true; this.emit('closed', { code: -1, manifest: null }) })`.

### F5 (medium) `showTeleprompter` can hang forever, freezing quick-record and the Record button
- Where: 204-207. Waits only for `did-finish-load`. No `did-fail-load`, no `render-process-gone`, no timeout. If the window is closed while loading, `did-finish-load` never fires either.
- Effect: `quickRecord` awaits it at 647 (overlay shown, countdown never starts); Recorder.jsx:203 awaits it inside `begin()` (button stuck on "starting", no countdown). Realistic in dev when Vite on :5173 is down (`loadURL` fails), or a renderer crash during load. Packaged `loadFile` failing is unlikely (inference).
- How I know: code path (fact); trigger frequency is inference.
- Patch: create one readiness promise per window in `createTeleprompter`, and bound it:
```js
  const wc = teleprompterWindow.webContents
  teleprompterWindow.__ready = new Promise(resolve => {
    const done = () => resolve()
    wc.once('did-finish-load', done)
    wc.once('did-fail-load', done)
    wc.once('render-process-gone', done)
    teleprompterWindow.once('closed', done)
    setTimeout(done, 5000)
  })
  loadRenderer(teleprompterWindow, 'teleprompter').catch(() => {})
...
async function showTeleprompter ({ reset = true } = {}) {
  const win = createTeleprompter()
  await win.__ready
  if (win.isDestroyed()) return teleprompterState
  ...
```
(Registering the listener at creation also removes the `isLoading()` check race: a load that has not started yet reports `isLoading() === false`, speculation for Electron 30+, and the early `reset` would then go to a page with no listener.)

### F6 (medium) First `play`/`reset` can arrive before the teleprompter page is listening; the script never rolls
- Where: `did-finish-load` (206) is the document `load` event. The listener for `teleprompter:control` is registered in a React `useEffect` (Teleprompter.jsx:42). React 18 `createRoot` renders on a scheduled task, so effects can run after `load`; Electron drops `webContents.send` messages with no listener.
- Hit when the window is created and played in one go: `POST /v1/record/start` (or `record:start` from any caller) with the teleprompter enabled and not yet created (474-478, `reset:true` then `play` immediately). Also quickRecord when `prefs.countdown` is 0 (index.js:644): show and play are then back to back. Countdown paths with the default 3 send `play` 2.1 s later and are safe in practice.
- How I know: inference from code and React scheduling; not reproduced (live testing is another unit's).
- Patch: make main hold the intended state and let the page pull it on mount.
```js
// index.js teleprompterControl: remember the play state the page should be in
function teleprompterControl (action, value) {
  if (action === 'play') teleprompterState.playing = true
  if (action === 'pause' || action === 'reset') teleprompterState.playing = false
  if (action === 'reset') teleprompterState.position = 0
  ...existing send + broadcast
}
```
```js
// Teleprompter.jsx first effect: apply main's state once mounted
window.knight.teleprompter.get().then(t => { setCfg(t); if (t.state?.playing) setPlay(true) }).catch(() => {})
```
Alternative: resolve `__ready` (F5) on the page's first `teleprompter:report` instead of `did-finish-load`.

### F7 (low) Via the API or `devices:list`, the teleprompter (and the app's own windows) can be picked as the window to record
- Where: `native/src/ListCommand.swift:31-40` lists every on-screen window over 120x120 with an owning app; no filter for the Electron PID. `devices:list` (index.js) passes it straight through.
- UI is safe: the Recorder picker (Recorder.jsx:399-404) uses `sources:list`, which drops windows titled like any of our BrowserWindows (index.js:312-318). Reachable only by `POST /v1/record/start {"windowId": <prompter id>}` or any caller using the knightcap list ids, so low, not medium, despite touching requirement 1.
- Effect: picking the prompter's window id: window mode records the prompter itself (the one thing that must never be in a take), or, for the main window, zero frames because 468 hides it. With `sharingType = none` the captured content may be blank instead (speculation, OS-dependent).
- How I know: code path (fact); whether SCShareableContent lists a content-protected window: no data found.
- Patch: return the owner PID and filter in main.
```swift
// ListCommand.swift windows payload
"pid": app.processID,
```
```js
ipcMain.handle('devices:list', async () => {
  const d = await capture.listDevices()
  if (Array.isArray(d?.windows)) d.windows = d.windows.filter(w => w.pid !== process.pid)
  return d
})
```

### F8 (low) Pause/resume with no take still drives the teleprompter and the overlay
- Where: 721-722 have no `session` guard. `POST /v1/record/resume` (or the IPC) while idle sends `play` to a visible prompter and `record:paused` to the overlay.
- Patch: `function pauseRecording () { if (!session) return false; ... }` and the same for `resumeRecording`.

### F9 (low) The script keeps scrolling while "Finishing..."
- Where: `stopRecording` 485 awaits `session.stop()` (up to 30 s, capture.js:120) before `hideTeleprompter()` at 491.
- Patch: call `teleprompterControl('pause')` as the first line after the `if (!session)` guard, keep the hide where it is.

### F10 (low, pre-existing) Quit mid-take leaves an orphan take not added to the library
- Where: `will-quit` 1684-1689 calls `session.stop()` without waiting. knightcap still finalises on `stop`/stdin EOF (main.swift:100-112), so `screen.mov` is likely written, but `stopRecording` never appends the clip.
- Teleprompter: destroyed with the app, PASS.
- Patch: `app.on('before-quit', e => { if (session) { e.preventDefault(); stopRecording().finally(() => app.quit()) } })`.

### F11 (low) Closing the teleprompter window is not broadcast
- Where: `closed` handler 196-199 updates `teleprompterState` but does not `api.broadcast('teleprompter:state', ...)` or `send('teleprompter:changed', ...)`. The Recorder panel's Show/Hide button and SSE clients keep showing "visible" until their next poll.
- Patch: add `api.broadcast('teleprompter:state', teleprompterState)` in the handler (and in `hideTeleprompter` / `showTeleprompter`).

### F12 (low, speculation) Exclusion fails open if the app is not in `content.applications`
- Where: Recorder.swift:93 queries `onScreenWindowsOnly: true`, then 114 filters `content.applications` by PID. If the Electron app had no on-screen window at query time and SCK omitted it from `applications`, `excludedApps` is empty and every app window (prompter, overlay) shown later would be recorded. In practice 469 shows the overlay synchronously right after spawn, before knightcap can query, so the app is on screen (inference). Whether `applications` is limited to apps with listed windows: no data found.
- Patch (fail closed and make it visible):
```swift
let all = try await SCShareableContent.excludingDesktopWindows(false, onScreenWindowsOnly: false)
let excludedApps = all.applications.filter { excluded.contains($0.processID) }
if excludedApps.count < Set(opts.excludePIDs).count {
    Log.event(["event": "warning", "message": "could not exclude app pids \(opts.excludePIDs)"])
}
```

### F14 (low, pre-existing, made likelier) Dock click does nothing after the main window is closed once the prompter exists
- Where: `activate` handler 1677-1680: `if (BrowserWindow.getAllWindows().length === 0) createMainWindow() else mainWindow?.show()`. The hidden teleprompter (created by the panel's Show, `teleprompter:setBounds`, or any take) counts as a window, so with `mainWindow` null the Dock click is a no-op.
- How I know: code path (fact). The overlay already caused this after any take; the teleprompter adds another always-alive hidden window.
- Patch: `app.on('activate', () => { if (!mainWindow || mainWindow.isDestroyed()) createMainWindow(); else mainWindow.show() })`.

### F13 (info) `setContentProtection(true)` is not what keeps the prompter out of our takes
- 179 sets `NSWindow.sharingType = .none`. Our own takes rely on `excludingApplications` (display) and `desktopIndependentWindow` (window), so content protection is belt and braces. It hides the window from other apps' capture and screenshots, and makes it black in any `desktopCapturer` / getDisplayMedia preview in our own UI (expected). Reports that macOS 15 ScreenCaptureKit no longer honours `sharingType = .none` for third-party capture: speculation, not verified here. Our `webContents.capturePage()` (API screenshot) is not affected (inference). No change needed; the comment at 141-142 should say "where macOS allows" (it already does).

## Areas checked and fine
- `--exclude-pid`: main PID passed at 458 and also knightcap's own PID (Recorder.swift:113). Electron creates every NSWindow in the browser (main) process; renderer and GPU helpers draw into them but own no windows, so the main PID is the right one (inference from Electron architecture; matches the lead's live display test).
- `desktopCapturer` (index.js:307, 353) is only the recorder preview and a permission probe, not a recording path; `__hiddenFromCapture` (180) is read only for reporting in api.js:393, it does not drive exclusion.
- Pre-existing tags verified against the backup: same `already running` throw (backup 294), `session = new` before start (314), `if (!session) return null` (335), `overlay.hide()` in the quickRecord catch (507), `activate` handler (1461-1462), unawaited stop in `will-quit` (1471).
- Window capture: `desktopIndependentWindow` excludes the always-on-top prompter even when it overlaps the recorded window (inference from the API contract).
- Take with no frames, normal stop, user hiding the prompter mid-take: correct.
- Bounds restore: off-display saved bounds fall back to the default; invalid prefs values fall back safely (NaN comparisons are false).
