# tp-ui: Teleprompter renderer, recorder panel, overlay sync, App routing, ApiTab, CSS

Method: code reading of the six files plus the main-process code they talk to (`app/main/index.js` 135-260, 465-500, 640-665, 715-725, 1502-1552; `app/main/api.js` start/status). Backup diffed in scratch (`backups/pre-teleprompter-api-20261205-1049.tgz` extracted to scratch only). Compile check: `esbuild` on Teleprompter, Recorder, Overlay, Settings, App all passed with no errors (fact, command output, output written to scratch). The app was NOT launched by this unit, so every runtime behaviour below is inference from the cited code path unless tagged fact.

Nothing found in these files breaks requirement 1 (teleprompter never in the recording): the renderer has no say in capture exclusion; that is main-process work (tp-main).

## Verdicts per component

| Component | Verdict |
|---|---|
| Teleprompter.jsx | FAIL: reading-line maths wrong (H1), hand scroll while rolling is undone (H2), NaN from API freezes roll (M2), font change jumps or stops the roll (M3). |
| Recorder TeleprompterPanel + begin() | PASS WITH ISSUES: echo can drop typed characters (M1), Hide preview unreachable when switched off (L1), stale closure on Preview (L2), estimate rough (L5). |
| Overlay.jsx record:paused sync | PASS WITH ISSUES: sync logic itself is right; timer start is wrong for every take after the first (H3, pre-existing), stray pause with no take leaves bar stuck paused (M4). |
| App.jsx onNavigate | PASS WITH ISSUES: settings tab change ignored while Settings is open (M5), unknown tab gives blank pane (L6), shareId not cleared (L7). |
| Settings ApiTab | PASS WITH ISSUES: port in use kills the API and the error shows in the wrong place (M6), no catch on refresh (L8). Regenerate confirm is present and correct. Range validation is in main (1024 to 65535) and surfaced. |
| app.css (.tp*, .api-*) conflicts | PASS: all new rules are namespaced (`.tp`, `.tp-*`, `.tp-panel ...`, `.api-*`). Shared classes used (`.switch`, `.label`, `.row.between`, `.spacer`, `.drag`, `.no-drag`, `.val`, `.btn.sm`) are reused as designed, not redefined. No selector of the new tail overrides an existing class (fact: grep of `app.css`/`styles.css`). |
| Brand (black and white only) | PASS for new UI: `.tp*` uses only white/black rgba, `.tp-panel` uses neutral tokens, switch checked colour is `--gold` which resolves to `--accent` `#F5F5F7` (fact: `styles.css:20`, `theme.js:4`). One coloured use: port error `color: var(--rec)` red (`Settings.jsx:661`). The red/green tokens predate today, so this is a decision for the lead (D1), not a bug. |

## Ranked findings

### H1 (high) Reading line maths: vertical padding is a percentage of WIDTH, so the script starts far below the line and runs on long after the last line
- Where: `app/renderer/app.css:510` `.tp-text { padding: 30% 7% 70%; ... }` versus the guide at `app/renderer/app.css:514` `top: calc(34px + (100% - 34px) * .3)`.
- What happens: CSS percentage padding (top and bottom included) resolves against the containing block's width (fact: CSS 2.1 section 8.4, https://www.w3.org/TR/CSS2/box.html#padding-properties). The guide uses height. Default window is 760x300 (fact: `index.js` createTeleprompter `w = 760`, `h = 300`). Worked numbers (inference): scroller is about 758 wide and 264 tall, so top padding is about 227px while the reading line sits at about 79px. On reset the first line is about 148px below the line, right at the bottom edge of the window, and at the default 30 px/s it takes about 5 s after the take starts before the first word reaches the line. Bottom padding is about 531px, so after the last line passes the line the roll keeps going for roughly 11 s of empty glass before the end-of-script stop fires. Any window wider than about 880px puts the first line below the visible area: the user sees an empty teleprompter during the countdown.
- How known: code path above plus the spec rule; not reproduced live.
- Patch (`app/renderer/app.css:510`): base the padding on the window height. The scroller is the window height minus the 34px bar and the 2px border.
```css
.tp-text { padding: calc((100vh - 36px) * .3) 7% calc((100vh - 36px) * .7); line-height: 1.32; font-weight: 600; text-align: center; user-select: none; }
```
  With this, at scrollTop 0 the first line's top sits exactly on the guide, and at max scroll the last line sits on it, so `max` equals the text height (this also makes M3's fraction fix exact).

### H2 (high) Hand scrolling while the script is rolling is overwritten on the next frame
- Where: `Teleprompter.jsx:134` `onWheel={() => { posRef.current = scroller.current?.scrollTop || 0 }}`, `:135` onScroll ignores while playing, `:73-74` the tick writes `el.scrollTop = posRef.current`.
- What happens (inference): the wheel event fires before the browser applies its scroll, so `posRef` is set to the old position; the browser then scrolls; the next animation frame writes `posRef + speed*dt` back, undoing the user's nudge. Keyboard (PageUp/PageDown) and scrollbar-free trackpad momentum scrolls are lost the same way because onScroll ignores them while playing. The file header (`:8-9`) promises "can be nudged by hand at any time (scroll ...)".
- Patch (`Teleprompter.jsx`): remember the last value we wrote and adopt any difference as the user's scroll.
```jsx
const lastSet = useRef(0)

const jump = useCallback(px => {
  const el = scroller.current
  if (!el || !Number.isFinite(px)) return
  posRef.current = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, px))
  el.scrollTop = posRef.current
  lastSet.current = el.scrollTop
}, [])

// in tick, replace the playing branch:
if (el && playingRef.current) {
  if (Math.abs(el.scrollTop - lastSet.current) > 1) posRef.current = el.scrollTop   // the user scrolled
  const max = el.scrollHeight - el.clientHeight
  posRef.current = Math.min(max, posRef.current + (cfgRef.current?.speed || 30) * dt)
  el.scrollTop = posRef.current
  lastSet.current = el.scrollTop
  if (posRef.current >= max - 0.5) setPlay(false)
}

// scroller: drop onWheel, keep onScroll for the paused case
onScroll={() => { if (!playingRef.current) { posRef.current = scroller.current?.scrollTop || 0; lastSet.current = posRef.current } }}
```

### H3 (high, pre-existing) Overlay timer counts from the end of the previous take on every take after the first
- Where: `Overlay.jsx:14` `startRef = useRef(Date.now())`; it is only reset at `:22` (countdown `n === 0`, quick record only) and in `reset()` at `:31` (on `record:complete` / `record:failed`). The overlay window is hidden between takes, not destroyed (fact: comment `:25-26`, and `index.js` stopRecording `overlayWindow?.hide()`).
- What happens (inference): a second take started from the Recorder (`Recorder.jsx` begin() then `record.start`) or from the API sends no `record:countdown` (fact: `grep "send('record:"` shows countdown only in quickRecord, `index.js:649,652`). So the bar shows time since the last take finished, e.g. 04:12 at the first second of take two. Same code in the backup (fact: diff shows only the pause block changed), so pre-existing, but it is the timer maths in scope and users stacking clips hit it every time.
- Patch (one line in main, `index.js` startRecording right after `createOverlay().show()`): reuse the existing reset path.
```js
createOverlay().show()
send('record:countdown', { n: 0 })   // the bar starts its clock now
```
  And in `Overlay.jsx:22` also clear pause: `if (n === 0) { startRef.current = Date.now(); pausedTotal.current = 0; setElapsed(0); setPaused(false) }`. Nothing else listens to `record:countdown` (fact: grep of `app/renderer`), so this is safe. If the overlay window is created fresh for this take, the message may land before React mounts; harmless because `startRef` is then `Date.now()` at mount.

### M1 (medium) Recorder panel: the save echo can overwrite newer typing, dropping characters and jumping the caret
- Where: `Recorder.jsx:472` `onChange(next => setTp(cur => ({ ...cur, ...next })))`; main echoes every save to every window (`index.js:241-242` `send('teleprompter:changed', next)`), and the textarea is controlled (`Recorder.jsx:511`).
- What happens (inference): debounce fires with text "abc", user types "d" before the echo returns, echo sets `tp.script = "abc"`, the textarea resets (caret to end), the next keystroke builds on "abc" and "d" is gone. Also triggered any time another source saves while a script edit is pending (prompter +/- or A+/A- with Preview open, or `teleprompter.set` over the API), because the echo carries the whole saved prefs including the old script. Window is narrow for the self echo, wide for the cross-source case.
- Patch (`Recorder.jsx` TeleprompterPanel): ignore echoed values for fields that still have a local edit in flight.
```jsx
const pending = useRef({})   // field -> value not yet confirmed by main

useEffect(() => {
  ...
  const off = window.knight.teleprompter.onChange(next => setTp(cur => {
    const keep = {}
    for (const k of Object.keys(pending.current)) if (k in next) keep[k] = cur?.[k]
    return { ...cur, ...next, ...keep }
  }))
  ...
}, [])

const save = (patch, debounce = false) => {
  setTp(cur => ({ ...cur, ...patch }))
  Object.assign(pending.current, patch)
  const k = Object.keys(patch).join(',')
  clearTimeout(timers.current[k])
  const go = () => window.knight.teleprompter.set(patch)
    .then(() => { for (const f of Object.keys(patch)) if (pending.current[f] === patch[f]) delete pending.current[f] })
    .catch(() => {})
  if (debounce) timers.current[k] = setTimeout(go, 350)
  else go()
}
```

### M2 (medium) A non-numeric `scrollTo` / `scrollBy` / `speed` value from the API puts NaN into the roll and freezes it
- Where: `Teleprompter.jsx:55` `jump(posRef.current + Number(value || 0))`, `:57` `Number(value)` for scrollTo, `:37` `Math.max(0, Math.min(max, px))` returns NaN for NaN, so `posRef.current` becomes NaN; the tick `:73` then keeps NaN forever (NaN + x is NaN), `scrollTop = NaN` is treated as 0. The roll is dead until something calls `jump` with a number (reset, Top, Home).
- How known: code path; `teleprompter:control` passes `value` through untouched (fact: `index.js:220-225`), and the API maps to it (api-mapping owns that route). Reachable only with the key.
- Patch: the `Number.isFinite(px)` guard in `jump` from H2 covers scrollBy/scrollTo. For speed, `:52` becomes `case 'speed': { const n = Number(value); if (Number.isFinite(n)) save({ speed: n }) } break`. (Main already clamps speed, `index.js:238`, so speed self-heals on the echo; the guard just avoids a NaN render of "NaN px/s".)

### M3 (medium) Changing text size (or resizing the window) mid-roll keeps the pixel offset, not the place in the script
- Where: `Teleprompter.jsx:53-54,123-124` change `fontSize`; nothing re-anchors `posRef`.
- What happens (inference): bigger text makes the content taller, so the same pixel offset now shows an earlier part of the script (the reader jumps back); smaller text makes `max` shrink below `posRef`, the next tick clamps to `max` and `:75` treats it as the end of the script and stops the roll mid-take. Window resize reflows the same way.
- Patch (`Teleprompter.jsx`): keep the fraction of the way through and restore it after any reflow. With H1 applied, `max` equals the text height, so the fraction maps to the same word.
```jsx
const fracRef = useRef(0)
// in tick and jump, after setting posRef: 
//   const m = el.scrollHeight - el.clientHeight; fracRef.current = m > 0 ? posRef.current / m : 0
useEffect(() => {
  const el = scroller.current
  if (!el) return
  const ro = new ResizeObserver(() => {
    const m = el.scrollHeight - el.clientHeight
    posRef.current = fracRef.current * Math.max(0, m)
    el.scrollTop = posRef.current
    lastSet.current = el.scrollTop
  })
  ro.observe(el); if (el.firstChild) ro.observe(el.firstChild)
  return () => ro.disconnect()
}, [!!cfg])
```

### M4 (medium) Pause or resume with no take running leaves the overlay stuck on "Resume" for the next take
- Where: `index.js:721-722` `pauseRecording` / `resumeRecording` always `send('record:paused', ...)` even when `session` is null (fact: code; the backup only did `session?.pause()` and sent nothing, backup `index.js:569-570`). Overlay `:38-44` takes it at face value, and nothing clears `paused` at take start (only `reset()` on complete/failed).
- What happens (inference): API `record.pause` (or the Dock item) between takes sets the hidden overlay to paused. The next take opens with a frozen 00:00 and a "Resume" button; pressing it adds `now - pauseStart` (minutes) to `pausedTotal`, so elapsed goes negative and `fmt` shows 00:00 until it catches up. Also `resume` with no take sends `play` to a Preview prompter and starts it rolling. Also note side effects inside the `setPaused` updater (`:39-42`) are impure; fine today (no StrictMode in `main.jsx`, fact) but fragile.
- Patch (main, cross-ref tp-main):
```js
function pauseRecording () { if (!session) return false; session.pause(); teleprompterControl('pause'); send('record:paused', { paused: true }); return true }
function resumeRecording () { if (!session) return false; session.resume(); teleprompterControl('play'); send('record:paused', { paused: false }); return true }
```
  Plus the `setPaused(false)` at take start from H3. Optional: Overlay `togglePause` has no in-flight guard, so a fast double click sends pause twice before the event lands; add `const [toggling, setToggling] = useState(false)` and disable the button while awaiting.

### M5 (medium) API navigate to a Settings tab does nothing if Settings is already open
- Where: `App.jsx:73` `setSettings(tab || 'files')`; `Settings.jsx:27` `const [tab, setTab] = useState(initialTab)` reads the prop only on mount (fact: no effect syncs it).
- What happens (inference): `ui.navigate {view:'settings', tab:'api'}` while Settings is open on Files changes `settings` in App, but the modal keeps showing Files. The API reports success (`{ sent: target }`).
- Patch (`App.jsx:133`): remount on tab change.
```jsx
<Settings key={settings} prefs={prefs} ... initialTab={settings} ... />
```

### M6 (medium) ApiTab: saving a port that is in use takes the API down, persists the bad port, and shows the error away from the port field
- Where: `index.js:1506-1515` `api:save` writes prefs then `api.start()`; `api.js start()` calls `stop()` first, then a failed `listen` only sets `lastError` (fact: code). `Settings.jsx:656-661` only sets `err` on a thrown error (range check), and the Save button then disables because `st.port` now equals the typed port.
- What happens (inference): user types 3000 (in use), Save; the old 4350 server is already closed, the new one fails, prefs now hold 3000, so every script lost the API and it stays down after relaunch. The message appears up in the "API on" section as "Not running: port 3000 is already in use", not under Port.
- Patch: main side (cross-ref api-mapping / api-security), roll back on failure:
```js
ipcMain.handle('api:save', async (_e, patch = {}) => {
  ...
  const before = prefs.read().api
  prefs.write({ api: clean })
  const st = await api.start()
  if (clean.port && st.enabled && !st.running) { prefs.write({ api: before }); await api.start(); throw new Error(st.error || 'could not listen on that port') }
  return st
})
```
  UI side (`Settings.jsx:656`): keep the existing catch, it will now show the error under Port; also `disabled={String(st.port) === port || !port}`.

### Low
- L1 `Recorder.jsx:499,506`: switching the teleprompter off while Preview is open hides the whole block, including "Hide preview"; the always-on-top window stays up until its own Esc or x. Patch: `onChange={async e => { const on = e.target.checked; save({ enabled: on }); if (!on && showing) { const s = await window.knight.teleprompter.hide(); setTp(cur => ({ ...cur, state: s })) } }}`.
- L2 `Recorder.jsx:531-532`: Preview/Hide uses `setTp({ ...tp, state })` with the render-time `tp` after an await (first show waits for page load); edits made meanwhile are reverted. Patch: `setTp(cur => ({ ...cur, state: s }))`.
- L3 `Recorder.jsx:202` begin() reads the script from main while a 350ms debounce may still be pending, so a script pasted just before Start is not shown during the countdown (it appears when the take starts, since `startRecording` rereads). Patch: flush pending timers at the top of begin (lift `timers` to a ref shared via a small `flush()` export, or drop the debounce for `script` to 150ms).
- L4 `Teleprompter.jsx:47,75`: once the end is reached, Play (and the take resume `play`) is a no-op because `posRef >= max`. Patch: in `play`/`toggle`, `if (atEnd) jump(0)` before `setPlay(true)` (only for a user Play, not for the record resume).
- L5 `Recorder.jsx:489-491`: the duration estimate assumes 620px of text width and clamps to at least 3 words per line; at 96px text the real window fits about 2, so the estimate is about a third short; it also ignores paragraph gaps. Speed slider range 5 to 150 and size 18 to 96 differ from the prompter's own limits 2 to 300 and 14 to 140 (`Teleprompter.jsx:50-54`), so after A+/+ on the prompter the panel slider sits pinned at its end with a larger number beside it. Patch: align ranges (`min={2} max={300}`, `min={14} max={140} step={2}`).
- L6 `App.jsx:73`: an unknown `tab` opens Settings on a blank pane (no TABS entry matches). Patch: export `TABS` from Settings and fall back to 'files' when the id is unknown.
- L7 `App.jsx:70-72`: navigating to recorder/library/editor clears settings and sharing but not `shareId`, so an open Share dialog stays on top of the new screen. Patch: add `setShareId(null)` to those three branches.
- L8 `Settings.jsx:608`: `refresh()` has no catch; if `api:status` rejects, the tab renders nothing forever. Patch: `.catch(e => setErr(e.message))` and render the error when `st` is null.
- L9 `Teleprompter.jsx:84-92`: the 700ms `report` runs for the whole life of the window, including while hidden, so main rebroadcasts `teleprompter:state` on SSE about once a second forever after the first Preview. Patch: only report when `playing` or the rounded position changed since the last report.
- L10 `Teleprompter.jsx:19-21`: body background is cleared in an effect, after first paint; a square dark frame can flash behind the rounded corners on first show. Patch: set `html, body { background: transparent }` via a `:root:has(.tp)` rule or in `index.html` by hash, before React mounts.
- L11 (inference, main-side, hand to tp-main): the window is shown with `showInactive()` and Electron's `acceptFirstMouse` defaults to false on macOS, so the first click on a prompter button during a take only activates the window; the button needs a second click. Patch: `acceptFirstMouse: true` in the teleprompter `BrowserWindow` options.
- L12 `Settings.jsx:616`: the masked key shows the first 14 characters; with the fixed 11-character prefix that reveals 3 secret characters plus the last 4 (about 42 of 192 bits). Harmless, but `st.key.slice(0, 11)` shows only the prefix.
- Nit: Faster/slower steps are not inverse (30 goes to 36 then back to 31); the API tab reuses the `link` icon of Share pages (`Settings.jsx:16`).

## Decisions for the lead
- D1 Brand: the API port error is red (`Settings.jsx:661` `var(--rec)`), as are other pre-existing warnings (`--rec`, `--ok` tokens in `styles.css:24-25`). Keep, or move new UI errors to white text with an underline/italic per the black-and-white rule.

## Areas checked and fine
- Keyboard handler (`Teleprompter.jsx:95-105`): works once the window is focused, as its comment says; space/arrow preventDefault is correct.
- Mirror (`Teleprompter.jsx:137`): horizontal flip on the text only, correct for a beam-splitter glass; no effect on scroll maths.
- Empty script: placeholder shown, Play stops at once (max near 0); begin() and `teleprompterWanted()` skip showing it.
- Very long scripts: one `<p>` per paragraph, no per-word nodes; fine. Every debounced save sends the full script on IPC and SSE, acceptable at script sizes.
- Panel debounce: per-field timers keyed by field name, correct; timers survive unmount and still save (fine).
- Panel layout: `.rec-panel` is `overflow: auto` in a flex column (fact `app.css:52-55`), so the extra 260px or so scrolls rather than clipping.
- Overlay record:paused sync: duplicate events are ignored by the `p && !cur` / `!p && cur` guards; the overlay's own buttons now go through the same event, so Dock, API and button stay in step.
- App `#teleprompter` route: returns before any library code runs; tours and first-launch effects are skipped because `isOverlay` is true for it.
- ApiTab regenerate: confirmed with `window.confirm` before calling; key not shown unless Show is pressed; range errors surfaced.
