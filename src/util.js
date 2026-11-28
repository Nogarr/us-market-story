// Formato de números por idioma + sonidos sintetizados (sin archivos externos)

export function makeFmt(lang) {
  const loc = lang === 'es' ? 'es-AR' : 'en-US'
  const num = (v, d = 2) =>
    new Intl.NumberFormat(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v)
  const pct = (v, d = 1) => {
    const s = new Intl.NumberFormat(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).format(Math.abs(v * 100))
    return (v > 0 ? '+' : v < 0 ? '−' : '') + s + '%'
  }
  const date = (iso, long = false) => {
    const [y, m, d] = iso.split('-').map(Number)
    const dt = new Date(Date.UTC(y, m - 1, d, 12))
    if (long)
      return new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(dt)
    return lang === 'es' ? `${d}/${m}` : `${m}/${d}`
  }
  return { num, pct, date, lang }
}

let ctx = null
let muted = false
export const setMuted = (m) => (muted = m)

function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext
    if (!C) return null
    ctx = new C()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, start, dur, type = 'sine', vol = 0.08, slideTo) {
  const a = ac()
  if (!a || muted) return
  const t0 = a.currentTime + start
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t0)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(a.destination)
  o.start(t0)
  o.stop(t0 + dur + 0.02)
}

export const sfx = {
  pop: () => tone(520, 0, 0.09, 'sine', 0.06, 880),
  click: () => tone(1200, 0, 0.04, 'square', 0.025),
  chime: () => {
    tone(660, 0, 0.18, 'triangle', 0.06)
    tone(990, 0.09, 0.28, 'triangle', 0.05)
  },
  alarm: () => {
    tone(440, 0, 0.18, 'sawtooth', 0.03, 330)
    tone(440, 0.22, 0.18, 'sawtooth', 0.03, 330)
  },
  cheer: () => {
    tone(523, 0, 0.12, 'triangle', 0.05)
    tone(659, 0.1, 0.12, 'triangle', 0.05)
    tone(784, 0.2, 0.25, 'triangle', 0.05)
  },
  start: () => {
    tone(392, 0, 0.15, 'sine', 0.06)
    tone(523, 0.12, 0.15, 'sine', 0.06)
    tone(784, 0.24, 0.35, 'sine', 0.06)
  },
}
