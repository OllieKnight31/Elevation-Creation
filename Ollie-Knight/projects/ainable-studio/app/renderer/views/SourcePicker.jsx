import React, { useEffect, useMemo, useState } from 'react'

/**
 * Full-screen chooser for what to record: every display and every open window as a
 * live thumbnail, plus "Camera only". Thumbnails refresh every two seconds while it is
 * open, so what you see is what is on that screen or in that window now.
 */
export default function SourcePicker ({ current, hasCamera, cameraName, onPick, onClose }) {
  const [sources, setSources] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let alive = true
    const load = () => window.knight.system.sources({ width: 720, height: 450 })
      .then(list => { if (alive) setSources(list) })
      .catch(() => { if (alive) setSources(s => s || []) })
    load()
    const id = setInterval(load, 2000)
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { alive = false; clearInterval(id); window.removeEventListener('keydown', onKey) }
  }, [onClose])

  const q = query.trim().toLowerCase()
  const screens = useMemo(() => (sources || []).filter(s => s.displayId != null && !s.windowId), [sources])
  const windows = useMemo(() => (sources || [])
    .filter(s => s.windowId && (!q || s.name.toLowerCase().includes(q))), [sources, q])

  const isOn = s => (current.kind === 'display' && s.displayId === current.displayId && !s.windowId) ||
    (current.kind === 'window' && s.windowId === current.windowId)

  const Tile = ({ s, kind }) => (
    <button
      className={`sp-tile ${isOn(s) ? 'on' : ''}`}
      title={s.name}
      onClick={() => onPick(kind === 'display' ? { kind, displayId: s.displayId } : { kind, windowId: s.windowId })}
    >
      <div className="sp-thumb">
        {s.thumbnail ? <img src={s.thumbnail} alt="" draggable={false} /> : <span className="muted">No preview</span>}
      </div>
      <div className="sp-name">
        {s.icon && <img className="sp-icon" src={s.icon} alt="" />}
        <span>{s.name || 'Untitled window'}</span>
      </div>
    </button>
  )

  return (
    <div className="sp" role="dialog" aria-label="Choose what to record">
      <header className="sp-head">
        <h2>Choose what to record</h2>
        <input
          className="input sp-search"
          placeholder="Find a window"
          value={query}
          autoFocus
          onChange={e => setQuery(e.target.value)}
        />
        <button className="btn" onClick={onClose}>Close</button>
      </header>

      <div className="sp-body">
        {sources === null && <p className="muted">Loading previews…</p>}
        {sources !== null && sources.length === 0 && (
          <p className="muted">No previews yet. Allow Screen recording on the recorder screen, then open this again.</p>
        )}

        <h3 className="sp-sec">Camera</h3>
        <div className="sp-grid">
          <button
            className={`sp-tile ${current.kind === 'camera' ? 'on' : ''}`}
            disabled={!hasCamera}
            onClick={() => onPick({ kind: 'camera' })}
          >
            <div className="sp-thumb sp-cam">
              <span>{hasCamera ? 'Camera fills the frame' : 'Choose a camera first'}</span>
            </div>
            <div className="sp-name"><span>Camera only{cameraName ? `: ${cameraName}` : ''}</span></div>
          </button>
        </div>

        {!q && screens.length > 0 && (
          <>
            <h3 className="sp-sec">Screens</h3>
            <div className="sp-grid">{screens.map(s => <Tile key={s.id} s={s} kind="display" />)}</div>
          </>
        )}

        {sources !== null && (
          <>
            <h3 className="sp-sec">Windows {windows.length ? `(${windows.length})` : ''}</h3>
            {windows.length
              ? <div className="sp-grid">{windows.map(s => <Tile key={s.id} s={s} kind="window" />)}</div>
              : <p className="muted">{q ? 'No window matches that.' : 'No windows open.'}</p>}
          </>
        )}
      </div>
    </div>
  )
}
