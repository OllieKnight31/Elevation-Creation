// How the teleprompter text looks. Shared by the floating teleprompter window, the
// teleprompter laid over the preview and the style controls. The ids are mirrored in
// TP_FONTS in app/main/index.js, which refuses anything else.

export const FONTS = [
  ['system', 'System (SF Pro)', '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif'],
  ['rounded', 'Rounded', 'ui-rounded, "SF Pro Rounded", -apple-system, system-ui, sans-serif'],
  ['serif', 'New York (serif)', 'ui-serif, "New York", "Iowan Old Style", Georgia, serif'],
  ['georgia', 'Georgia', 'Georgia, "Times New Roman", serif'],
  ['helvetica', 'Helvetica Neue', '"Helvetica Neue", Helvetica, Arial, sans-serif'],
  ['arial', 'Arial', 'Arial, "Helvetica Neue", sans-serif'],
  ['verdana', 'Verdana (wide, easy to read)', 'Verdana, Geneva, sans-serif'],
  ['mono', 'Monospace', 'ui-monospace, "SF Mono", Menlo, monospace'],
  ['dyslexic', 'Comic Sans (dyslexia friendly)', '"Comic Sans MS", "Chalkboard SE", ui-rounded, sans-serif']
]

export const WEIGHTS = [[400, 'Regular'], [500, 'Medium'], [600, 'Semibold'], [700, 'Bold'], [800, 'Heavy']]

// Ready-made text / background pairs. Any colour can also be picked by hand.
export const THEMES = [
  ['White on black', '#FFFFFF', '#08080A'],
  ['Black on white', '#0A0A0A', '#FFFFFF'],
  ['Yellow on black', '#FFE14D', '#08080A'],
  ['Green on black', '#5CFF8A', '#08080A'],
  ['Cyan on navy', '#7FE7FF', '#0B1A33'],
  ['White on blue', '#FFFFFF', '#1C3F94']
]

export const fontStack = id => (FONTS.find(f => f[0] === id) || FONTS[0])[2]

const rgb = hex => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '')
  const n = parseInt(m ? m[1] : '08080A', 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Background colour with the chosen see-through amount. */
export const bgRgba = (hex, alpha) => `rgba(${rgb(hex).join(',')},${alpha ?? 0.92})`

/** CSS variables for a teleprompter surface: text, background and the chrome around it. */
export function surfaceVars (cfg, alpha) {
  return {
    '--tp-fg': cfg.textColor || '#FFFFFF',
    '--tp-bg': bgRgba(cfg.bgColor || '#08080A', alpha ?? cfg.opacity ?? 0.92)
  }
}

/** Style for the words themselves. */
export function textStyle (cfg) {
  return {
    fontFamily: fontStack(cfg.fontFamily),
    fontWeight: cfg.fontWeight || 600,
    color: cfg.textColor || '#FFFFFF',
    lineHeight: cfg.lineHeight || 1.32,
    textAlign: cfg.align || 'center'
  }
}
