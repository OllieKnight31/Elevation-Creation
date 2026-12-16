import React, { useEffect, useRef, useState, useCallback } from 'react'
import { surfaceVars, textStyle } from '../teleprompterStyle.js'

/**
 * The teleprompter window. Only the person recording sees it: it is one of the app's
 * own windows, which the capture engine leaves out of every recording.
 *
 * The script rolls up past a reading line a third of the way down. It starts rolling
 * when the take starts, stops when the take is paused, and can be nudged by hand at
 * any time (scroll, or the controls that appear on hover).
 */
export default function Teleprompter () {
  const [cfg, setCfg] = useState(null)
  const [playing, setPlaying] = useState(false)
  const scroller = useRef(null)
  const playingRef = useRef(false)
  const cfgRef = useRef(null)
  const posRef = useRef(0)       // fractional scroll position; scrollTop is rounded
  const lastSet = useRef(0)      // the scrollTop we last wrote, to tell a hand scroll from ours

  useEffect(() => {
    document.body.style.background = 'transparent'
    document.documentElement.style.background = 'transparent'
    // If a "play" was sent before this page was listening, main remembers it.
    window.knight.teleprompter.get().then(c => {
      setCfg(c)
      if (c?.state?.playing) { playingRef.current = true; setPlaying(true) }
    }).catch(() => {})
    return window.knight.teleprompter.onChange(next => setCfg(cur => ({ ...cur, ...next })))
  }, [])
  useEffect(() => { cfgRef.current = cfg }, [cfg])

  const setPlay = useCallback(on => { playingRef.current = on; setPlaying(on) }, [])

  const save = useCallback(patch => {
    setCfg(cur => ({ ...cur, ...patch }))
    window.knight.teleprompter.set(patch).catch(() => {})
  }, [])

  const jump = useCallback(px => {
    const el = scroller.current
    if (!el || !Number.isFinite(px)) return
    posRef.current = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, px))
    el.scrollTop = posRef.current
    lastSet.current = el.scrollTop
  }, [])

  // Play at the end of the script starts again from the top.
  const play = useCallback(() => {
    const el = scroller.current
    if (el && posRef.current >= el.scrollHeight - el.clientHeight - 0.5) jump(0)
    setPlay(true)
  }, [jump])

  // Commands from the app: the take starting, pausing, stopping, or the API.
  useEffect(() => window.knight.teleprompter.onControl(({ action, value }) => {
    const c = cfgRef.current || {}
    const el = scroller.current
    switch (action) {
      case 'reset': setPlay(false); jump(0); break
      case 'play': setPlay(true); break
      case 'pause': setPlay(false); break
      case 'toggle': if (playingRef.current) setPlay(false); else play(); break
      case 'faster': save({ speed: Math.min(300, Math.round((c.speed || 30) * 1.15) + 1) }); break
      case 'slower': save({ speed: Math.max(2, Math.round((c.speed || 30) / 1.15)) }); break
      case 'speed': save({ speed: Number(value) }); break
      case 'bigger': save({ fontSize: Math.min(140, (c.fontSize || 40) + 4) }); break
      case 'smaller': save({ fontSize: Math.max(14, (c.fontSize || 40) - 4) }); break
      case 'scrollBy': jump(posRef.current + Number(value || 0)); break
      case 'scrollTo':
        if (el) jump(Number(value) <= 1 ? Number(value) * (el.scrollHeight - el.clientHeight) : Number(value))
        break
      default: break
    }
  }), [jump, save, setPlay, play])

  // The roll itself.
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const tick = now => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const el = scroller.current
      if (el && playingRef.current) {
        // The reader scrolled by hand while it rolls: carry on from where they put it.
        if (Math.abs(el.scrollTop - lastSet.current) > 1) posRef.current = el.scrollTop
        const max = el.scrollHeight - el.clientHeight
        posRef.current = Math.min(max, posRef.current + (cfgRef.current?.speed || 30) * dt)
        el.scrollTop = posRef.current
        lastSet.current = el.scrollTop
        if (posRef.current >= max - 0.5) setPlay(false)   // end of the script
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [setPlay])

  // Tell the app where we are, for the API and anything else watching.
  // Only when something changed, so a hidden teleprompter is silent.
  useEffect(() => {
    let last = ''
    const id = setInterval(() => {
      const el = scroller.current
      if (!el) return
      const max = Math.max(1, el.scrollHeight - el.clientHeight)
      const state = { playing: playingRef.current, position: +(el.scrollTop / max).toFixed(3) }
      const key = JSON.stringify(state)
      if (key === last) return
      last = key
      window.knight.teleprompter.report(state).catch(() => {})
    }, 700)
    return () => clearInterval(id)
  }, [])

  // Keys work once the window has been clicked.
  useEffect(() => {
    const onKey = e => {
      if (e.key === ' ') { e.preventDefault(); if (playingRef.current) setPlay(false); else play() }
      else if (e.key === 'ArrowUp') { e.preventDefault(); save({ speed: Math.min(300, Math.round((cfgRef.current?.speed || 30) * 1.15) + 1) }) }
      else if (e.key === 'ArrowDown') { e.preventDefault(); save({ speed: Math.max(2, Math.round((cfgRef.current?.speed || 30) / 1.15)) }) }
      else if (e.key === 'Home') jump(0)
      else if (e.key === 'Escape') window.knight.teleprompter.hide()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [jump, save, setPlay, play])

  if (!cfg) return null
  const script = String(cfg.script || '').trim()

  return (
    <div className="tp" style={surfaceVars(cfg)}>
      <div className="tp-bar drag">
        <span className="tp-tag">Teleprompter · only you can see this</span>
        <div className="spacer" />
        <div className="tp-controls no-drag">
          <button className="tp-btn" title="Play or pause (space)" onClick={() => (playing ? setPlay(false) : play())}>{playing ? 'Pause' : 'Play'}</button>
          <button className="tp-btn" title="Back to the top" onClick={() => jump(0)}>Top</button>
          <span className="tp-sep" />
          <button className="tp-btn" title="Slower (↓)" onClick={() => save({ speed: Math.max(2, Math.round((cfg.speed || 30) / 1.15)) })}>−</button>
          <span className="tp-val" title="Scroll speed">{cfg.speed} px/s</span>
          <button className="tp-btn" title="Faster (↑)" onClick={() => save({ speed: Math.min(300, Math.round((cfg.speed || 30) * 1.15) + 1) })}>+</button>
          <span className="tp-sep" />
          <button className="tp-btn" title="Smaller text" onClick={() => save({ fontSize: Math.max(14, cfg.fontSize - 4) })}>A−</button>
          <button className="tp-btn" title="Bigger text" onClick={() => save({ fontSize: Math.min(140, cfg.fontSize + 4) })}>A+</button>
          <button className={`tp-btn ${cfg.mirror ? 'on' : ''}`} title="Mirror for a teleprompter glass" onClick={() => save({ mirror: !cfg.mirror })}>Mirror</button>
          <span className="tp-sep" />
          <button className="tp-btn" title="Hide (Esc)" onClick={() => window.knight.teleprompter.hide()}>×</button>
        </div>
      </div>
      <div className="tp-body">
      <div className="tp-guide" />
      <div
        ref={scroller}
        className="tp-scroll"
        onScroll={() => {
          if (playingRef.current) return
          posRef.current = scroller.current?.scrollTop || 0
          lastSet.current = posRef.current
        }}
      >
        <div className="tp-text" style={{ ...textStyle(cfg), fontSize: cfg.fontSize, transform: cfg.mirror ? 'scaleX(-1)' : undefined }}>
          {script
            ? script.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)
            : <p className="tp-empty">No script yet. Add one on the recorder screen, under Teleprompter.</p>}
        </div>
      </div>
      </div>
    </div>
  )
}
