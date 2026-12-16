import React, { useEffect, useState, useRef } from 'react'
import { playTick, playGo } from '../sounds.js'

const Icon = ({ d, fill }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d={d} fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ICONS = {
  pause: 'M9 5v14M15 5v14',
  play: 'M7 4.5v15l12.5-7.5z',
  stop: 'M6.5 6.5h11v11h-11z',
  restart: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
  yes: 'M5 12.5l4.5 4.5L19 7.5',
  no: 'M6 6l12 12M18 6L6 18'
}

const fmt = s => {
  const t = Math.max(0, Math.floor(s))
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

/** The floating bar shown over every app while a take is running. */
export default function Overlay () {
  const [elapsed, setElapsed] = useState(0)
  const [paused, setPaused] = useState(false)
  const [busy, setBusy] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [confirmRestart, setConfirmRestart] = useState(false)
  const startRef = useRef(Date.now())
  const pausedTotal = useRef(0)
  const pauseStart = useRef(0)

  // Quick-record from the Dock or a hotkey counts down in this bar, since there is no
  // app window on screen to count down in.
  useEffect(() => window.knight.record.on('record:countdown', ({ n }) => {
    // Quick record and restart count down here: a tick per number.
    if (n > 0) playTick()
    setCountdown(n)
    if (n === 0) { startRef.current = Date.now(); pausedTotal.current = 0; setElapsed(0); setPaused(false); setBusy(false) }
    setConfirmRestart(false)
  }), [])

  // The bar is hidden between takes rather than torn down, so its state has to be
  // cleared on the way out — otherwise the next recording opens on "Finishing…".
  const reset = () => {
    setBusy(false)
    setPaused(false)
    setElapsed(0)
    startRef.current = Date.now()
    pausedTotal.current = 0
  }
  useEffect(() => window.knight.record.on('record:complete', reset), [])
  useEffect(() => window.knight.record.on('record:failed', reset), [])
  // The "go" chime, just before the capture starts.
  useEffect(() => window.knight.record.on('record:go', () => { playGo() }), [])

  // The window is mostly see-through: clicks pass through it to the app below,
  // except while the pointer is on the bar itself.
  const [hover, setHover] = useState(false)
  const enter = () => { setHover(true); window.knight.overlay.mouse(true) }
  const leave = () => { setHover(false); window.knight.overlay.mouse(false) }

  // Pause and resume can also come from the Dock menu or the local API.
  useEffect(() => window.knight.record.on('record:paused', ({ paused: p }) => {
    setPaused(cur => {
      if (p && !cur) pauseStart.current = Date.now()
      if (!p && cur) pausedTotal.current += Date.now() - pauseStart.current
      return p
    })
  }), [])

  useEffect(() => {
    const id = setInterval(() => {
      if (!paused) setElapsed((Date.now() - startRef.current - pausedTotal.current) / 1000)
    }, 200)
    return () => clearInterval(id)
  }, [paused])

  const togglePause = async () => {
    // The record:paused event that follows updates the timer and the button.
    if (paused) await window.knight.record.resume()
    else await window.knight.record.pause()
  }

  // Ask first: one stray click must not throw a good take away.
  useEffect(() => {
    if (!confirmRestart) return
    const t = setTimeout(() => setConfirmRestart(false), 5000)
    return () => clearTimeout(t)
  }, [confirmRestart])
  const restart = async () => {
    setConfirmRestart(false)
    setBusy(true)
    try { await window.knight.record.restart() } finally { setBusy(false) }
  }

  const stop = async () => {
    setBusy(true)
    await window.knight.record.stop()
  }

  if (countdown > 0) {
    return (
      <div className="ov-stage">
        <div className="ov-pill open drag" onMouseEnter={enter} onMouseLeave={leave}>
          <div className="rec-dot" />
          <div className="overlay-time mono">Recording in {countdown}</div>
          <button className="ov-icon no-drag" title="Cancel" onClick={() => window.knight.record.stop()}><Icon d={ICONS.no} /></button>
        </div>
      </div>
    )
  }

  const open = hover || confirmRestart || busy

  return (
    <div className="ov-stage">
      <div className={`ov-pill drag ${open ? 'open' : ''}`} onMouseEnter={enter} onMouseLeave={leave}>
        <div className={`rec-dot ${paused ? 'paused' : ''}`} />
        <div className="mono overlay-time">{busy ? 'Saving' : fmt(elapsed)}</div>
        <div className="ov-icons no-drag">
          {confirmRestart
            ? (
              <>
                <span className="overlay-ask">Restart?</span>
                <button className="ov-icon" title="Yes: delete this take and start again" onClick={restart}><Icon d={ICONS.yes} /></button>
                <button className="ov-icon" title="No, keep recording" onClick={() => setConfirmRestart(false)}><Icon d={ICONS.no} /></button>
              </>
              )
            : (
              <>
                <button className="ov-icon" title={paused ? 'Resume' : 'Pause'} onClick={togglePause} disabled={busy}>
                  <Icon d={paused ? ICONS.play : ICONS.pause} fill={paused} />
                </button>
                <button className="ov-icon" title="Restart: delete this take and start again" onClick={() => setConfirmRestart(true)} disabled={busy}>
                  <Icon d={ICONS.restart} />
                </button>
                <button className="ov-icon stop" title="Stop and save" onClick={stop} disabled={busy}>
                  <Icon d={ICONS.stop} fill />
                </button>
              </>
              )}
        </div>
      </div>
    </div>
  )
}
