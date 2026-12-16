import React from 'react'
import { FONTS, WEIGHTS, THEMES, fontStack } from '../teleprompterStyle.js'

/**
 * Font and colour controls for the teleprompter. Used on the recorder panel and in the
 * teleprompter laid over the preview; both save through teleprompter:set, so the floating
 * teleprompter window picks the change up straight away.
 */
export default function TeleprompterStyle ({ tp, save, compact = false }) {
  const text = tp.textColor || '#FFFFFF'
  const bg = tp.bgColor || '#08080A'
  return (
    <div className={`tps ${compact ? 'compact' : ''}`} data-act="teleprompter-style">
      <div className="tps-row">
        <span className="tps-label">Colours</span>
        <div className="tps-themes">
          {THEMES.map(([name, fg, b]) => (
            <button
              key={name}
              className={`tps-theme ${fg === text && b === bg ? 'on' : ''}`}
              title={name}
              aria-label={name}
              style={{ color: fg, background: b }}
              onClick={() => save({ textColor: fg, bgColor: b })}
            >Aa</button>
          ))}
        </div>
      </div>
      <div className="tps-row">
        <span className="tps-label">Text colour</span>
        <input type="color" aria-label="Teleprompter text colour" value={text} onChange={e => save({ textColor: e.target.value }, true)} />
        <span className="tps-label tps-gap">Background</span>
        <input type="color" aria-label="Teleprompter background colour" value={bg} onChange={e => save({ bgColor: e.target.value }, true)} />
      </div>
      <div className="tps-row">
        <span className="tps-label">Font</span>
        <select className="select tps-select" aria-label="Teleprompter font" value={tp.fontFamily || 'system'}
          style={{ fontFamily: fontStack(tp.fontFamily) }}
          onChange={e => save({ fontFamily: e.target.value })}>
          {FONTS.map(([id, label, stack]) => <option key={id} value={id} style={{ fontFamily: stack }}>{label}</option>)}
        </select>
      </div>
      <div className="tps-row">
        <span className="tps-label">Weight</span>
        <select className="select tps-select" aria-label="Teleprompter font weight" value={tp.fontWeight || 600}
          onChange={e => save({ fontWeight: Number(e.target.value) })}>
          {WEIGHTS.map(([w, label]) => <option key={w} value={w}>{label}</option>)}
        </select>
      </div>
      <div className="tps-row">
        <span className="tps-label">Line spacing</span>
        <input type="range" aria-label="Teleprompter line spacing" min={1} max={2.2} step={0.02} value={tp.lineHeight || 1.32}
          onChange={e => save({ lineHeight: Number(e.target.value) }, true)} />
        <span className="val tps-num">{(tp.lineHeight || 1.32).toFixed(2)}</span>
      </div>
      <div className="tps-row">
        <span className="tps-label">Background see-through</span>
        <input type="range" aria-label="Teleprompter background opacity" min={0.3} max={1} step={0.01} value={tp.opacity ?? 0.92}
          onChange={e => save({ opacity: Number(e.target.value) }, true)} />
        <span className="val tps-num">{Math.round((1 - (tp.opacity ?? 0.92)) * 100)}%</span>
      </div>
      <div className="tps-row">
        <span className="tps-label">Align</span>
        <div className="seg tps-seg">
          <button className={(tp.align || 'center') === 'left' ? 'on' : ''} onClick={() => save({ align: 'left' })}>Left</button>
          <button className={(tp.align || 'center') === 'center' ? 'on' : ''} onClick={() => save({ align: 'center' })}>Centre</button>
        </div>
      </div>
      <div className="tps-preview" style={{ color: text, background: bg, fontFamily: fontStack(tp.fontFamily), fontWeight: tp.fontWeight || 600, textAlign: tp.align || 'center' }}>
        The quick brown fox reads the script.
      </div>
    </div>
  )
}
