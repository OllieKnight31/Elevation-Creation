import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Brand } from '../ui.jsx'
import { requestTour } from '../tour.jsx'
import MicMeter from './MicMeter.jsx'
import SourcePicker from './SourcePicker.jsx'
import { playTick, playGo } from '../sounds.js'
import TeleprompterStyle from './TeleprompterStyle.jsx'
import { surfaceVars, textStyle } from '../teleprompterStyle.js'

const PERMISSIONS = [
  { key: 'screenRecording', label: 'Screen recording', why: 'required to record at all' },
  { key: 'microphone', label: 'Microphone', why: 'no voiceover without it' },
  { key: 'camera', label: 'Camera', why: 'the camera bubble is skipped' },
  {
    key: 'accessibility',
    label: 'Accessibility',
    why: 'so it can see where you click — that is what auto zoom follows',
    optional: true,
    detail: 'Recording works without this. You just will not get zooms that follow your clicks.'
  }
]

/** Setup screen: choose what to capture, preview the camera, then start a take. */
export default function Recorder ({ projectId, folderId, onCancel, onDone }) {
  const [devices, setDevices] = useState(null)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)   // a take that finished badly
  const [sourceKind, setSourceKind] = useState('display')   // display | window | camera
  const [picking, setPicking] = useState(false)               // the full-screen chooser
  const [displayId, setDisplayId] = useState(null)
  const [windowId, setWindowId] = useState(null)
  const [cameraId, setCameraId] = useState('')
  const [micId, setMicId] = useState('')
  const [systemAudio, setSystemAudio] = useState(true)
  const [fps, setFps] = useState(60)
  const [countdown, setCountdown] = useState(0)
  const [starting, setStarting] = useState(false)
  const [project, setProject] = useState(null)
  const [sources, setSources] = useState([])
  const [screenPreviewLive, setScreenPreviewLive] = useState(false)
  const [needsRestart, setNeedsRestart] = useState(false)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const screenVideoRef = useRef(null)
  const screenStreamRef = useRef(null)
  const stageRef = useRef(null)        // the area the preview fills
  const sectionRef = useRef(null)      // what goes full screen
  const [frameSize, setFrameSize] = useState(null)
  const [aspect, setAspect] = useState(16 / 10)
  const [fullscreen, setFullscreen] = useState(false)
  const [promptOver, setPromptOver] = useState(false)   // teleprompter laid over the preview

  useEffect(() => {
    window.knight.devices.list().then(d => {
      setDevices(d)
      if (d.displays?.length) setDisplayId(d.displays.find(x => x.isMain)?.id ?? d.displays[0].id)
      if (d.cameras?.length) setCameraId(d.cameras[0].id)
      const builtin = d.microphones?.find(m => /built.?in|macbook/i.test(m.name))
      if (d.microphones?.length) setMicId((builtin || d.microphones[0]).id)
    }).catch(e => setError(e.message))
  }, [])

  useEffect(() => {
    // Coming back from a finished take: the button was left mid-countdown, so clear it.
    setStarting(false)
    if (!projectId) { setProject(null); return }
    window.knight.projects.load(projectId).then(setProject).catch(() => {})
  }, [projectId])

  // A take that ends any other way — the hotkey, the Dock menu, the floating bar —
  // must also release the button.
  useEffect(() => window.knight.record.on('record:complete', () => {
    setStarting(false)
    setCountdown(0)
    setNotice(null)
  }), [])

  // A take can end with nothing usable in it — the captured window closed, say.
  // The recorder stays where it is; it just has to stop pretending to be busy.
  useEffect(() => window.knight.record.on('record:failed', ({ message }) => {
    setStarting(false)
    setCountdown(0)
    setNotice(message || 'That take did not record anything.')
  }), [])

  // Live camera preview so you can frame yourself before the take starts.
  //
  // The capture engine identifies cameras by AVFoundation uniqueID, but getUserMedia
  // uses its own per-origin deviceIds — passing one to the other silently matches
  // nothing and leaves a black box. They share the human-readable label, so match on that.
  // The camera <video> moves between the bubble and the full frame, so attach the
  // stream whenever an element mounts.
  const attachCam = useCallback(el => {
    videoRef.current = el
    if (el && streamRef.current && el.srcObject !== streamRef.current) el.srcObject = streamRef.current
  }, [])

  useEffect(() => {
    let cancelled = false
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
    if (!cameraId) { if (videoRef.current) videoRef.current.srcObject = null; if (sourceKind === 'camera') setSourceKind('display'); return }

    const wanted = devices?.cameras?.find(c => c.id === cameraId)?.name || ''
    ;(async () => {
      try {
        // A permissionless enumerate returns blank labels, so open a stream first.
        const probe = await navigator.mediaDevices.getUserMedia({ video: true })
        probe.getTracks().forEach(t => t.stop())
        const all = await navigator.mediaDevices.enumerateDevices()
        const cams = all.filter(d => d.kind === 'videoinput')
        const match = cams.find(d => d.label && wanted && d.label.startsWith(wanted.slice(0, 18))) || cams[0]
        if (!match) return
        const s = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: match.deviceId }, width: 1280, height: 720 }
        })
        if (cancelled) { s.getTracks().forEach(t => t.stop()); return }
        streamRef.current = s
        if (videoRef.current) videoRef.current.srcObject = s
      } catch { /* no preview is survivable; recording uses the native path anyway */ }
    })()
    return () => { cancelled = true }
  }, [cameraId, devices])

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    screenStreamRef.current?.getTracks().forEach(t => t.stop())
  }, [])

  // Keep the list of capturable sources fresh so window thumbnails track reality.
  useEffect(() => {
    let alive = true
    const load = () => window.knight.system.sources({ width: 640, height: 400 })
      .then(list => { if (alive) setSources(list) })
      .catch(() => {})
    load()
    const id = setInterval(load, 4000)
    return () => { alive = false; clearInterval(id) }
  }, [])

  /** The desktopCapturer source matching whatever is selected for recording. */
  const selectedSource = React.useMemo(() => {
    if (sourceKind === 'camera') return null
    if (sourceKind === 'display') return sources.find(s => s.displayId === displayId && !s.windowId) || null
    return sources.find(s => s.windowId === windowId) || null
  }, [sources, sourceKind, displayId, windowId])

  // The preview takes the real shape of what is recorded: the display's own pixel size,
  // or the window's, read off the live stream once it is playing.
  useEffect(() => {
    if (sourceKind === 'display') {
      const d = devices?.displays?.find(x => x.id === displayId)
      if (d?.pixelWidth && d?.pixelHeight) setAspect(d.pixelWidth / d.pixelHeight)
    }
  }, [sourceKind, displayId, devices])
  const onCamMeta = e => {
    const v = e.currentTarget
    if (sourceKind === 'camera' && v.videoWidth && v.videoHeight) setAspect(v.videoWidth / v.videoHeight)
  }
  useEffect(() => { if (sourceKind === 'camera') setAspect(16 / 9) }, [sourceKind])
  const pick = useCallback(p => {
    setSourceKind(p.kind)
    if (p.kind === 'display') setDisplayId(p.displayId)
    if (p.kind === 'window') setWindowId(p.windowId)
    setPicking(false)
  }, [])
  const closePicker = useCallback(() => setPicking(false), [])

  const onScreenMeta = e => {
    const v = e.currentTarget
    if (sourceKind === 'window' && v.videoWidth && v.videoHeight) setAspect(v.videoWidth / v.videoHeight)
  }

  // Fill every pixel of the space beside the settings panel, as large as that shape allows.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const fit = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const width = Math.min(w, h * aspect)
      setFrameSize({ width: Math.floor(width), height: Math.floor(width / aspect) })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [aspect, !!devices, error])

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === sectionRef.current)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await sectionRef.current?.requestFullscreen()
    } catch {}
  }

  // A live preview of exactly what will be recorded. Falls back to the periodically
  // refreshed thumbnail if the live stream is unavailable.
  useEffect(() => {
    let cancelled = false
    screenStreamRef.current?.getTracks().forEach(t => t.stop())
    screenStreamRef.current = null
    setScreenPreviewLive(false)
    if (!selectedSource) return

    ;(async () => {
      try {
        const s = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            mandatory: {
              chromeMediaSource: 'desktop',
              chromeMediaSourceId: selectedSource.id,
              maxWidth: 1280,
              maxHeight: 800,
              maxFrameRate: 15
            }
          }
        })
        if (cancelled) { s.getTracks().forEach(t => t.stop()); return }
        screenStreamRef.current = s
        if (screenVideoRef.current) screenVideoRef.current.srcObject = s
        setScreenPreviewLive(true)
      } catch {
        setScreenPreviewLive(false)   // the thumbnail below carries the preview instead
      }
    })()
    return () => { cancelled = true }
  }, [selectedSource?.id])

  const clips = project?.clips || []
  const perms = devices?.permissions || {}
  const missing = Object.entries(perms).filter(([, v]) => !v).map(([k]) => k)
  // Accessibility only costs you auto zoom, so it should not read as a hard blocker.
  const blocking = missing.filter(k => !PERMISSIONS.find(p => p.key === k)?.optional)

  const refreshPermissions = async () => {
    const d = await window.knight.devices.list()
    setDevices(prev => ({ ...prev, ...d }))
  }

  const grant = async key => {
    if (key === 'camera' || key === 'microphone') {
      await window.knight.system.askMedia(key === 'camera' ? 'camera' : 'microphone')
    } else if (key === 'accessibility') {
      // Opening the pane alone shows a list Ainable Studio is not in — macOS only lists
      // apps that have actually asked. Asking first puts it there ready to switch on.
      const res = await window.knight.system.askAccessibility()
      if (!res?.trusted) {
        await window.knight.system.openPrivacy('accessibility')
        setNeedsRestart(n => n || 'accessibility')
      }
    } else if (key === 'screenRecording') {
      // The pane only lists apps that have asked, so ask first, then open it.
      const res = await window.knight.system.askScreen()
      if (!res?.granted) {
        await window.knight.system.openPrivacy('screenRecording')
        setNeedsRestart('screenRecording')
      }
    } else {
      await window.knight.system.openPrivacy(key)
    }
    setTimeout(refreshPermissions, 1200)
  }

  const begin = async () => {
    setPromptOver(false)
    if (document.fullscreenElement) { try { await document.exitFullscreen() } catch {} }
    setStarting(true)
    // The script goes up during the countdown, so the first line is ready to read.
    // Anything typed in the last moment is saved first.
    try { await window.__ksFlushTeleprompter?.() } catch {}
    try {
      const tp = await window.knight.teleprompter.get()
      if (tp.enabled && String(tp.script || '').trim()) await window.knight.teleprompter.show({ reset: true })
    } catch {}
    for (let i = 3; i > 0; i--) {
      setCountdown(i)
      playTick()
      await new Promise(r => setTimeout(r, 700))
    }
    setCountdown(0)
    await playGo()   // finishes before the capture starts, so it is not in the take
    streamRef.current?.getTracks().forEach(t => t.stop())
    try {
      await window.knight.record.start({
        projectId: projectId || undefined,
        folderId: folderId || undefined,
        displayId: sourceKind === 'window' ? undefined : displayId,
        windowId: sourceKind === 'window' ? windowId : undefined,
        cameraOnly: sourceKind === 'camera' || undefined,
        cameraId: cameraId || undefined,
        micId: micId || undefined,
        systemAudio,
        fps
      })
    } catch (e) {
      // Only take the script down if no take is running (a second start must not hide
      // the running take's teleprompter).
      const st = await window.knight.record.state().catch(() => null)
      if (!st?.recording) window.knight.teleprompter.hide().catch(() => {})
      setError(e.message)
      setStarting(false)
    }
  }

  if (error) {
    return (
      <div className="shell">
        <header className="topbar"><Brand /></header>
        <div className="empty">
          <h2>Couldn't start</h2>
          <p className="muted" style={{ maxWidth: 520 }}>{error}</p>
          <button className="btn" style={{ marginTop: 18 }} onClick={onCancel}>Back</button>
        </div>
      </div>
    )
  }

  if (!devices) return <div className="shell"><div className="empty muted">Finding cameras and displays…</div></div>

  return (
    <div className="shell">
      {countdown > 0 && <div className="countdown"><span>{countdown}</span></div>}
      {picking && (
        <SourcePicker
          current={{ kind: sourceKind, displayId, windowId }}
          hasCamera={!!cameraId}
          cameraName={devices.cameras.find(c => c.id === cameraId)?.name}
          onPick={pick}
          onClose={closePicker}
        />
      )}

      <header className="topbar">
        <button className="btn ghost" onClick={onCancel}>← Library</button>
        <div className="spacer drag" />
        <button className="btn ghost" data-tour="help" onClick={() => requestTour('recorder', true)}>Show me around</button>
        <button className={`btn ${promptOver ? 'on' : ''}`} onClick={() => setPromptOver(v => !v)} title="Read and edit your script over the preview">
          {promptOver ? 'Hide teleprompter' : 'Teleprompter'}
        </button>
        {clips.length > 0 && (
          <button className="btn" onClick={() => onDone(projectId)}>
            Done — edit {clips.length} clip{clips.length === 1 ? '' : 's'}
          </button>
        )}
        <button className="btn primary" onClick={begin} disabled={starting}>
          {starting ? 'Starting…' : clips.length ? 'Record another clip' : 'Start recording'}
        </button>
      </header>

      {notice && (
        <div className="rec-notice">
          <span>{notice}</span>
          <button className="btn ghost sm" onClick={() => setNotice(null)}>Dismiss</button>
        </div>
      )}

      <div className="rec-layout">
        <section className={`rec-preview ${fullscreen ? 'is-full' : ''}`} ref={sectionRef}>
          <div className="rec-stage" ref={stageRef}>
          <div className="preview-frame" style={frameSize ? { width: frameSize.width, height: frameSize.height } : undefined}>
            {sourceKind === 'camera'
              ? (cameraId
                  ? <video ref={attachCam} autoPlay muted playsInline className="cam-full" onLoadedMetadata={onCamMeta} />
                  : <div className="cam-off muted">Choose a camera on the right</div>)
              : selectedSource
              ? (
                <>
                  <video
                    ref={screenVideoRef}
                    autoPlay muted playsInline
                    className="screen-preview"
                    onLoadedMetadata={onScreenMeta}
                    style={{ display: screenPreviewLive ? 'block' : 'none' }}
                  />
                  {!screenPreviewLive && selectedSource.thumbnail && (
                    <img className="screen-preview" src={selectedSource.thumbnail} alt="" draggable={false} />
                  )}
                  {!screenPreviewLive && !selectedSource.thumbnail && (
                    <div className="cam-off muted">Preparing preview…</div>
                  )}
                </>
                )
              : (
                <div className="cam-off muted">
                  {!perms.screenRecording
                    ? 'Allow Screen recording (on the right) to see the preview'
                    : sourceKind === 'window' ? 'Choose a window to preview it' : 'Finding that display…'}
                </div>
                )}

            {cameraId && sourceKind !== 'camera' && (
              <video ref={attachCam} autoPlay muted playsInline className="cam-bubble" />
            )}

            <button className="preview-tag preview-pick" onClick={() => setPicking(true)} title="Choose a screen, a window or the camera">
              {sourceKind === 'camera' ? 'Camera only' : selectedSource ? selectedSource.name : 'Nothing selected'} · Change
            </button>
            <div className="preview-tools">
              <button className="btn sm" onClick={() => setPromptOver(v => !v)}>{promptOver ? 'Hide teleprompter' : 'Teleprompter'}</button>
              <button className="btn sm" onClick={toggleFullscreen} title="Fill the whole screen (Esc to leave)">{fullscreen ? 'Exit full screen' : 'Full screen'}</button>
            </div>
            {promptOver && (
              <PromptOverPreview
                onClose={() => setPromptOver(false)}
                onRecord={begin}
                starting={starting}
                recordLabel={clips.length ? 'Record another clip' : 'Start recording'}
              />
            )}
          </div>
          </div>
          <p className="muted rec-caption">
            {sourceKind === 'camera'
              ? <>Recording the camera only, full frame, at {fps} fps{micId ? ' with mic' : ''}.</>
              : <>Recording {sourceKind === 'display' ? 'a display' : 'a window'} at {fps} fps
                {cameraId ? ' with camera' : ''}{micId ? ' and mic' : ''}.</>}
          </p>

          {clips.length > 0 && (
            <div className="clip-strip">
              {clips.map((c, i) => (
                <div key={c.id} className="clip-chip">
                  <span className="clip-chip-n">{i + 1}</span>
                  <span>{c.hasCamera ? 'Screen + camera' : 'Screen'}</span>
                  <span className="val">{c.duration.toFixed(1)}s</span>
                  <button className="btn ghost sm" title="Delete this take"
                    onClick={async () => setProject(await window.knight.projects.deleteClip(projectId, c.id))}>✕</button>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="rec-panel">
          <div className={`perms ${blocking.length ? 'needs' : 'ok'}`}>
            <div className="row between">
              <span className="label" style={{ margin: 0 }}>
                {blocking.length
                  ? 'Permissions needed'
                  : missing.length ? 'Ready to record' : 'Permissions granted'}
              </span>
              <button className="btn ghost sm" onClick={refreshPermissions} title="Re-check">↻</button>
            </div>
            {PERMISSIONS.map(({ key, label, why, optional, detail }) => (
              <div key={key} className="perm-row">
                <span className={`perm-dot ${perms[key] ? 'on' : optional ? 'optional' : ''}`} />
                <span className="perm-label">
                  {label}
                  {!perms[key] && <span className="perm-why">{why}</span>}
                </span>
                {perms[key]
                  ? <span className="val">Granted</span>
                  : <button className="btn sm" onClick={() => grant(key)}>Allow</button>}
              </div>
            ))}
            {!perms.accessibility && !needsRestart && (
              <p className="panel-sub muted" style={{ marginTop: 2 }}>
                {PERMISSIONS.find(p => p.key === 'accessibility').detail}
              </p>
            )}
            {!missing.length && !needsRestart && (
              <p className="panel-sub muted" style={{ marginTop: 2 }}>
                Granted once — recording will not ask again.
              </p>
            )}
            {needsRestart && (
              <div className="col" style={{ gap: 7 }}>
                <p className="panel-sub muted" style={{ margin: 0 }}>
                  {needsRestart === 'screenRecording'
                    ? <><strong>Ainable Studio</strong> is now in the Screen &amp; System Audio Recording
                      list that just opened. Switch it on there (if it is already on, switch it off and on
                      again). macOS only applies it after a fresh start, so press Relaunch below.</>
                    : <><strong>Ainable Studio</strong> is now in the Accessibility list that just
                      opened. Switch it on there. macOS does not let an app tick that box for
                      you. Then relaunch, because the click listener only attaches on a fresh start.</>}
                </p>
                <button className="btn sm" onClick={() => window.knight.system.relaunch()}>
                  Relaunch Ainable Studio
                </button>
                <button className="btn sm ghost" onClick={() => window.knight.system.openPrivacy(needsRestart === 'screenRecording' ? 'screenRecording' : 'accessibility')}>
                  Open the list again
                </button>
              </div>
            )}
          </div>

          <div className="field">
            <span className="label">Capture</span>
            <div className="seg">
              <button className={sourceKind === 'display' ? 'on' : ''} onClick={() => setSourceKind('display')}>Screen</button>
              <button className={sourceKind === 'window' ? 'on' : ''} onClick={() => setSourceKind('window')}>Window</button>
              <button className={sourceKind === 'camera' ? 'on' : ''} disabled={!cameraId}
                title={cameraId ? 'Just the camera, filling the frame' : 'Choose a camera below first'}
                onClick={() => setSourceKind('camera')}>Camera only</button>
            </div>
            <button className="btn sp-open" onClick={() => setPicking(true)}>
              {selectedSource?.thumbnail && sourceKind !== 'camera' && <img src={selectedSource.thumbnail} alt="" />}
              <span>{sourceKind === 'camera' ? 'Camera only' : selectedSource ? selectedSource.name : 'Choose what to record'}</span>
              <span className="sp-open-go">Browse all ›</span>
            </button>
          </div>

          {sourceKind === 'camera'
            ? null
            : sourceKind === 'display'
            ? (
              <div className="field">
                <span className="label">Display</span>
                <select className="select" value={displayId ?? ''} onChange={e => setDisplayId(Number(e.target.value))}>
                  {devices.displays.map(d => (
                    <option key={d.id} value={d.id}>{d.name} — {d.pixelWidth}×{d.pixelHeight}{d.isMain ? ' (main)' : ''}</option>
                  ))}
                </select>
              </div>
              )
            : (
              <div className="field">
                <span className="label">Window</span>
                <select className="select" value={windowId ?? ''} onChange={e => setWindowId(Number(e.target.value))}>
                  <option value="">Choose a window…</option>
                  {/* Listed from the same enumeration that feeds the preview, so what
                      you see is guaranteed to be the window that gets recorded. */}
                  {sources.filter(s => s.windowId).map(s => (
                    <option key={s.id} value={s.windowId}>{s.name.slice(0, 70)}</option>
                  ))}
                </select>
              </div>
              )}

          <div className="field">
            <span className="label">Camera</span>
            <select className="select" value={cameraId} onChange={e => setCameraId(e.target.value)}>
              <option value="">None</option>
              {devices.cameras.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="field">
            <span className="label">Microphone</span>
            <select className="select" value={micId} onChange={e => setMicId(e.target.value)}>
              <option value="">None</option>
              {devices.microphones.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </div>

          <MicMeter micId={micId} devices={devices} systemAudio={systemAudio} />

          <div className="row between">
            <span className="label" style={{ textTransform: 'none', fontSize: 12.5, color: 'var(--text)' }}>System audio</span>
            <label className="switch">
              <input type="checkbox" checked={systemAudio} onChange={e => setSystemAudio(e.target.checked)} />
              <span />
            </label>
          </div>

          <div className="field">
            <span className="label">Frame rate</span>
            <div className="seg">
              {[30, 60].map(f => (
                <button key={f} className={fps === f ? 'on' : ''} onClick={() => setFps(f)}>{f} fps</button>
              ))}
            </div>
          </div>

          <TeleprompterPanel />

          <p className="hint muted">
            Your cursor and clicks are recorded alongside the video, so zooms can follow
            exactly where you worked.
          </p>
        </aside>
      </div>
    </div>
  )
}

/**
 * The script for the teleprompter. When it is on, a window with the script appears at
 * the top of the screen during the countdown and rolls while you record. It is never
 * in the recording: only you see it.
 */
function TeleprompterPanel () {
  const [tp, setTp] = useState(null)
  const [styleOpen, setStyleOpen] = useState(false)
  const timers = useRef({})

  useEffect(() => {
    window.knight.teleprompter.get().then(setTp).catch(() => {})
    // The window can be closed from itself, so keep "Preview / Hide preview" honest.
    const id = setInterval(() => {
      window.knight.teleprompter.get().then(t => setTp(cur => (cur ? { ...cur, state: t.state } : t))).catch(() => {})
    }, 1500)
    const off = window.knight.teleprompter.onChange(next => setTp(cur => ({ ...cur, ...next })))
    return () => { clearInterval(id); off() }
  }, [])

  // One timer per field, so typing the script then moving a slider loses neither.
  const pending = useRef({})
  const save = (patch, debounce = false) => {
    setTp(cur => ({ ...cur, ...patch }))
    const k = Object.keys(patch).join(',')
    clearTimeout(timers.current[k])
    const go = () => { delete pending.current[k]; return window.knight.teleprompter.set(patch).catch(() => {}) }
    if (debounce) { pending.current[k] = patch; timers.current[k] = setTimeout(go, 350) }
    else go()
    // Switching it off takes the floating window down too.
    if (patch.enabled === false) window.knight.teleprompter.hide().then(st => setTp(cur => ({ ...cur, state: st }))).catch(() => {})
  }
  // Start recording saves whatever is still waiting on a timer.
  useEffect(() => {
    window.__ksFlushTeleprompter = async () => {
      const waiting = Object.entries(pending.current)
      for (const [k, patch] of waiting) { clearTimeout(timers.current[k]); delete pending.current[k]; await window.knight.teleprompter.set(patch) }
    }
    return () => { delete window.__ksFlushTeleprompter }
  }, [])

  if (!tp) return null
  const words = String(tp.script || '').trim().split(/\s+/).filter(Boolean).length
  // Roughly how long the script runs at this speed and size, so the speed means something.
  const linePx = tp.fontSize * 1.32
  const wordsPerLine = Math.max(3, Math.round(620 / (tp.fontSize * 0.55 * 5.5)))
  const seconds = words ? Math.round(((words / wordsPerLine) * linePx) / Math.max(1, tp.speed)) : 0
  const showing = tp.state?.visible

  return (
    <div className="tp-panel" data-act="teleprompter">
      <div className="row between">
        <span className="label" style={{ margin: 0 }}>Teleprompter</span>
        <label className="switch" title="Show the script while recording">
          <input type="checkbox" aria-label="Teleprompter on" checked={!!tp.enabled} onChange={e => save({ enabled: e.target.checked })} />
          <span />
        </label>
      </div>
      <p className="panel-sub muted" style={{ margin: 0 }}>
        Only you see it. It sits at the top of your screen, near the camera, and is left out of the recording.
      </p>
      {tp.enabled && (
        <>
          <textarea
            aria-label="Teleprompter script"
            placeholder="Paste or type your script. A blank line starts a new paragraph."
            value={tp.script || ''}
            onChange={e => save({ script: e.target.value }, true)}
          />
          <div className="tp-row">
            <span className="tp-mini">Speed</span>
            <input type="range" aria-label="Teleprompter speed" min={5} max={150} step={1} value={tp.speed}
              onChange={e => save({ speed: Number(e.target.value) }, true)} />
            <span className="val">{tp.speed}</span>
          </div>
          <div className="tp-row">
            <span className="tp-mini">Text size</span>
            <input type="range" aria-label="Teleprompter text size" min={18} max={96} step={2} value={tp.fontSize}
              onChange={e => save({ fontSize: Number(e.target.value) }, true)} />
            <span className="val">{tp.fontSize}</span>
          </div>
          <div className="tp-row">
            <span className="tp-mini muted">{words ? `${words} words · about ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : 'No script yet'}</span>
            <div className="spacer" />
            <button className="btn sm ghost" onClick={() => setStyleOpen(o => !o)}>{styleOpen ? 'Hide style' : 'Font & colour'}</button>
            <button className="btn sm ghost" onClick={() => save({ mirror: !tp.mirror })}>{tp.mirror ? 'Mirrored' : 'Mirror'}</button>
            <button className="btn sm" onClick={async () => {
              const st = showing ? await window.knight.teleprompter.hide() : await window.knight.teleprompter.show({ reset: true })
              setTp(cur => ({ ...cur, state: st }))
            }}>{showing ? 'Hide preview' : 'Preview'}</button>
          </div>
          {styleOpen && <TeleprompterStyle tp={tp} save={save} />}
        </>
      )}
    </div>
  )
}

/**
 * The teleprompter laid over the live preview, before recording: big enough to read
 * from across the room, and editable in place. Whatever is written here is the script
 * the floating teleprompter rolls during the take (only you see either of them).
 */
function PromptOverPreview ({ onClose, onRecord, starting, recordLabel }) {
  const [tp, setTp] = useState(null)
  const [editing, setEditing] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [styleOpen, setStyleOpen] = useState(false)
  const scroller = useRef(null)
  const pos = useRef(0)
  const playingRef = useRef(false)
  const speedRef = useRef(30)
  const saveTimers = useRef({})

  useEffect(() => {
    window.knight.teleprompter.get().then(t => {
      setTp(t)
      if (!String(t.script || '').trim()) setEditing(true)   // nothing to read yet: start writing
    }).catch(() => {})
    return window.knight.teleprompter.onChange(next => setTp(cur => ({ ...cur, ...next })))
  }, [])
  useEffect(() => { speedRef.current = tp?.speed || 30 }, [tp?.speed])
  useEffect(() => { playingRef.current = playing }, [playing])

  // One timer per field, so a style change and typing never cancel each other.
  const save = patch => {
    setTp(cur => ({ ...cur, ...patch }))
    const k = Object.keys(patch).join(',')
    clearTimeout(saveTimers.current[k])
    // Writing a script here switches the teleprompter on for the take.
    const full = 'script' in patch ? { ...patch, enabled: true } : patch
    saveTimers.current[k] = setTimeout(() => { delete saveTimers.current[k]; window.knight.teleprompter.set(full).catch(() => {}) }, 300)
  }

  // Rehearsal roll.
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const tick = now => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const el = scroller.current
      if (el && playingRef.current) {
        const max = el.scrollHeight - el.clientHeight
        pos.current = Math.min(max, pos.current + speedRef.current * dt)
        el.scrollTop = pos.current
        if (pos.current >= max - 0.5) setPlaying(false)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const onKey = e => {
      if (e.target.tagName === 'TEXTAREA') {
        if (e.key === 'Escape') { e.preventDefault(); setEditing(false) }
        return
      }
      if (e.key === 'Escape' && !document.fullscreenElement) onClose()
      else if (e.key === ' ') { e.preventDefault(); setPlaying(p => !p) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!tp) return null
  const size = tp.fontSize || 40
  // Text scales with the preview, so full screen gives full-size words.
  const fontSize = `clamp(18px, ${(size / 10).toFixed(1)}vmin, ${size * 2}px)`

  return (
    // The layer sits over the live preview, so its background is never fully solid.
    <div className="pop" data-act="teleprompter-over-preview" style={surfaceVars(tp, Math.min(0.82, tp.opacity ?? 0.92))}>
      <div className="pop-bar">
        <span className="pop-tag">Teleprompter · only you see it</span>
        <div className="spacer" />
        <button className={`btn sm ${editing ? 'primary' : ''}`} onClick={() => { setEditing(e => !e); setPlaying(false) }}>{editing ? 'Done editing' : 'Edit script'}</button>
        {!editing && <button className="btn sm" onClick={() => setPlaying(p => !p)}>{playing ? 'Pause' : 'Rehearse'}</button>}
        {!editing && <button className="btn sm ghost" onClick={() => { pos.current = 0; if (scroller.current) scroller.current.scrollTop = 0; setPlaying(false) }}>Top</button>}
        <span className="pop-sep" />
        <button className="btn sm ghost" title="Slower" onClick={() => save({ speed: Math.max(5, Math.round((tp.speed || 30) / 1.15)) })}>−</button>
        <span className="pop-val">{tp.speed} speed</span>
        <button className="btn sm ghost" title="Faster" onClick={() => save({ speed: Math.min(150, Math.round((tp.speed || 30) * 1.15) + 1) })}>+</button>
        <span className="pop-sep" />
        <button className="btn sm ghost" title="Smaller text" onClick={() => save({ fontSize: Math.max(18, size - 4) })}>A−</button>
        <button className="btn sm ghost" title="Bigger text" onClick={() => save({ fontSize: Math.min(96, size + 4) })}>A+</button>
        <span className="pop-sep" />
        <button className={`btn sm ${styleOpen ? 'on' : ''}`} onClick={() => setStyleOpen(o => !o)}>Font &amp; colour</button>
        <span className="pop-sep" />
        <button className="btn sm primary" disabled={starting} onClick={() => { Object.values(saveTimers.current).forEach(clearTimeout); window.knight.teleprompter.set({ script: tp.script || '', enabled: !!String(tp.script || '').trim() }).finally(onRecord) }}>
          {starting ? 'Starting…' : recordLabel}
        </button>
        <button className="btn sm ghost" aria-label="Close teleprompter" onClick={onClose}>×</button>
      </div>
      {styleOpen && (
        <div className="pop-style">
          <TeleprompterStyle tp={tp} save={save} compact />
        </div>
      )}
      {editing
        ? (
          <textarea
            className="pop-edit"
            aria-label="Teleprompter script"
            autoFocus
            style={{ ...textStyle(tp), fontSize }}
            placeholder="Type or paste your script here. A blank line starts a new paragraph."
            value={tp.script || ''}
            onChange={e => save({ script: e.target.value })}
          />
          )
        : (
          <>
            <div className="pop-body">
            <div className="pop-guide" />
            <div
              className="pop-scroll"
              ref={scroller}
              onScroll={() => { if (!playingRef.current) pos.current = scroller.current?.scrollTop || 0 }}
              onDoubleClick={() => setEditing(true)}
              title="Double-click to edit"
            >
              <div className="pop-text" style={{ ...textStyle(tp), fontSize, transform: tp.mirror ? 'scaleX(-1)' : undefined }}>
                {String(tp.script || '').trim()
                  ? String(tp.script).trim().split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)
                  : <p className="pop-empty">No script yet. Press Edit script to write one.</p>}
              </div>
            </div>
            </div>
          </>
          )}
    </div>
  )
}
