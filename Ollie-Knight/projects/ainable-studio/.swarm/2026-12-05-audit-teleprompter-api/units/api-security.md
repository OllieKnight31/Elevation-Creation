# Unit api-security: API security review

Scope: `app/main/api.js`, its wiring in `app/main/index.js`, `app/main/secrets.js`, ApiTab in `app/renderer/views/Settings.jsx`. Code read only; the API was not called. Line numbers are from the files as of 2026-12-05.

## Verdict
No hole reachable without the key was found. Auth runs before any body is read or any handler runs, the Host allow list blocks DNS rebinding, and a browser page on another origin cannot read responses or pass preflight. The findings below are robustness and hygiene issues, the worst being a credential wipe path and a key rotation that does not cut live event streams.

## What is fine (one line each)
- Auth before side effects: fact. `route()` checks the key at api.js:344-345 before `readBody` (api.js:362, 372, 385) and before `invoke`. A cross-origin `no-cors` POST (text/plain, no key) gets 401 with no handler run.
- CORS: fact. No `Access-Control-Allow-*` header is ever set (api.js:282, 352, 408), and OPTIONS preflights hit the key check (api.js:345) and get 401, so a browser blocks any request carrying `Authorization` or `X-API-Key` and cannot read any response.
- DNS rebinding: fact. Host header must be `127.0.0.1`, `localhost` or `[::1]` (api.js:473-474), checked before routing; a browser cannot forge Host.
- Bind address: fact. `srv.listen(p.port, '127.0.0.1')` (api.js:485), not 0.0.0.0.
- Key strength and compare: fact. 24 random bytes, 192 bits (api.js:33); `crypto.timingSafeEqual` behind a length check (api.js:43-48). Length leak is harmless because the format is fixed. No rate limit needed at 192 bits (inference).
- Key at rest: fact. secrets.json written 0600 via tmp file plus rename plus chmod (secrets.js:27-30). Key is not in settings.json and is never logged (api.js:487 logs only the port).
- Routes before auth: fact. Only `GET /` (api.js:339-341, static text) and the non-/v1 404 (api.js:342). Neither leaks a path, version or key.
- Error text before auth: fact. 403, 401 and 404 bodies are fixed strings (api.js:342, 345, 474). After auth, handler errors pass through with absolute paths (api.js:476); acceptable because the key already grants `ui/eval` and `shell:open`.
- UI injection: fact. click/fill targets are embedded via `JSON.stringify` (api.js:416, 419), so request JSON cannot break out of the string into page code.
- Masked key in Settings: fact. Shows 14 leading chars (11 are the fixed `ainable_sk_` prefix) plus last 4 (Settings.jsx:617), leaving about 150 random bits hidden. Fine.
- ui/eval, shell:open, call/<any channel>: by design the key equals full user-level control (shell:open at index.js:1131 can launch any file, so key equals local code execution). Nothing of this is reachable without the key. Settings.jsx:643-645 already tells the user to treat it like a password.

## Findings, most severe first

### 1. medium: a corrupt secrets.json is silently replaced, wiping every stored credential, now triggered automatically at launch
- Where: api.js:469 (`key()` in `start()`), api.js:35-38, api.js:46 (`key()` on every request that sends any key value, right or wrong); secrets.js:13-15, 22-29.
- What happens (fact, code path): `readAll()` returns `{}` on any read or parse error (secrets.js:14). `key()` then sees no key, makes one, and `set()` writes `{ apiKey }` built from that empty object (secrets.js:23-29), replacing the file. secrets.json also holds `google`, `googleClient`, `cloud:session`, `webhook:secret`, `db:*` and the AI keys (grep of `secrets.get/set` across app/main). Before today `set()` only ran on a user action; now `start()` runs it on every launch, and any local request carrying any key value reaches `key()` via api.js:46 (a browser page cannot: it cannot attach the header without a preflight, and the preflight carries no key, so api.js:44 returns early). Result: one bad byte in secrets.json (hand edit, partial disk write) and the next launch silently signs the user out of Drive, cloud, databases and AI, with no copy kept.
- Patch (secrets.js): never overwrite a file that exists but cannot be parsed; keep a copy first.
```js
function readAll () {
  let raw
  try { raw = fs.readFileSync(FILE, 'utf8') } catch (e) { if (e.code === 'ENOENT') return {}; throw e }
  try { return JSON.parse(raw) || {} } catch {
    const bak = `${FILE}.corrupt-${Date.now()}`
    try { fs.copyFileSync(FILE, bak, fs.constants.COPYFILE_EXCL); fs.chmodSync(bak, 0o600) } catch {}
    return {}
  }
}
```
Plus finding 5's in-memory cache, so a request never writes the file.

### 2. medium: "Make a new key" does not cut off open event streams
- Where: api.js:41 (`regenerate`), api.js:351-357 (stream registered once, never re-checked), Settings.jsx:647-649 (confirm text: "The current one stops working straight away").
- What happens (fact, code path): the key is checked only when a request starts (api.js:345). An SSE client connected with the old key stays in `streams` and keeps receiving every message the app sends its windows (api.js:272-276, index.js:128-133) after rotation, until it disconnects or the API is restarted. Keep-alive HTTP connections are fine (re-checked per request). This contradicts the Settings promise, and a leaked key that already opened `/v1/events` keeps watching.
- Patch (api.js):
```js
function regenerate () {
  secrets.set(KEY_NAME, newKey())
  cachedKey = null                      // if finding 5 is applied
  for (const r of streams) { try { r.end() } catch {} }
  streams.clear()
  return status()
}
```

### 3. medium: changing the API settings through the API kills its own response
- Where: index.js:1506-1516 (`api:save` awaits `api.start()`), api.js:464-465 (`start` awaits `stop`), api.js:460 (`s.closeAllConnections()`).
- What happens (fact, code path): `POST /v1/api/save` (or `/v1/call/api:save`) runs the handler inside an open request. `start()` calls `stop()`, which destroys every connection, including the one waiting for this reply; then `json()` (api.js:374) writes to a dead socket. The caller sees "socket hang up" or an empty reply although the change was applied, and on a port change it is not told the new URL. Same for `{ enabled: false }`. A script cannot tell success from failure.
- Patch (index.js:1506): restart after replying when the call came from the API.
```js
ipcMain.handle('api:save', async (e, patch = {}) => {
  /* ...validation unchanged... */
  prefs.write({ api: clean })
  if (e?.sender?.__api) {
    setTimeout(() => api.start().catch(() => {}), 250)
    return { ...api.status(), restarting: true }
  }
  return api.start()
})
```
Note `status()` here reads the new prefs, so `url` and `port` already show where the API will be.

### 4. medium: an error from a handler that carries its own `status` becomes the API's HTTP status
- Where: api.js:476 (`e.status || 500`); drive.js:50-56 (`DriveError` sets `this.status` from Google's HTTP status).
- What happens (fact for the code path; inference for which Drive errors carry 401/403): a Drive call failing with Google's 401 returns HTTP 401 from the local API, the same code as "missing or wrong API key" (api.js:345); a script that branches on 401 will think its key is wrong. If any thrown error carries a non-numeric or out-of-range `status`, `res.writeHead` throws inside the `.catch` (api.js:475-478), the rejection is unhandled and the request hangs with no reply.
- Patch (api.js): only trust statuses that api.js itself sets.
```js
// where api.js creates errors: e.apiStatus = 404 / 409 / 413 / 400 instead of e.status
route(req, res).catch(e => {
  const code = Number.isInteger(e.apiStatus) ? e.apiStatus : 500
  if (!res.headersSent) json(res, code, { ok: false, error: e.message || String(e), ...(e.status ? { upstreamStatus: e.status } : {}) })
  else try { res.end() } catch {}
})
```
(Change `e.status = 404` at api.js:118, `e.status = 409` at api.js:259, `status: 413` at api.js:292 and `status: 400` at api.js:298 to `apiStatus`.)

### 5. low: every request that sends a key, right or wrong, does a synchronous disk read on the Electron main thread
- Where: api.js:46 calls `key()` (api.js:36) which calls `secrets.get` then `fs.readFileSync` (secrets.js:14) on every request whose key header is non-empty (api.js:44 returns early otherwise).
- What happens (fact for the code path; inference for impact): any local process sending a wrong key can make the main process read secrets.json in a tight loop, blocking the main thread (UI and recording IPC) a little on every hit. Small per request, but needs no valid key. Browser pages cannot trigger it (no header without preflight).
- Patch (api.js): keep the key in memory; read the file once.
```js
let cachedKey = null
function key () {
  if (cachedKey) return cachedKey
  let k = secrets.get(KEY_NAME)
  if (!k) { k = newKey(); secrets.set(KEY_NAME, k) }
  return (cachedKey = k)
}
function regenerate () { cachedKey = newKey(); secrets.set(KEY_NAME, cachedKey); /* end streams, see 2 */ return status() }
```
Trade-off (inference): a second running copy (finding 6) would not see a key rotated by the first until relaunch. Acceptable; or re-read on 401 only at most once per second.

### 6. low: two copies of the app: the second gets no API, silently, and never retries
- Where: api.js:480-486 (one listen attempt, `EADDRINUSE` stored in `lastError`); no `app.requestSingleInstanceLock`, `will-navigate` or `setWindowOpenHandler` anywhere in app/main (fact: `grep -rn` returned nothing, exit 1).
- What happens (fact, code path): both copies share `SETTINGS_DIR`, so the same port and key (prefs.js:84, secrets.js:11). The first one to start owns 4350; the second shows "Not running: port 4350 is already in use" only if the user opens Settings (Settings.jsx:632). A script (or agent) then drives the first copy (for example the installed app while the user works in a dev copy) with no way to tell which one answered: `overview()` (api.js:304-332) has no pid or path. When the first copy quits, the second never takes the port over. Port squatting (speculation): any other program, including one run by another macOS user, can bind 127.0.0.1:4350 first and receive the key from scripts that send it.
- Patch (api.js): say which copy answered, and retry the port while it is taken.
```js
// in overview():  instance: { pid: process.pid, exe: process.execPath, packaged: !!deps.packaged },
// in start(), after the listen promise:
if (!server && lastError?.includes('already in use')) {
  retryTimer = setTimeout(() => start().catch(() => {}), 30000); retryTimer.unref?.()
}
// in stop(): clearTimeout(retryTimer)
```
(pass `packaged: app.isPackaged` in `api.init` at index.js:1651.) Whether to add a single-instance lock is a product decision for the lead (it would also stop a dev copy and the installed copy running side by side).

### 7. low: overlapping `start()` calls can leave an orphan listener that `stop()` cannot close
- Where: api.js:464-486.
- What happens (fact, code path): `start()` awaits `stop()`, then creates and listens. Two quick calls (port Save then the toggle, or two API `api:save` calls) both pass `stop()` while `server` is still null, then both listen. Same port: the second fails and sets `lastError` while the first runs, so status shows `running: true` plus an error. Different ports: both listen, `server` points at whichever finished last, the other stays open on the old port with the key check still live, and no later `stop()` closes it.
- Patch (api.js): serialise starts.
```js
let chain = Promise.resolve()
function start () { return (chain = chain.then(startOnce, startOnce)) }   // rename current start() to startOnce()
```

### 8. low: `prefs:write` can change the API port or switch it off without validation or effect
- Where: index.js:728-734 (`prefs:write` merges any patch), prefs.js:111 and 120 (`api` merged as given); validation only in `api:save` (index.js:1508-1513); `status()` reads prefs (api.js:441-447).
- What happens (fact, code path): `prefs.write({ api: { port: 80 } })` or `{ enabled: false }` from the renderer or `POST /v1/prefs/write` is stored without the 1024..65535 check and without a restart. Until relaunch `status()` reports the new port and URL while the server still listens on the old one, and Settings says "Listening at" the wrong address. A bad value (80, 0, a string) makes the next launch fail to listen or, for a non-numeric string, makes `listen()` treat it as a pipe path (inference from Node `listen` argument rules).
- Patch: in `prefs:write` (index.js:728) strip `api` from the patch (`const { api: _a, ...rest } = patch || {}`) so only `api:save` changes it; and in `start()` (api.js:467) fall back to 4350 when `!(Number.isInteger(p.port) && p.port >= 1024 && p.port <= 65535)`.

### 9. low: GET runs any method, including ones that change things
- Where: api.js:360-364 and 369-374 (no method check; GET just means "no body").
- What happens (fact, code path): `GET /v1/api/regenerate`, `GET /v1/projects/<delete-like method>` and so on run with no arguments. Not reachable without the key (a browser cannot attach the header cross-origin), but any tool that follows or prefetches URLs with a stored key header (link previews, an agent "checking" URLs) would act. Inference.
- Patch (api.js:369): `if (method !== 'POST') return json(res, 405, { ok: false, error: 'use POST' })` for method calls and `/v1/call`, keeping GET for `/v1`, `/v1/<section>`, `/v1/events` and the `ui` reads.

### 10. low: X-API-Key is ignored when any Authorization header is present
- Where: api.js:344.
- What happens (fact, code path): with `Authorization: Basic ...` (added by some HTTP clients or proxies) plus a correct `X-API-Key`, `given` is the Basic string and the request is refused 401. `Authorization: Bearer` with an empty token is trimmed by Node to `Bearer`, which also blocks the fallback.
- Patch: `if (!keyMatches(bearer) && !keyMatches(req.headers['x-api-key'])) return 401`, where `bearer = /^Bearer\s+(\S+)$/i.exec(req.headers.authorization || '')?.[1]`.

### 11. low: an oversized body gets a reset, not a 413, and up to 64 MB is buffered twice
- Where: api.js:24 (`MAX_BODY = 64 MiB`), api.js:290-296.
- What happens (fact, code path): past the limit, `reject` then `req.destroy()` tears down the socket, so the 413 written by the `.catch` (api.js:476) never arrives and the caller sees a connection reset. Under the limit, chunks plus `Buffer.concat` plus the UTF-8 string hold about 3x the body in memory. Only after auth, so low.
- Patch: on overflow stop collecting and reply instead of destroying: `req.removeAllListeners('data'); req.resume(); reject(...)` and send the 413 with `Connection: close`. Consider 8 MiB: no app method needs a large JSON body (inference; recordings move as file paths).

### 12. low: a slow event-stream client grows memory without limit
- Where: api.js:272-276 (`res.write` return value ignored), api.js:355.
- What happens (fact, code path; impact inference): a connected but unread `/v1/events` client makes Node buffer every event in memory (progress events during export and upload are frequent). Authenticated only.
- Patch: in `broadcast`, `if (res.writableLength > 1 << 20) { res.end(); streams.delete(res); continue }` before writing.

### 13. low, existed before today: the key is readable by any content a renderer ever loads
- Where: the knight:// handler allows `prefs.SETTINGS_DIR` (index.js:1601) with `Access-Control-Allow-Origin: *` (index.js:1612), so `knight://file/<settings dir>/secrets.json` is fetchable from any page in the app's session; every window, including overlay and teleprompter, gets the full preload (index.js:73, 115, 173) and so `api.status()` with the key (index.js:1504, api.js:447); no `will-navigate` or `setWindowOpenHandler` guard exists (grep returned nothing).
- Why it matters now (inference): today's change puts a key that equals code execution into both places (see the shell:open line under "What is fine"). No current path to untrusted content was found (no iframe, webview or external `href` in app/renderer by grep), so this is defence in depth, not a live hole.
- Patch: in the knight handler refuse settings files that are not media: `if (path.basename(filePath) === 'secrets.json' || filePath.endsWith('.tmp')) return new Response('forbidden', { status: 403 })` (or narrow the allow list to the SETTINGS_DIR subfolders actually served); and add `app.on('web-contents-created', (_e, wc) => { wc.on('will-navigate', (ev, url) => { if (!url.startsWith('file:') && !url.startsWith(DEV_URL)) ev.preventDefault() }); wc.setWindowOpenHandler(() => ({ action: 'deny' })) })`.

### 14. nit: prototype names in paths are looked up on plain objects
- Where: api.js:59 (`sections = {}`), api.js:77, api.js:378, api.js:256 (`deps.windows()[name]`).
- What happens (fact, code path): `/v1/__proto__` returns `{ section: "__proto__", methods: {} }`; `/v1/constructor/x` resolves to a function, then `invoke(undefined)` returns 404; `?window=constructor` throws a TypeError, giving a 500. Harmless, no code reached.
- Patch: `const sections = Object.create(null)` and `Object.hasOwn(...)` checks in `resolveMethod`, the section GET and `pickWindow`.

## Areas checked with nothing to report
- Header parsing: Bearer is case-insensitive, Node trims values; a duplicated `X-API-Key` is joined with ", " and simply fails (api.js:344, inference from Node header rules).
- Empty or odd keys: `keyMatches` refuses falsy input (api.js:44); a missing key is created before listening (api.js:469).
- `api:status` exposure: only to the app's own windows over IPC (index.js:1504) and to key holders over HTTP; not to the network.
- ui/eval, ui/key, screenshot: key-gated, by design.

## Self-check
- Every finding cites file:line: pass (1 to 14 each have a "Where" with lines).
- API not called, no source edited: pass (read-only greps and sed only).
- No key printed: pass.
- No em or en dashes: checked with grep below.
