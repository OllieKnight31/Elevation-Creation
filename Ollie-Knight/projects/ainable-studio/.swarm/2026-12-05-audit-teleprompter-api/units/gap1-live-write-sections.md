# Unit gap1-live-write-sections: live re-test of the untested API sections and write methods, plus live checks of tp-ui H1, H2, M2

Run 2026-12-05 against the installed Ainable Studio 0.13.0 at http://127.0.0.1:4350. 133 logged calls (harness `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-gap1-live-write-sections-work/h.py`, phases p0 to p8 in the same folder). Key read from secrets.json into a variable on every run, never printed; every logged response passed through a redactor. `api/status` was not called.
Raw log: `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-gap1-live-write-sections-work/log.jsonl`. Snapshots: `snap-before.json`, `snap-after.json`. Teleprompter screenshots (my own test script only): `tp-default.png`, `tp-wide.png`, `tp-tall.png`. H1 numbers: `h1.json`. All in that folder.

## Important: which build was tested
- fact: the installed bundle (`/Applications/Ainable Studio.app/Contents/Resources/app.asar`, mtime 11:05) has `.tp-text{padding:30% 7% 70%}` (extracted to `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-gap1-live-write-sections-asar/dist/assets/index--koCxvpk.css`).
- fact: the source has since changed. `app/renderer/app.css:523` now reads `padding: calc(30cqh - .66em) 7% 70cqh` (mtime 11:25), and `Teleprompter.jsx` (11:21) and `api.js` (11:17) are newer than the install. `app/main/index.js`, `projects.js`, `prefs.js`, `templates.js` and the preload are byte-identical to the installed copies (diff -q).
- fact: the installed bundle's H2 and M2 code matches the current source: `onWheel:()=>{v.current=d.current?.scrollTop||0}`, `case"scrollTo":w&&x(Number(N)<=1?...)`, `case"speed":m({speed:Number(N)})`, no `isFinite` guard (grep of `index-DxFp2181.js`).
- So: the H1 verdict applies to the installed build only. The source CSS fix for H1 is untested live (needs a rebuild and install, which this unit may not do). H2 and M2 verdicts apply to both.

## Verdict
- Every method on my list was either called live or skipped with a stated reason (section table below). Not run, pending a decision: `library.createFolder` and real-folder rename (Drive parent is set, so they touch Drive), timeline reachability (needs a clip), the H1 source fix (needs a rebuild).
- 1 new critical finding (G1): `exportVideo.beginTemp` takes a path-traversal name and opens it with `w+`. Live proof: the file was created outside the app's temp folder. Code reading says the same call truncates any file the user can write.
- tp-ui claims: H1 CONFIRMED on the installed build (first line 148 px below the reading line at default size, off screen in a wide window, 80 px above the line in a tall one). H2 CONFIRMED for scrollTop changes, wheel order still partly inference. M2 CONFIRMED (roll frozen at 0 while it still says "Pause").
- api-mapping claims checked live: F5 (writeChunk base64 written as text) CONFIRMED; F16 (string navigate silent no-op) CONFIRMED; F8 CONFIRMED for the library card Move and Delete icons, INCONCLUSIVE for the timeline (no clips); F14 PARTLY REFUTED (a `{}` body does not 500; only a zero-byte body does).
- Incident to report: `files.saveText` with a `{}` body opened a native save dialog. I expected an early 500, but the dialog appeared on screen for 15 s and someone pressed Save. Details are in G2. No file was written.
- State restored, apart from the in-memory teleprompter position and an empty app temp folder (see the state check at the end).

## Static claims checked live

### tp-ui H1 (padding sized from window width): CONFIRMED on installed 0.13.0
Measured with `ui/eval` in the teleprompter window at `scrollTop` 0 after `teleprompter.control reset`, with a 24-paragraph test script, font 40 (rows 84 to 95):

| window | scroller WxH | padding-top | padding-bottom | reading line (top of guide, px from scroller top) | first line top | first line vs line | first line visible |
|---|---|---|---|---|---|---|---|
| 760x300 (default) | 758x264 | 227.4 px | 530.6 px | 79 | 227 | 148 px below | yes, near the bottom edge |
| 1400x300 (wide) | 1398x264 | 419.4 px | 978.6 px | 79 | 419 | 340 px below | NO (419 > 264) |
| 500x800 (tall) | 498x764 | 149.4 px | 348.6 px | 229 | 149 | 80 px ABOVE | yes, but already past the line |

- fact: padding-top = 0.30 x scroller width in all three (227.4 = 0.3 x 758, 419.4 = 0.3 x 1398, 149.4 = 0.3 x 498), padding-bottom = 0.70 x width. The reading line follows the height (79 = 30% of 264, 229 = 30% of 764).
- fact (arithmetic on row 86): at the default 30 px/s the first line reaches the line 148 / 30 = 4.9 s after the take starts. The last paragraph's bottom passes the line at scrollTop 4673 - 79 = 4594; the roll stops at max 4967, so about 373 px (12.4 s) of empty glass rolls before the end-of-script stop.
- fact: in a tall window the first line's top starts 80 px above the reading line (about 1.5 line heights at 40 px x 1.32), so the first line is already past the line at the start. tp-ui only predicted the late-start case; this is the other half of the same bug.
- Evidence images (viewed): `tp-wide.png` shows the bar and the reading line with no text at all at position 0; `tp-tall.png` shows "Line 1" sitting above the reading line, which cuts through its second wrapped row.
- Source status: `app.css:523` already holds a height-based padding (`30cqh`, with `.tp-body { container-type: size }` at `app.css:520`). It is untested live; after the next install, rerun `p6.py` and expect `firstLineBelowGuidePx` near 0 in all three shapes.

### tp-ui H2 (hand scroll undone while playing): CONFIRMED (scrollTop path), wheel order INCONCLUSIVE
- Row 100, playing at 760x300: scrollTop 630, set to 930 by hand, two frames later 631. The nudge was undone and the roll carried on from the old place.
- Same row, simulated wheel (dispatch `WheelEvent`, then set scrollTop the way a real wheel does after the event): 931, then 632 two frames later, also undone.
- Row 102, paused (control case): 932 stays 932, and the wheel case 1232 stays 1232. Hand scrolling only fails while playing.
- Basis: fact for scrollTop changes (keyboard, scrollbar, programmatic). That the real browser applies a wheel scroll after the `wheel` event fires is inference (standard Chromium order), not measured with a physical wheel.
- Patch: tp-ui H2 patch stands (track `lastSet`, adopt any difference as the user's scroll).

### tp-ui M2 (non-number scrollTo freezes the roll): CONFIRMED
- Row 105, baseline rolling: scrollTop advanced 40 px in 1.5 s.
- Row 106, `teleprompter.control {"action":"scrollTo","value":"abc"}` answered 200.
- Row 107: scrollTop 0 to 0 over 1.5 s, advanced 0, while the button still reads "Pause". Row 108: `teleprompter.get` reports `playing:true, position:0`. The script looks like it is playing and does not move.
- Row 109, `scrollBy "abc"`: 200, still frozen.
- Rows 110 to 112: `reset` then `play` recovers (advanced 30 px in 1.5 s).
- Row 114, `speed "abc"`: 200. Main clamps it (`index.js:238` `Number(..) || 30`), so the stored value self-heals. No NaN reached the stored prefs.
- Patch: tp-ui M2 patch (`Number.isFinite` guard in `jump`, `Teleprompter.jsx:34-39`) plus a check in main so the API answers 400:
```js
// index.js teleprompterControl, before sending
if (['scrollTo', 'scrollBy', 'speed'].includes(action) && !Number.isFinite(Number(value))) {
  throw Object.assign(new Error(`"${action}" needs a number in "value"`), { status: 400 })
}
```

### api-mapping claims re-checked live
| claim | verdict | evidence |
|---|---|---|
| F5 writeChunk stores base64 as text | CONFIRMED | rows 36 to 38: file bytes after `{"data":"AAEC"}` at 0 and `[0,1,2]` at 8 were `b'AAEC\x00\x00\x00\x00\x00\x01\x02'`. The base64 text was written as 4 ASCII bytes; the number array became real bytes. |
| F8 hover-only controls unreachable | CONFIRMED (library), INCONCLUSIVE (timeline, canvas) | Library with one card (row 71): 9 elements, none is Move or Delete. Row 72: `.card-move` and `.card-del` are `SPAN`, opacity 0. Row 73: `ui/click {"label":"Delete"}` gave 500 "no visible element matches". Editor with a real clipless project (rows 66 to 69): 3 elements, 0 canvas, 0 `.tl-*` nodes, because the editor shows "This project has no clips yet". Testing the timeline needs a project with a real clip (needs a recording, not allowed). |
| F14 empty body gives 500 | PARTLY REFUTED | A zero-byte body gave 500 "Cannot destructure property 'width'" (row 133, overlay.resize). A `{}` body does NOT: overlay.resize returned 200 false (row 20), and files.saveText went on to open a dialog (row 34, G2). The patch still applies, but `{}` must be checked too (`if (!text)`), not only a missing argument. |
| F16 app.navigate with a string | CONFIRMED | Row 30: `"recorder"` answered 200 `{"sent":"recorder"}`; row 31: the screen stayed on the library. |

## New findings (most severe first)

### G1 critical: `exportVideo.beginTemp` joins an unchecked name and opens it with `w+`, so one call can truncate any file the user can write
- Where: `app/main/index.js:1071-1077`, `const file = path.join(dir, name)`, then `fs.openSync(file, 'w+')`. `discardTemp` (`index.js:1095-1101`) then `unlinkSync`s the same path.
- Live proof (fact, rows 43 and 44): `{"name":"../swarm-gap1-trav.bin"}` answered 200 with a path in `$TMPDIR` itself, outside `$TMPDIR/knight-studio`. The file existed, and `discardTemp` deleted it. I kept the test inside the temp folder on purpose.
- Consequence (inference from Node semantics: `w+` creates or truncates to 0 bytes): `{"name":"../../../../../Users/<user>/Documents/<file>"}` empties that file on the spot. A following `discardTemp` deletes it. Needs the key; the brief's rule puts data loss at critical, the same reasoning api-mapping used for F1. api-security did not list it (grep of api-security.md for beginTemp: no match); api-mapping row 26 flagged the join only.
- Patch (`index.js:1071`):
```js
ipcMain.handle('export:beginTemp', (_e, name) => {
  const dir = path.join(app.getPath('temp'), 'knight-studio')
  fs.mkdirSync(dir, { recursive: true })
  const base = path.basename(String(name || 'export.mp4'))
  if (!base || base === '.' || base === '..') throw Object.assign(new Error('bad file name'), { status: 400 })
  const file = path.join(dir, base)
  ...
```
(The renderer's own caller passes a plain file name, so `basename` changes nothing for the app; inference from `exporter.js`.)

### G2 medium: `files.saveText` without `text` still opens a native save dialog, blocks the request until a person answers, then fails
- Where: `app/main/index.js:1118-1124`. `pickSave` (`index.js:782-791`) runs before anything checks `text`; then `fs.writeFileSync(target, undefined)` throws.
- Live (fact, row 34): `POST /v1/files/saveText {}` took 15,083 ms and answered 500 `The "data" argument must be of type string ... Received undefined`. That error is only reachable after `pickSave` returns a path, so the dialog was shown and someone pressed Save. The running app has no `KS_TEST_*` env var (fact: `ps eww` count 0), so no test hook was involved. No file was written (fact from code order: `fs.writeFileSync` validates `data` and throws for undefined before it opens the target, and the error text is that validation error; I also found no `subtitles*.srt` in Downloads, the default folder since exportDir is null).
- Note for the lead: this happened during my run. I sent `{}` expecting the 500 that api-mapping F14 describes; `{}` destructures fine, so the dialog opened. This is the only call in the run that put UI in front of the user beyond the teleprompter window.
- Also (fact, code): any `files.saveText` call over HTTP shows the main window and a modal sheet (`pickSave` calls `win.show(); app.focus({ steal: true })`), even mid-recording. That is api-mapping F12; G2 adds that the dialog opens even when the call can never succeed.
- Patch:
```js
ipcMain.handle('file:saveText', async (event, { defaultName, text } = {}) => {
  if (typeof text !== 'string') throw Object.assign(new Error('give "text" as a string'), { status: 400 })
  const target = await pickSave(event, { defaultPath: path.join(exportDir(), path.basename(defaultName || 'subtitles.srt')) })
  ...
```

### G3 low: `library.moveProject` files a video into a folder that does not exist
- Where: `app/main/projects.js:346-350` `setProjectFolder` sets any `folderId`; `index.js:913` does not check it.
- Live (fact, rows 51 and 52): moving the throwaway project to `fld_swarmgap1fake` answered 200 `{"driveError":null}`, and `projects.load` showed `folderId:"fld_swarmgap1fake"`. Rows 55 and 56: `library.deleteFolder` on that ghost id answered 200 and reset the project to `null`, so a recovery path exists.
- Consequence (inference, not checked in the UI): the video is in no real folder, so it drops out of "Not in a folder" and every folder view until something resets it.
- Patch (`projects.js:346`): `if (folderId && !readLibrary().folders.some(f => f.id === folderId)) throw Object.assign(new Error('no such folder'), { status: 404 })`.

### G4 low: `teleprompter.report` over the API accepts any object and spoofs the shared state
- Where: `app/main/index.js:249-253` merges `state` into `teleprompterState` and broadcasts it.
- Live (fact, rows 117 and 118): `{"state":{"playing":false,"position":0.5}}` answered 200, and `teleprompter.get` then showed `position:0.5` while the window was elsewhere. It holds until the window's next 700 ms report. By code, any key (including `visible`) is merged and broadcast; I did not send extra keys (they cannot be removed afterwards).
- Patch: this channel is the window's own report, so refuse it from the API and whitelist the keys:
```js
ipcMain.handle('teleprompter:report', (e, state = {}) => {
  if (e?.sender?.__api) throw Object.assign(new Error('teleprompter.report is for the teleprompter window; use teleprompter.control'), { status: 403 })
  const s = {}
  if (typeof state.playing === 'boolean') s.playing = state.playing
  if (Number.isFinite(state.position)) s.position = Math.max(0, Math.min(1, state.position))
  teleprompterState = { ...teleprompterState, ...s }
  ...
```

### G5 low: `app.window` accepts unknown actions silently and passes unchecked bounds to Electron
- Where: `app/main/index.js:1533-1543`.
- Live (fact): row 22 `{"which":"main","action":"nosuch"}` answered 200 with no change. Row 26 `{"which":"teleprompter","action":"bounds","bounds":{"width":"abc"}}` answered 500 `Error processing argument at index 0, conversion failure from`. Rows 24 and 25: an unknown or closed window gives 500 (should be 404 or 409, as `ui/*` does).
- Patch:
```js
const ACTIONS = ['show', 'hide', 'focus', 'bounds']
if (!ACTIONS.includes(action)) throw Object.assign(new Error('action must be one of ' + ACTIONS.join(', ')), { status: 400 })
if (action === 'bounds') {
  const b = Object.fromEntries(Object.entries(bounds || {}).filter(([k, v]) => ['x','y','width','height'].includes(k) && Number.isFinite(Number(v))).map(([k, v]) => [k, Math.round(Number(v))]))
  w.setBounds({ ...w.getBounds(), ...b })
}
// and for a missing window: Object.assign(new Error(...), { status: 409 })
```

### G6 nit: user-input errors come back as 500
- Live (fact): `templates.save` with an empty name gave 500 "Give the template a name." (row 63, the `friendly` wrapper at `index.js:1193` drops any status). `projects.load` of a removed id gave 500 ENOENT with the absolute path (row 79; same as live-api F10). Patch: keep `status` in `friendly` (`throw Object.assign(new Error(...), { status: e.status || 400 })`), and use live-api F10 for ENOENT.

### Observation (no finding): teleprompter speed changed during the run without a call from me
- fact: speed was 30 after row 82 and 20 at row 108; after row 114 (`speed "abc"`, which main turns into 30) it read 26. 30 to 26 to 23 to 20 is exactly three "slower" steps (`Teleprompter.jsx:51`, divide by 1.15). None of my calls sends `slower` or the ArrowDown key (fact: log.jsonl).
- Cause unknown. Candidates (fact: grep): the teleprompter window's minus button or ArrowDown key (`Teleprompter.jsx`), an API `control slower` from another client, or the recorder panel's Slower button (`Recorder.jsx:697`, current source). No other swarm worker wrote scratch files between 11:33 and 11:40 (fact: scratchpad mtimes). Another actor was clearly using the app at the same time: someone answered the G2 dialog, and the prefs changed again after my restore (see state check). No app path sends `slower` by itself (fact: grep). It changed the M2 baseline speeds but not any verdict. The restore set speed back to 30 (row 120).

## Per-section verdict (every section in the api-mapping method table)
"live" means a call returned an answer in this run or in units/live-api.md (LA row numbers). "rule" means skipped under the brief (outward-facing, destructive or relaunch). "reason" means skipped for the stated reason.

| section | verdict | detail |
|---|---|---|
| devices | live (list), rule (requestPermissions) | LA 44. requestPermissions opens macOS prompts. |
| projects | live: list, load, create, save, retitle (early return only), reorderClips (early return only, no clips), remove (normal id), events, thumbsCached, waveform; rule: remove with an empty, dot or traversal id, thumbs, reveal; reason: deleteClip, measureCamera | rows 45 to 50, 77 to 79; LA 42, 70 to 74. deleteClip needs a clip (needs a recording). measureCamera needs a clip. reveal opens Finder. retitle was only called with no clips (with clips it runs transcription and the titler). |
| record | live (state); rule (start); reason (pause, resume, stop) | LA 46. pause/resume with no take leave the overlay stuck (tp-ui M4, tp-main), so not run. |
| exportVideo | live: probe, beginTemp, writeChunk, closeTemp, discardTemp; reason: mux, loudness, chooseTarget | rows 35 to 44; LA 75. mux and loudness need media; chooseTarget opens a save dialog. |
| system | live: check, inputVolume, setInputVolume (same value), sources (500, no permission); rule: openPrivacy, askScreen, askMedia, askAccessibility, relaunch | rows 15 to 18; LA 47, 48, 67. |
| prefs | live: read, write (round trip countdown 3 to 5 to 3, then teleprompter.bounds restore) | rows 11 to 14, 122. |
| transcribe | live: available, read; reason: run | LA 50, 69. run needs a clip and runs whisper for minutes. |
| settings | live: libraryDir; reason: pickDirectory (dialog), setLibraryDir (moves the whole library) | row 76; LA 51. |
| library | live: get, moveProject, renameFolder (ghost id), deleteFolder (ghost id); reason: createFolder, renameFolder of a real folder; rule: verifyFolder | rows 51 to 57. Drive is configured with a parent folder set (fact: drive/status `parent` non-null, `configured:true`), so createFolder makes a Google Drive folder (`index.js:853-858`) and renaming a Drive-linked folder renames it in Drive (`index.js:900-902`). Both are outward-facing, so not run. |
| drive | live: isConfigured, status; rule: everything else (sign-in, sync, upload, test, parent changes) | LA 53, 54. |
| databases | live: status; rule: test, send; reason: save, disconnect | LA 55. save/disconnect are local but change stored credentials. |
| captions | live: status; rule: downloadModel (download); reason: removeModel (deletes a downloaded model) | LA 56. |
| ai | live: status; rule: setKey (brief), analyse, buildSop (call the AI provider) | LA 57. |
| share | live: status; rule: test, publish, forProject, unpublish, stats; reason: save (local, changes share settings, not on this unit's list) | LA 58. |
| cloud | live: status; rule: all others (sign-in, publish, sharing) | LA 59. |
| driveShare | live: ready; rule: publish, unpublish | LA 60. |
| webhook | live: status; rule: test, send; reason: save, disconnect (local, change the stored webhook) | LA 61. |
| templates | live: list, get, save, setDefault, remove | rows 58 to 65; LA 43, 68. |
| updates | live: status; rule: check, download, install; reason: save (not on this unit's list; changes update settings) | LA 63. |
| overlay | live: resize | rows 19, 20, 133. No overlay window exists outside a take, so it answers `false`; the resize itself was not seen working (needs a take). |
| teleprompter | live: get, set, show, hide, control, report, setBounds | rows 80 to 121; LA 209 to 230. |
| api | live: status (LA only); rule: save, regenerate | Not called here, to keep the key out of the log. |
| app | live: info, window, navigate | rows 21 to 33. |
| files | live: saveText failure path only (see G2, dialog opened); reason: saveText success path (native save dialog needs a person); rule: pickAudio | row 34. |
| shell | rule: open, reveal, copy, openExternal | Clipboard and Finder or browser are outward. |
| ui/* (not a preload section) | live: navigate to the editor with a real project, then state, elements, eval, click, screenshot | rows 66 to 75, 86 to 95. |

## Full call table (every call in this run, in order)
Results are cut to 90 characters; the home folder shows as `~`. The user's own teleprompter script is not shown.

| # | call | status | result | verdict |
|---|---|---|---|---|
| 1 | before snapshot teleprompter/get | 200 | `(snapshot, stored)` | PASS |
| 2 | before snapshot app/info | 200 | `(snapshot, stored)` | PASS |
| 3 | before snapshot ui/state | 200 | `(snapshot, stored)` | PASS |
| 4 | before snapshot prefs/read | 200 | `(snapshot, stored)` | PASS |
| 5 | before snapshot library/get | 200 | `{"folders": []}` | PASS |
| 6 | before snapshot templates/list | 200 | `{"templates": [], "defaultId": null}` | PASS |
| 7 | before snapshot projects/list | 200 | `[]` | PASS |
| 8 | before snapshot drive/status | 200 | `(snapshot, stored)` | PASS |
| 9 | before snapshot system/inputVolume | 200 | `73` | PASS |
| 10 | before snapshot ui/windows | 200 | `(snapshot, stored)` | PASS |
| 11 | prefs.write countdown 5 | 200 | `{"lastRecording": {"displayId": 1, "windowId": null, "cameraId": null, "micId": null, "sys` | PASS |
| 12 | prefs.read after write | 200 | `{"lastRecording": {"displayId": 1, "windowId": null, "cameraId": null, "micId": null, "sys` | PASS |
| 13 | prefs.write countdown 3 (restore) | 200 | `{"lastRecording": {"displayId": 1, "windowId": null, "cameraId": null, "micId": null, "sys` | PASS |
| 14 | prefs.write empty body | 200 | `{"lastRecording": {"displayId": 1, "windowId": null, "cameraId": null, "micId": null, "sys` | PASS |
| 15 | system.inputVolume read | 200 | `73` | PASS |
| 16 | system.setInputVolume same value (lone number) | 200 | `73` | PASS |
| 17 | system.setInputVolume same value {v} | 200 | `73` | PASS |
| 18 | system.inputVolume read back | 200 | `73` | PASS |
| 19 | overlay.resize (no overlay window) | 200 | `false` | PASS |
| 20 | overlay.resize empty body | 200 | `false` | note: `{}` gives 200 false, not 500 (F14 partly refuted) |
| 21 | app.window main bounds same | 200 | `{"visible": true, "bounds": {"x": 0, "y": 30, "width": 1440, "height": 870}}` | PASS |
| 22 | app.window main unknown action | 200 | `{"visible": true, "bounds": {"x": 0, "y": 30, "width": 1440, "height": 870}}` | FAIL-low: unknown action silently ok (G5) |
| 23 | app.window teleprompter hide (already hidden) | 200 | `{"visible": false, "bounds": {"x": 340, "y": 36, "width": 760, "height": 300}}` | PASS |
| 24 | app.window bogus window | 500 | `error: window "bogus" is not open` | PASS (error expected; should be 404/409, G5) |
| 25 | app.window overlay (not open) | 500 | `error: window "overlay" is not open` | PASS (error expected; should be 409, G5) |
| 26 | app.window teleprompter bounds non-number | 500 | `error: Error processing argument at index 0, conversion failure from ` | FAIL-low: Electron conversion error (G5) |
| 27 | app.info after window calls | 200 | `{"version": "0.13.0", "recording": false, "session": null, "windows": {"main": {"visible":` | PASS |
| 28 | app.navigate library | 200 | `{"sent": {"view": "library"}}` | PASS |
| 29 | ui/state after app.navigate library | 200 | `{"hash": "", "title": "Ainable Studio", "headings": ["No recordings yet"], "modalOpen": fa` | PASS |
| 30 | app.navigate string "recorder" | 200 | `{"sent": "recorder"}` | FAIL-low: string target no-op (F16 confirmed) |
| 31 | ui/state after string navigate | 200 | `{"hash": "", "title": "Ainable Studio", "headings": ["No recordings yet"], "modalOpen": fa` | FAIL-low: still on library (F16) |
| 32 | app.navigate recorder | 200 | `{"sent": {"view": "recorder"}}` | PASS |
| 33 | ui/state after app.navigate recorder | 200 | `{"hash": "", "title": "Ainable Studio", "headings": [], "modalOpen": false, "text": "\u219` | PASS |
| 34 | files.saveText empty body | 500 | `error: The "data" argument must be of type string or an instance of Buffer, TypedArray, or` | FAIL: dialog opened, then 500 (G2) |
| 35 | exportVideo.beginTemp | 200 | `{"token": "t_mx9uy3z8t9azes", "path": "/var/folders/_x/8tj60m913r53vm2h8994wc6c0000gn/T/kn` | PASS |
| 36 | exportVideo.writeChunk base64 "AAEC" pos 0 | 200 | `true` | FAIL: base64 stored as text (F5 confirmed) |
| 37 | exportVideo.writeChunk number array [0,1,2] pos 8 | 200 | `true` | PASS |
| 38 | exportVideo.closeTemp | 200 | `true` | PASS |
| 39 | exportVideo.writeChunk after close | 500 | `error: unknown export file handle` | PASS (expected error) |
| 40 | exportVideo.discardTemp | 200 | `true` | PASS |
| 41 | exportVideo.discardTemp again (unknown token) | 200 | `false` | PASS |
| 42 | exportVideo.closeTemp unknown token | 200 | `false` | PASS |
| 43 | exportVideo.beginTemp name "../swarm-gap1-trav.bin" | 200 | `{"token": "t_mx9uy407qcaelh", "path": "/var/folders/_x/8tj60m913r53vm2h8994wc6c0000gn/T/sw` | FAIL: name escapes knight-studio (G1) |
| 44 | exportVideo.discardTemp traversal file | 200 | `true` | PASS |
| 45 | projects.create throwaway | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway", "createdAt": "2` | PASS |
| 46 | projects.load throwaway | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway", "createdAt": "2` | PASS |
| 47 | projects.save renamed | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway saved", "createdA` | PASS |
| 48 | projects.retitle (no clips, returns early) | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway saved", "createdA` | PASS |
| 49 | projects.reorderClips 0->0 on empty | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway saved", "createdA` | PASS |
| 50 | projects.list contains throwaway | 200 | `[{"id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway saved", "updatedAt": "2026-12-` | PASS |
| 51 | library.moveProject to nonexistent folder | 200 | `{"driveError": null}` | FAIL-low: ghost folder accepted (G3) |
| 52 | projects.load after move | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway saved", "createdA` | FAIL-low: folderId is the ghost id (G3) |
| 53 | library.renameFolder nonexistent id | 200 | `{"library": {"folders": []}, "driveError": null}` | PASS |
| 54 | library.renameFolder empty name | 200 | `{"library": {"folders": []}, "driveError": null}` | PASS |
| 55 | library.deleteFolder nonexistent id (unfiles projects in it) | 200 | `{"library": {"folders": []}}` | PASS |
| 56 | projects.load after deleteFolder | 200 | `{"version": 1, "id": "prj_mx9uygrmmldm7o", "name": "swarm-gap1 throwaway saved", "createdA` | PASS |
| 57 | library.moveProject back to null | 200 | `{"driveError": null}` | PASS |
| 58 | templates.list before | 200 | `{"templates": [], "defaultId": null}` | PASS |
| 59 | templates.save | 200 | `{"templates": [{"id": "tpl_aa364e4c83", "name": "swarm-gap1-tpl-7ea1be", "createdAt": "202` | PASS |
| 60 | templates.get | 200 | `{"canvas": {"preset": "auto", "width": 1920, "height": 1080}, "background": {"type": "grad` | PASS |
| 61 | templates.setDefault | 200 | `{"templates": [{"id": "tpl_aa364e4c83", "name": "swarm-gap1-tpl-7ea1be", "createdAt": "202` | PASS |
| 62 | templates.setDefault null (restore) | 200 | `{"templates": [{"id": "tpl_aa364e4c83", "name": "swarm-gap1-tpl-7ea1be", "createdAt": "202` | PASS |
| 63 | templates.save no name | 500 | `error: Give the template a name.` | FAIL-nit: user error as 500 (G6) |
| 64 | templates.remove | 200 | `{"templates": [], "defaultId": null}` | PASS |
| 65 | templates.remove again (unknown id) | 200 | `{"templates": [], "defaultId": null}` | PASS |
| 66 | ui/navigate editor real throwaway id | 200 | `{"sent": {"view": "editor", "projectId": "prj_mx9uygrmmldm7o"}}` | PASS |
| 67 | ui/state editor | 200 | `{"hash": "", "title": "Ainable Studio", "headings": ["This project has no clips yet"], "mo` | PASS |
| 68 | ui/elements editor | 200 | `[{"index": 0, "tag": "button", "text": "\u2190 Library", "label": "", "type": "submit", "b` | PASS |
| 69 | ui/eval editor DOM census | 200 | `{"canvas": 0, "tlAny": 0, "tlSeg": 0, "tlBlock": 0, "tlHandle": 0, "tlClasses": [], "dataA` | INCONCLUSIVE: clipless editor has no timeline (F8) |
| 70 | ui/navigate library (with throwaway card) | 200 | `{"sent": {"view": "library"}}` | PASS |
| 71 | ui/elements library | 200 | `[{"index": 0, "tag": "button", "text": "Show me around", "label": "", "type": "submit", "t` | PASS |
| 72 | ui/eval library card Move/Delete icons | 200 | `{"move": [{"tag": "SPAN", "opacity": "0", "display": "grid", "tip": "Move this video to a ` | PASS |
| 73 | ui/click library card Delete by label | 500 | `error: no visible element matches "delete"` | FAIL: hover icon unreachable (F8 confirmed) |
| 74 | ui/navigate recorder (restore screen) | 200 | `{"sent": {"view": "recorder"}}` | PASS |
| 75 | ui/state after recorder | 200 | `{"hash": "", "title": "Ainable Studio", "headings": [], "modalOpen": false, "text": "\u219` | PASS |
| 76 | settings.libraryDir | 200 | `{"dir": "~/Movies/Knight Studio", "isDefault": true, "defaultDir": "~/Movies/Knight Studio` | PASS |
| 77 | projects.remove throwaway (normal prj_ id) | 200 | `true` | PASS |
| 78 | projects.list after remove | 200 | `[]` | PASS |
| 79 | projects.load removed id | 500 | `error: ENOENT: no such file or directory, open '~/Movies/Knight Studio/prj_mx9uygrmmldm7o/` | PASS (gone); nit: 500 + absolute path (G6) |
| 80 | teleprompter.set test script | 200 | `{"enabled": true, "script": <test script> ...` | PASS |
| 81 | teleprompter.set clamps and junk | 200 | `{"enabled": true, "script": <test script> ...` | PASS |
| 82 | teleprompter.set speed back 30 size 40 opacity .92 | 200 | `{"enabled": true, "script": <test script> ...` | PASS |
| 83 | teleprompter.show reset | 200 | `{"visible": true, "playing": false, "position": 0.672}` | PASS |
| 84 | teleprompter.setBounds default 760x300 | 200 | `{"x": 340, "y": 36, "width": 760, "height": 300}` | PASS |
| 85 | teleprompter.control reset (default 760x300) | 200 | `{"visible": true, "playing": false, "position": 0}` | PASS |
| 86 | ui/eval H1 measure default 760x300 | 200 | `{"win": [760, 300], "scroller": [758, 264], "scrollTop": 0, "max": 4967, "padTop": "227.39` | FAIL: first line 148 px below line (H1) |
| 87 | ui/screenshot teleprompter default 760x300 | 200 | `{"bytes": 37158, "file": "tp-default.png"}` | PASS |
| 88 | teleprompter.setBounds wide 1400x300 | 200 | `{"x": 20, "y": 36, "width": 1400, "height": 300}` | PASS |
| 89 | teleprompter.control reset (wide 1400x300) | 200 | `{"visible": true, "playing": false, "position": 0}` | PASS |
| 90 | ui/eval H1 measure wide 1400x300 | 200 | `{"win": [1400, 300], "scroller": [1398, 264], "scrollTop": 0, "max": 4340, "padTop": "419.` | FAIL: first line off screen (H1) |
| 91 | ui/screenshot teleprompter wide 1400x300 | 200 | `{"bytes": 25113, "file": "tp-wide.png"}` | PASS |
| 92 | teleprompter.setBounds tall 500x800 | 200 | `{"x": 470, "y": 40, "width": 500, "height": 800}` | PASS |
| 93 | teleprompter.control reset (tall 500x800) | 200 | `{"visible": true, "playing": false, "position": 0}` | PASS |
| 94 | ui/eval H1 measure tall 500x800 | 200 | `{"win": [500, 800], "scroller": [498, 764], "scrollTop": 0, "max": 5474, "padTop": "149.39` | FAIL: first line 80 px above line (H1) |
| 95 | ui/screenshot teleprompter tall 500x800 | 200 | `{"bytes": 183733, "file": "tp-tall.png"}` | PASS |
| 96 | teleprompter.setBounds back to 760x300 | 200 | `{"x": 340, "y": 36, "width": 760, "height": 300}` | PASS |
| 97 | teleprompter.control reset (H2) | 200 | `{"visible": true, "playing": false, "position": 0}` | PASS |
| 98 | teleprompter.control scrollTo 600 px (H2 start point) | 200 | `{"visible": true, "playing": false, "position": 0}` | PASS |
| 99 | teleprompter.control play (H2) | 200 | `{"visible": true, "playing": false, "position": 0.122}` | PASS |
| 100 | ui/eval H2 hand scroll while playing | 200 | `{"playingBtn": "Pause", "before": 630, "setTo": 930, "twoFramesLater": 631, "wheelSetTo": ` | FAIL: nudge undone (H2) |
| 101 | teleprompter.control pause (H2 control case) | 200 | `{"visible": true, "playing": true, "position": 0.125}` | PASS |
| 102 | ui/eval H2 hand scroll while paused | 200 | `{"playingBtn": "Play", "before": 632, "setTo": 932, "twoFramesLater": 932, "wheelSetTo": 1` | PASS (paused keeps nudge) |
| 103 | teleprompter.control reset (M2) | 200 | `{"visible": true, "playing": false, "position": 0.128}` | PASS |
| 104 | teleprompter.control play (M2) | 200 | `{"visible": true, "playing": false, "position": 0.128}` | PASS |
| 105 | ui/eval M2 baseline rolling | 200 | `{"btn": "Pause", "t0": 30, "t1500ms": 70, "advanced": 40}` | PASS |
| 106 | teleprompter.control scrollTo "abc" (M2) | 200 | `{"visible": true, "playing": true, "position": 0.011}` | FAIL: 200 for a non-number (M2) |
| 107 | ui/eval M2 after scrollTo "abc" | 200 | `{"btn": "Pause", "t0": 0, "t1500ms": 0, "advanced": 0}` | FAIL: frozen at 0 while "Pause" (M2) |
| 108 | teleprompter.get state after NaN | 200 | `{"enabled": true, "script": <test script> ...` | FAIL: playing:true position 0 (M2) |
| 109 | teleprompter.control scrollBy "abc" check | 200 | `{"visible": true, "playing": true, "position": 0}` | FAIL-low: 200 for a non-number |
| 110 | teleprompter.control reset (M2 recovery) | 200 | `{"visible": true, "playing": true, "position": 0}` | PASS |
| 111 | teleprompter.control play (M2 recovery) | 200 | `{"visible": true, "playing": true, "position": 0}` | PASS |
| 112 | ui/eval M2 after reset + play | 200 | `{"btn": "Pause", "t0": 10.5, "t1500ms": 40.5, "advanced": 30}` | PASS (recovers after reset) |
| 113 | teleprompter.control pause (end M2) | 200 | `{"visible": true, "playing": true, "position": 0.007}` | PASS |
| 114 | teleprompter.control speed "abc" | 200 | `{"visible": true, "playing": true, "position": 0.007}` | PASS |
| 115 | ui/eval speed label after speed "abc" | 200 | `"26 px/s"` | note: speed 26, not set by any call of mine (see observation) |
| 116 | teleprompter.get after speed "abc" | 200 | `{"enabled": true, "script": <test script> ...` | PASS |
| 117 | teleprompter.report position 0.5 | 200 | `true` | FAIL-low: API can spoof state (G4) |
| 118 | teleprompter.get after report | 200 | `{"enabled": true, "script": <test script> ...` | FAIL-low: spoofed 0.5 shown (G4) |
| 119 | teleprompter.hide (restore) | 200 | `{"visible": false, "playing": false, "position": 0.024}` | PASS |
| 120 | teleprompter.set original values (restore) | 200 | `(restored values; script withheld)` | PASS |
| 121 | teleprompter.setBounds original window bounds (restore) | 200 | `{"x": 340, "y": 36, "width": 760, "height": 300}` | PASS |
| 122 | prefs.write teleprompter.bounds null (restore) | 200 | `{"lastRecording": {"displayId": 1, "windowId": null, "cameraId": null, "micId": null, "sys` | PASS |
| 123 | after snapshot teleprompter/get | 200 | `(restored values; script withheld)` | PASS |
| 124 | after snapshot app/info | 200 | `(snapshot, stored)` | PASS |
| 125 | after snapshot ui/state | 200 | `(snapshot, stored)` | PASS |
| 126 | after snapshot prefs/read | 200 | `(snapshot, stored)` | PASS |
| 127 | after snapshot library/get | 200 | `{"folders": []}` | PASS |
| 128 | after snapshot templates/list | 200 | `{"templates": [], "defaultId": null}` | PASS |
| 129 | after snapshot projects/list | 200 | `[]` | PASS |
| 130 | after snapshot drive/status | 200 | `(snapshot, stored)` | PASS |
| 131 | after snapshot system/inputVolume | 200 | `73` | PASS |
| 132 | after snapshot ui/windows | 200 | `(snapshot, stored)` | PASS |
| 133 | overlay.resize zero-byte body | 500 | `error: Cannot destructure property 'width' of 'undefined' as it is undefined.` | PASS (expected 500 for zero-byte body; F14 confirmed for this case) |

## State-restored check
Snapshot before (rows 1 to 10) and after (rows 123 to 132) of `teleprompter/get`, `app/info`, `ui/state`, `prefs/read`, `library/get`, `templates/list`, `projects/list`, `drive/status`, `system/inputVolume` and `ui/windows`, deep-diffed key by key:

| item | before | after | restored |
|---|---|---|---|
| teleprompter prefs (enabled, script, speed, fontSize, mirror, opacity, bounds) | true, 3-char script, 30, 40, false, 0.92, null | identical | yes |
| teleprompter window | hidden, 340,36 760x300 | hidden, 340,36 760x300 | yes |
| teleprompter in-memory `state.position` | 0.672 | 0.22 | no (in memory only, rewritten by the hidden window's 700 ms report; not a pref) |
| prefs (all keys incl. countdown 3, defaultTemplate null) | | identical | yes |
| library folders | [] | [] | yes |
| templates | [] , defaultId null | [] , defaultId null | yes |
| projects | 0 | 0 (throwaway prj_mx9uygrmmldm7o removed; its folder was gone right away and still gone 4 s later, after the editor visit) | yes |
| input volume | 73 | 73 | yes |
| main window | recorder screen, 0,30 1440x870, visible | same | yes |
| ui/state text | | one word differs (`-16` vs `-11`, a live mic level meter) | yes |
| temp files | `$TMPDIR/knight-studio` did not exist (inference: its mtime is from my first beginTemp) | empty folder remains; both test files deleted by discardTemp | folder left (the app makes it on its first export anyway) |

Nothing outward-facing was called. No recording was started. No relaunch. `projects.remove` was only called with the id `projects.create` returned, behind a `^prj_[a-z0-9]{6,}$` and exact-match guard. One native save dialog appeared (G2); it was answered by a person and wrote nothing.

### Baseline caveat and a change after my restore
- fact: my before snapshot (11:33) had the teleprompter `enabled:true` with a 3-character script and position 0.672. live-api reported it restored to `enabled:false, script:""` at about 11:15. So someone changed it between the runs; I restored what I found, which may have been someone else's in-progress state.
- fact: the after snapshot (11:38, rows 123 to 132) matched the before snapshot on every key except the in-memory position and a mic meter.
- fact: a third snapshot at about 11:43 (`snap-after2.json`) shows the teleprompter prefs changed again by another actor: `enabled:false`, empty script, and new keys `fontFamily`, `fontWeight`, `textColor`, `bgColor`, `lineHeight`, `align`. Source `app/main/prefs.js` was edited at 11:39 and adds these defaults; the installed app process (pid 30847, started 11:08) and app.asar (11:05) were not changed. inference: the lead or a dev copy sharing the same settings file wrote them. I did not overwrite this newer state.
- An extra `teleprompter.control scrollTo 0.672` to the hidden window (not in the log table, 200) did not change the reported position (still 0.22); the hidden window does not report while hidden or the script is now empty. In memory only.
