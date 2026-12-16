# Unit live-api: live API sweep on the installed app (Ainable Studio 0.13.0)

Run 2026-12-05 against http://127.0.0.1:4350. 247 calls (244 logged HTTP calls, 1 SSE stream, 2 final checks). Key read from `~/Library/Application Support/Ainable Studio/secrets.json` into a variable, never printed; every logged response was passed through a redactor (one response contained the key: `api/status`, row 65).
Raw log (redacted): `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-live-api-log.jsonl`. SSE capture: `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-live-api-sse.txt`. No screenshot image was saved (only PNG width/height read from the header).

## Verdict
- Auth, Host check and cross-origin defence hold (fact: rows 6 to 8, 32 to 38).
- All 23 safe read methods return 200 with sensible shapes (fact: rows 42 to 66); `system/sources` 500 is the Screen Recording permission being off (inference: the recorder shows "Screen recording required", row 4).
- Teleprompter show / control / get / hide / screenshot / SSE all work (fact: rows 209 to 228, 245).
- 4 real bugs found (F1 to F4), 9 low ones. F3 breaks the "access every section" requirement for Settings tabs when Settings is already open.

## State restored (check)
- Teleprompter: `enabled:false, script:"", speed:30, fontSize:40, mirror:false` (fact: row 230 response). Matches the values found at start (row 1).
- Main window: recorder view, no modal, settings closed (fact: rows 242, 243). The app was on the recorder when I started, not the library (fact: row 4 text starts "Library Show me around Start recording"), so I restored the recorder, not the library.
- Difference from start: the teleprompter BrowserWindow now exists but is hidden (`app/info` row 231: teleprompter visible:false); at start it was `null` (row 2). No API call destroys it; harmless (inference). `teleprompterState.position` stays 0.5 in memory (not a pref).
- No recording started (`record/state` only read). Nothing outward-facing called.

## Not called (outward-facing or destructive, per brief)
updates/check, updates/download, updates/install, library/verifyFolder (can create Drive folders, index.js:869-880), share/forProject (can publish, index.js:1321-1335), share/stats, share/test, share/publish, cloud/* except status, drive/test, drive/sync, drive/signIn, databases/test, databases/send, webhook/test, webhook/send, devices/requestPermissions, system/ask*, system/openPrivacy, system/relaunch, shell/*, clips:thumbs (writes thumbnails), projects/remove with a traversal id (would delete outside the library, see F1), api/save, api/regenerate.

## Findings (most severe first)

### F1 high: project id is not validated, so `projects/remove` can `rm -rf` the whole library or any folder
- Where: `app/main/projects.js:9` `projectDir(id) = path.join(root(), id)`; `projects.js:147-149` `fs.rmSync(projectDir(id), { recursive: true, force: true })`; reached by `index.js:379` `projects:delete`, i.e. `POST /v1/projects/remove`. Same path for `projects/load` (`projects.js:126-127`), `projects/reveal`, `clips:*` with projectId.
- Live proof (read only): `POST /v1/projects/load {"id":"../../../../etc/passwd"}` answered 500 `ENOTDIR ... open '/etc/passwd/project.json'` (fact: row 74). The id walked out of the library root.
- Consequence (inference from code, not run): `POST /v1/projects/remove {"id":""}` gives `path.join(root, "")` = the library root, so every recording is deleted. `{"id":".."}` deletes the folder above it (`~/Movies`). One bad agent or script call is enough; the key is required, so not reachable without it.
- Patch:
```js
// projects.js
function projectDir (id) {
  if (typeof id !== 'string' || !/^prj_[a-z0-9]+$/i.test(id)) {
    throw Object.assign(new Error('not a project id: ' + String(id).slice(0, 40)), { status: 400 })
  }
  return path.join(root(), id)
}
```
  Do the same for folder ids (`fld_`) and clip ids (`clip_`) where they are joined into paths. For `clipDir` arguments (`clips:events`, `clips:thumbs`, `transcribe:read`, `export:loudness`), check `path.resolve(clipDir).startsWith(root() + path.sep)`.

### F2 high: `ui/navigate` to a Settings tab does nothing when Settings is already open
- Where: `app/renderer/views/Settings.jsx:27` `const [tab, setTab] = useState(initialTab)` reads the prop once on mount; `App.jsx:73` `setSettings(tab || 'files')` only changes the prop.
- Live proof: opened `settings/account`, then navigated to files, drive, databases, share, webhook, captions, recording, api, system, updates: every one still showed headings `Settings/Account/Not signed in` and 13 elements (fact: rows 79 to 108). From a closed state every tab opens correctly (fact: rows 137 to 179, element counts 12 to 31).
- Patch (either):
```jsx
// Settings.jsx, after line 27
useEffect(() => { setTab(initialTab) }, [initialTab])
```
  or give the component a key in App.jsx:133: `<Settings key={settings} initialTab={settings} ... />` (remounts per tab).
- Also: an unknown tab (`"bogus"`) opens Settings with an empty pane and returns 200 (fact: rows 181 to 183, headings just `Settings`). Fall back to `files` or reject in `navigateTo` (index.js:1522) with a list of valid tabs.

### F3 medium: `ui/fill` / `ui/click` by label picks the panel container, and fill on it fails with "Illegal invocation"
- Where: `app/main/api.js` UI_HELPER: `SEL` includes `[data-act]`, so `<div className="tp-panel" data-act="teleprompter">` (Recorder.jsx:495) is a "control"; `find()` text match `startsWith` scores it 2; `setValue()` then calls the `HTMLInputElement` value setter on a DIV.
- Live proof: `POST /v1/ui/fill {"label":"Teleprompter on","value":true}` gave 500 `Illegal invocation` (fact: row 187). The real checkbox (`aria-label="Teleprompter on"`, Recorder.jsx:499) has a 0x0 box (fact: row 188 `box [1363,686,0,0]`) so `visible()` drops it and its aria-label can never be matched. Clicking the switch by its title worked (row 188).
- Patch:
```js
// labelOf: let a switch label answer to its input's aria-label
if (el.matches('label.switch')) { const i = el.querySelector('input'); if (i?.getAttribute('aria-label')) return i.getAttribute('aria-label') }
// find(): when filling, only consider form controls
const FORM = 'input, select, textarea, [contenteditable=true], label.switch'
// setValue(): refuse non-fields with a clear message
if (!/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !el.isContentEditable) throw new Error('element ' + el.tagName.toLowerCase() + ' is not a field; use click')
```
  And drop bare `[data-act]` containers from `SEL` unless they are buttons (`button[data-act], [role=button][data-act]`), or give exact label matches priority over text `startsWith` on containers.

### F4 medium: `ui/navigate` to the editor with an unknown project hangs on "Opening project..."
- Where: `app/renderer/views/Editor.jsx:266` `window.knight.projects.load(projectId).then(...)` has no `.catch`; `index.js:1522` `navigateTo` does not check the id.
- Live proof: `POST /v1/ui/navigate {"view":"editor","projectId":"prj_nosuch"}` answered 200, and `ui/state` then showed only `Opening project...` (fact: rows 240, 241). It stays there until something navigates away.
- Patch: in `navigateTo`, for `editor`/`recorder` with a projectId, `if (!fs.existsSync(path.join(projects.projectDir(target.projectId), 'project.json'))) throw Object.assign(new Error('no such project'), { status: 404 })`; in Editor.jsx add `.catch(() => onBack?.())` (or show an error with a Library button).

### F5 low: `teleprompter/control` returns stale state and accepts any action
- Where: `index.js:220-226` returns `teleprompterState` immediately after `send`, before the window reports back; no action check (valid list is Teleprompter.jsx:46-56).
- Live proof: `control play` returned `playing:false` (row 212) while `get` 1.5 s later showed `playing:true, position:0.17` (row 213); `control {"args":["bogus"]}` returned 200 (row 219).
- Patch:
```js
const TP_ACTIONS = ['play','pause','toggle','reset','faster','slower','speed','bigger','smaller','scrollBy','scrollTo']
function teleprompterControl (action, value) {
  if (!TP_ACTIONS.includes(action)) throw Object.assign(new Error('unknown action; use ' + TP_ACTIONS.join(' ')), { status: 400 })
  ...
  return { sent: { action, value }, state: teleprompterState }  // or document that state lags ~1 report
}
```

### F6 low: UI helper errors come back as 500, and a bad CSS selector reads "[object Object]"
- Where: `api.js` `inPage()` and `ui()` do not map page errors; `find()` calls `document.querySelector(q.selector)` unguarded; a DOMException does not cross `executeJavaScript` as a message.
- Live proof: no target / index 9999 / unknown selector all 500 (rows 201 to 203); selector `))` gave 500 `[object Object]` (row 204); a throwing `ui/eval` gives only Electron's generic "Script failed to execute" (row 207).
- Patch: in the helper `try { el = document.querySelector(q.selector) } catch (e) { throw new Error('bad selector: ' + e.message) }`; in `ui()` wrap `inPage` with `.catch(e => { throw Object.assign(new Error(e?.message || String(e)), { status: 400 }) })`; for eval wrap the code: `(async () => { try { return await (0, eval)(code) } catch (e) { return { __error: String(e?.stack || e) } } })()` and turn `__error` into a 400.

### F7 low: `ui/navigate` answers ok:true for things it ignores
- Where: `index.js:1522` `navigateTo` forwards any target; App.jsx:69-77 silently ignores unknown views, `editor` without projectId, `share` without videoId.
- Live proof: `{"view":"bogus"}` (row 130), `{"view":"editor"}` (row 127), `{"view":"share"}` (row 238), empty body (row 244) all 200 `ok:true`, screen unchanged.
- Patch: in `navigateTo` check `view` against `['library','recorder','editor','settings','sharing','share','close']`, require `projectId` for editor and `videoId` for share, require `tab` in the Settings tab list; throw with `status: 400`.

### F8 low: any HTTP verb runs a method
- Where: `api.js` `route()`: `if (a && b && rest.length === 0)` and `a === 'call'` do not check `method`.
- Live proof: GET, PUT and DELETE all ran methods (rows 21 to 23). So `GET /v1/teleprompter/hide` or a link-prefetcher with the header would act. Not reachable cross-origin: the key header forces a preflight, and the preflight gets 401 with no `Access-Control-Allow-Origin` (rows 36 to 38).
- Patch: `if (method !== 'POST') return json(res, 405, { ok: false, error: 'use POST' })` before invoking in both branches (keep `GET /v1/<section>` listing).

### F9 low: teleprompter speed and size ranges disagree between main, API and the recorder sliders
- Where: main clamps speed 2 to 300 and fontSize 14 to 140 (`index.js:237-239`, Teleprompter.jsx:50-54); the recorder sliders are 5 to 150 and 18 to 96 (Recorder.jsx:516, 522).
- Live proof: `control faster` took speed to 174 (row 218); the slider cannot show 174 and the first touch snaps it to 150 (a fill of 999 landed at 150, row 196).
- Patch: one shared constant (e.g. in prefs.js) used by all three, or widen the sliders to the main-process limits.

### F10 low: error text leaks absolute paths; unknown project is 500 not 404
- Live proof: `projects/load {"id":"prj_nosuch"}` gave 500 with `/Users/<user>/Movies/Knight Studio/prj_nosuch/project.json` (row 73).
- Patch: in `projects:load` catch `ENOENT` and throw `{status:404, message:'no such project'}`; F1's id check also fixes most cases.

### F11 info: key exposure surfaces (by design, flag for api-security)
- `api/status` returns the full key (row 65, redacted in the log). Settings API tab shows a masked key with the first and last few characters in clear, and `ui/state` returns that text (row 170). Both need the key already, so no new exposure (inference).

### F12 info: header parsing
- A bare key with no `Bearer ` prefix is accepted (row 11). A wrong `Authorization` beats a valid `X-API-Key` (row 13). Harmless; mention in docs or check both headers.

## Areas that are fine (one line each)
- Auth: no key, wrong key, same-length wrong key all 401; timing-safe compare (fact: rows 6 to 8, api.js `keyMatches`).
- DNS-rebinding guard: Host `evil.com`, `evil.com:4350`, `127.0.0.1.evil.com` all 403; `localhost` allowed (rows 32 to 35).
- CSRF: OPTIONS preflight from `https://evil.com` 401 with no ACAO; text/plain cross-origin POST without key 401 and the teleprompter stayed `enabled:false` (rows 36, 37, 39).
- Body parsing: bad JSON 400, empty and `null` bodies fine, string patch ignored (rows 14 to 16, 41).
- Routing 404s are clear and point to `GET /v1` (rows 17 to 20, 25 to 27, 29).
- Teleprompter window: `hiddenFromCapture:true` reported for the teleprompter, main `false` (row 211); `ui/screenshot` still captures it via capturePage (1520x600 at 2x for 760x300), main 2880x1740, overlay 409 when no recording (rows 220, 225 to 228).
- SSE: `hello` + 8 `teleprompter:control` + 7 `teleprompter:state` + 2 `teleprompter:changed` = 18 events in 9 s around one show/play/pause/faster/bigger/scrollTo/hide cycle (row 245).
- ui/fill drove the script textarea and both sliders, and the values persisted through `teleprompter/get` (rows 191 to 194); Mirror toggled and untoggled (rows 197, 198); Escape closed an open Settings modal (rows 234 to 236).

## Full call table (every call, in order)

Prefixes: E edge case, R read method, N navigate, S ui/state, L ui/elements (count = visible controls), F ui/fill, C ui/click, K ui/key, V ui/eval, P ui/screenshot, T/G teleprompter, W ui/windows, A app/info. Unless named, R/T/G/A calls are POST /v1/<section>/<method>; N is POST /v1/ui/navigate; S/L/P/W are GET /v1/ui/<action>.

| # | Call | Status | Result | Verdict |
|---|---|---|---|---|
| 1 | initial tp get | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 2 | initial app info | 200 | keys: version,recording,session,windows,teleprompter | PASS |
| 3 | initial ui windows | 200 | keys: main,overlay,teleprompter | PASS |
| 4 | initial ui state | 200 | modal=False headings= | PASS |
| 5 | initial record state | 200 | keys: recording | PASS |
| 6 | E1 no key GET /v1 | 401 | error: missing or wrong API key | PASS (expected 401) |
| 7 | E2 wrong key | 401 | error: missing or wrong API key | PASS (expected 401) |
| 8 | E2b wrong key same length | 401 | error: missing or wrong API key | PASS (expected 401) |
| 9 | E3 X-API-Key header | 200 | keys: app,version,base,auth,docs,sections,otherChannels,ui | PASS |
| 10 | E3b lowercase bearer | 200 | keys: app,version,base,auth,docs,sections,otherChannels,ui | PASS |
| 11 | E3c raw key no Bearer prefix | 200 | keys: app,version,base,auth,docs,sections,otherChannels,ui | PASS, note: bare key without "Bearer" accepted |
| 12 | E3d empty Authorization + valid X-API-Key | 200 | keys: app,version,base,auth,docs,sections,otherChannels,ui | PASS |
| 13 | E3e wrong Authorization + valid X-API-Key | 401 | error: missing or wrong API key | PASS, note: bad Authorization wins over valid X-API-Key |
| 14 | E4 bad JSON | 400 | error: body is not valid JSON | PASS (expected 400) |
| 15 | E5 empty body | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 16 | E5b JSON null body | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 17 | E6 unknown section | 404 | error: no such method: nosuch.list (GET /v1 lists them all) | PASS (expected 404) |
| 18 | E7 unknown method | 404 | error: no such method: projects.nosuch (GET /v1 lists them all) | PASS (expected 404) |
| 19 | E8 unknown channel | 404 | error: no such channel: nosuch:chan | PASS (expected 404) |
| 20 | E8b /v1/call no channel | 404 | error: not found (GET /v1 lists everything) | PASS (expected 404) |
| 21 | E9 GET on a method | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS, note: GET runs a POST method (F8) |
| 22 | E9b PUT on a method | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS, note: PUT runs it (F8) |
| 23 | E9c DELETE on a method | 200 | keys: recording | PASS, note: DELETE runs it (F8) |
| 24 | E9d GET section listing | 200 | keys: section,methods | PASS |
| 25 | E9e POST section listing | 404 | error: not found (GET /v1 lists everything) | PASS (expected 404) |
| 26 | E9f extra path segment | 404 | error: not found (GET /v1 lists everything) | PASS (expected 404) |
| 27 | E9g /v1/ui unknown action | 404 | error: unknown ui action: nosuch | PASS (expected 404) |
| 28 | E9h root no auth | 200 | keys: app,api,auth | PASS |
| 29 | E9i non-v1 path | 404 | error: not found; the API lives under /v1 | PASS (expected 404) |
| 30 | E9j raw call channel prefs:read | 200 | keys: lastRecording,countdown,openAtLogin,brand,libraryDir,exportDir,exportDirect,drive | PASS |
| 31 | E9k raw channel via section:method fallback | 200 | keys: lastRecording,countdown,openAtLogin,brand,libraryDir,exportDir,exportDirect,drive | PASS |
| 32 | E10 Host evil.com | 403 | error: local requests only | PASS (expected 403) |
| 33 | E10b Host evil.com:4350 no key | 403 | error: local requests only | PASS (expected 403) |
| 34 | E10c Host localhost | 200 | keys: app,version,base,auth,docs,sections,otherChannels,ui | PASS |
| 35 | E10d Host 127.0.0.1.evil.com | 403 | error: local requests only | PASS (expected 403) |
| 36 | E11 OPTIONS preflight evil origin | 401 | error: missing or wrong API key | PASS: no ACAO header, browser blocks |
| 37 | E12 cross-origin simple POST text/plain no auth | 401 | error: missing or wrong API key | PASS: rejected, prefs unchanged |
| 38 | E12b cross-origin GET /v1/ui/state no auth | 401 | error: missing or wrong API key | PASS (expected 401) |
| 39 | E12c authed request with evil Origin | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 40 | E13 body is array to named-param method | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 41 | E14 body string for teleprompter/set | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS: string patch ignored |
| 42 | R projects/list | 200 | list len 0 | PASS |
| 43 | R templates/list | 200 | keys: templates,defaultId | PASS |
| 44 | R devices/list | 200 | keys: windows,permissions,displays,contentError,microphones,cameras | PASS |
| 45 | R projects/list | 200 | list len 0 | PASS |
| 46 | R record/state | 200 | keys: recording | PASS |
| 47 | R system/check | 200 | keys: version,macos,arch,packaged,engine,ffmpeg,captions,permissions | PASS |
| 48 | R system/inputVolume | 200 | result: 73 | PASS |
| 49 | R prefs/read | 200 | keys: lastRecording,countdown,openAtLogin,brand,libraryDir,exportDir,exportDirect,drive | PASS |
| 50 | R transcribe/available | 200 | result: True | PASS |
| 51 | R settings/libraryDir | 200 | keys: dir,isDefault,defaultDir | PASS |
| 52 | R library/get | 200 | keys: folders | PASS |
| 53 | R drive/isConfigured | 200 | result: True | PASS |
| 54 | R drive/status | 200 | keys: configured,parent,autoUpload,account | PASS |
| 55 | R databases/status | 200 | keys: notion,airtable,supabase | PASS |
| 56 | R captions/status | 200 | keys: ok,engine,available,models,model,downloading,chosen | PASS |
| 57 | R ai/status | 200 | keys: anthropic,gemini,any | PASS |
| 58 | R share/status | 200 | keys: ready,connected,bucket,counting,auto,tested,viewer,customViewer | PASS |
| 59 | R cloud/status | 200 | keys: enabled,signedIn,email,workspace,workspaceId,role,auto | PASS |
| 60 | R driveShare/ready | 200 | result: True | PASS |
| 61 | R webhook/status | 200 | keys: url,configured,auto,tested,hasSecret,lastSentAt | PASS |
| 62 | R templates/list | 200 | keys: templates,defaultId | PASS |
| 63 | R updates/status | 200 | keys: enabled,current,auto,lastCheckedAt,phase,progress,message,version | PASS |
| 64 | R teleprompter/get | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 65 | R api/status | 200 | keys: enabled,port,running,url,key,error | PASS, note: result contains the full key (redacted here) |
| 66 | R app/info | 200 | keys: version,recording,session,windows,teleprompter | PASS |
| 67 | R system/sources (64x40 thumbs) | 500 | error: Failed to get sources. | expected: Screen Recording permission off |
| 68 | R templates/get nosuch | 200 | result: None | PASS |
| 69 | R transcribe/read bad dir | 200 | result: None | PASS |
| 70 | R projects/events (clips:events) bad dir | 200 | list len 0 | PASS |
| 71 | R projects/thumbsCached bad dir | 200 | keys: poster,previews | PASS |
| 72 | R projects/waveform bad dir | 200 | result: None | PASS |
| 73 | R projects/load nosuch | 500 | error: ENOENT: no such file or directory, open '/Users/oliverknight/Movies/Kn | note: should be 404, leaks absolute path |
| 74 | R projects/load traversal id | 500 | error: ENOTDIR: not a directory, open '/etc/passwd/project.json' | FAIL: id escapes library root (F1) |
| 75 | R exportVideo/probe bad file | 500 | error: could not read nonexistent.mp4 | PASS (expected 500) |
| 76 | N settings/account | 200 | sent {"view": "settings", "tab": "account"} | PASS |
| 77 | S settings/account | 200 | modal=True headings=Settings/Account/Not signed in | PASS |
| 78 | L settings/account | 200 | list len 13 | PASS |
| 79 | N settings/files | 200 | sent {"view": "settings", "tab": "files"} | FAIL: still shows Account tab (F2) |
| 80 | S settings/files | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 81 | L settings/files | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 82 | N settings/drive | 200 | sent {"view": "settings", "tab": "drive"} | FAIL: still shows Account tab (F2) |
| 83 | S settings/drive | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 84 | L settings/drive | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 85 | N settings/databases | 200 | sent {"view": "settings", "tab": "databases"} | FAIL: still shows Account tab (F2) |
| 86 | S settings/databases | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 87 | L settings/databases | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 88 | N settings/share | 200 | sent {"view": "settings", "tab": "share"} | FAIL: still shows Account tab (F2) |
| 89 | S settings/share | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 90 | L settings/share | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 91 | N settings/webhook | 200 | sent {"view": "settings", "tab": "webhook"} | FAIL: still shows Account tab (F2) |
| 92 | S settings/webhook | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 93 | L settings/webhook | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 94 | N settings/captions | 200 | sent {"view": "settings", "tab": "captions"} | FAIL: still shows Account tab (F2) |
| 95 | S settings/captions | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 96 | L settings/captions | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 97 | N settings/recording | 200 | sent {"view": "settings", "tab": "recording"} | FAIL: still shows Account tab (F2) |
| 98 | S settings/recording | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 99 | L settings/recording | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 100 | N settings/api | 200 | sent {"view": "settings", "tab": "api"} | FAIL: still shows Account tab (F2) |
| 101 | S settings/api | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 102 | L settings/api | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 103 | N settings/system | 200 | sent {"view": "settings", "tab": "system"} | FAIL: still shows Account tab (F2) |
| 104 | S settings/system | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 105 | L settings/system | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 106 | N settings/updates | 200 | sent {"view": "settings", "tab": "updates"} | FAIL: still shows Account tab (F2) |
| 107 | S settings/updates | 200 | modal=True headings=Settings/Account/Not signed in | FAIL: still shows Account tab (F2) |
| 108 | L settings/updates | 200 | list len 13 | FAIL: still shows Account tab (F2) |
| 109 | N settings/bogus-tab | 200 | sent {"view": "settings", "tab": "bogus"} | FAIL-low: blank tab, no 4xx (F2) |
| 110 | S settings/bogus-tab | 200 | modal=True headings=Settings/Account/Not signed in | PASS |
| 111 | L settings/bogus-tab | 200 | list len 13 | PASS |
| 112 | N close (settings) | 200 | sent {"view": "close"} | PASS |
| 113 | S close (settings) | 200 | modal=False headings= | PASS |
| 114 | L close (settings) | 200 | list len 18 | PASS |
| 115 | N library | 200 | sent {"view": "library"} | PASS |
| 116 | S library | 200 | modal=False headings=No recordings yet | PASS |
| 117 | L library | 200 | list len 8 | PASS |
| 118 | N sharing | 200 | sent {"view": "sharing"} | PASS |
| 119 | S sharing | 200 | modal=True headings=No recordings yet/Sharing/Sharing | PASS |
| 120 | L sharing | 200 | list len 2 | PASS |
| 121 | N close (sharing) | 200 | sent {"view": "close"} | PASS |
| 122 | S close (sharing) | 200 | modal=False headings=No recordings yet | PASS |
| 123 | L close (sharing) | 200 | list len 8 | PASS |
| 124 | N recorder | 200 | sent {"view": "recorder"} | PASS |
| 125 | S recorder | 200 | modal=False headings= | PASS |
| 126 | L recorder | 200 | list len 0 | PASS (0 while recorder was still loading devices) |
| 127 | N editor no projectId | 200 | sent {"view": "editor"} | FAIL-low: silent no-op, stays on recorder (F7) |
| 128 | S editor no projectId | 200 | modal=False headings= | PASS |
| 129 | L editor no projectId | 200 | list len 16 | PASS |
| 130 | N bogus view | 200 | sent {"view": "bogus"} | FAIL-low: silent no-op (F7) |
| 131 | S bogus view | 200 | modal=False headings= | PASS |
| 132 | L bogus view | 200 | list len 16 | PASS |
| 133 | N recorder again | 200 | sent {"view": "recorder"} | PASS |
| 134 | S recorder again | 200 | modal=False headings= | PASS |
| 135 | L recorder again | 200 | list len 16 | PASS |
| 136 | N close before account | 200 | sent {"view": "close"} | PASS |
| 137 | N fresh settings/account | 200 | sent {"view": "settings", "tab": "account"} | PASS |
| 138 | S fresh settings/account | 200 | modal=True headings=Settings/Account/Not signed in | PASS |
| 139 | L fresh settings/account | 200 | list len 13 | PASS |
| 140 | N close before files | 200 | sent {"view": "close"} | PASS |
| 141 | N fresh settings/files | 200 | sent {"view": "settings", "tab": "files"} | PASS |
| 142 | S fresh settings/files | 200 | modal=True headings=Settings/Recordings folder/Export folder | PASS |
| 143 | L fresh settings/files | 200 | list len 17 | PASS |
| 144 | N close before drive | 200 | sent {"view": "close"} | PASS |
| 145 | N fresh settings/drive | 200 | sent {"view": "settings", "tab": "drive"} | PASS |
| 146 | S fresh settings/drive | 200 | modal=True headings=Settings/Account/How it works | PASS |
| 147 | L fresh settings/drive | 200 | list len 21 | PASS |
| 148 | N close before databases | 200 | sent {"view": "close"} | PASS |
| 149 | N fresh settings/databases | 200 | sent {"view": "settings", "tab": "databases"} | PASS |
| 150 | S fresh settings/databases | 200 | modal=True headings=Settings/Databases/Notion | PASS |
| 151 | L fresh settings/databases | 200 | list len 31 | PASS |
| 152 | N close before share | 200 | sent {"view": "close"} | PASS |
| 153 | N fresh settings/share | 200 | sent {"view": "settings", "tab": "share"} | PASS |
| 154 | S fresh settings/share | 200 | modal=True headings=Settings/Share pages/Share pages | PASS |
| 155 | L fresh settings/share | 200 | list len 22 | PASS |
| 156 | N close before webhook | 200 | sent {"view": "close"} | PASS |
| 157 | N fresh settings/webhook | 200 | sent {"view": "settings", "tab": "webhook"} | PASS |
| 158 | S fresh settings/webhook | 200 | modal=True headings=Settings/Webhook/Webhook | PASS |
| 159 | L fresh settings/webhook | 200 | list len 18 | PASS |
| 160 | N close before captions | 200 | sent {"view": "close"} | PASS |
| 161 | N fresh settings/captions | 200 | sent {"view": "settings", "tab": "captions"} | PASS |
| 162 | S fresh settings/captions | 200 | modal=True headings=Settings/Captions/Automatic titles | PASS |
| 163 | L fresh settings/captions | 200 | list len 18 | PASS |
| 164 | N close before recording | 200 | sent {"view": "close"} | PASS |
| 165 | N fresh settings/recording | 200 | sent {"view": "settings", "tab": "recording"} | PASS |
| 166 | S fresh settings/recording | 200 | modal=True headings=Settings/Quick access/Camera timing | PASS |
| 167 | L fresh settings/recording | 200 | list len 15 | PASS |
| 168 | N close before api | 200 | sent {"view": "close"} | PASS |
| 169 | N fresh settings/api | 200 | sent {"view": "settings", "tab": "api"} | PASS |
| 170 | S fresh settings/api | 200 | modal=True headings=Settings/Local API/Key | PASS |
| 171 | L fresh settings/api | 200 | list len 19 | PASS |
| 172 | N close before system | 200 | sent {"view": "close"} | PASS |
| 173 | N fresh settings/system | 200 | sent {"view": "settings", "tab": "system"} | PASS |
| 174 | S fresh settings/system | 200 | modal=True headings=Settings/System check | PASS |
| 175 | L fresh settings/system | 200 | list len 12 | PASS |
| 176 | N close before updates | 200 | sent {"view": "close"} | PASS |
| 177 | N fresh settings/updates | 200 | sent {"view": "settings", "tab": "updates"} | PASS |
| 178 | S fresh settings/updates | 200 | modal=True headings=Settings/Updates/Version 0.13.0 | PASS |
| 179 | L fresh settings/updates | 200 | list len 12 | PASS |
| 180 | N close before bogus | 200 | sent {"view": "close"} | PASS |
| 181 | N fresh settings/bogus | 200 | sent {"view": "settings", "tab": "bogus"} | PASS |
| 182 | S fresh settings/bogus | 200 | modal=True headings=Settings | PASS |
| 183 | L fresh settings/bogus | 200 | list len 12 | PASS |
| 184 | N close settings | 200 | sent {"view": "close"} | PASS |
| 185 | N recorder for tp panel | 200 | sent {"view": "recorder"} | PASS |
| 186 | L recorder for tp panel | 200 | list len 16 | PASS |
| 187 | F fill by aria-label Teleprompter on (hidden input) | 500 | error: Illegal invocation | FAIL: matched the panel div, "Illegal invocation" (F3) |
| 188 | C click switch by title label | 200 | keys: index,tag,text,label,type,value,checked,box | PASS |
| 189 | G tp after click on | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 190 | L recorder with tp on | 200 | list len 21 | PASS |
| 191 | F fill script textarea | 200 | keys: index,tag,text,label,type,value,box | PASS |
| 192 | F fill speed slider 55 | 200 | keys: index,tag,text,label,type,value,box | PASS |
| 193 | F fill text size slider 48 | 200 | keys: index,tag,text,label,type,value,box | PASS |
| 194 | G tp after UI fills | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 195 | F fill speed 999 (over slider max) | 200 | keys: index,tag,text,label,type,value,box | PASS |
| 196 | G tp after speed 999 | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 197 | C click Mirror | 200 | keys: index,tag,text,label,type,box | PASS |
| 198 | C click Mirrored (undo) | 200 | keys: index,tag,text,label,type,box | PASS |
| 199 | K key Escape | 200 | keys: ok | PASS |
| 200 | K key missing | 400 | error: give a "key", e.g. Escape, Enter, ArrowDown, a | PASS (expected 400) |
| 201 | C click no target | 500 | error: say which element: index, selector, text or label | note: client error returned as 500 (F6) |
| 202 | C click index 9999 | 500 | error: no element at index 9999 (list the elements again) | note: client error as 500 (F6) |
| 203 | C click bad selector | 500 | error: nothing matches #nope | note: client error as 500 (F6) |
| 204 | C click invalid CSS selector | 500 | error: [object Object] | FAIL: error text is "[object Object]" (F6) |
| 205 | V eval document.title | 200 | result: Ainable Studio | PASS |
| 206 | V eval no code | 400 | error: give "code" as a string | PASS (expected 400) |
| 207 | V eval throws | 500 | error: Script failed to execute, this normally means an error was thrown. Che | note: opaque message, 500 |
| 208 | S state window=nosuch | 409 | error: window "nosuch" is not open (windows: main) | PASS (expected 409) |
| 209 | T show | 200 | keys: visible,playing,position | PASS |
| 210 | T get after show | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 211 | W windows with tp | 200 | keys: main,overlay,teleprompter | PASS |
| 212 | T control play | 200 | keys: visible,playing,position | PASS, note: returns stale state (playing:false) (F5) |
| 213 | T get while playing | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 214 | T control pause | 200 | keys: visible,playing,position | PASS |
| 215 | T control faster | 200 | keys: visible,playing,position | PASS |
| 216 | T control bigger | 200 | keys: visible,playing,position | PASS |
| 217 | T control scrollTo 0.5 (named) | 200 | keys: visible,playing,position | PASS |
| 218 | T get after controls | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 219 | T control bogus action | 200 | keys: visible,playing,position | FAIL-low: unknown action accepted (F5) |
| 220 | P screenshot teleprompter | 200 | PNG 1520x600 | PASS |
| 221 | S state teleprompter | 200 | modal=False headings= | PASS |
| 222 | L elements teleprompter | 200 | list len 8 | PASS |
| 223 | T hide | 200 | keys: visible,playing,position | PASS |
| 224 | T get after hide | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 225 | P screenshot main | 200 | PNG 2880x1740 | PASS |
| 226 | P screenshot default window | 200 | PNG 2880x1740 | PASS |
| 227 | P screenshot overlay (not open) | 409 | error: window "overlay" is not open (windows: main, teleprompter) | PASS (expected 409) |
| 228 | P screenshot teleprompter via POST body window (hidden window) | 200 | PNG 1520x600 | PASS |
| 229 | T restore set enabled:false script empty speed 30 size 40 | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 230 | T get after restore | 200 | keys: enabled,script,speed,fontSize,mirror,opacity,bounds,state | PASS |
| 231 | A app info after restore | 200 | keys: version,recording,session,windows,teleprompter | PASS |
| 232 | S main after restore | 200 | modal=False headings= | PASS |
| 233 | L main after restore | 200 | list len 16 | PASS |
| 234 | N settings/files for Escape test | 200 | sent {"view": "settings", "tab": "files"} | PASS (settings was closed first, opened on Files) |
| 235 | K Escape with settings open | 200 | keys: ok | PASS |
| 236 | S after Escape in settings | 200 | modal=False headings= | PASS |
| 237 | N close after Escape test | 200 | sent {"view": "close"} | PASS |
| 238 | N share without videoId | 200 | sent {"view": "share"} | FAIL-low: silent no-op (F7) |
| 239 | S share no videoId | 200 | modal=False headings= | PASS |
| 240 | N editor bogus projectId | 200 | sent {"view": "editor", "projectId": "prj_nosuch"} | FAIL: no error, editor stuck (F4) |
| 241 | S editor bogus pid | 200 | modal=False headings= | PASS |
| 242 | N recorder (restore) | 200 | sent {"view": "recorder"} | PASS |
| 243 | S final | 200 | modal=False headings= | PASS |
| 244 | N navigate empty body | 200 | sent {} | FAIL-low: silent no-op (F7) |
| 245 | GET /v1/events (SSE, raw socket, 9 s) | 200 | 18 events: hello 1, teleprompter:control 8, teleprompter:state 7, teleprompter:changed 2 | PASS |
| 246 | final check: POST /v1/teleprompter/get (not in raw log) | 200 | enabled:false, script "", speed 30, fontSize 40, mirror false, visible:false | PASS |
| 247 | final check: GET /v1/ui/state (not in raw log) | 200 | modal=False, recorder screen | PASS |
