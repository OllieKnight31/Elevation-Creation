# Audit: Ainable Studio teleprompter + local API (built 2026-12-05)

Merged from 6 unit reports in `units/`: api-security, api-mapping, tp-main, tp-ui, live-api, gap1-live-write-sections.
Evidence tags: **live** (reproduced against the installed 0.13.0 build from 11:05; the app has since been rebuilt, see below), **code** (code path read, fact), **inf** (inference), **spec** (speculation).
Patches for critical and high findings are inline. For the rest, a one-line fix is given; the full patch is in the named unit file under the named ID.

## Verdict

- **Security without the key: holds.** No unit found a hole reachable without the key. Auth runs before body read or any handler, the Host allow list blocks DNS rebinding, no CORS headers, preflights get 401, bind is 127.0.0.1 only (api-security code; live-api live rows 6 to 39). One speculative caveat (api-security #6): another local program that binds port 4350 before the app starts would receive the key from scripts that send it (L2).
- **With the key: 2 critical data-loss paths.** A project id of `""` or `..` makes `projects.remove` delete the whole library or its parent (C1). A `../` name makes `exportVideo.beginTemp` create or empty any file the user can write (C2). Both are still open in source.
- **Requirement 1 (teleprompter never in the recording): holds on every UI path.** One API-only gap: a caller can pass the teleprompter's own window id to `record.start` (L-T7). Multi-display and window-capture exclusion are inference; only a single-display recording was tested live (by the lead).
- **Requirement 2 (API reaches every section): partly met.** All 141 preload methods map to handlers (api-mapping, code, 0 mismatches) and every section was answered live or skipped with a reason, but coverage is uneven: `shell` had zero live calls (all outward), `api` had `status` only, and gap1 finished as a partial unit. Gaps: 4 methods broken (C1, H4, M5, M6), switches cannot be found by label (H5), hover-only library icons cannot be clicked (M9), a Settings tab cannot be changed while Settings is open (H6), timeline and canvas reachability not tested.
- **Teleprompter UI: 3 high bugs** (H1 reading line, H2 hand scroll undone, H3 overlay timer), all live-confirmed or code-fact. H1 has a fix in source that is untested live.
- **Nothing is fixed yet** apart from the H1 CSS change the lead made (installed, not re-measured).
- Count after merge: 2 critical, 9 high, 21 medium, 40 low, 3 nit or info.

## Read this first: source has moved since the units ran

- `app/main/index.js` and `prefs.js` were edited at 11:39, `Teleprompter.jsx` and `Recorder.jsx` at 11:40, `app.css` at 11:42, after most units wrote their line numbers. Unit line numbers in `index.js` can be off by about 10 (example: `export:beginTemp` is cited at 1071, now at 1082). Search by the code snippet, not the line.
- **The app was rebuilt and reinstalled at 11:49** (`app.asar` 2026-12-05 11:49, new process), after every unit finished. No source file is newer than that bundle. So the running app now contains every source edit made before 11:49, including the H1 CSS fix (`calc(30cqh - .66em) 7% 70cqh`, confirmed inside the new `app.asar`). Every **live** tag in this audit refers to the 11:05 build.
- Re-checked in current source at synthesis time (grep, no edits): every critical and high finding below is **still open in source** except H1, whose fix is now installed but **not re-measured live**. H8's `begin()` catch in `Recorder.jsx:274-275` still hides the prompter unconditionally.
- `api.js` diff, 11:05 build against current source: the only change is a `KS_API_PORT` env override so a dev copy can run on its own port beside the installed app. It does not touch H4, H5, M4 or L5. It partly answers L2 and D2.
- **Not audited (added after the units read the code):** `app/renderer/views/TeleprompterStyle.jsx` (new, 11:39), the new teleprompter style prefs in `prefs.js` (`fontFamily`, `fontWeight`, `textColor`, `bgColor`, `lineHeight`, `align`), and about 11 new lines in `index.js` around the teleprompter set handler. Whether the new colour prefs fit the black-and-white brand rule was not checked.

## Patch conflicts the lead must settle before applying

1. **Error status convention.** api-security #4 says stop trusting `e.status` in the route catch (`api.js:482`), because Drive's own 401 comes back as the API's 401 ("wrong key"). About ten other patches (api-mapping F3, F14, F15, F16; live-api F1, F4, F5; gap1 G1, G2, G4, G5, G6) throw `{ status: 400/403/404/409 }`. If #4 is applied as written, all of those become 500. Pick one: either rename every API-owned status to `apiStatus` (api-security's form) or keep `status` and strip it only from upstream errors (for example `DriveError`).
2. **`api:save` has three patches.** api-security #3 defers the restart by 250 ms when called over HTTP; api-mapping F2 defers by 100 ms; tp-ui M6 rolls back to the old port when the new one fails. Deferring means an HTTP caller never sees the rollback error. Synthesis suggestion (not from any unit): validate the port by test-binding it before replying, then defer the restart.
3. **Switch and `[data-act]` selector patches pull opposite ways.** api-mapping F8 widens `SEL` (adds hover icons, timeline classes; keeps `[data-act]`). live-api F3 narrows it (drop bare `[data-act]` containers that are not buttons). Both are needed for different reasons; apply live-api's `[data-act]` narrowing and api-mapping's additions together. Synthesis check (`grep -rn data-act app/renderer`): every `data-act` element that is not a button, input, select, textarea or `role=button` is a container or status text with no click handler (examples: `tp-panel`, `update-pill` wrapper, `share-msg`, `chapters`), so narrowing removes no click target. Trade-off: those status texts drop out of `ui/elements` (they remain in `ui/state` text). Alternative if that matters: keep them listed but exclude them from `find()` for click and fill.
4. **H1 fix differs from tp-ui's patch.** tp-ui proposed `calc((100vh - 36px) * .3)`; source now uses `30cqh` container units. tp-ui's M3 (keep place on reflow) assumes `max` equals text height, which holds for tp-ui's form; check it still holds for the `- .66em` offset in the source form.
5. **Order inside `argsFrom`.** api-mapping says the lone-value fix (M7) must go before the unknown-key check (M5), or a string body is reported as unknown parameters 0, 1, 2.

## Findings, most severe first

### Critical

#### C1. `projects.remove` with id `""` or `..` deletes the whole library or the folder above it
- Where: `app/main/projects.js:9` `projectDir(id) = path.join(root(), id)`; `projects.js:147-149` `fs.rmSync(projectDir(id), { recursive: true, force: true })`; reached by `projects:delete` (`POST /v1/projects/remove`). Same unchecked join for `projects.load`, `reveal`, and every `clips:*` call with a projectId.
- Sources: api-mapping F1 (critical, code + argsFrom probe), live-api F1 (high, live).
- Evidence: **live** for the escape: `projects/load {"id":"../../../../etc/passwd"}` answered `ENOTDIR ... '/etc/passwd/project.json'` (live-api row 74). **code** for the delete (not run, destructive): `path.join(root, "")` is the root, `path.join(root, "..")` is `~/Movies`.
- Status in source: open (`projects.js:9` unchanged).
- Patch:
```js
// projects.js
function projectDir (id) {
  if (typeof id !== 'string' || !/^prj_[a-z0-9]+$/i.test(id)) {
    throw Object.assign(new Error('not a project id'), { status: 400 })
  }
  return path.join(root(), id)
}
```
  Also check `fld_` and `clip_` ids where they are joined into paths, and for `clipDir` arguments (`clips:events`, `clips:thumbs`, `transcribe:read`, `export:loudness`) require `path.resolve(clipDir).startsWith(root() + path.sep)`. If older ids may not start with `prj_`, use `/^[\w-]+$/` plus `path.dirname(dir) === root()` before `rmSync`.
- Verify: after rebuild, `projects/load {"id":"../x"}` and `projects/remove {"id":""}` both return 400 and the library folder is untouched; normal create, load, remove still work.

#### C2. `exportVideo.beginTemp` accepts a `../` name, then opens it with `w+` (create or truncate)
- Where: `app/main/index.js:1082-1085` (cited as 1071 in gap1) `const file = path.join(dir, name)`, then `fs.openSync(file, 'w+')`; `discardTemp` then `unlinkSync`s the same path.
- Sources: gap1 G1 (critical, live). Flagged earlier by api-mapping row 26 as "joined unchecked, see api-security"; api-security did not analyse it.
- Evidence: **live**: `{"name":"../swarm-gap1-trav.bin"}` created the file in `$TMPDIR`, outside `$TMPDIR/knight-studio` (gap1 rows 43, 44); test kept inside the temp folder on purpose. **inf** (Node `w+` semantics): a path to any user file empties it; a following `discardTemp` deletes it.
- Status in source: open.
- Patch:
```js
ipcMain.handle('export:beginTemp', (_e, name) => {
  const dir = path.join(app.getPath('temp'), 'knight-studio')
  fs.mkdirSync(dir, { recursive: true })
  const base = path.basename(String(name || 'export.mp4'))
  if (!base || base === '.' || base === '..') throw Object.assign(new Error('bad file name'), { status: 400 })
  const file = path.join(dir, base)
  // ...rest unchanged
```
- Verify: rerun gap1 row 43; the returned path must sit inside `knight-studio`. A normal in-app export still works.

### High

#### H1. Teleprompter reading line: padding sized from window width, so the script starts late, off screen, or already past the line
- Where: `app/renderer/app.css` `.tp-text { padding: 30% 7% 70% }` (installed build); guide uses height.
- Sources: tp-ui H1 (code + CSS spec), gap1 (live, three window shapes).
- Evidence: **live** on installed 0.13.0: default 760x300, first line 148 px below the line (about 4.9 s late at 30 px/s) and about 12.4 s of empty roll at the end; wide 1400x300, first line off screen (blank prompter); tall 500x800, first line 80 px above the line (already past it). Screenshots `tp-default.png`, `tp-wide.png`, `tp-tall.png` in gap1's scratch folder.
- Status in source: **changed, untested live**. `app.css:525` now `padding: calc(30cqh - .66em) 7% 70cqh` with `.tp-body { container-type: size }`.
- Verify: rebuild and install, then rerun gap1's `p6.py` (`/private/tmp/claude-501/s/500312963750/scratchpad/swarm-gap1-live-write-sections-work/`); expect `firstLineBelowGuidePx` near 0 in all three shapes and the roll stopping as the last line crosses the guide.

#### H2. Hand scrolling while the script rolls is undone on the next frame
- Where: `Teleprompter.jsx:136` `onWheel` stores the pre-scroll position; the tick writes `el.scrollTop = posRef.current`; `onScroll` ignores changes while playing.
- Sources: tp-ui H2 (code), gap1 (live).
- Evidence: **live**: playing, scrollTop set 630 to 930, two frames later 631 (gap1 row 100); paused control case keeps the nudge (row 102). Wheel-event ordering is **inf** (no physical wheel used).
- Status in source: open (`onWheel` unchanged, no `lastSet`).
- Patch (tp-ui H2): track the last value written; adopt any difference as the user's scroll.
```jsx
const lastSet = useRef(0)
const jump = useCallback(px => {
  const el = scroller.current
  if (!el || !Number.isFinite(px)) return          // also fixes M3 NaN freeze
  posRef.current = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, px))
  el.scrollTop = posRef.current
  lastSet.current = el.scrollTop
}, [])
// tick, playing branch:
if (Math.abs(el.scrollTop - lastSet.current) > 1) posRef.current = el.scrollTop
const max = el.scrollHeight - el.clientHeight
posRef.current = Math.min(max, posRef.current + (cfgRef.current?.speed || 30) * dt)
el.scrollTop = posRef.current
lastSet.current = el.scrollTop
if (posRef.current >= max - 0.5) setPlay(false)
// scroller: drop onWheel; onScroll only when paused, and set lastSet there too
```
- Verify: rerun gap1 row 100; `twoFramesLater` should be about 931, not 631.

#### H3. Overlay timer counts from the end of the previous take on every take after the first (pre-existing, made more visible)
- Where: `Overlay.jsx:14` `startRef = useRef(Date.now())`, reset only on countdown `n === 0` (quick record only) and on complete/failed. The overlay window is hidden between takes, not destroyed. Recorder and API starts send no countdown.
- Sources: tp-ui H3 (code; same code in the pre-today backup).
- Evidence: **code** + **inf** (not run: recording not allowed).
- Status in source: open.
- Patch: in `startRecording` right after `createOverlay().show()` add `send('record:countdown', { n: 0 })`; in `Overlay.jsx:22` also `setPaused(false)` in the `n === 0` branch.
- Verify: two takes in a row from the Recorder; the second starts at 00:00.

#### H4. `api.save` over HTTP kills its own reply
- Where: `index.js:1517-1527` `api:save` awaits `api.start()`, which calls `stop()` and `closeAllConnections()`, destroying the socket of the request itself.
- Sources: api-security #3 (medium), api-mapping F2 (high). tp-ui M6 is the same handler (port-in-use path, see M14).
- Evidence: **code** (not run live: api.save was excluded from both live units).
- Status in source: open.
- Patch (merge per conflict 2 above):
```js
ipcMain.handle('api:save', async (e, patch = {}) => {
  // ...validation unchanged, build clean...
  prefs.write({ api: clean })
  if (e?.sender?.__api) {
    setTimeout(() => api.start().catch(() => {}), 250)
    return { ...api.status(), restarting: true }
  }
  return api.start()
})
```
- Verify: `POST /v1/api/save {"enabled":true}` returns 200 with `restarting:true`, and `GET /v1` answers again within 1 s.

#### H5. Switches (every Toggle) cannot be found by label and show no on/off state; filling by label hits the panel div
- Where: `api.js:131` `SEL` includes `label.switch` and bare `[data-act]`; `labelOf` uses `closest('label, ...')`, which returns the switch label itself; the real checkbox is 0x0 (`styles.css:95`) so `visible()` drops it and its `aria-label` is never matched; `describe()` sets `checked` only on checkbox or radio.
- Sources: api-mapping F7 (high, code), live-api F3 (medium, live).
- Evidence: **live**: `ui/fill {"label":"Teleprompter on","value":true}` gave 500 "Illegal invocation" because it matched `<div class="tp-panel" data-act="teleprompter">` (live-api row 187); clicking the switch by its `title` worked (row 188).
- Status in source: open.
- Patch: in `labelOf`, for `label.switch` return the inner input's `aria-label`, else read the row's label from the switch's parent; in `describe()`, `if (el.matches('label.switch')) { o.type = 'switch'; o.checked = el.querySelector('input').checked }`; narrow `[data-act]` in `SEL` to `button[data-act], [role=button][data-act]`; in `setValue`, refuse non-fields with "use click". Full code: api-mapping F7, live-api F3.
- Verify: `ui/elements` on Settings shows each switch with its row text and `checked`; `ui/fill {"label":"Teleprompter on","value":true}` toggles it.

#### H6. Navigating to a Settings tab does nothing when Settings is already open
- Where: `Settings.jsx:27` `useState(initialTab)` reads the prop once; `App.jsx:134` passes `initialTab={settings}` without a key.
- Sources: live-api F2 (high, live), tp-ui M5 (medium, code).
- Evidence: **live**: with Settings open on Account, navigating to all 10 other tabs left it on Account (live-api rows 79 to 108). From closed, every tab opens correctly (rows 137 to 179).
- Status in source: open.
- Patch: `<Settings key={settings} ... initialTab={settings} />` in App.jsx, or `useEffect(() => setTab(initialTab), [initialTab])` in Settings.jsx.
- Verify: rerun live-api rows 76 to 108; headings change per tab.

#### H7. Overlay countdown Cancel does nothing: the take starts and the script rolls
- Where: `Overlay.jsx:70` Cancel calls `record.stop()`; `stopRecording()` returns at once when `session` is null; the `quickRecord` loop (`index.js:643-663`) has no cancel check.
- Sources: tp-main F1 (code; the no-op Cancel is pre-existing, the rolling prompter is new).
- Evidence: **code**. Not run (recording not allowed).
- Status in source: open (no `countdownCancel`).
- Patch: a `countdownCancel` flag set during the countdown, checked each tick; `stopRecording()` with no session calls `cancelCountdown()` (hide overlay, hide teleprompter, send `record:countdown {n:0}`); a second hotkey press during the countdown also cancels. Full code: tp-main F1.
- Verify: quick record, press Cancel at "2"; no take starts, prompter hides.

#### H8. A second start during a countdown or take hides the live take's teleprompter and overlay
- Where: `quickRecord` catch and `Recorder.jsx` `begin()` catch hide both on any start error, including "a recording is already running".
- Sources: tp-main F2 (code; overlay half pre-existing).
- Evidence: **code**.
- Status in source: open.
- Patch: in the catch, `if (!session) { overlay.hide(); hideTeleprompter() }`; in `begin()` catch, only hide when `record.state()` says not recording. The H7 guard also stops the double countdown.
- Verify: start a take, then `POST /v1/record/start`; the call errors and the prompter stays up.

#### H9. If knightcap exits after it starts, nothing notices: prompter keeps rolling, no error shown
- Where: `startRecording` wires only `event` and `capture-error`; nobody listens for the session `closed` event; no renderer subscribes to `record:error`.
- Sources: tp-main F3 (code; overlay half pre-existing).
- Evidence: **code**. Triggers: permission off, chosen window gone, writer failure.
- Status in source: open (no `closed` listener in index.js).
- Patch: `thisSession.once('closed', () => { if (session === thisSession && !thisSession.stopRequested) stopRecording().catch(() => {}) })`, and set `this.stopRequested = true` in `capture.js` `stop()`.
- Verify: start a take with Screen Recording permission off; the take ends at once with the existing "did not produce a video file" message.

### Medium

| ID | Finding | Where | Sources and evidence | Fix (full patch in unit) |
|---|---|---|---|---|
| M1 | A corrupt `secrets.json` is replaced at launch, wiping Drive, cloud, database and AI credentials (data loss, rated medium by its unit) | `secrets.js:13-15` `readAll` returns `{}` on parse error; `api.js` `key()` in `start()` then writes `{apiKey}` | api-security #1, code. Open in source | Rethrow non-ENOENT errors; on parse error copy to `secrets.json.corrupt-<time>` before returning `{}` (api-security #1) |
| M2 | "Make a new key" leaves open event streams running with the old key | `api.js:41` `regenerate`; streams checked only at connect | api-security #2, code. Open | End and clear all `streams` in `regenerate` |
| M3 | A non-number `scrollTo`, `scrollBy` or `speed` freezes the roll while the button still says Pause | `Teleprompter.jsx:35-39` `jump` has no finite check | tp-ui M2 code; gap1 **live** rows 106 to 108 | `Number.isFinite` guard in `jump` (in the H2 patch) plus a 400 in `teleprompterControl` for non-numbers (gap1) |
| M4 | A handler error carrying its own `status` (Drive's 401) becomes the API's status, so it looks like a wrong key; a non-numeric status makes the reply hang | `api.js:482` `e.status \|\| 500` | api-security #4, code | See conflict 1 above |
| M5 | Misnamed or extra keys are silently dropped; `ai.setKey {"which","key"}` then clears the stored key | `api.js` `argsFrom` multi-param branch | api-mapping F3, code + argsFrom probe (not run: would wipe a real key) | Reject unknown keys with 400 listing expected names |
| M6 | `exportVideo.writeChunk` writes a base64 string as text, not bytes | `index.js` `export:writeChunk` `Buffer.from(data)` | api-mapping F5 code; gap1 **live** rows 36 to 38 | Treat strings (or `{base64}`) as base64; document in `docs/API.md` |
| M7 | `/v1/call/<channel>` and raw `section:method` fallback drop lone numbers and booleans and never map named bodies; a lone value to a 2+ param method becomes all undefined | `api.js` `argsFrom` with `params: null`; multi-param map | api-mapping F4 + F6, code + probe | Look up params by channel; keep primitives; `if (typeof body !== 'object') return [body]` before the unknown-key check |
| M8 | `ui/fill` writes wrong values with ok:true: no `value` writes "undefined", `"false"` checks a box, bad select option gives "", non-field throws "Illegal invocation" | `api.js` UI_HELPER `setValue`, fill route | api-mapping F9 code; non-field case **live** (live-api row 187) | 400 when `value` missing; strict boolean parse; validate select options; refuse non-fields |
| M9 | Hover-only controls (library card Move and Delete, folder rename and delete) cannot be listed or clicked; synthetic clicks have no coordinates | `api.js` SEL and `visible()`; `Library.jsx:96-99,139-141` | api-mapping F8 code; gap1 **live** for library (rows 71 to 73: "no visible element matches delete"); timeline and canvas **not tested** (needs a clip) | Widen SEL for the known icon spans, reveal hover controls while the API acts, dispatch pointer events at real coordinates |
| M10 | Index targeting uses a stale element list; string index fails; `nth` past the end returns the first hit; `text` and `label` scored as one | `api.js` UI_HELPER `find` | api-mapping F10, code | Snapshot id check, accept `"4"`, error on `nth` overflow, score the field asked for |
| M11 | `ui/key` reports ok but may send nothing (window not focused), `ArrowDown` may not be a valid Accelerator name, chorded keys also send a `char` | `api.js` key route | api-mapping F11, code + Electron typings; **not tested live** except Escape (worked, live-api rows 199, 235) | Alias Arrow names, focus first (refuse main while recording), skip `char` on chords |
| M12 | Recorder panel save echo can drop typed characters and jump the caret | `Recorder.jsx` TeleprompterPanel `onChange` merge | tp-ui M1, inf | Keep locally pending fields when the echo arrives |
| M13 | Changing text size or window size mid-roll loses the place, or stops the roll as if at the end | `Teleprompter.jsx` font change paths | tp-ui M3, inf | Keep fraction through the script; restore with a `ResizeObserver` (check against conflict 4) |
| M14 | Saving a port in use takes the API down, persists the bad port, and shows the error in the wrong place | `index.js` `api:save`; `Settings.jsx` ApiTab | tp-ui M6, code | Roll back to the old port on listen failure; show error under Port (see conflict 2) |
| M15 | Pause or resume with no take running drives the prompter and leaves the overlay stuck on "Resume" for the next take | `index.js:732-733` no `session` guard | tp-ui M4 (medium) and tp-main F8 (low), code. Not run live (gap1 skipped it for this reason) | `if (!session) return false` in both, plus `setPaused(false)` at take start (H3 patch) |
| M16 | `showTeleprompter` can wait forever on `did-finish-load` (no fail, crash or timeout path), freezing quick record and the Record button | `index.js` `showTeleprompter` | tp-main F5, code; trigger frequency inf | One readiness promise per window resolving on load, fail, crash, close or 5 s |
| M17 | First `play` or `reset` can reach the page before React listens, so the script never rolls (API start with prompter not yet created, or countdown 0) | `Teleprompter.jsx:42` listener in `useEffect` | tp-main F6, inf (React scheduling) | Main remembers intended play state; page pulls it on mount |
| M18 | Spawn failure leaves `session` set; app wedged until restart (pre-existing) | `index.js` `session = new CaptureSession(...)` before `start()`; no `error` listener on child | tp-main F4, code | Assign `session` only after `start()` succeeds; handle child `error` |
| M19 | `ui/navigate` to the editor with an unknown project hangs on "Opening project..." | `Editor.jsx:266` load with no catch; `navigateTo` no id check | live-api F4, **live** rows 240, 241 | 404 in `navigateTo` for unknown project; `.catch` back to library in Editor |
| M20 | `files.saveText` without `text` still opens a native save dialog and blocks until a person answers, then fails | `index.js:1129` `pickSave` before any check | gap1 G2 (medium, **live**, incident below); api-mapping F12 rated dialogs low | `if (typeof text !== 'string') throw 400` before `pickSave` |
| M21 | Native dialogs (`settings.pickDirectory`, `files.pickAudio`, `files.saveText`, `exportVideo.chooseTarget`) block the HTTP call with no timeout and bring the main window forward, even mid-recording | `index.js` `dialogWindow`, `pickOpen`, `pickSave` | api-mapping F12 (low), code; gap1 G2 raises the class (live incident) | Accept `apiPath` in the body for API callers; 409 during a take |


### Low and nit (every one kept)

| ID | Finding | Sources, evidence | Fix |
|---|---|---|---|
| L1 | Every request sending any key value does a sync read of `secrets.json` on the main thread | api-security #5, code | Cache the key in memory |
| L2 | Two app copies share port and key; the second silently has no API and never retries; `GET /v1` does not say which copy answered. Port squatting: any local program (even another macOS user's) that binds 4350 first receives the key from scripts that send it (**spec**) | api-security #6, code. Source now has a `KS_API_PORT` override for dev copies (not audited) | Add pid and exe to overview; retry the port every 30 s. Single-instance lock is a user decision (D2) |
| L3 | Overlapping `start()` calls can leave an orphan listener `stop()` cannot close | api-security #7, code | Serialise starts on a promise chain |
| L4 | `prefs:write` can change the API port or switch it off without validation or effect | api-security #8, code | Strip `api` from `prefs:write`; fall back to 4350 on a bad port |
| L5 | Any HTTP verb (GET, PUT, DELETE) runs a method | api-security #9 code; live-api F8 **live** rows 21 to 23 | 405 unless POST for methods and `/v1/call` |
| L6 | A wrong `Authorization` header beats a valid `X-API-Key`; bare key with no `Bearer ` accepted | api-security #10 code; live-api F12 **live** rows 11, 13 | Accept if either header matches |
| L7 | Oversized body gets a connection reset, not a 413; up to 64 MB held about three times | api-security #11, code | Drain and reply 413; consider 8 MB cap |
| L8 | Slow event-stream client grows memory without limit | api-security #12, code | Drop streams with over 1 MB buffered |
| L9 | `knight://` serves the settings folder including `secrets.json`; no `will-navigate` or window-open guard (existed before today; key now equals code execution) | api-security #13, code; no current path to untrusted content found | Refuse `secrets.json` and `.tmp` in the handler; add navigation guards |
| L10 | Prototype names (`__proto__`, `constructor`) reach catalogue and window lookups | api-security #14, api-mapping F18, code | `Object.create(null)` and `Object.hasOwn` |
| L11 | Empty zero-byte body gives 500 TypeError on 4 methods | api-mapping F14 (claimed for `{}` too); gap1 **live** partly refutes: `{}` is fine, only zero-byte fails (row 133), and `{}` reaches dialogs (M20) | `= {}` defaults plus explicit field checks |
| L12 | One-param scalar methods accept the wrong key (`{"projectId"}` to `projects.load`) and 500 | api-mapping F15, probe | 400 naming the expected key |
| L13 | `app.navigate` / `ui/navigate` answers ok for a string, unknown view, editor without projectId, share without videoId, empty body, unknown Settings tab | api-mapping F16; live-api F7 **live** rows 127, 130, 238, 244 and F2 rows 181 to 183; gap1 **live** rows 30, 31; tp-ui L6 | Accept a string as `{view}`; 400 for unknown view or tab; require ids |
| L14 | Event stream misses UI-started progress and `updates:changed` | api-mapping F17, code | Broadcast from a shared `progress()` helper |
| L15 | Modal scoping knows only `.modal-back`; tour and countdown not treated as blocking | api-mapping F19, code | Include `.tour-card`; report `tourOpen` |
| L16 | Fake sender keeps a stale webContents for long jobs (Drive page watcher up to about 32 min) | api-mapping F13, code | Resolve the main window on each send |
| L17 | `teleprompter.control` returns stale state and accepts any action | live-api F5, **live** rows 212, 219 | Whitelist actions; document lag or return `sent` |
| L18 | UI helper errors are 500; a bad CSS selector reads "[object Object]"; throwing `ui/eval` gives an opaque message | live-api F6, **live** rows 201 to 207 | Wrap selector and eval; map page errors to 400 |
| L19 | Speed and size ranges differ: main and prompter 2 to 300 and 14 to 140, recorder sliders 5 to 150 and 18 to 96 | live-api F9 **live** rows 196, 218; tp-ui L5 | One shared constant |
| L20 | Unknown project is 500 with an absolute path, not 404; user-input errors (template with no name) are 500 | live-api F10 **live** row 73; gap1 G6 **live** rows 63, 79 | ENOENT to 404; keep status in `friendly` |
| L21 | `library.moveProject` files a video into a folder that does not exist | gap1 G3, **live** rows 51, 52 | 404 for unknown folder id |
| L22 | `teleprompter.report` over the API spoofs shared state and merges any key | gap1 G4, **live** rows 117, 118 | 403 from the API; whitelist keys |
| L23 | `app.window` accepts unknown actions and unchecked bounds; missing window is 500 not 409 | gap1 G5, **live** rows 22, 24 to 26 | Action whitelist, numeric bounds, 409 |
| L-T7 | `record.start` with the teleprompter's own window id records the prompter (API only; UI picker filters own windows) | tp-main F7, code; whether SCK lists a content-protected window: no data | Return owner pid from knightcap list; filter `process.pid` in `devices:list` |
| L24 | Script keeps scrolling during "Finishing..." (up to 30 s) | tp-main F9, code | Pause the prompter first thing in `stopRecording` |
| L25 | Quit mid-take leaves an orphan take not added to the library (pre-existing) | tp-main F10, code | `before-quit` waits for `stopRecording` |
| L26 | Closing the prompter window is not broadcast to panel or SSE | tp-main F11, code | Broadcast state in `closed`, show, hide |
| L27 | Exclusion could fail open if SCK omits the app from `applications` | tp-main F12, **spec**; in practice the overlay is on screen first | Query with `onScreenWindowsOnly: false`; log a warning if a pid is missing |
| L28 | Dock click does nothing once the main window was closed and the prompter exists (pre-existing, made likelier) | tp-main F14, code | `activate`: recreate main if null or destroyed |
| L29 | Turning the prompter off while Preview is open hides "Hide preview"; window stays up | tp-ui L1, code | Hide the window when switched off |
| L30 | Preview/Hide uses a stale `tp` after an await, reverting edits | tp-ui L2, code | Functional `setTp` |
| L31 | A script pasted just before Start is not shown during the countdown (debounce) | tp-ui L3, code | Flush pending saves in `begin()` |
| L32 | Once at the end, Play does nothing | tp-ui L4, code | Jump to top on user Play at end |
| L33 | Duration estimate about a third short at large text | tp-ui L5, inf | Measure or widen the estimate |
| L34 | Navigating away does not clear `shareId`; Share dialog stays on top | tp-ui L7, code | `setShareId(null)` in those branches |
| L35 | ApiTab `refresh()` has no catch; tab renders nothing if status fails | tp-ui L8, code | Catch and show the error |
| L36 | Prompter reports every 700 ms forever, even hidden, so SSE gets about one event a second | tp-ui L9, code | Report only on change |
| L37 | Dark square can flash behind rounded corners on first show | tp-ui L10, inf | Transparent background before React mounts |
| L38 | First click on a prompter button during a take only focuses the window (`showInactive`, `acceptFirstMouse` false) | tp-ui L11, inf | `acceptFirstMouse: true` |
| L39 | Masked key shows 3 random characters past the 11-character prefix plus the last 4 (about 42 of 192 bits) | tp-ui L12 says trim it; api-security says fine (150 bits hidden). Both agree harmless | Optional: show the prefix only |
| N1 | Faster then slower is not inverse (30 to 36 to 31); API tab reuses the Share `link` icon | tp-ui nit | Cosmetic |
| N3 | `api/status` returns the full key; Settings and `ui/state` show the masked key. Needs the key already, so no new exposure | live-api F11, info | None |
| N2 | `setContentProtection(true)` is not what keeps the prompter out of our takes (exclusion by pid is); it only hides it from other apps | tp-main F13, info | No change |

**Not analysed by any unit:** `clips:delete` removes `clip.dir` read from `project.json`, which the API can rewrite via `projects.save` (api-mapping handed it to api-security; api-security did not cover it). Likely the same class as C1; worth a look when applying C1.

## Every API section, re-tested (merged live-api + gap1)

"Live" = answered in a live run (LA = live-api row, G = gap1 row). "Rule" = skipped under the brief (outward-facing, destructive, relaunch, recording). "Reason" = skipped for the stated reason.

| Section | Live | Not run | Section verdict |
|---|---|---|---|
| devices | list (LA 44) | requestPermissions (rule) | PASS |
| projects | list, load, create, save, retitle (no clips), reorderClips (empty), remove (real id), events, thumbsCached, waveform (G 45 to 50, 77 to 79; LA 42, 70 to 74) | remove with bad id, thumbs, reveal (rule); deleteClip, measureCamera (need a clip) | FAIL: C1 traversal (live escape) |
| record | state (LA 46) | start (rule); pause, resume, stop (reason: M15 would leave overlay stuck) | PASS for read; lifecycle code-reviewed only |
| exportVideo | probe, beginTemp, writeChunk, closeTemp, discardTemp (G 35 to 44; LA 75) | mux, loudness (need media); chooseTarget (dialog) | FAIL: C2, M6 |
| system | check, inputVolume, setInputVolume (same value), sources (500, permission off) (G 15 to 18; LA 47, 48, 67) | openPrivacy, ask*, relaunch (rule) | PASS |
| prefs | read, write round trip (G 11 to 14, 122) | | PASS (L4 is code-only) |
| transcribe | available, read (LA 50, 69) | run (needs a clip, minutes of whisper) | PASS |
| settings | libraryDir (G 76; LA 51) | pickDirectory (dialog), setLibraryDir (moves library) | PASS |
| library | get, moveProject, renameFolder (ghost id), deleteFolder (ghost id) (G 51 to 57) | createFolder, rename of a real folder (touch Google Drive; D3); verifyFolder (rule) | PASS WITH ISSUES: L21 |
| drive | isConfigured, status (LA 53, 54) | all others (rule) | PASS |
| databases | status (LA 55) | test, send (rule); save, disconnect (change stored credentials) | PASS |
| captions | status (LA 56) | downloadModel (rule); removeModel (deletes a model) | PASS |
| ai | status (LA 57) | setKey (brief; M5 would wipe a key), analyse, buildSop (call provider) | PASS for read; M5 code-only |
| share | status (LA 58) | everything else (rule or local settings change) | PASS |
| cloud | status (LA 59) | all others (rule) | PASS |
| driveShare | ready (LA 60) | publish, unpublish (rule) | PASS |
| webhook | status (LA 61) | test, send (rule); save, disconnect | PASS |
| templates | list, get, save, setDefault, remove (G 58 to 65; LA 43, 68) | | PASS (L20 nit) |
| updates | status (LA 63) | check, download, install (rule); save | PASS |
| overlay | resize (G 19, 20, 133; answers false, no overlay outside a take) | resize effect (needs a take) | PASS WITH ISSUES: L11 |
| teleprompter | get, set, show, hide, control, report, setBounds (LA 209 to 230; G 80 to 121) | | FAIL: H1, H2, M3 live; L17, L22 |
| api | status (LA 65, key redacted) | save, regenerate (key and socket risk) | UNTESTED LIVE: H4, M2 code-only |
| app | info, window, navigate (G 21 to 33) | | PASS WITH ISSUES: L13, L23 |
| files | saveText failure path (G 34; dialog opened, see incident) | saveText success (needs a person), pickAudio (rule) | FAIL: M20 |
| shell | | open, reveal, copy, openExternal (rule) | NOT RUN |
| ui/* (not a preload section) | navigate, state, elements, fill, click, key (Escape), eval, screenshot, windows, events SSE (LA 76 to 245; G 66 to 75, 86 to 95) | timeline and canvas (need a clip) | FAIL: H5, H6, M9; SSE PASS (18 events in 9 s) |

Mapping (code, api-mapping): 141 of 141 preload invoke lines map; handler set identical; `argsFrom` run on a natural body for every method, 0 mismatches. Full table: `units/api-mapping.md`.
Call logs (redacted, never containing the key): live-api 247 calls, `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-live-api-log.jsonl`; gap1 133 calls, `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-gap1-live-write-sections-work/log.jsonl`.

## Security checks that passed (full list)

- Auth before side effects: key checked before body read and before any handler (api-security code; live-api rows 6 to 8, 37).
- No CORS headers; OPTIONS preflight from another origin gets 401 with no ACAO (code; live row 36).
- Cross-origin `text/plain` POST without key: 401, nothing changed (live row 37).
- DNS rebinding: Host `evil.com`, `evil.com:4350`, `127.0.0.1.evil.com` all 403; `localhost` allowed (live rows 32 to 35).
- Bind address 127.0.0.1 only (code).
- Key: 192 random bits, timing-safe compare, same-length wrong key 401 (code; live row 8).
- Key at rest: `secrets.json` 0600 via tmp file, rename, chmod; never logged (code).
- Routes before auth leak nothing (code; live rows 28, 29).
- click and fill targets embedded with `JSON.stringify`, no injection into page code (code).
- Body parsing: bad JSON 400, empty and null bodies fine (live rows 14 to 16).
- By design: the key equals full user-level control (`ui/eval`, `shell:open`). Nothing of that is reachable without it.

## Teleprompter lifecycle paths (tp-main, code) 

| Path | Verdict |
|---|---|
| In-app record: shown at countdown, plays at start | PASS (M17 edge) |
| Quick record (Dock, hotkeys) | PASS happy path |
| Overlay countdown Cancel | FAIL (H7) |
| Second start during countdown or take | FAIL (H8) |
| Start failure before spawn | FAIL (M18) |
| Start failure after spawn | FAIL (H9) |
| Take with no frames | PASS |
| Pause and resume during a take | PASS (M15 without a take) |
| Stop | PASS (L24) |
| Quit mid-take | PASS for prompter (L25 pre-existing) |
| User closes prompter mid-take | PASS (L26) |
| Show race while loading | FAIL edge (M16, M17) |
| Bounds restore across displays | PASS |
| Multi-display, prompter on recorded display | PASS (inf) |
| Window-capture mode | PASS in UI (L-T7 via API) |
| `--exclude-pid` with main pid | PASS (inf) |
| Content protection | not our exclusion mechanism (N2) |

UI components (tp-ui): Teleprompter.jsx FAIL (H1, H2, M3, M13); Recorder panel PASS WITH ISSUES; Overlay sync PASS WITH ISSUES (H3, M15); App routing PASS WITH ISSUES (H6); ApiTab PASS WITH ISSUES (M14); new CSS namespaced, no conflicts PASS; brand PASS except one red error (D1). Compile check: esbuild on the five views passed (tp-ui).

## Contradictions kept (with attribution)

| Topic | Unit A | Unit B | Stronger source |
|---|---|---|---|
| Project id traversal severity (C1) | api-mapping: critical (brief's data-loss rule) | live-api: high | live-api has the live escape proof; api-mapping applies the brief's severity rule correctly. Kept as critical |
| Settings tab navigate (H6) | live-api: high | tp-ui M5: medium | live-api (live repro across 10 tabs) |
| Switches by label (H5) | api-mapping F7: high | live-api F3: medium | live-api has the live failure; api-mapping has the wider code analysis. Selector patches also differ (conflict 3) |
| Pause or resume with no take (M15) | tp-ui M4: medium (overlay stuck next take) | tp-main F8: low | tp-ui (traces the effect into the next take); neither ran it |
| Native dialogs (M21, M20) | api-mapping F12: low | gap1 G2: medium | gap1 (live incident) |
| Empty body gives 500 (L11) | api-mapping F14: any empty body | gap1: only a zero-byte body; `{}` is fine and can reach dialogs | gap1 (live) |
| `api:save` severity (H4) | api-security #3: medium | api-mapping F2: high | Equal (both code only, untested live) |
| Masked key in Settings (L39) | tp-ui L12: shows 3 secret chars, trim it | api-security: fine, 150 bits hidden | Same facts, both harmless |
| Requirement 1 | tp-ui: nothing in the renderer breaks it | tp-main: API-only path records the prompter window (L-T7); fail-open is speculation | tp-main (main process owns exclusion) |
| Teleprompter state after the runs | live-api: restored to off, empty script at about 11:15 | gap1: found it on with a 3-character script at 11:33, restored that; a third snapshot at about 11:43 shows another change (new style keys from the 11:39 `prefs.js` edit) | Neither is current. The app's state now is **not verified** by this synthesis |

## Incident during testing

- gap1 sent `files.saveText {}` expecting an early 500. A native save dialog opened for 15 s and **someone pressed Save**. No file was written (the write failed validation on undefined data). This is the only call that put UI in front of the user beyond the teleprompter window.
- gap1 also saw the teleprompter speed drop 30 to 26 to 23 to 20 (three "slower" steps) without any call of its own; another actor was using the app at the same time. No verdict changed.

## Decisions only the user can make

- D1. The new API port error uses red `var(--rec)` (`Settings.jsx:661`); the Ainable black-and-white rule says no accent colours, so switch it to white text with emphasis, or keep it consistent with the older red warnings.
- D2. Add `app.requestSingleInstanceLock` (stops two copies fighting over port 4350, but also stops a dev copy running beside the installed app).
- D3. Allow live tests of `library.createFolder` and renaming a real folder (they create or rename a Google Drive folder), or disconnect Drive first.
- D4. Turn on Screen Recording permission and allow one test recording so the editor timeline and canvas can be checked for API reach (M9), and the recording lifecycle findings (H3, H7 to H9, M15) can be reproduced.

## Blocked

- H1 fix is installed (11:49 build) but not re-measured; rerun gap1's `p6.py` against the running app.
- Timeline and canvas reachability: needs a project with a real clip (D4).
- `library.createFolder` and real-folder rename: waiting on D3.
- `files.saveText` success path: needs a person to answer the dialog.
- Recording start, stop, pause, resume and every tp-main lifecycle path: code-reviewed only (recording not allowed, permission off).
- `api.save` and `api.regenerate`: not run live (H4, M2 are code-only).

## Suggested fix order for the lead

1. C1, C2 (data loss), plus a look at `clips:delete` `clip.dir`.
2. Settle conflicts 1 and 2, then H4 and M14 together.
3. H2 with M3 (one patch), H6, H5 with M8.
4. H7, H8, H9, H3, M15 (recording lifecycle), then M16, M17, M18.
5. M1, M2, then the `argsFrom` group M5, M7 in the stated order.
6. Rerun `p6.py` now (H1 is already installed); after the next rebuild rerun, gap1 rows 43 and 100, live-api rows 76 to 108 and 187.
