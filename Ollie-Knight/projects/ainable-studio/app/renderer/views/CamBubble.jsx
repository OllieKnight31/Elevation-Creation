import React, { useEffect, useRef, useState } from 'react'

/**
 * The camera bubble shown while recording, so you can see yourself. It is one of the
 * app's own windows, so it is never in the screen recording (the camera is recorded
 * separately). Drag it anywhere; hover for size and hide.
 *
 * It does not open the camera: the capture engine holds the camera for the take, and a
 * second app on the same camera stalls it. The engine sends small frames instead.
 */
export default function CamBubble () {
  const imgRef = useRef(null)
  const [state, setState] = useState(null)   // { cameraId, size }
  const [live, setLive] = useState(false)

  useEffect(() => {
    document.body.style.background = 'transparent'
    document.documentElement.style.background = 'transparent'
    window.knight.camBubble.get().then(setState).catch(() => {})
    const offState = window.knight.camBubble.onChange(next => {
      setState(cur => ({ ...cur, ...next }))
      if (!next.cameraId) setLive(false)
    })
    // Painted straight onto the <img>, no React render per frame.
    const offFrame = window.knight.camBubble.onFrame(jpeg => {
      if (imgRef.current) imgRef.current.src = `data:image/jpeg;base64,${jpeg}`
      setLive(true)
    })
    return () => { offState(); offFrame() }
  }, [])

  if (!state) return null
  const sizes = [160, 220, 300]
  const next = sizes[(sizes.indexOf(state.size) + 1) % sizes.length] || 220

  return (
    <div className="cb drag">
      <div className="cb-circle">
        <img ref={imgRef} className="cb-video" alt="" draggable={false} style={{ visibility: live ? 'visible' : 'hidden' }} />
        {!live && <span className="cb-err">Camera starting…</span>}
      </div>
      <div className="cb-tools no-drag">
        <button className="cb-btn" title="Change size" onClick={() => window.knight.camBubble.set({ size: next })}>
          <svg viewBox="0 0 24 24" width="14" height="14"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <button className="cb-btn" title="Hide the camera bubble (the camera keeps recording)" onClick={() => window.knight.camBubble.hide()}>
          <svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
  )
}
