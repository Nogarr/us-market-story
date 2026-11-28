import * as THREE from 'three'
import { DAYS } from '../data'
import { makeFmt } from '../util'

function canvasTex(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return { c, g: c.getContext('2d'), tex }
}

const FONT = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif'
const MONO = '"Lucida Console", "Courier New", monospace'

// ---------- Tablero grande con el S&P 500 ----------
export function createSpBoard() {
  const b = canvasTex(1024, 576)
  b.draw = (focusIdx, lang) => drawSp(b.g, focusIdx, lang)
  return b
}

function drawSp(g, focusIdx, lang) {
  const f = makeFmt(lang)
  const W = 1024, H = 576
  const bg = g.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#062218')
  bg.addColorStop(1, '#021009')
  g.fillStyle = bg
  g.fillRect(0, 0, W, H)
  // grilla
  g.strokeStyle = 'rgba(80,255,170,0.08)'
  g.lineWidth = 1
  for (let x = 0; x < W; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke() }
  for (let y = 0; y < H; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke() }

  const d = DAYS[focusIdx]
  const up = d.spChg >= 0
  const col = up ? '#5dff9e' : '#ff5d6c'
  g.fillStyle = '#8fffc4'
  g.font = `bold 44px ${FONT}`
  g.fillText('S&P 500', 40, 70)
  g.font = `28px ${MONO}`
  g.fillStyle = 'rgba(160,255,210,0.75)'
  g.fillText(f.date(d.date, true).toUpperCase() + (d.provisional ? ' · ' + (lang === 'es' ? 'PROVISIONAL' : 'PROVISIONAL') : ''), 40, 112)
  g.font = `bold 104px ${MONO}`
  g.fillStyle = col
  g.shadowColor = col
  g.shadowBlur = 18
  g.fillText(f.num(d.sp, 2), 40, 228)
  g.font = `bold 56px ${MONO}`
  g.fillText((up ? '▲ ' : '▼ ') + f.pct(d.spChg, 1), 640, 228)
  g.shadowBlur = 0

  // gráfico
  const x0 = 40, x1 = W - 40, y0 = 270, y1 = H - 40
  const vals = DAYS.map((x) => x.sp)
  const mn = Math.min(...vals) - 60, mx = Math.max(...vals) + 60
  const px = (i) => x0 + (i / (DAYS.length - 1)) * (x1 - x0)
  const py = (v) => y1 - ((v - mn) / (mx - mn)) * (y1 - y0)
  g.lineWidth = 6
  g.lineJoin = 'round'
  // tramo futuro tenue
  g.strokeStyle = 'rgba(120,255,190,0.18)'
  g.beginPath()
  vals.forEach((v, i) => (i ? g.lineTo(px(i), py(v)) : g.moveTo(px(i), py(v))))
  g.stroke()
  // tramo hasta la fecha
  g.strokeStyle = '#6bffb0'
  g.shadowColor = '#6bffb0'
  g.shadowBlur = 14
  g.beginPath()
  for (let i = 0; i <= focusIdx; i++) (i ? g.lineTo(px(i), py(vals[i])) : g.moveTo(px(i), py(vals[i])))
  g.stroke()
  g.shadowBlur = 0
  g.fillStyle = col
  g.beginPath()
  g.arc(px(focusIdx), py(vals[focusIdx]), 13, 0, Math.PI * 2)
  g.fill()
}

// ---------- Tablero del VIX (medidor de miedo) ----------
export function createVixBoard() {
  const b = canvasTex(1024, 576)
  b.draw = (focusIdx, lang) => drawVix(b.g, focusIdx, lang)
  return b
}

function drawVix(g, focusIdx, lang) {
  const f = makeFmt(lang)
  const W = 1024, H = 576
  g.fillStyle = '#120a0a'
  g.fillRect(0, 0, W, H)
  // último VIX disponible hasta la fecha
  let i = focusIdx
  while (i > 0 && DAYS[i].vix == null) i--
  const v = DAYS[i].vix
  g.fillStyle = '#ffd2a8'
  g.font = `bold 44px ${FONT}`
  g.fillText(lang === 'es' ? 'VIX · ÍNDICE DEL MIEDO' : 'VIX · FEAR GAUGE', 40, 70)
  g.font = `26px ${MONO}`
  g.fillStyle = 'rgba(255,210,170,0.7)'
  g.fillText(f.date(DAYS[i].date, true).toUpperCase(), 40, 110)

  // medidor semicircular
  const cx = W / 2, cy = 500, r = 300
  const segs = [['#3ddc84', 0, 0.33], ['#ffd34d', 0.33, 0.66], ['#ff5252', 0.66, 1]]
  g.lineWidth = 56
  segs.forEach(([c, a, b]) => {
    g.strokeStyle = c
    g.beginPath()
    g.arc(cx, cy, r, Math.PI + a * Math.PI, Math.PI + b * Math.PI)
    g.stroke()
  })
  const norm = Math.min(1, Math.max(0, (v - 10) / 30))
  const ang = Math.PI + norm * Math.PI
  g.strokeStyle = '#ffffff'
  g.lineWidth = 12
  g.lineCap = 'round'
  g.beginPath()
  g.moveTo(cx, cy)
  g.lineTo(cx + Math.cos(ang) * (r - 40), cy + Math.sin(ang) * (r - 40))
  g.stroke()
  g.fillStyle = '#fff'
  g.beginPath()
  g.arc(cx, cy, 22, 0, Math.PI * 2)
  g.fill()
  g.font = `bold 96px ${MONO}`
  g.fillStyle = v > 30 ? '#ff6b6b' : v > 23 ? '#ffd34d' : '#5dff9e'
  g.textAlign = 'center'
  g.fillText(f.num(v, 2), cx, cy - 90)
  g.textAlign = 'left'
}

// ---------- Cinta de cotizaciones ----------
export function createTape() {
  const b = canvasTex(4096, 96)
  b.tex.wrapS = THREE.RepeatWrapping
  b.draw = (focusIdx, lang) => {
    const f = makeFmt(lang)
    const g = b.g
    g.fillStyle = '#050b08'
    g.fillRect(0, 0, 4096, 96)
    const d = DAYS[focusIdx]
    const items = [
      ['S&P 500', d.sp, d.spChg],
      ['DOW', d.dow, d.dowChg],
      ['NASDAQ', d.nas, d.nasChg],
    ]
    g.font = `bold 52px ${MONO}`
    let x = 20
    for (let rep = 0; rep < 4; rep++) {
      items.forEach(([n, v, c]) => {
        g.fillStyle = '#d8ffe9'
        g.fillText(n, x, 66)
        x += g.measureText(n + ' ').width
        const s = f.num(v, 2) + ' ' + (c >= 0 ? '▲' : '▼') + f.pct(c)
        g.fillStyle = c >= 0 ? '#5dff9e' : '#ff5d6c'
        g.fillText(s, x, 66)
        x += g.measureText(s).width + 70
      })
    }
    b.tex.needsUpdate = true
  }
  return b
}

// ---------- Pantalla de monitor CRT ----------
export function createCrt() {
  const b = canvasTex(256, 192)
  const g = b.g
  g.fillStyle = '#04140c'
  g.fillRect(0, 0, 256, 192)
  for (let row = 0; row < 6; row++) {
    g.fillStyle = 'rgba(120,255,170,0.85)'
    g.font = `16px ${MONO}`
    const sym = ['NVDA', 'AAPL', 'MSFT', 'ANT', 'AMZN', 'GOOG'][row]
    g.fillText(sym, 10, 24 + row * 18)
    g.fillText((Math.random() * 400 + 50).toFixed(2), 80, 24 + row * 18)
    g.fillStyle = Math.random() > 0.5 ? '#7dffa8' : '#ff7a7a'
    g.fillText((Math.random() > 0.5 ? '+' : '-') + (Math.random() * 5).toFixed(2), 170, 24 + row * 18)
  }
  g.strokeStyle = '#7dffa8'
  g.lineWidth = 3
  g.beginPath()
  let y = 160
  for (let x = 0; x <= 256; x += 16) {
    y += (Math.random() - 0.5) * 22
    y = Math.max(132, Math.min(186, y))
    x ? g.lineTo(x, y) : g.moveTo(x, y)
  }
  g.stroke()
  // líneas de barrido
  g.fillStyle = 'rgba(0,0,0,0.18)'
  for (let i = 0; i < 192; i += 3) g.fillRect(0, i, 256, 1)
  return b
}
