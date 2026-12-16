# Unit api-mapping: API mapping + UI helper correctness

Scope: static reading of `app/main/api.js`, `app/preload/index.js`, `app/main/index.js` and the renderer markup the UI helper targets. No live API calls. Scratch scripts: `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-api-mapping-cat.js` (catalogue regex copied from api.js:61-69) and `/private/tmp/claude-501/s/500312963750/scratchpad/swarm-api-mapping-table.js` (extracts `argsFrom` verbatim from api.js by regex, evals it, runs one natural named body per method).

## Mapping verdict

- fact: the catalogue regex maps all 141 `ipcRenderer.invoke` lines in the preload (grep count 141, script count 141, no line reported UNMAPPED). Source: `node swarm-api-mapping-cat.js app/preload/index.js`.
- fact: the 141 preload channels and the 141 `ipcMain.handle` channels are the same set (comm of both sorted lists is empty both ways), so `extra` / `otherChannels` is empty today. All handlers live in app/main/index.js, all registered after the recording wrapper at index.js:33-36, so every one is in `ipcHandlers`.
- fact: parameter names and order captured by the regex match the preload invoke argument order for every method (table below, column params). Handler-side names differ only in `clips:reorder` (fromIndex, toIndex), which is harmless because mapping is positional.
- Status meaning: OK = the named body in column 5 becomes the right argument list (column 6 is the real argsFrom output; the script asserts it equals the expected list for all 141, 0 mismatches). Rows without a hand-written example use `{param: "x_param"}`. BROKEN = a plausible body causes harm (data loss, lost secret, corrupt file, no reply). Minor misbehaviour stays OK with a note. Fxx points to the findings below. Rows with `(none)` are the 50 zero-parameter methods.

## Table: every method

| # | method | channel | params | example body | args built | status | note |
|---|---|---|---|---|---|---|---|
| 1 | devices.list | devices:list | - | (none) | `[]` | OK | no params; body ignored |
| 2 | devices.requestPermissions | devices:requestPermissions | - | (none) | `[]` | OK | no params; body ignored |
| 3 | projects.list | projects:list | - | (none) | `[]` | OK | no params; body ignored |
| 4 | projects.create | projects:create | name, folderId | `{"name":"Demo","folderId":null}` | `["Demo",null]` | OK | lone string body drops the name (F6) |
| 5 | projects.load | projects:load | id | `{"id":"prj_x"}` | `["prj_x"]` | OK | `{"projectId":..}` (key used by other methods) is passed whole as id, 500 (F15) |
| 6 | projects.save | projects:save | p | `{"id":"prj_x","name":"n","clips":[]}` | `[{"id":"prj_x","name":"n","clips":[]}]` | OK | object param, no key collision |
| 7 | projects.remove | projects:delete | id | `{"id":"prj_x"}` | `["prj_x"]` | BROKEN | `{"id":""}` or `{"id":".."}` deletes the library root or its parent (F1) |
| 8 | projects.reveal | projects:reveal | id | `{"id":"prj_x"}` | `["prj_x"]` | OK |  |
| 9 | projects.events | clips:events | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 10 | projects.thumbs | clips:thumbs | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 11 | projects.thumbsCached | clips:thumbsCached | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 12 | projects.waveform | clips:waveform | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 13 | projects.measureCamera | clips:measureCamera | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 14 | projects.retitle | clips:retitle | projectId, clipId | `{"projectId":"prj_x","clipId":"clip_y"}` | `["prj_x","clip_y"]` | OK | lone value dropped (F6) |
| 15 | projects.deleteClip | clips:delete | projectId, clipId | `{"projectId":"prj_x","clipId":"clip_y"}` | `["prj_x","clip_y"]` | OK | clip.dir comes from project.json; see api-security |
| 16 | projects.reorderClips | clips:reorder | projectId, from, to | `{"projectId":"prj_x","from":0,"to":1}` | `["prj_x",0,1]` | OK | handler names differ (fromIndex,toIndex), mapping is positional so fine |
| 17 | record.start | record:start | opts | `{"cameraId":null,"systemAudio":false}` | `[{"cameraId":null,"systemAudio":false}]` | OK |  |
| 18 | record.pause | record:pause | - | (none) | `[]` | OK | no params; body ignored |
| 19 | record.resume | record:resume | - | (none) | `[]` | OK | no params; body ignored |
| 20 | record.stop | record:stop | - | (none) | `[]` | OK | no params; body ignored |
| 21 | record.state | record:state | - | (none) | `[]` | OK | no params; body ignored |
| 22 | exportVideo.mux | export:mux | args | `{"videoFile":"/t.mp4","segments":[],"output":"/o.mp4"}` | `[{"videoFile":"/t.mp4","segments":[],"output":"/o.mp4"}]` | OK |  |
| 23 | exportVideo.probe | export:probe | file | `{"file":"x_file"}` | `["x_file"]` | OK |  |
| 24 | exportVideo.loudness | export:loudness | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 25 | exportVideo.chooseTarget | export:chooseTarget | name | `{"name":"x_name"}` | `["x_name"]` | OK | opens a native save panel unless exportDirect; HTTP call blocks until answered (F12) |
| 26 | exportVideo.beginTemp | export:beginTemp | name | `{"name":"x_name"}` | `["x_name"]` | OK | name is joined unchecked into temp dir; see api-security |
| 27 | exportVideo.writeChunk | export:writeChunk | token, data, position | `{"token":"t_1","data":"AAEC","position":0}` | `["t_1","AAEC",0]` | BROKEN | JSON cannot carry binary: base64 string is written as UTF-8 text (F5) |
| 28 | exportVideo.closeTemp | export:closeTemp | token | `{"token":"x_token"}` | `["x_token"]` | OK |  |
| 29 | exportVideo.discardTemp | export:discardTemp | token | `{"token":"x_token"}` | `["x_token"]` | OK |  |
| 30 | system.openPrivacy | system:openPrivacy | which | `{"which":"x_which"}` | `["x_which"]` | OK |  |
| 31 | system.askScreen | system:askScreen | - | (none) | `[]` | OK | no params; body ignored |
| 32 | system.askMedia | system:askMedia | kind | `{"kind":"x_kind"}` | `["x_kind"]` | OK |  |
| 33 | system.askAccessibility | system:askAccessibility | - | (none) | `[]` | OK | no params; body ignored |
| 34 | system.relaunch | app:relaunch | - | (none) | `[]` | OK | outward; not exercised |
| 35 | system.sources | sources:list | size | `{"width":320,"height":200}` | `[{"width":320,"height":200}]` | OK |  |
| 36 | system.inputVolume | system:inputVolume | - | (none) | `[]` | OK | no params; body ignored |
| 37 | system.setInputVolume | system:setInputVolume | v | `50` | `[50]` | OK | lone number works here; via /v1/call it is dropped (F4) |
| 38 | system.check | system:check | - | (none) | `[]` | OK | no params; body ignored |
| 39 | prefs.read | prefs:read | - | (none) | `[]` | OK | no params; body ignored |
| 40 | prefs.write | prefs:write | patch | `{"countdown":3}` | `[{"countdown":3}]` | OK |  |
| 41 | transcribe.available | transcribe:available | - | (none) | `[]` | OK | no params; body ignored |
| 42 | transcribe.read | transcribe:read | clipDir | `{"clipDir":"x_clipDir"}` | `["x_clipDir"]` | OK |  |
| 43 | transcribe.run | transcribe:clip | args | `{"clipDir":"/c"}` | `[{"clipDir":"/c"}]` | OK | empty body: 500 destructure TypeError (F14) |
| 44 | settings.pickDirectory | settings:pickDirectory | opts | `{"title":"Pick"}` | `[{"title":"Pick"}]` | OK | native dialog, blocks HTTP, shows main window even mid-recording (F12) |
| 45 | settings.libraryDir | settings:libraryDir | - | (none) | `[]` | OK | no params; body ignored |
| 46 | settings.setLibraryDir | settings:setLibraryDir | args | `{"dir":"/x","move":false}` | `[{"dir":"/x","move":false}]` | OK | progress via fake sender reaches SSE + main |
| 47 | library.get | library:get | - | (none) | `[]` | OK | no params; body ignored |
| 48 | library.createFolder | library:createFolder | name | `{"name":"x_name"}` | `["x_name"]` | OK |  |
| 49 | library.renameFolder | library:renameFolder | id, name | `{"id":"fld_x","name":"New"}` | `["fld_x","New"]` | OK |  |
| 50 | library.deleteFolder | library:deleteFolder | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 51 | library.verifyFolder | library:verifyFolder | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 52 | library.moveProject | library:moveProject | projectId, folderId | `{"projectId":"prj_x","folderId":"fld_x"}` | `["prj_x","fld_x"]` | OK |  |
| 53 | drive.isConfigured | drive:isConfigured | - | (none) | `[]` | OK | no params; body ignored |
| 54 | drive.status | drive:status | - | (none) | `[]` | OK | no params; body ignored |
| 55 | drive.setParent | drive:setParent | link | `{"link":"x_link"}` | `["x_link"]` | OK |  |
| 56 | drive.createParent | drive:createParent | name | `{"name":"x_name"}` | `["x_name"]` | OK |  |
| 57 | drive.clearParent | drive:clearParent | - | (none) | `[]` | OK | no params; body ignored |
| 58 | drive.sync | drive:sync | - | (none) | `[]` | OK | no params; body ignored |
| 59 | drive.test | drive:test | - | (none) | `[]` | OK | no params; body ignored |
| 60 | drive.signIn | drive:signIn | - | (none) | `[]` | OK | no params; body ignored |
| 61 | drive.cancelSignIn | drive:cancelSignIn | - | (none) | `[]` | OK | no params; body ignored |
| 62 | drive.signOut | drive:signOut | - | (none) | `[]` | OK | no params; body ignored |
| 63 | drive.setClient | drive:setClient | client | `{"clientId":"a.apps.googleusercontent.com","clientSecret":"s"}` | `[{"clientId":"a.apps.googleusercontent.com","clientSecret":"s"}]` | OK |  |
| 64 | drive.upload | drive:upload | args | `{"filePath":"/f.mp4","name":"f","projectId":"prj_x"}` | `[{"filePath":"/f.mp4","name":"f","projectId":"prj_x"}]` | OK | empty body: 500 (F14); outward |
| 65 | databases.status | databases:status | - | (none) | `[]` | OK | no params; body ignored |
| 66 | databases.save | databases:save | which, config | `{"which":"supabase","config":{"key":"k"}}` | `["supabase",{"key":"k"}]` | OK | `{"which","config"}` correct |
| 67 | databases.disconnect | databases:disconnect | which | `{"which":"x_which"}` | `["x_which"]` | OK |  |
| 68 | databases.test | databases:test | which | `{"which":"x_which"}` | `["x_which"]` | OK |  |
| 69 | databases.send | databases:send | args | `{"projectId":"prj_x"}` | `[{"projectId":"prj_x"}]` | OK |  |
| 70 | captions.status | captions:status | - | (none) | `[]` | OK | no params; body ignored |
| 71 | captions.downloadModel | captions:downloadModel | name | `{"name":"x_name"}` | `["x_name"]` | OK | progress via fake sender; downloads |
| 72 | captions.removeModel | captions:removeModel | name | `{"name":"x_name"}` | `["x_name"]` | OK |  |
| 73 | ai.status | ai:status | - | (none) | `[]` | OK | no params; body ignored |
| 74 | ai.setKey | ai:setKey | which, value | `{"which":"anthropic","value":"k"}` | `["anthropic","k"]` | BROKEN | `{"which":"anthropic","key":"sk"}` passes value undefined and CLEARS the stored key (F3) |
| 75 | ai.analyse | ai:analyse | args | `{"title":"t","lines":[],"duration":1}` | `[{"title":"t","lines":[],"duration":1}]` | OK |  |
| 76 | ai.buildSop | sop:build | args | `{"projectId":"prj_x"}` | `[{"projectId":"prj_x"}]` | OK |  |
| 77 | share.status | share:status | - | (none) | `[]` | OK | no params; body ignored |
| 78 | share.save | share:save | patch | `{"x":1}` | `[{"x":1}]` | OK |  |
| 79 | share.test | share:test | - | (none) | `[]` | OK | no params; body ignored |
| 80 | share.publish | share:publish | args | `{"projectId":"prj_x"}` | `[{"projectId":"prj_x"}]` | OK | outward |
| 81 | share.forProject | share:forProject | projectId | `{"projectId":"x_projectId"}` | `["x_projectId"]` | OK | progress via fake sender |
| 82 | share.unpublish | share:unpublish | info | `{"id":"s1","videoKey":"v"}` | `[{"id":"s1","videoKey":"v"}]` | OK |  |
| 83 | share.stats | share:stats | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 84 | cloud.status | cloud:status | - | (none) | `[]` | OK | no params; body ignored |
| 85 | cloud.save | cloud:save | patch | `{"patch":"x_patch"}` | `["x_patch"]` | OK |  |
| 86 | cloud.requestCode | cloud:requestCode | email | `{"email":"x_email"}` | `["x_email"]` | OK |  |
| 87 | cloud.verify | cloud:verify | email, code | `{"email":"a@b.c","code":"123456"}` | `["a@b.c","123456"]` | OK |  |
| 88 | cloud.refresh | cloud:refresh | - | (none) | `[]` | OK | no params; body ignored |
| 89 | cloud.signOut | cloud:signOut | - | (none) | `[]` | OK | no params; body ignored |
| 90 | cloud.publish | cloud:publish | args | `{"projectId":"prj_x"}` | `[{"projectId":"prj_x"}]` | OK | outward |
| 91 | cloud.remove | cloud:remove | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 92 | cloud.links | cloud:links | id, aspect | `{"id":"v1","aspect":"16:9"}` | `["v1","16:9"]` | OK |  |
| 93 | cloud.sharing | cloud:sharing | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 94 | cloud.share | cloud:share | id, emails, opts | `{"id":"v1","emails":["a@b.c"],"opts":{}}` | `["v1",["a@b.c"],{}]` | OK |  |
| 95 | cloud.unshare | cloud:unshare | id, email, folder | `{"id":"v1","email":"a@b.c","folder":false}` | `["v1","a@b.c",false]` | OK |  |
| 96 | cloud.setAccess | cloud:setAccess | id, access | `{"id":"v1","access":"link"}` | `["v1","link"]` | OK |  |
| 97 | cloud.videos | cloud:videos | - | (none) | `[]` | OK | no params; body ignored |
| 98 | cloud.people | cloud:people | - | (none) | `[]` | OK | no params; body ignored |
| 99 | cloud.removePerson | cloud:removePerson | email | `{"email":"x_email"}` | `["x_email"]` | OK |  |
| 100 | cloud.team | cloud:team | - | (none) | `[]` | OK | no params; body ignored |
| 101 | cloud.setMember | cloud:setMember | email, role | `{"email":"a@b.c","role":"member"}` | `["a@b.c","member"]` | OK |  |
| 102 | cloud.removeMember | cloud:removeMember | email | `{"email":"x_email"}` | `["x_email"]` | OK |  |
| 103 | cloud.renameWorkspace | cloud:renameWorkspace | name | `{"name":"x_name"}` | `["x_name"]` | OK |  |
| 104 | driveShare.ready | driveShare:ready | - | (none) | `[]` | OK | no params; body ignored |
| 105 | driveShare.publish | driveShare:publish | args | `{"projectId":"prj_x"}` | `[{"projectId":"prj_x"}]` | OK | watchDrivePage keeps the fake sender with a stale main webContents (F13); outward |
| 106 | driveShare.unpublish | driveShare:unpublish | projectId | `{"projectId":"x_projectId"}` | `["x_projectId"]` | OK |  |
| 107 | webhook.status | webhook:status | - | (none) | `[]` | OK | no params; body ignored |
| 108 | webhook.save | webhook:save | patch | `{"patch":"x_patch"}` | `["x_patch"]` | OK |  |
| 109 | webhook.disconnect | webhook:disconnect | - | (none) | `[]` | OK | no params; body ignored |
| 110 | webhook.test | webhook:test | - | (none) | `[]` | OK | no params; body ignored |
| 111 | webhook.send | webhook:send | args | `{"projectId":"prj_x"}` | `[{"projectId":"prj_x"}]` | OK |  |
| 112 | templates.list | templates:list | - | (none) | `[]` | OK | no params; body ignored |
| 113 | templates.save | templates:save | name, projectId | `{"name":"T","projectId":"prj_x"}` | `["T","prj_x"]` | OK |  |
| 114 | templates.remove | templates:remove | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 115 | templates.setDefault | templates:setDefault | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 116 | templates.get | templates:get | id | `{"id":"x_id"}` | `["x_id"]` | OK |  |
| 117 | updates.status | updates:status | - | (none) | `[]` | OK | no params; body ignored |
| 118 | updates.save | updates:save | patch | `{"patch":"x_patch"}` | `["x_patch"]` | OK |  |
| 119 | updates.check | updates:check | - | (none) | `[]` | OK | no params; body ignored |
| 120 | updates.download | updates:download | - | (none) | `[]` | OK | outward |
| 121 | updates.install | updates:install | - | (none) | `[]` | OK | outward; not exercised |
| 122 | overlay.resize | overlay:resize | size | `{"width":460,"height":128}` | `[{"width":460,"height":128}]` | OK | empty body: 500 (F14) |
| 123 | teleprompter.get | teleprompter:get | - | (none) | `[]` | OK | no params; body ignored |
| 124 | teleprompter.set | teleprompter:set | patch | `{"script":"Hi","speed":30}` | `[{"script":"Hi","speed":30}]` | OK |  |
| 125 | teleprompter.show | teleprompter:show | opts | `{"reset":false}` | `[{"reset":false}]` | OK |  |
| 126 | teleprompter.hide | teleprompter:hide | - | (none) | `[]` | OK | no params; body ignored |
| 127 | teleprompter.control | teleprompter:control | action, value | `{"action":"play"}` | `["play",null]` | OK | lone string `"play"` becomes [undefined, undefined] (F6) |
| 128 | teleprompter.report | teleprompter:report | state | `{"position":0.5}` | `[{"position":0.5}]` | OK |  |
| 129 | teleprompter.setBounds | teleprompter:setBounds | bounds | `{"x":10,"y":10,"width":500,"height":300}` | `[{"x":10,"y":10,"width":500,"height":300}]` | OK |  |
| 130 | api.status | api:status | - | (none) | `[]` | OK | no params; body ignored |
| 131 | api.save | api:save | patch | `{"port":4351}` | `[{"port":4351}]` | BROKEN | restart closes the socket of this very request; caller gets no reply (F2) |
| 132 | api.regenerate | api:regenerate | - | (none) | `[]` | OK | reply carries the new key; old key dies |
| 133 | app.info | app:info | - | (none) | `[]` | OK | no params; body ignored |
| 134 | app.navigate | ui:navigate | target | `{"view":"library"}` | `[{"view":"library"}]` | OK | `"library"` or `{"target":"library"}` passes a string; renderer destructures {view} and silently does nothing (F16) |
| 135 | app.window | window:control | which, action, bounds | `{"which":"main","action":"focus"}` | `["main","focus",null]` | OK | bounds not validated |
| 136 | files.saveText | file:saveText | args | `{"defaultName":"a.srt","text":"x"}` | `[{"defaultName":"a.srt","text":"x"}]` | OK | empty body: 500 (F14); native save panel (F12) |
| 137 | files.pickAudio | file:pickAudio | - | (none) | `[]` | OK | native open panel, blocks HTTP (F12) |
| 138 | shell.open | shell:open | p | `{"p":"/tmp"}` | `["/tmp"]` | OK | outward; `{"p":..}` unwraps |
| 139 | shell.reveal | shell:reveal | p | `{"p":"/tmp"}` | `["/tmp"]` | OK |  |
| 140 | shell.copy | clipboard:write | text | `{"text":"x"}` | `["x"]` | OK | clipboard write; not exercised |
| 141 | shell.openExternal | shell:openExternal | url | `{"url":"https://x"}` | `["https://x"]` | OK | outward |

## Findings, most severe first

IDs are labels; the order below is the ranking (F7 is high, so it sits after F2).

### F1 critical: `projects.remove` with an empty or dot id deletes the whole library (or its parent)
- Where: app/main/index.js:379 `projects:delete` → app/main/projects.js:147-148 `fs.rmSync(projectDir(id), { recursive: true, force: true })`, projectDir = `path.join(root(), id)` (projects.js:9).
- What happens: `POST /v1/projects/remove {"id":""}` unwraps to `[""]` (api.js:92, probe output `{id:""} -> [""]`). `path.join(root, "")` is the library root itself; `{"id":".."}` is its parent (fact: `node -e path.join('/lib','')` prints `/lib`, `path.join('/lib','..')` prints `/`). rmSync recursive force then wipes every recording. Same for `["."]` / `[".."]` as an array body.
- How I know: code path above plus the argsFrom probe. Not run live (destructive). Needs the key, so per the brief's rule "data loss" it is critical; an agent that reads an empty field and passes it on hits this by accident. Overlaps api-security (path traversal); flagged for them too.
- Patch (projects.js):
```js
function projectDir (id) {
  if (typeof id !== 'string' || !/^prj_[a-z0-9]+$/i.test(id)) throw new Error('bad project id')
  return path.join(root(), id)
}
```
(If older ids do not all start with `prj_`, use `/^[\w-]+$/` and reject `.`/`..`; either way also assert `path.dirname(dir) === root()` before rmSync.)

### F2 high: `api.save` called through the API never answers
- Where: index.js:1506-1517 awaits `api.start()`; api.js:464-465 `start()` calls `stop()`, which calls `s.closeAllConnections?.()` (api.js:460).
- What happens: Node's `closeAllConnections()` destroys every socket of the server, including the one carrying this POST. The handler then resolves and `json(res, 200, ...)` writes to a destroyed socket. Caller sees "socket hang up" / empty reply even though the change (port or enabled) was applied. Happens for any body, even `{"enabled":true}` with nothing changing, because start() always restarts.
- How I know: code path (inference on the exact client error text; fact that the socket is closed before the reply is written). live-api can confirm with a no-op `{"enabled":true}`.
- Patch (index.js api:save): reply first, restart after.
```js
ipcMain.handle('api:save', async (e, patch = {}) => {
  ...build clean, prefs.write({ api: clean })...
  if (e?.sender?.__api) {           // called over HTTP: let the reply go out first
    setTimeout(() => api.start().catch(() => {}), 100)
    return { ...api.status(), restarting: true }
  }
  return api.start()
})
```
Also make start() a no-op when enabled and port are unchanged and the server is listening.

### F7 high: switches (every Toggle) cannot be found by label and report no on/off state
- Where: api.js:131 SEL includes `label.switch`; api.js:142 `el.closest('label, .field, .row, .set-row')`; renderer/ui.jsx:176-183 Toggle markup; renderer/styles.css:95 `.switch input { opacity: 0; width: 0; height: 0; }`.
- What happens: the real checkbox is filtered out by `visible()` (width 0, opacity 0). The listed element is `label.switch`, and `closest('label, ...')` returns the label itself, so `wrap !== el` fails and the label falls back to `title` or empty. The row text ("Save exports here without asking each time", Settings.jsx:125, and the other Toggles at Settings.jsx:98, 335, 545, Recorder.jsx:430) is a sibling span the helper never reads. `describe()` sets `checked` only for checkbox/radio, so a label.switch shows no state. Net: `ui/fill {"label":"Save exports here without asking each time","value":true}` fails with "no visible element matches", and `ui/elements` shows anonymous rows with no state. Only Recorder.jsx:498 has a title. This breaks requirement 2 ("access every single element") for switches unless the caller guesses by index.
- How I know: code reading of the helper plus the CSS rule (fact); not run live.
- Patch (api.js UI_HELPER):
```js
const labelOf = el => {
  if (el.getAttribute('aria-label')) return el.getAttribute('aria-label')
  if (el.id) { const l = document.querySelector('label[for="' + el.id + '"]'); if (l) return clean(l.innerText) }
  const start = el.matches('label.switch') || el.closest('label.switch') ? el.closest('label.switch').parentElement : el
  const wrap = start.closest('label, .field, .row, .set-row')
  if (wrap && wrap !== el) {
    const lab = [...wrap.querySelectorAll('.label, .set-label, span')].find(s => s !== el && !s.contains(el) && !el.contains(s) && clean(s.innerText))
    if (lab) return clean(lab.innerText).slice(0, 80)
  }
  return el.getAttribute('title') || el.getAttribute('data-tip') || el.getAttribute('placeholder') || ''
}
// describe(): 
const box = el.matches('label.switch') ? el.querySelector('input') : null
if (box) { o.type = 'switch'; o.checked = box.checked }
```

### F3 medium: misspelled or extra named keys are silently dropped; `ai.setKey` then clears the saved key
- Basis: fact (argsFrom probe `setKey key ["anthropic",null]`, handler code); not run live (it would wipe a real key).
- Where: api.js:95 `return params.map(p => body[p])`; index.js:1468-1472.
- What happens: `POST /v1/ai/setKey {"which":"anthropic","key":"sk-..."}` builds `["anthropic", undefined]` (probe output), and the handler stores `String(undefined || '').trim() || null`, i.e. deletes the Anthropic key, and returns `true`. The same silent undefined applies to every 2+ param method (projects.create `{"title":..}`, library.renameFolder `{"folderId":..}`, cloud.share `{"email":..}` and so on).
- Patch (api.js argsFrom, multi-param branch):
```js
const unknown = Object.keys(body).filter(k => !params.includes(k))
if (unknown.length) throw Object.assign(new Error(`unknown parameter(s) ${unknown.join(', ')}; expected ${params.join(', ')}`), { status: 400 })
return params.map(p => body[p])
```

### F4 medium: `/v1/call/<channel>` and the raw `section:method` fallback drop numbers and booleans and never map named bodies
- Basis: fact (argsFrom probes); not run live.
- Where: api.js:363 `argsFrom(body, null)`, api.js:80 `params: null`, api.js:89.
- What happens: with params null, `Object.keys(5).length` and `Object.keys(true).length` are 0, so `POST /v1/call/system:setInputVolume` with body `50` sends `[]` (probe: `lone 5 null params []`, `true null []`). A named body is passed as one object: `/v1/call/clips:reorder {"projectId":"p","from":0,"to":1}` calls the handler with the whole object as projectId. The raw fallback (`POST /v1/projects/delete`, `/v1/clips/reorder`) has the same behaviour because it also uses params null. docs/API.md:40 says /call wants an array, so arrays work; everything else misbehaves without an error.
- Patch (api.js): look up params by channel, and keep primitives.
```js
function paramsFor (channel) {
  for (const s of Object.values(catalogue().sections)) for (const m of Object.values(s)) if (m.channel === channel) return m.params
  return null
}
// call route:   const result = await invoke(channel, argsFrom(body, paramsFor(channel)))
// resolveMethod raw fallback: return { channel: raw, params: paramsFor(raw) }
// argsFrom, no-params branch:
if (!params || params.length === 0) return typeof body === 'object' ? (Object.keys(body).length ? [body] : []) : [body]
```

### F5 medium: `exportVideo.writeChunk` cannot receive binary over JSON correctly
- Basis: fact for Buffer.from(string) being UTF-8 (Node default encoding); not run live.
- Where: index.js:1080-1086 `Buffer.from(data)`.
- What happens: the natural JSON form, a base64 string, goes through `Buffer.from(string)` which is UTF-8, so the file gets the base64 text, not the bytes, and returns `true`. Only a number array (`[0,1,2]`) or `{"type":"Buffer","data":[...]}` works, roughly 4 bytes of JSON per byte, so the 64 MB body cap (api.js:24) gives about 16 MB per chunk. Not documented in docs/API.md.
- Patch (index.js): accept explicit base64.
```js
const buf = typeof data === 'string' ? Buffer.from(data, 'base64')
  : data && typeof data.base64 === 'string' ? Buffer.from(data.base64, 'base64')
  : Buffer.from(data)
```
(fact: the renderer's only caller passes the muxer's chunk, app/renderer/exporter.js:83; inference: that is a Uint8Array, never a string, so treating strings as base64 does not change the app's own path.) Document it in docs/API.md.

### F6 medium: a lone value for a 2+ parameter method becomes all undefined
- Where: api.js:95.
- What happens: `POST /v1/teleprompter/control` with body `"play"` gives `[undefined, undefined]` (probe `"abc" 2p [null,null]`, JSON shows undefined as null); the teleprompter gets `{action: undefined}` and nothing happens, reply ok:true. Same for `projects.create "My video"` (project created with the default name). docs/API.md:29 promises "a single value" works.
- Basis: fact (argsFrom run by script).
- Patch (api.js, before the final map and before the F3 unknown-key check, or a string body is reported as unknown parameters 0,1,2): `if (typeof body !== 'object') return [body]`.

### F8 medium: controls the selector misses (hover-only, non-semantic, timeline, canvas)
- Where: api.js:131 SEL, api.js:132-137 `visible()`, api.js:226-229 click events.
- What happens (all fact from markup and CSS):
  - Library card "Move" and "Delete" icons are plain `<span>`s with onClick (Library.jsx:96-99) and `opacity: 0` until hover (app.css:30-35, 347-349): not in SEL and filtered by `visible()`. Folder rename/delete/Drive-check spans (Library.jsx:139-141) are `display: none` until hover (app.css:334-335). A caller cannot delete or move a single video, or rename a folder, through ui/click except via a hand-made `selector`, and `document.querySelector` only ever returns the first card.
  - Timeline segments, trim handles, text/zoom blocks, ruler and playhead scrubbing are `div`/`span` with onPointerDown (Timeline.jsx:287-373); the stage `<canvas>` (Editor.jsx:1251-1260) likewise. None are listed.
  - Even through `selector`, click() dispatches `MouseEvent`s with no coordinates (clientX 0), so a timeline click seeks to the far left (Timeline.jsx:102-105, 290) and a segment pointerdown at x 0 is read as a left-edge trim (Timeline.jsx:194).
- Basis: fact for markup, CSS and coordinates (file:line above); not run live.
- Patch (api.js UI_HELPER): widen SEL with the known non-semantic controls (do NOT add `[data-tip]`: Row/Slider/Toggle wrappers carry data-tip and would tie with the real control at score 3), reveal hover-only controls while the API acts, and fire real coordinates.
```js
const SEL = 'button, a[href], input, select, textarea, [role=button], [role=tab], [role=menuitem], [role=switch], [data-act], [contenteditable=true], summary, label.switch, .card-move, .card-del, .folder-actions > span, .tl-seg, .tl-block, .tl-handle'
// reveal hover-only controls for the API (inject once)
if (!document.getElementById('ks-api-reveal')) {
  const st = document.createElement('style'); st.id = 'ks-api-reveal'
  st.textContent = 'body.ks-api .card-move, body.ks-api .card-del { opacity: 1 } body.ks-api .folder-actions { display: flex }'
  document.head.appendChild(st)
}
document.body.classList.add('ks-api')   // at the top of list(), find(), click(), fill()
// labelOf fallback: ... || el.getAttribute('data-tip') || ...   (gives the icon spans a name, e.g. "Rename")
// click(): real pointer events at a point of the element, default its centre
click (q, at) {
  let el = find(q)
  if (el.matches('label.switch')) el = el.querySelector('input') || el
  el.scrollIntoView({ block: 'center' })
  const r = el.getBoundingClientRect()
  const fx = at && Number.isFinite(at.x) ? at.x : 0.5, fy = at && Number.isFinite(at.y) ? at.y : 0.5
  const init = { bubbles: true, cancelable: true, view: window, button: 0, buttons: 1, pointerId: 1, isPrimary: true,
    clientX: r.x + r.width * fx, clientY: r.y + r.height * fy }
  for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) {
    el.dispatchEvent(type.startsWith('pointer') ? new PointerEvent(type, init) : new MouseEvent(type, init))
  }
  el.click()
  return describe(el, -1)
}
// route: ks.click(${JSON.stringify(target)}, ${JSON.stringify(body.at || null)})  with body.at = {x:0..1, y:0..1}
```
Note: the body class leaves the hover controls visible on screen while an API client works; remove it at the end of each call if that matters.

### F9 medium: `ui/fill` edge cases write wrong values with ok:true
- Basis: fact for the undefined and "false" cases (code path); select and Illegal invocation are inference from browser behaviour, not run live.
- Where: api.js:206-219, 419.
- What happens:
  - No `value` in the body: `JSON.stringify(undefined)` is `undefined`, the page runs `ks.fill(t, undefined)` and `String(undefined)` writes the text "undefined" into the field; a checkbox gets unchecked.
  - `"value":"false"` on a checkbox is truthy, so it gets checked.
  - A select given a value that is not one of its options ends up with value "" (browser behaviour) and React receives "".
  - Filling a button, `[role=tab]` or `[data-act]` div calls the HTMLInputElement value setter on a non-input and throws "Illegal invocation".
  - `input type=file` throws InvalidStateError.
- Patch (api.js):
```js
// ui route
if (action === 'fill' && !('value' in body)) return json(res, 400, { ok: false, error: 'give a "value"' })
// setValue
if (el.type === 'checkbox' || el.type === 'radio') { const on = value === true || value === 'true' || value === 1 || value === '1'; if (on !== el.checked) el.click(); return }
if (el.tagName === 'SELECT' && ![...el.options].some(o => o.value === String(value))) throw new Error('no option "' + value + '"; options: ' + [...el.options].map(o => o.value).join(', '))
if (!/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) throw new Error('this element cannot be filled; click it instead')
```

### F10 medium: index targeting uses a stale snapshot, and a string index fails
- Where: api.js:170-181, 414.
- What happens:
  - fact: `ks.click({index})` resolves against `last`, the list from the previous `ui/elements` in that page. After any re-render (opening a dialog, switching screen in this single-page app, a list reordering), index i can point to an element that is still connected but is now a different control (inference: React keeps many nodes across re-renders), or one now behind a modal. fact: `el.click()` on a DOM node ignores the visual modal, so a stale index can click behind the dialog. Only removed elements are caught (`isConnected`).
  - fact: `{"index":"4"}` (string): target is the string "4"; `q.index` is undefined, so it falls through to text matching with empty `want` and throws "say which element".
  - fact: `nth` beyond the number of top hits silently returns the first hit (api.js:204).
  - fact: `find()` merges `text` and `label` into one query (api.js:188 `q.text || q.label`) and scores text, label and data-act the same (api.js:195-197). So `{"label":"Camera"}` ties with any control whose visible text is "Camera" and the first in DOM order wins; when both are given, `label` is ignored. Patch: score only the field asked for (`q.label` compares `l`, `q.text` compares `t`), and when both are given require both.
- Patch:
```js
// list(): stamp the snapshot
let gen = 0
const list = () => { last = [...scope().querySelectorAll(SEL)].filter(visible); gen++; return { snapshot: gen, elements: last.map(describe) } }
// find(): index path
if (typeof q === 'number' || /^\d+$/.test(String(q)) || /^\d+$/.test(String(q.index ?? ''))) {
  const i = Number(typeof q === 'object' ? q.index : q)
  const fresh = [...scope().querySelectorAll(SEL)].filter(visible)
  if (!last.length) last = fresh                      // never listed in this page: use the current list, as before
  else if (fresh[i] !== last[i]) throw new Error('the screen changed since the last element list; list again')
  return last[i]
}
// nth
if (nth >= top.length) throw new Error('only ' + top.length + ' matches for "' + want + '"')
```
(Changing the list shape is a breaking change for ui/elements; alternatively keep the array and add the snapshot id to the HTTP reply.)

### F11 medium: `ui/key` reports ok but may deliver nothing, the wrong key, or an extra character
- Where: api.js:421-428.
- What happens:
  - fact: Electron's own typings say "The BrowserWindow containing the contents needs to be focused for sendInputEvent() to work" (node_modules/electron/electron.d.ts:18522, Electron 44.2.0). The route never focuses the window and always returns `{ok:true}`. The main window is hidden while recording and the teleprompter is shown with `showInactive()` (index.js:207), so keys to either are likely lost.
  - inference: `keyCode` takes Accelerator names (electron.d.ts:9453-9454 "Should only use valid Accelerator key codes"), whose arrow keys are `Up/Down/Left/Right`. The route's own error text (api.js:422) suggests `ArrowDown`, which is not an Accelerator name; likely sent as an unknown key. live-api should confirm.
  - inference: for `{"key":"s","modifiers":["meta"]}` a `char` event is also sent (api.js:425 only checks length), which can type "s" into a focused field. Also no `char` for Enter, so text-field Enter that relies on keypress may not fire (speculation).
- Patch:
```js
const ALIAS = { ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', Esc: 'Escape' }   // keep ' ' as is so its char event is sent
const keyCode = ALIAS[body.key] || body.key
if (!win.isFocused()) { win.show(); win.focus() }   // note: never do this for main while recording
const mods = modifiers.map(m => String(m).toLowerCase())
const chorded = mods.some(m => ['meta', 'cmd', 'command', 'control', 'ctrl', 'alt'].includes(m))
for (const type of ['keyDown', 'char', 'keyUp']) {
  if (type === 'char' && (chorded || (keyCode.length !== 1 && keyCode !== 'Enter'))) continue
  win.webContents.sendInputEvent({ type, keyCode: type === 'char' && keyCode === 'Enter' ? '\r' : keyCode, modifiers })
}
// the Enter char ('\r') part is speculation: verify live before keeping it
```
Refuse (409) a key to the main window while `session` is recording instead of focusing it, so the API cannot pull the main window into a take.

### F12 low: native dialogs block the HTTP call with no timeout and bring the main window forward
- Basis: fact (code path); the effect on a running take is inference.
- Where: index.js:764-794 (dialogWindow, pickOpen, pickSave). Affects `settings.pickDirectory`, `files.pickAudio`, `files.saveText`, `exportVideo.chooseTarget` (unless `exportDirect` or KS_EXPORT_TO).
- What happens: with the fake sender, dialogWindow uses `sender.real` (main webContents) and falls back to mainWindow; pickOpen/pickSave then `win.show(); win.focus()` and wait for a person. Over HTTP the request hangs until someone answers. If called during a recording, the hidden main window is shown (into the take on a display recording if it is not excluded; the capture excludes this app's windows per the comment at index.js:138-140, so inference: not recorded, but it covers the recorder's screen).
- Patch (index.js, pickOpen and pickSave; callers pass `options.apiPath` from the body):
```js
async function pickOpen (event, options) {
  if (event?.sender?.__api) {
    if (options.apiPath) return options.apiPath          // e.g. settings.pickDirectory {"opts":{"apiPath":"/Users/me/Videos"}}
    if (session) throw Object.assign(new Error('a recording is running; give apiPath instead of opening a dialog'), { status: 409 })
  }
  ...existing body...
}
// same guard at the top of pickSave
```

### F13 low: fake sender keeps a stale webContents (Drive page watcher)
- Basis: fact (code path); not reproduced.
- Where: api.js:101-113 captures `wc` once per call; index.js:1243 and 1249-1272 `watchDrivePage(event.sender, ...)` keeps it for up to 240 polls x 8 s (about 32 minutes).
- What happens: if the main window is closed and reopened in that time (mainWindow set to null on close, index.js:86, and recreated by createMainWindow), `wc` is the old destroyed one, so the new window never gets `driveShare:changed` and keeps showing "still processing" until the user reopens the project. SSE still gets it (broadcast runs first). Same staleness for the long `captions.downloadModel`, `transcribe.run`, `settings.setLibraryDir` progress.
- Patch (api.js fakeEvent): resolve the window on each send.
```js
send: (channel, payload) => {
  broadcast(channel, payload)
  const wc = deps.windows().main?.webContents
  if (wc && !wc.isDestroyed()) wc.send(channel, payload)
},
get real () { return deps.windows().main?.webContents || null },
```

### F14 low: empty body gives a 500 TypeError on four methods
- Basis: fact (handler signatures).
- Where: handlers that destructure their first argument with no default: `transcribe:clip` (index.js:746), `drive:upload` (1015), `file:saveText` (1118), `overlay:resize` (1555).
- What happens: no body means `[]`, the handler destructures `undefined`, reply is 500 "Cannot destructure property ... of 'undefined'". Not harmful, just unclear.
- Patch: add `= {}` defaults and a clear error, e.g. `if (!clipDir) throw Object.assign(new Error('give "clipDir"'), { status: 400 })`. Optionally map TypeError to 400 in api.js route catch.

### F15 low: one-parameter scalar methods accept the wrong key and pass an object
- Basis: fact (argsFrom probe `{"projectId"} id`).
- Where: api.js:90-93.
- What happens: `projects.load {"projectId":"prj_x"}` (projectId is the name used by retitle/deleteClip/moveProject/templates.save) gives `[{"projectId":"prj_x"}]` (probe) and `path.join` throws, 500 with a path TypeError. Same for `templates.get`, `share.stats`, `cloud.remove` etc.
- Patch (api.js argsFrom, one-param branch):
```js
const SCALAR = /^(id|\w+Id|name|email|clipDir|file|which|kind|url|text|link|p|v|size)$/
if (params.length === 1) {
  if (typeof body === 'object' && Object.keys(body).length === 1) {
    const [k] = Object.keys(body)
    if (k === params[0]) return [body[k]]
    if (SCALAR.test(params[0]) && typeof body[k] !== 'object') {
      throw Object.assign(new Error(`this method takes "${params[0]}", not "${k}"`), { status: 400 })
    }
  }
  return [body]
}
```

### F16 low: `app.navigate` with a string or unknown view silently does nothing
- Basis: fact (App.jsx destructuring, navigateTo code).
- Where: index.js:1524-1531 navigateTo; renderer App.jsx:69-77.
- What happens: `POST /v1/app/navigate "library"` or `{"target":"library"}` sends the string `"library"`; the renderer destructures `{view}` from a string and matches nothing. `{"view":"editor"}` without projectId and any unknown view also no-op. Reply is `{sent: ...}`, never an error. `navigateTo(null)` (array body `[null]`) throws on `target.show`.
- Patch (index.js navigateTo):
```js
if (typeof target === 'string') target = { view: target }
target = target || {}
const VIEWS = ['library', 'recorder', 'editor', 'settings', 'sharing', 'share', 'close']
if (!VIEWS.includes(target.view)) throw Object.assign(new Error('view must be one of ' + VIEWS.join(', ')), { status: 400 })
if (target.view === 'editor' && !target.projectId) throw Object.assign(new Error('editor needs projectId'), { status: 400 })
```

### F17 low: the event stream misses messages the docs say it carries
- Basis: fact (grep of direct `.send(` calls in index.js).
- Where: docs/API.md "Every message the app sends to its windows"; index.js direct sends that skip `api.broadcast`: progress via a real renderer sender (index.js:753, 812, 1027, 1226, 1298, 1326, 1384, 1452) and `updates:changed` (index.js:1440).
- What happens: when the person starts an upload, transcription, model download or library move in the UI, an SSE client sees nothing; update status changes never reach SSE. API-started operations are covered (fake sender broadcasts).
- Patch (index.js):
```js
function progress (event, channel, payload) {
  if (!event.sender.isDestroyed()) event.sender.send(channel, payload)
  if (!event.sender.__api) api.broadcast(channel, payload)   // the fake sender already broadcasts
}
// e.g. line 753: onProgress: pct => progress(event, 'transcribe:progress', { clipDir, pct })
// line 1440:
updates.onChange(st => { if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('updates:changed', st); api.broadcast('updates:changed', st) })
```

### F18 low: prototype keys reach the catalogue lookup
- Basis: inference from plain-object lookup semantics; not run.
- Where: api.js:77 and 378.
- What happens: `POST /v1/projects/constructor` finds `Object` on a plain object, entry has no channel, error "no such channel: undefined" (404, harmless). `GET /v1/constructor` returns 200 `{"section":"constructor"}`.
- Patch: `const sec = Object.hasOwn(sections, section) ? sections[section] : null; const entry = sec && Object.hasOwn(sec, method) ? sec[method] : null`.

### F19 low: modal scoping only knows `.modal-back`
- Basis: fact (class names in markup and CSS).
- Where: api.js:172, 244.
- What happens: dialogs use `.modal-back` (Settings.jsx:36, Sharing.jsx:172, 303), so scoping works for them, and nested ones resolve to the innermost (last in document order). The walkthrough overlay `.tour` (app.css:383, z-index 900) and the record countdown `.countdown` (app.css:65) are not treated as blocking: `ui/elements` lists everything behind them, `state().modalOpen` is false, and clicks land behind them. A walkthrough starts on each first screen visit (App.jsx:83-87).
- Patch: `const scope = () => [...document.querySelectorAll('.modal-back, .tour-card')].pop() || document` and report `tourOpen: !!document.querySelector('.tour')` in state(); or have navigate pass a flag that suppresses tours for API sessions.

## Areas checked and fine
- Catalogue regex: all 141 map, params and order correct, no handler without a preload entry (see top).
- One-param object methods (projects.save, record.start, prefs.write, teleprompter.set/show/report/setBounds, settings.*, drive.setClient, share/cloud/webhook/updates/api.save): a named body becomes `[body]`; none of their natural objects has a single key equal to the param name or an `args` array, so the `{args:[...]}` and single-key unwrap rules do not collide (checked against export.js:177, drive.js:84, share.js:246, databases.js:519, index.js:433).
- React-controlled text, textarea, range and select (inference, standard technique, not run live): native value setter plus `input` and `change` events is the usual way to make React see the change (Slider at ui.jsx:164-173 gets its label from `.field .label`).
- Fake sender: `isDestroyed`, `send`, `__api`, `real` cover every use in index.js (grep of `sender`), no handler uses `senderFrame` or `sender.id`.
- Cross-references for api-security (not analysed here): `export:beginTemp` joins `name` unchecked (index.js:1074); `clips:delete` removes `clip.dir` read from a project.json the API can rewrite via projects.save (index.js:408-415); `GET` invokes mutating methods with no body (api.js:372).
