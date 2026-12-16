'use strict'
const { app, BrowserWindow, ipcMain, shell, dialog, screen, globalShortcut, protocol, net, Menu, nativeImage } = require('electron')
const { pathToFileURL } = require('node:url')
const { Readable } = require('node:stream')
const path = require('node:path')
const fs = require('node:fs')
const capture = require('./capture')
const projects = require('./projects')
const exporter = require('./export')
const drive = require('./drive')
const transcribe = require('./transcribe')
const prefs = require('./prefs')

// A dedicated scheme lets the renderer stream recordings without relaxing webSecurity;
// the dev server runs on http://localhost, which cannot otherwise read file:// URLs.
protocol.registerSchemesAsPrivileged([{
  scheme: 'knight',
  privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, bypassCSP: true, corsEnabled: true }
}])

// KS_DIST forces the built renderer, so the app runs without the Vite dev server.
const DEV = !app.isPackaged && !process.env.KS_DIST
const DEV_URL = process.env.KS_DEV_URL || 'http://localhost:5173'

let mainWindow = null
let overlayWindow = null
let session = null          // the CaptureSession currently recording
let sessionMeta = null      // { projectId, clipId, dir, startedAt }

function loadRenderer (win, route = '') {
  if (DEV) return win.loadURL(DEV_URL + (route ? `#${route}` : ''))
  return win.loadFile(path.join(__dirname, '..', '..', 'dist', 'index.html'), { hash: route })
}

function createMainWindow () {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1080,
    minHeight: 680,
    show: false,
    backgroundColor: '#0A0A0C',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 18, y: 18 },
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  })
  loadRenderer(mainWindow)
  if (process.env.KS_DEBUG) {
    mainWindow.webContents.on('console-message', (_e, level, message, line, source) => {
      console.log(`[renderer:${level}] ${message}  (${source}:${line})`)
    })
  }
  mainWindow.once('ready-to-show', () => mainWindow.show())
  mainWindow.on('closed', () => { mainWindow = null })
  return mainWindow
}

/**
 * The floating recorder bar: frameless, transparent and always on top, so it stays
 * reachable over any app. It is excluded from the capture along with the rest of our
 * windows, so it never appears in the recording.
 */
function createOverlay () {
  if (overlayWindow) return overlayWindow
  const display = screen.getPrimaryDisplay()
  const w = 460
  const h = 128
  overlayWindow = new BrowserWindow({
    width: w,
    height: h,
    x: Math.round(display.workArea.x + (display.workArea.width - w) / 2),
    y: Math.round(display.workArea.y + display.workArea.height - h - 28),
    frame: false,
    transparent: true,
    hasShadow: false,
    resizable: false,
    movable: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    fullscreenable: false,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  })
  overlayWindow.setAlwaysOnTop(true, 'screen-saver')
  overlayWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  loadRenderer(overlayWindow, 'overlay')
  overlayWindow.on('closed', () => { overlayWindow = null })
  return overlayWindow
}

function send (channel, payload) {
  for (const w of [mainWindow, overlayWindow]) {
    if (w && !w.isDestroyed()) w.webContents.send(channel, payload)
  }
}

// ---------------------------------------------------------------- IPC: devices

ipcMain.handle('devices:list', async () => capture.listDevices())
ipcMain.handle('devices:requestPermissions', async () => capture.requestPermissions())

// ---------------------------------------------------------------- IPC: projects

ipcMain.handle('projects:list', () => projects.listProjects())
ipcMain.handle('projects:create', (_e, name) => projects.createProject(name))
ipcMain.handle('projects:load', (_e, id) => projects.loadProject(id))
ipcMain.handle('projects:save', (_e, p) => projects.saveProject(p))
ipcMain.handle('projects:delete', (_e, id) => { projects.deleteProject(id); return true })
ipcMain.handle('projects:reveal', (_e, id) => shell.showItemInFolder(path.join(projects.projectDir(id), 'project.json')))
ipcMain.handle('clips:events', (_e, clipDir) => projects.readEvents(clipDir))

ipcMain.handle('clips:delete', (_e, projectId, clipId) => {
  const project = projects.loadProject(projectId)
  const clip = project.clips.find(c => c.id === clipId)
  project.clips = project.clips.filter(c => c.id !== clipId)
  projects.saveProject(project)
  // Take the raw capture files with it; nothing else references them.
  if (clip?.dir) fs.rmSync(clip.dir, { recursive: true, force: true })
  return project
})

ipcMain.handle('clips:reorder', (_e, projectId, fromIndex, toIndex) => {
  const project = projects.loadProject(projectId)
  const max = project.clips.length - 1
  if (fromIndex < 0 || fromIndex > max || toIndex < 0 || toIndex > max) return project
  const [moved] = project.clips.splice(fromIndex, 1)
  project.clips.splice(toIndex, 0, moved)
  return projects.saveProject(project)
})

// ------------------------------------------------------------------- recording
//
// start/stop live here as plain functions rather than inside the IPC handlers,
// because three different things trigger them: the app UI, the Dock menu, and the
// global hotkey. They must all take exactly the same path.

async function startRecording (opts = {}) {
  if (session) throw new Error('a recording is already running')

  // Fill any gaps from the last real recording, so a one-click start from the Dock
  // uses the devices you actually chose last time.
  const last = prefs.read().lastRecording
  const settings = {
    displayId: opts.displayId ?? last.displayId ?? undefined,
    windowId: opts.windowId ?? undefined,
    cameraId: 'cameraId' in opts ? opts.cameraId : last.cameraId,
    micId: 'micId' in opts ? opts.micId : last.micId,
    systemAudio: opts.systemAudio ?? last.systemAudio ?? true,
    fps: opts.fps ?? last.fps ?? 60,
    codec: opts.codec || 'h264'
  }

  const project = opts.projectId ? projects.loadProject(opts.projectId) : projects.createProject(opts.name)
  const { clipId, dir } = projects.newClipDir(project.id)

  session = new capture.CaptureSession({
    outDir: dir,
    ...settings,
    // Electron owns our windows, so excluding its PID keeps the app out of the shot.
    excludePids: [process.pid]
  })
  sessionMeta = { projectId: project.id, clipId, dir, startedAt: Date.now() }

  session.on('event', msg => send('record:event', msg))
  session.on('capture-error', err => send('record:error', { message: err.message }))
  session.start()

  prefs.write({ lastRecording: { ...last, ...settings, windowId: null } })

  if (opts.hideApp !== false && mainWindow && !mainWindow.isDestroyed()) mainWindow.hide()
  createOverlay().show()
  setRecordingChrome(true)
  return { projectId: project.id, clipId, dir }
}

async function stopRecording () {
  if (!session) return null
  const manifest = await session.stop()
  const meta = sessionMeta
  session = null
  sessionMeta = null

  overlayWindow?.hide()
  setRecordingChrome(false)

  // Always come back to the front. The main window was hidden to get it out of the
  // shot, and leaving it hidden after a stop would strand the app with no window.
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.show()
    mainWindow.focus()
  } else {
    createMainWindow()
  }
  app.focus({ steal: true })

  // Append the finished take to the project as a new clip.
  const project = projects.loadProject(meta.projectId)
  const clip = {
    id: meta.clipId,
    dir: meta.dir,
    createdAt: new Date().toISOString(),
    duration: manifest?.duration ?? 0,
    width: manifest?.width ?? 0,
    height: manifest?.height ?? 0,
    hasCamera: !!manifest?.camera,
    hasSystemAudio: !!manifest?.audio?.system,
    hasMic: !!manifest?.audio?.microphone,
    cameraStartOffset: manifest?.cameraStartOffset ?? 0,
    layout: manifest?.camera ? 'bubble' : 'screen',
    trim: { in: 0, out: manifest?.duration ?? 0 },
    cuts: [],
    zooms: [],
    autoZoomApplied: false
  }
  project.clips.push(clip)
  projects.saveProject(project)
  send('record:complete', { projectId: project.id, clip })
  return { projectId: project.id, clip, manifest }
}

/**
 * Quick-record entry point used by the Dock menu and the global hotkey.
 * Shows the floating bar counting down first, so you get a moment to get out of the
 * way of whatever you are about to record.
 */
async function quickRecord ({ withCamera } = {}) {
  if (session) return stopRecording()

  const last = prefs.read().lastRecording
  let cameraId = withCamera ? last.cameraId : null
  if (withCamera && !cameraId) {
    try {
      const devices = await capture.listDevices()
      cameraId = devices.cameras?.[0]?.id ?? null
    } catch { cameraId = null }
  }

  const seconds = prefs.read().countdown ?? 3
  const overlay = createOverlay()
  overlay.show()
  for (let i = seconds; i > 0; i--) {
    send('record:countdown', { n: i })
    await new Promise(r => setTimeout(r, 700))
  }
  send('record:countdown', { n: 0 })

  try {
    return await startRecording({ cameraId, windowId: undefined })
  } catch (e) {
    send('record:error', { message: e.message })
    overlay.hide()
    throw e
  }
}

/** Right-click menu on the Dock icon — reach the recorder without opening the app. */
function buildDockMenu () {
  if (process.platform !== 'darwin' || !app.dock) return
  const recording = !!session
  app.dock.setMenu(Menu.buildFromTemplate(
    recording
      ? [
          { label: 'Stop recording', click: () => stopRecording().catch(() => {}) },
          {
            label: session && sessionMeta ? 'Pause' : 'Pause',
            click: () => session?.pause()
          },
          { label: 'Resume', click: () => session?.resume() },
          { type: 'separator' },
          { label: 'Recording…', enabled: false }
        ]
      : [
          { label: 'Record screen', click: () => quickRecord({ withCamera: false }).catch(() => {}) },
          { label: 'Record screen + camera', click: () => quickRecord({ withCamera: true }).catch(() => {}) },
          { type: 'separator' },
          {
            label: 'New recording…',
            click: () => {
              if (!mainWindow || mainWindow.isDestroyed()) createMainWindow()
              else { mainWindow.show(); mainWindow.focus() }
              app.focus({ steal: true })
              send('ui:navigate', { view: 'recorder' })
            }
          },
          {
            label: 'Open library',
            click: () => {
              if (!mainWindow || mainWindow.isDestroyed()) createMainWindow()
              else { mainWindow.show(); mainWindow.focus() }
              app.focus({ steal: true })
              send('ui:navigate', { view: 'library' })
            }
          }
        ]
  ))
}

/** Toggles anything that should look different while a take is running. */
function setRecordingChrome (recording) {
  if (process.platform !== 'darwin' || !app.dock) return
  app.dock.setBadge(recording ? '●' : '')
  buildDockMenu()
}

// ---------------------------------------------------------------- IPC: recording

ipcMain.handle('record:start', (_e, opts) => startRecording(opts))
ipcMain.handle('record:pause', () => { session?.pause(); return true })
ipcMain.handle('record:resume', () => { session?.resume(); return true })
ipcMain.handle('record:stop', () => stopRecording())
ipcMain.handle('record:state', () => ({ recording: !!session, ...(sessionMeta || {}) }))
ipcMain.handle('prefs:read', () => prefs.read())
ipcMain.handle('prefs:write', (_e, patch) => prefs.write(patch))

// ---------------------------------------------------------------- IPC: transcription

ipcMain.handle('transcribe:available', async () => {
  try { return await transcribe.isAvailable() } catch { return false }
})

ipcMain.handle('transcribe:read', (_e, clipDir) => {
  try { return transcribe.readTranscript(clipDir) } catch { return null }
})

ipcMain.handle('transcribe:clip', async (event, { clipDir, model, language, force }) => {
  return transcribe.transcribeClip({
    clipDir,
    model,
    language,
    force,
    onProgress: pct => {
      if (!event.sender.isDestroyed()) event.sender.send('transcribe:progress', { clipDir, pct })
    }
  })
})

// ---------------------------------------------------------------- IPC: drive

ipcMain.handle('drive:isConfigured', async () => {
  try { return await drive.isConfigured() } catch { return false }
})

ipcMain.handle('drive:upload', async (event, { filePath, name }) => {
  return drive.uploadVideo({
    filePath,
    name,
    folderName: 'Ainable Studio',
    onProgress: fraction => {
      if (!event.sender.isDestroyed()) event.sender.send('drive:progress', { fraction })
    }
  })
})

ipcMain.handle('file:pickAudio', async () => {
  const r = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [{ name: 'Audio', extensions: ['mp3', 'm4a', 'aac', 'wav', 'aiff', 'flac', 'ogg'] }]
  })
  return r.canceled ? null : r.filePaths[0]
})

ipcMain.handle('file:saveText', async (_e, { defaultName, text }) => {
  const r = await dialog.showSaveDialog(mainWindow, {
    defaultPath: path.join(app.getPath('downloads'), defaultName || 'subtitles.srt')
  })
  if (r.canceled) return null
  fs.writeFileSync(r.filePath, text, 'utf8')
  return r.filePath
})

ipcMain.handle('shell:open', (_e, p) => shell.openPath(p))
ipcMain.handle('shell:reveal', (_e, p) => shell.showItemInFolder(p))

// ---------------------------------------------------------------- IPC: overlay

ipcMain.handle('overlay:resize', (_e, { width, height }) => {
  if (!overlayWindow) return false
  const b = overlayWindow.getBounds()
  overlayWindow.setBounds({ ...b, width: Math.round(width), height: Math.round(height) })
  return true
})

// ---------------------------------------------------------------- app lifecycle

app.whenReady().then(() => {
  projects.ensureRoot()

  // Serve only from inside the projects root — never arbitrary paths from the page.
  //
  // Range support is not optional here: without Content-Length / Accept-Ranges and a
  // real 206, Chromium treats the response as an unseekable stream, and the editor can
  // neither scrub nor render frames for export. Ranges are handled directly rather than
  // delegated, because net.fetch over file:// does not turn a Range request into a 206.
  const MIME = {
    '.mov': 'video/quicktime', '.mp4': 'video/mp4', '.m4a': 'audio/mp4',
    '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json'
  }

  createMainWindow()

  protocol.handle('knight', request => {
    try {
      const filePath = path.normalize(decodeURIComponent(new URL(request.url).pathname))
      if (!filePath.startsWith(projects.ROOT)) return new Response('forbidden', { status: 403 })
      if (!fs.existsSync(filePath)) return new Response('not found', { status: 404 })

      const size = fs.statSync(filePath).size
      const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
      const base = {
        'Content-Type': type,
        'Accept-Ranges': 'bytes',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-store'
      }

      const range = request.headers.get('range') || request.headers.get('Range')
      const m = range && /bytes=(\d*)-(\d*)/.exec(range)
      if (m) {
        let start = m[1] ? parseInt(m[1], 10) : 0
        let end = m[2] ? parseInt(m[2], 10) : size - 1
        if (Number.isNaN(start) || start < 0) start = 0
        if (Number.isNaN(end) || end >= size) end = size - 1
        if (start > end) {
          return new Response('range not satisfiable', {
            status: 416,
            headers: { ...base, 'Content-Range': `bytes */${size}` }
          })
        }
        return new Response(Readable.toWeb(fs.createReadStream(filePath, { start, end })), {
          status: 206,
          headers: {
            ...base,
            'Content-Length': String(end - start + 1),
            'Content-Range': `bytes ${start}-${end}/${size}`
          }
        })
      }

      return new Response(Readable.toWeb(fs.createReadStream(filePath)), {
        status: 200,
        headers: { ...base, 'Content-Length': String(size) }
      })
    } catch (e) {
      return new Response(String(e), { status: 400 })
    }
  })

  buildDockMenu()

  // Start or stop from anywhere, without going to the app first.
  // Cmd+Shift+5 and 6 belong to macOS screenshots, so 7 and 8 are used here.
  const shortcuts = [
    ['CommandOrControl+Shift+7', () => quickRecord({ withCamera: false }).catch(() => {})],
    ['CommandOrControl+Shift+8', () => {
      if (session) stopRecording().catch(() => {})
      else quickRecord({ withCamera: true }).catch(() => {})
    }]
  ]
  for (const [accel, fn] of shortcuts) {
    const ok = globalShortcut.register(accel, fn)
    if (process.env.KS_DEBUG || !ok) {
      console.log(`[shortcut] ${accel}: ${ok ? 'registered' : 'FAILED (already taken by another app)'}`)
    }
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow()
    else mainWindow?.show()
  })
})

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('will-quit', () => {
  globalShortcut.unregisterAll()
  // Never leave an orphaned capture process holding the screen.
  if (session) session.stop()
})
