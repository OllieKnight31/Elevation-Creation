'use strict'
/**
 * The local API. One key opens every part of the app to scripts and agents:
 *
 *   - every IPC channel the app itself uses (projects, recording, export, Drive,
 *     databases, share pages, cloud, webhook, templates, captions, AI, updates,
 *     settings, teleprompter…), by its preload name or its raw channel name
 *   - the screens themselves: navigate, list every visible control, click, fill,
 *     press keys, screenshot, and run JavaScript in any window
 *   - a live stream of every event the app sends to its windows
 *
 * It listens on 127.0.0.1 only and every request needs the key, sent as
 * `Authorization: Bearer <key>` or `X-API-Key: <key>`. The key lives in secrets.json.
 * Reference: docs/API.md, or GET /v1 on the running app.
 */
const http = require('node:http')
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const prefs = require('./prefs')
const secrets = require('./secrets')

const KEY_NAME = 'apiKey'
const MAX_BODY = 64 * 1024 * 1024

let deps = null           // { handlers, windows(), ensureMain(), version }
let server = null
let lastError = null
let cachedKey = null      // the key, so a request does not read secrets.json from disk
let catalogueCache = null // built once: the preload does not change while the app runs
let starting = Promise.resolve()
const streams = new Set() // open /v1/events responses

// Channels the API will not call: they exist for the app's own windows only.
const API_BLOCKED = new Set(['teleprompter:report'])

/**
 * An error that is the API's own answer, with its HTTP status. Kept apart from `status`,
 * because errors from Drive and other services carry their own `status` (a Drive 401
 * must not read as "wrong API key").
 */
function httpError (status, message) {
  return Object.assign(new Error(message), { apiStatus: status })
}

// ------------------------------------------------------------------- the key

function newKey () { return 'ainable_sk_' + crypto.randomBytes(24).toString('base64url') }

function key () {
  if (cachedKey) return cachedKey
  let k = secrets.get(KEY_NAME)
  if (!k) { k = newKey(); secrets.set(KEY_NAME, k) }
  cachedKey = k
  return k
}

/** A new key. Anything still connected with the old one (event streams) is cut off. */
function regenerate () {
  const k = newKey()
  secrets.set(KEY_NAME, k)
  cachedKey = k
  for (const r of streams) { try { r.end() } catch {} }
  streams.clear()
  return status()
}

function keyMatches (given) {
  if (!given) return false
  const a = Buffer.from(String(given))
  const b = Buffer.from(key())
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

/** Either header may carry the key; one wrong header does not hide a right one. */
function authorised (req) {
  const bearer = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim()
  const header = String(req.headers['x-api-key'] || '').trim()
  return keyMatches(bearer) || keyMatches(header)
}

// ------------------------------------------------------------ the catalogue

/**
 * The preload is the app's own map of what it can do, so the API reads it rather than
 * keeping a second list that could drift: `projects.list` → 'projects:list', with the
 * parameter names, so a body can be an object as well as an argument array.
 */
function catalogue () {
  if (catalogueCache) return catalogueCache
  const src = fs.readFileSync(deps.preloadPath, 'utf8')
  const sections = Object.create(null)
  let section = null
  for (const line of src.split('\n')) {
    const s = /^ {2}(\w+): \{\s*$/.exec(line)
    if (s) { section = s[1]; continue }
    const m = /^ {4}(\w+): (?:\(([^)]*)\)|(\w+)) => ipcRenderer\.invoke\('([^']+)'/.exec(line)
    if (m && section) {
      const params = (m[2] ?? m[3] ?? '').split(',').map(x => x.trim()).filter(Boolean)
      ;(sections[section] ||= Object.create(null))[m[1]] = { channel: m[4], params }
    }
  }
  // Channels with a handler but no preload entry (added for the API, or main-only).
  const listed = new Set(Object.values(sections).flatMap(s => Object.values(s).map(x => x.channel)))
  const extra = [...deps.handlers.keys()].filter(c => !listed.has(c)).sort()
  const byChannel = new Map()
  for (const sec of Object.values(sections)) for (const v of Object.values(sec)) byChannel.set(v.channel, v.params)
  catalogueCache = { sections, extra, byChannel }
  return catalogueCache
}

const own = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k)

function resolveMethod (section, method) {
  const sec = own(catalogue().sections, section) ? catalogue().sections[section] : null
  if (sec && own(sec, method)) return sec[method]
  const raw = `${section}:${method}`
  if (deps.handlers.has(raw)) return { channel: raw, params: catalogue().byChannel.get(raw) || null }
  return null
}

/** Body → argument list: an array, `{args: [...]}`, a lone value, or named params. */
function argsFrom (body, params) {
  if (body === undefined || body === null || body === '') return []
  if (Array.isArray(body)) return body
  if (typeof body === 'object' && Array.isArray(body.args)) return body.args
  // A lone number, boolean or string is the first argument, whatever the method.
  if (typeof body !== 'object') return [body]
  if (!params || params.length === 0) return Object.keys(body).length ? [body] : []
  if (params.length === 1) {
    // `{projectId: "x"}` for a one-parameter method named projectId means the value.
    if (Object.keys(body).length === 1 && own(body, params[0])) return [body[params[0]]]
    return [body]
  }
  // Two or more parameters: names must match, so a typo can not silently send
  // `undefined` (which, for ai.setKey, would clear a stored key).
  const unknown = Object.keys(body).filter(k => !params.includes(k))
  if (unknown.length) {
    throw httpError(400, `unknown parameter${unknown.length > 1 ? 's' : ''} ${unknown.join(', ')}; this method takes ${params.join(', ')} (or send {"args": [...]})`)
  }
  return params.map(p => body[p])
}

// ------------------------------------------------------------------ invoking

/** Stands in for the IPC event: progress messages go to the windows and the stream. */
function fakeEvent () {
  // The main window is looked up on every send: a long job (a Drive upload) can
  // outlive the window that was open when it started.
  const mainWc = () => {
    const w = deps.windows().main
    return w && !w.isDestroyed() ? w.webContents : null
  }
  return {
    sender: {
      send: (channel, payload) => {
        broadcast(channel, payload)
        const wc = mainWc()
        if (wc && !wc.isDestroyed()) wc.send(channel, payload)
      },
      isDestroyed: () => false,
      __api: true,
      get real () { return mainWc() }
    }
  }
}

async function invoke (channel, args) {
  if (API_BLOCKED.has(channel)) throw httpError(403, `${channel} is for the app's own windows`)
  const fn = deps.handlers.get(channel)
  if (!fn) throw httpError(404, `no such channel: ${channel}`)
  return fn(fakeEvent(), ...args)
}

// ------------------------------------------------------------------- the UI

/**
 * Runs inside a window. Lists every visible control with a stable index for this
 * snapshot, and acts on one by index, selector, text or label. Kept as source text
 * because it is executed in the page, not here.
 */
const UI_HELPER = String.raw`(() => {
  if (window.__ksApi) return window.__ksApi
  const SEL = 'button, a[href], input:not([type=checkbox]), input[type=checkbox]:not(.switch input), select, textarea, [role=button], [role=tab], [role=menuitem], [role=switch], button[data-act], [role=button][data-act], [contenteditable=true], summary, label.switch'
  // Controls that only show on hover (opacity 0 until then) still count: they can be
  // clicked, so they are listed, marked hoverOnly.
  const visible = el => {
    const r = el.getBoundingClientRect()
    if (r.width < 1 || r.height < 1) return false
    const cs = getComputedStyle(el)
    return cs.visibility !== 'hidden' && cs.display !== 'none'
  }
  const faded = el => { for (let e = el; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).opacity === '0') return true; return false }
  const clean = s => (s || '').replace(/\s+/g, ' ').trim()
  const labelOf = el => {
    if (el.matches('label.switch')) {
      const input = el.querySelector('input')
      if (input && input.getAttribute('aria-label')) return input.getAttribute('aria-label')
      if (el.getAttribute('title')) return el.getAttribute('title')
      const row = el.parentElement
      const text = row && [...row.childNodes].filter(n => n !== el).map(n => n.textContent || '').join(' ')
      return clean(text)
    }
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label')
    if (el.id) { const l = document.querySelector('label[for="' + el.id + '"]'); if (l) return clean(l.innerText) }
    const wrap = el.closest('label, .field, .row, .set-row')
    if (wrap && wrap !== el) {
      const lab = wrap.querySelector('.label, .set-label, span')
      if (lab && lab !== el && !lab.contains(el)) return clean(lab.innerText).slice(0, 80)
    }
    return el.getAttribute('title') || el.getAttribute('placeholder') || ''
  }
  const describe = (el, i) => {
    const r = el.getBoundingClientRect()
    const o = {
      index: i,
      tag: el.tagName.toLowerCase(),
      text: clean(el.innerText || el.textContent).slice(0, 120),
      label: clean(labelOf(el)).slice(0, 120)
    }
    if (el.type) o.type = el.type
    if ('value' in el && el.tagName !== 'BUTTON') o.value = String(el.value).slice(0, 500)
    if (el.type === 'checkbox' || el.type === 'radio') o.checked = el.checked
    if (el.matches('label.switch')) { o.type = 'switch'; o.checked = !!el.querySelector('input')?.checked }
    if (faded(el)) o.hoverOnly = true
    if (el.tagName === 'SELECT') o.options = [...el.options].map(x => ({ value: x.value, text: clean(x.text) }))
    if (el.disabled) o.disabled = true
    if (el.dataset.act) o.act = el.dataset.act
    if (el.dataset.tour) o.tour = el.dataset.tour
    if (el.className && typeof el.className === 'string') {
      if (/\bon\b|\bactive\b|\bselected\b/.test(el.className)) o.selected = true
    }
    o.box = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]
    return o
  }
  let last = []
  // With a dialog open, only its controls can be used, so only those are listed.
  const scope = () => { const m = [...document.querySelectorAll('.modal-back')].pop(); return m || document }
  const list = () => { last = [...scope().querySelectorAll(SEL)].filter(visible); return last.map(describe) }
  const find = q => {
    if (q == null) throw new Error('say which element: index, selector, text or label')
    if (typeof q === 'number' || /^\d+$/.test(String(q)) || /^\d+$/.test(String(q.index ?? ''))) {
      const i = typeof q === 'object' ? Number(q.index) : Number(q)
      if (!last.length) list()
      const el = last[i]
      if (!el || !el.isConnected) throw new Error('no element at index ' + i + ' (list the elements again)')
      return el
    }
    if (q.selector) {
      let el
      try { el = document.querySelector(q.selector) } catch { throw new Error('not a valid CSS selector: ' + q.selector) }
      if (!el) throw new Error('nothing matches ' + q.selector)
      return el
    }
    const byLabel = !q.text && !!q.label
    const want = clean(q.text || q.label || '').toLowerCase()
    if (!want) throw new Error('say which element: index, selector, text or label')
    const all = [...scope().querySelectorAll(SEL)].filter(visible)
    // text matches the words on the control; label matches its label, aria-label or title.
    const score = el => {
      const t = byLabel ? '' : clean(el.innerText || el.textContent).toLowerCase()
      const l = clean(labelOf(el)).toLowerCase()
      const a = (el.dataset.act || '').toLowerCase()
      const fallback = byLabel ? '' : l
      const primary = byLabel ? l : t
      if (primary === want || a === want) return 4
      if (fallback === want) return 3
      if (primary.startsWith(want)) return 2
      if (primary.includes(want) || fallback.includes(want)) return 1
      return 0
    }
    const nth = Number(q.nth || 0)
    const hits = all.map(el => [el, score(el)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1])
    if (!hits.length) throw new Error('no visible element matches "' + want + '"')
    const top = hits.filter(h => h[1] === hits[0][1])
    if (nth >= top.length) throw new Error('only ' + top.length + ' element(s) match "' + want + '"; nth is counted from 0')
    return top[nth][0]
  }
  const truthy = v => v === true || v === 1 || /^(true|on|yes|1)$/i.test(String(v))
  const setValue = (el, value) => {
    if (el.isContentEditable) { el.focus(); el.textContent = value; el.dispatchEvent(new InputEvent('input', { bubbles: true })); return }
    if (el.matches('label.switch')) el = el.querySelector('input')
    if (el.type === 'checkbox' || el.type === 'radio') {
      if (truthy(value) !== el.checked) el.click()
      return
    }
    if (!['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) throw new Error('that is a ' + el.tagName.toLowerCase() + ', not a field; use click')
    if (el.tagName === 'SELECT' && ![...el.options].some(o => o.value === String(value))) {
      throw new Error('no option with value "' + value + '"; options: ' + [...el.options].map(o => o.value).join(', '))
    }
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype
      : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set
    el.focus()
    setter.call(el, String(value))
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.dispatchEvent(new Event('change', { bubbles: true }))
  }
  const api = {
    list,
    click (q) {
      let el = find(q)
      if (el.matches('label.switch')) el = el.querySelector('input') || el
      el.scrollIntoView({ block: 'center' })
      for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) {
        el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }))
      }
      el.click()
      return describe(el, -1)
    },
    fill (q, value) {
      const el = find(q)
      setValue(el, value)
      return describe(el, -1)
    },
    state () {
      const h = s => [...document.querySelectorAll(s)].filter(visible).map(e => clean(e.innerText).slice(0, 80))
      return {
        hash: location.hash,
        title: document.title,
        headings: h('h1, h2, h3').slice(0, 30),
        modalOpen: !!document.querySelector('.modal-back'),
        text: clean(document.body.innerText).slice(0, 4000)
      }
    }
  }
  window.__ksApi = api
  return api
})()`

function pickWindow (name = 'main') {
  const wins = deps.windows()
  if (name === 'main' && (!wins.main || wins.main.isDestroyed())) deps.ensureMain()
  const w = deps.windows()[name]
  if (!w || w.isDestroyed()) {
    throw httpError(409, `window "${name}" is not open (windows: ${Object.keys(wins).filter(k => wins[k]).join(', ')})`)
  }
  return w
}

async function inPage (win, call) {
  const code = `${UI_HELPER}; (async () => { const ks = window.__ksApi; try { return { ok: await (${call}) } } catch (e) { return { error: String(e && e.message || e) } } })()`
  const out = await win.webContents.executeJavaScript(code, true)
  if (out && out.error) throw httpError(400, out.error)
  return out ? out.ok : null
}

// ------------------------------------------------------------------- events

function broadcast (channel, payload) {
  if (!streams.size) return
  const line = `event: ${channel}\ndata: ${JSON.stringify({ channel, payload, at: Date.now() })}\n\n`
  for (const res of streams) {
    // A reader that has stopped reading is dropped rather than buffered forever.
    if (res.writableLength > 1024 * 1024) { try { res.end() } catch {} streams.delete(res); continue }
    try { res.write(line) } catch {}
  }
}

// ------------------------------------------------------------------- HTTP

function json (res, status, body) {
  const text = JSON.stringify(body, (_k, v) => (typeof v === 'bigint' ? String(v) : v))
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(text)
}

function readBody (req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    let tooBig = false
    req.on('data', c => {
      size += c.length
      if (size > MAX_BODY) { tooBig = true; chunks.length = 0; return }   // keep draining, answer 413 at the end
      chunks.push(c)
    })
    req.on('end', () => {
      if (tooBig) return reject(httpError(413, `body over ${MAX_BODY / 1024 / 1024} MB`))
      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) return resolve(undefined)
      try { resolve(JSON.parse(raw)) } catch { reject(httpError(400, 'body is not valid JSON')) }
    })
    req.on('error', reject)
  })
}

function overview () {
  const { sections, extra } = catalogue()
  const port = apiPrefs().port
  return {
    app: 'Ainable Studio',
    version: deps.version,
    base: `http://127.0.0.1:${port}/v1`,
    auth: 'Authorization: Bearer <key>   (or X-API-Key: <key>)',
    docs: 'docs/API.md in the source; this listing is generated from the running app',
    sections: Object.fromEntries(Object.entries(sections).map(([name, methods]) => [
      name,
      Object.fromEntries(Object.entries(methods).map(([m, v]) => [m, { call: `POST /v1/${name}/${m}`, channel: v.channel, params: v.params }]))
    ])),
    otherChannels: extra.map(c => ({ channel: c, call: `POST /v1/call/${c}` })),
    ui: {
      'GET  /v1/ui/state?window=main': 'which screen is showing, its headings and text',
      'GET  /v1/ui/elements?window=main': 'every visible control with an index, text, label, value, options',
      'POST /v1/ui/click': '{ "index": 4 } | { "text": "Start recording" } | { "selector": "..." } | { "label": "Camera" }, optional "window"',
      'POST /v1/ui/fill': '{ "label": "Camera", "value": "..." } same targeting as click; checkboxes take true/false',
      'POST /v1/ui/key': '{ "key": "Escape" } or { "key": "s", "modifiers": ["meta"] }',
      'POST /v1/ui/navigate': '{ "view": "library|recorder|editor|settings|sharing|close", "projectId", "tab" }',
      'POST /v1/ui/eval': '{ "code": "document.title", "window": "main" } runs JavaScript in the window',
      'GET  /v1/ui/screenshot?window=main': 'PNG of the window',
      'GET  /v1/ui/windows': 'which windows exist and where they are'
    },
    events: 'GET /v1/events  (Server-Sent Events: every message the app sends its windows)',
    windows: ['main', 'overlay', 'teleprompter', 'camera']
  }
}

async function route (req, res) {
  const url = new URL(req.url, 'http://127.0.0.1')
  const parts = url.pathname.replace(/\/+$/, '').split('/').filter(Boolean)
  const method = req.method

  if (method === 'GET' && parts.length === 0) {
    return json(res, 200, { app: 'Ainable Studio', api: '/v1', auth: 'Bearer key required on /v1' })
  }
  if (parts[0] !== 'v1') return json(res, 404, { ok: false, error: 'not found; the API lives under /v1' })

  if (!authorised(req)) return json(res, 401, { ok: false, error: 'missing or wrong API key' })

  const [, a, b, ...rest] = parts

  if (!a && method === 'GET') return json(res, 200, overview())

  if (a === 'events' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' })
    res.write(`event: hello\ndata: ${JSON.stringify({ version: deps.version })}\n\n`)
    streams.add(res)
    const ping = setInterval(() => { try { res.write(': ping\n\n') } catch {} }, 20000)
    req.on('close', () => { clearInterval(ping); streams.delete(res) })
    return
  }

  if (a === 'call' && b) {
    if (method !== 'POST') return json(res, 405, { ok: false, error: 'use POST' })
    const channel = [b, ...rest].join('/')
    const body = await readBody(req)
    const result = await invoke(channel, argsFrom(body, catalogue().byChannel.get(channel) || null))
    return json(res, 200, { ok: true, channel, result: result ?? null })
  }

  if (a === 'ui') return ui(req, res, b, url)

  if (a && b && rest.length === 0) {
    const entry = resolveMethod(a, b)
    if (!entry) return json(res, 404, { ok: false, error: `no such method: ${a}.${b} (GET /v1 lists them all)` })
    if (method !== 'POST') return json(res, 405, { ok: false, error: 'use POST' })
    const body = await readBody(req)
    const result = await invoke(entry.channel, argsFrom(body, entry.params))
    return json(res, 200, { ok: true, channel: entry.channel, result: result ?? null })
  }

  if (a && !b && method === 'GET') {
    const sec = own(catalogue().sections, a) ? catalogue().sections[a] : null
    if (sec) return json(res, 200, { section: a, methods: sec })
  }
  return json(res, 404, { ok: false, error: 'not found (GET /v1 lists everything)' })
}

async function ui (req, res, action, url) {
  const body = req.method === 'GET' ? {} : (await readBody(req)) || {}
  const winName = url.searchParams.get('window') || body.window || 'main'

  if (action === 'windows') {
    const wins = deps.windows()
    return json(res, 200, {
      ok: true,
      result: Object.fromEntries(Object.entries(wins).map(([k, w]) => [k, w && !w.isDestroyed()
        ? { visible: w.isVisible(), bounds: w.getBounds(), title: w.getTitle(), hiddenFromCapture: !!w.__hiddenFromCapture }
        : null]))
    })
  }

  if (action === 'navigate') {
    const result = await deps.navigate(body)
    return json(res, 200, { ok: true, result })
  }

  const win = pickWindow(winName)

  if (action === 'screenshot') {
    const img = await win.webContents.capturePage()
    const png = img.toPNG()
    res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': png.length, 'Cache-Control': 'no-store' })
    return res.end(png)
  }
  if (action === 'state') return json(res, 200, { ok: true, window: winName, result: await inPage(win, 'ks.state()') })
  if (action === 'elements') return json(res, 200, { ok: true, window: winName, result: await inPage(win, 'ks.list()') })

  const target = body.index ?? (body.selector || body.text || body.label ? body : null)
  if (action === 'click') {
    return json(res, 200, { ok: true, result: await inPage(win, `ks.click(${JSON.stringify(target)})`) })
  }
  if (action === 'fill') {
    if (!('value' in body)) return json(res, 400, { ok: false, error: 'give a "value"' })
    return json(res, 200, { ok: true, result: await inPage(win, `ks.fill(${JSON.stringify(target)}, ${JSON.stringify(body.value)})`) })
  }
  if (action === 'key') {
    if (!body.key) return json(res, 400, { ok: false, error: 'give a "key", e.g. Escape, Enter, ArrowDown, a' })
    const modifiers = Array.isArray(body.modifiers) ? body.modifiers : []
    // Browser key names in, Electron key codes out.
    const ALIAS = { ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', ' ': 'Space', Esc: 'Escape' }
    const keyCode = ALIAS[body.key] || body.key
    win.webContents.focus()
    for (const type of ['keyDown', 'char', 'keyUp']) {
      if (type === 'char' && (keyCode.length !== 1 || modifiers.some(m => /meta|cmd|command|control|ctrl|alt|option/i.test(m)))) continue
      win.webContents.sendInputEvent({ type, keyCode, modifiers })
    }
    return json(res, 200, { ok: true })
  }
  if (action === 'eval') {
    if (typeof body.code !== 'string') return json(res, 400, { ok: false, error: 'give "code" as a string' })
    let result
    try {
      result = await win.webContents.executeJavaScript(`(async () => { try { return { ok: await eval(${JSON.stringify(body.code)}) } } catch (e) { return { error: String(e && e.stack || e) } } })()`, true)
    } catch (e) { throw httpError(400, `the code could not run: ${e.message}`) }
    if (result && result.error) throw httpError(400, result.error)
    return json(res, 200, { ok: true, result: result?.ok ?? null })
  }
  return json(res, 404, { ok: false, error: `unknown ui action: ${action}` })
}

// ------------------------------------------------------------------ lifecycle

// KS_API_PORT runs a second copy (a dev build beside the installed app) on its own port.
const apiPrefs = () => {
  const p = prefs.read().api
  return process.env.KS_API_PORT ? { ...p, port: Number(process.env.KS_API_PORT) } : p
}

function status () {
  const p = apiPrefs()
  return {
    enabled: p.enabled !== false,
    port: p.port,
    running: !!server?.listening,
    url: `http://127.0.0.1:${p.port}/v1`,
    key: key(),
    error: lastError
  }
}

function stop () {
  return new Promise(resolve => {
    for (const r of streams) { try { r.end() } catch {} }
    streams.clear()
    if (!server) return resolve()
    const s = server
    server = null
    s.close(() => resolve())
    s.closeAllConnections?.()
  })
}

/** Starts (or restarts) the server. Calls run one after another, never overlapping. */
function start () {
  starting = starting.then(startNow, startNow)
  return starting
}

async function startNow () {
  await stop()
  lastError = null
  const p = apiPrefs()
  if (p.enabled === false) return status()
  key()   // make sure one exists before anything can ask for it
  const srv = http.createServer((req, res) => {
    // Only this machine, by name too: a page elsewhere that points its own domain at
    // 127.0.0.1 (DNS rebinding) still cannot get in, and it has no key either.
    const host = String(req.headers.host || '').replace(/:\d+$/, '')
    if (!['127.0.0.1', 'localhost', '[::1]'].includes(host)) return json(res, 403, { ok: false, error: 'local requests only' })
    route(req, res).catch(e => {
      const code = Number.isInteger(e.apiStatus) && e.apiStatus >= 400 && e.apiStatus < 600 ? e.apiStatus : 500
      if (!res.headersSent) json(res, code, { ok: false, error: e.message || String(e) })
      else try { res.end() } catch {}
    })
  })
  await new Promise(resolve => {
    srv.once('error', e => {
      lastError = e.code === 'EADDRINUSE' ? `port ${p.port} is already in use` : e.message
      resolve()
    })
    srv.listen(p.port, '127.0.0.1', () => { server = srv; resolve() })
  })
  if (process.env.KS_DEBUG) console.log('[api]', server ? `listening on 127.0.0.1:${p.port}` : `failed: ${lastError}`)
  return status()
}

function init (d) { deps = d }

module.exports = { init, start, stop, status, regenerate, broadcast, key, httpError }
