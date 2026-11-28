// Datos verificados: FRED (SP500, DJIA, NASDAQCOM, VIXCLS) y Yahoo Finance (^GSPC history).
// El cierre del 27/11/2026 proviene de prensa (Reuters/Yahoo vía notas) y queda marcado como provisional.

export const BASE = { date: '2026-11-11', sp: 7619.38, dow: 52486.49, nas: 25466.19 }

export const DAYS = [
  { date: '2026-11-12', sp: 7592.40, dow: 52297.09, nas: 25366.09, vix: 18.70, act: 1 },
  { date: '2026-11-13', sp: 7561.67, dow: 52347.55, nas: 25136.27, vix: 19.30, act: 1 },
  { date: '2026-11-16', sp: 7416.59, dow: 51608.17, nas: 24509.76, vix: 22.91, act: 2 },
  { date: '2026-11-17', sp: 7340.53, dow: 50759.42, nas: 24328.38, vix: 25.46, act: 2 },
  { date: '2026-11-18', sp: 7323.63, dow: 50198.17, nas: 24429.88, vix: 24.56, act: 2 },
  { date: '2026-11-19', sp: 7175.83, dow: 49097.06, nas: 23879.20, vix: 28.44, act: 2 },
  { date: '2026-11-20', sp: 6910.39, dow: 48147.33, nas: 22617.73, vix: 35.89, act: 2 },
  { date: '2026-11-23', sp: 7237.17, dow: 49595.31, nas: 24089.56, vix: 26.62, act: 3 },
  { date: '2026-11-24', sp: 7201.09, dow: 50018.70, nas: 23733.54, vix: 26.36, act: 3 },
  { date: '2026-11-25', sp: 7182.78, dow: 50182.95, nas: 23585.80, vix: null, act: 3 },
  { date: '2026-11-27', sp: 7297.49, dow: 50774.94, nas: 24129.50, vix: null, act: 3, provisional: true },
]

// Variación diaria calculada contra el cierre anterior
DAYS.forEach((d, i) => {
  const prev = i === 0 ? BASE : DAYS[i - 1]
  d.spChg = d.sp / prev.sp - 1
  d.dowChg = d.dow / prev.dow - 1
  d.nasChg = d.nas / prev.nas - 1
})

export const idxOf = (date) => DAYS.findIndex((d) => d.date === date)

const first = DAYS[0]
const low = DAYS[idxOf('2026-11-20')]
const last = DAYS[DAYS.length - 1]

export const KEY = ['sp', 'dow', 'nas'].map((k) => ({
  key: k,
  start: first[k],
  low: low[k],
  end: last[k],
  toLow: low[k] / first[k] - 1,
  rebound: last[k] / low[k] - 1,
  total: last[k] / first[k] - 1,
}))

export const VIX = { start: 18.7, peak: 35.89, last: 26.36, mult: 35.89 / 18.7 }

export const INDEX_NAMES = { sp: 'S&P 500', dow: 'Dow Jones', nas: 'Nasdaq', vix: 'VIX' }

export const SOURCES = [
  {
    data: { es: 'Cierres diarios 12–25/11 (S&P 500, Dow, Nasdaq)', en: 'Daily closes Nov 12–25 (S&P 500, Dow, Nasdaq)' },
    source: 'FRED (St. Louis Fed) + Yahoo Finance',
    url: 'https://fred.stlouisfed.org/series/SP500',
    level: 'high',
  },
  {
    data: { es: 'VIX 12–24/11', en: 'VIX Nov 12–24' },
    source: 'FRED (VIXCLS)',
    url: 'https://fred.stlouisfed.org/series/VIXCLS',
    level: 'high',
  },
  {
    data: { es: 'Reincorporación de Jensen Huang', en: 'Jensen Huang reinstated' },
    source: 'NVIDIA 8-K (SEC EDGAR)',
    url: 'https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm',
    level: 'high',
  },
  {
    data: { es: 'IPO de Anthropic (precio, apertura, cierre)', en: 'Anthropic IPO (price, open, close)' },
    source: 'CBS News, ITV, Fox Business, NPR',
    url: 'https://www.itv.com/news/2026-11-19/anthropic-begins-trading-in-the-biggest-ipo-on-record',
    level: 'high',
  },
  {
    data: { es: 'Causas de cada jornada', en: 'What drove each session' },
    source: 'AP, CNBC, Zacks, Barchart',
    url: 'https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html',
    level: 'medium',
  },
  {
    data: { es: 'Expectativas de la Fed (suba en diciembre)', en: 'Fed expectations (December hike)' },
    source: 'Trading Economics, PIMCO, Oxford Economics',
    url: 'https://tradingeconomics.com/united-states/implied-rates/news/602003',
    level: 'medium',
  },
  {
    data: { es: 'Cierre del 27/11', en: 'Nov 27 close' },
    source: { es: 'Prensa (aún no publicado en FRED/Yahoo)', en: 'Press reports (not yet in FRED/Yahoo)' },
    url: 'https://finance.yahoo.com/quote/%5EGSPC/history/',
    level: 'pending',
  },
]
