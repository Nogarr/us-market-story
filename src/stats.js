// Métricas calculadas en código a partir de los datos crudos (nada estimado a mano).
import { DAYS, BASE, SP_OHLC, NVDA, VIX_PREV } from './data'

const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length
const std = (a) => {
  const m = mean(a)
  return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1))
}
const corr = (a, b) => {
  const ma = mean(a), mb = mean(b)
  let n = 0, da = 0, db = 0
  a.forEach((x, i) => {
    n += (x - ma) * (b[i] - mb)
    da += (x - ma) ** 2
    db += (b[i] - mb) ** 2
  })
  return n / Math.sqrt(da * db)
}

function indexStats(key) {
  const chg = DAYS.map((d) => d[key + 'Chg'])
  let best = 0, worst = 0
  chg.forEach((c, i) => {
    if (c > chg[best]) best = i
    if (c < chg[worst]) worst = i
  })
  // caída máxima (cierre a cierre) dentro del período
  let peak = DAYS[0][key], mdd = 0
  DAYS.forEach((d) => {
    peak = Math.max(peak, d[key])
    mdd = Math.min(mdd, d[key] / peak - 1)
  })
  return {
    key,
    up: chg.filter((c) => c > 0).length,
    down: chg.filter((c) => c < 0).length,
    best: { date: DAYS[best].date, v: chg[best] },
    worst: { date: DAYS[worst].date, v: chg[worst] },
    avgAbs: mean(chg.map(Math.abs)),
    vol: std(chg), // desvío estándar de las variaciones diarias
    annVol: std(chg) * Math.sqrt(252),
    mdd,
  }
}

export const IDX_STATS = ['sp', 'dow', 'nas'].map(indexStats)

// Rango intradía del S&P (máximo − mínimo) como % del cierre anterior
const ohlcDates = Object.keys(SP_OHLC).sort()
export const SP_RANGES = ohlcDates.slice(1).map((d, i) => {
  const x = SP_OHLC[d], prev = SP_OHLC[ohlcDates[i]].c
  return { date: d, pts: x.h - x.l, pct: (x.h - x.l) / prev }
})
const vols = ohlcDates.slice(1).map((d) => ({ date: d, v: SP_OHLC[d].v }))
const avgVol = mean(vols.map((x) => x.v))
const maxVol = vols.reduce((a, b) => (b.v > a.v ? b : a))
const minVol = vols.reduce((a, b) => (b.v < a.v ? b : a))
const maxRange = SP_RANGES.reduce((a, b) => (b.pct > a.pct ? b : a))

// Correlaciones de variaciones diarias
const spChg = DAYS.map((d) => d.spChg)
const nasChg = DAYS.map((d) => d.nasChg)
const vixDays = DAYS.filter((d) => d.vix != null)
const vixChg = vixDays.map((d, i) => d.vix / (i ? vixDays[i - 1].vix : VIX_PREV) - 1)
const spForVix = vixDays.map((d) => d.spChg)

// Nvidia
const nd = Object.keys(NVDA).sort()
const nvdaChg = nd.slice(1).map((d, i) => ({ date: d, v: NVDA[d].c / NVDA[nd[i]].c - 1 }))
const spAligned = nvdaChg.map((x) => DAYS.find((d) => d.date === x.date).spChg)

export const MARKET = {
  avgVol,
  maxVol: { ...maxVol, vsAvg: maxVol.v / avgVol - 1 },
  minVol,
  maxRange,
  avgRange: mean(SP_RANGES.map((r) => r.pct)),
  corrSpNas: corr(spChg, nasChg),
  corrSpVix: corr(spForVix, vixChg),
  nasVsSp: std(nasChg) / std(spChg),
  intradayLow: SP_OHLC['2026-11-20'].l,
  intradayDrawdown: SP_OHLC['2026-11-20'].l / DAYS[0].sp - 1,
  nvda: {
    total: NVDA['2026-11-20'].c / BASE.nvda - 1,
    worst: nvdaChg.reduce((a, b) => (b.v < a.v ? b : a)),
    down: nvdaChg.filter((x) => x.v < 0).length,
    n: nvdaChg.length,
    corrSp: corr(nvdaChg.map((x) => x.v), spAligned),
    beta: (() => {
      const a = nvdaChg.map((x) => x.v), b = spAligned
      const mb = mean(b), ma = mean(a)
      const cov = a.reduce((s, x, i) => s + (x - ma) * (b[i] - mb), 0)
      const vb = b.reduce((s, x) => s + (x - mb) ** 2, 0)
      return cov / vb
    })(),
    maxVolDay: nd.reduce((a, d) => (NVDA[d].v > NVDA[a].v ? d : a)),
  },
}

// CSV con todos los datos crudos
export function buildCsv() {
  const head = ['fecha', 'sp500_apertura', 'sp500_maximo', 'sp500_minimo', 'sp500_cierre', 'sp500_volumen', 'dow_cierre', 'nasdaq_cierre', 'vix', 'nvda_cierre', 'nvda_volumen', 'nota']
  const rows = DAYS.map((d) => {
    const o = SP_OHLC[d.date] || {}
    const n = NVDA[d.date] || {}
    return [d.date, o.o ?? '', o.h ?? '', o.l ?? '', d.sp, o.v ?? '', d.dow, d.nas, d.vix ?? '', n.c ?? '', n.v ?? '', d.provisional ? 'cierre provisional (prensa)' : '']
  })
  return [head, ...rows].map((r) => r.join(',')).join('\n')
}
