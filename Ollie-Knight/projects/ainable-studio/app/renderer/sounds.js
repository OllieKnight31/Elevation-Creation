// Countdown sounds, made on the fly with Web Audio (no files to ship).
// A soft tick for 3, 2, 1 and a brighter two-note chime for "go", so the start is
// unmistakable. They play from the app's own windows, which the capture engine leaves
// out of the recording (system audio included); the chime ends before capture begins.
let ctx = null
function audio () {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

function tone (freq, start, length, gain = 0.18, type = 'sine') {
  const a = audio()
  const t = a.currentTime + start
  const osc = a.createOscillator()
  const g = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(g).connect(a.destination)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

/** One countdown beat: 3, 2, 1. */
export function playTick () {
  try { tone(784, 0, 0.12, 0.16) } catch {}
}

/** Recording starts now. Resolves once the chime has finished, so it is not recorded. */
export function playGo () {
  try {
    tone(988, 0, 0.11, 0.2, 'triangle')
    tone(1480, 0.09, 0.2, 0.2, 'triangle')
  } catch {}
  return new Promise(r => setTimeout(r, 320))
}
