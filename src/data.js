// Datos verificados: FRED (SP500, DJIA, NASDAQCOM, VIXCLS) y Yahoo Finance (^GSPC history).
// El cierre del 27/11/2026 proviene de prensa (Reuters/Yahoo vía notas) y queda marcado como provisional.

export const BASE = { date: '2026-11-11', sp: 7619.38, dow: 52486.49, nas: 25466.19, vix: 17.49, nvda: 173.73 }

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
    data: { es: 'S&P 500: apertura, máximo, mínimo y volumen', en: 'S&P 500: open, high, low and volume' },
    source: 'Yahoo Finance (^GSPC)',
    url: 'https://finance.yahoo.com/quote/%5EGSPC/history/',
    level: 'high',
  },
  {
    data: { es: 'Nvidia diario 11–20/11', en: 'Nvidia daily Nov 11–20' },
    source: 'Yahoo Finance + Nasdaq.com (vía Gotrade)',
    url: 'https://finance.yahoo.com/quote/NVDA/history/',
    level: 'high',
  },
  {
    data: { es: 'Nvidia 23/11 (+31,5%)', en: 'Nvidia Nov 23 (+31.5%)' },
    source: { es: 'Prensa (serie aún no publicada)', en: 'Press (series not yet published)' },
    url: 'https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html',
    level: 'medium',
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
    data: { es: 'Declaración de Huang ante el Congreso (1/12)', en: 'Huang before Congress (Dec 1)' },
    source: 'Axios, Reuters, Bloomberg Government',
    url: 'https://axios.com/2026/11/17/nvidia-jensen-huang-congress-testify-dates',
    level: 'high',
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

// ---------- Datos crudos adicionales ----------
// S&P 500: apertura, máximo, mínimo, cierre y volumen (Yahoo Finance, ^GSPC historical data)
export const SP_OHLC = {
  '2026-11-11': { o: 7586.65, h: 7647.20, l: 7571.88, c: 7619.38, v: 4493200000 },
  '2026-11-12': { o: 7550.84, h: 7652.76, l: 7550.84, c: 7592.40, v: 4693040000 },
  '2026-11-13': { o: 7616.85, h: 7621.78, l: 7499.40, c: 7561.67, v: 4372990000 },
  '2026-11-16': { o: 7513.98, h: 7515.60, l: 7400.15, c: 7416.59, v: 5152460000 },
  '2026-11-17': { o: 7411.02, h: 7415.37, l: 7288.34, c: 7340.53, v: 5165100000 },
  '2026-11-18': { o: 7355.69, h: 7367.68, l: 7285.76, c: 7323.63, v: 5388180000 },
  '2026-11-19': { o: 7389.26, h: 7415.64, l: 7173.63, c: 7175.83, v: 5692800000 },
  '2026-11-20': { o: 7150.39, h: 7198.67, l: 6882.66, c: 6910.39, v: 6679680000 },
  '2026-11-23': { o: 7227.41, h: 7295.60, l: 7152.66, c: 7237.17, v: 5608530000 },
  '2026-11-24': { o: 7172.33, h: 7223.95, l: 7138.93, c: 7201.09, v: 5244060000 },
  '2026-11-25': { o: 7060.33, h: 7199.31, l: 6970.11, c: 7182.78, v: 5520150000 },
}

// Nvidia (NVDA): Yahoo Finance, cruzado con Gotrade/Nasdaq.com y prensa.
// Del 23/11 en adelante Yahoo todavía no publica la serie: solo la variación reportada por prensa.
export const NVDA = {
  '2026-11-11': { o: 172.80, h: 177.54, l: 170.77, c: 173.73, v: 339214800 },
  '2026-11-12': { o: 151.01, h: 167.14, l: 148.80, c: 166.19, v: 747707600 },
  '2026-11-13': { o: 169.91, h: 170.00, l: 158.39, c: 162.85, v: 365796600 },
  '2026-11-16': { o: 159.02, h: 163.20, l: 155.01, c: 156.14, v: 333822100 },
  '2026-11-17': { o: 156.90, h: 158.19, l: 150.33, c: 155.46, v: 406985100 },
  '2026-11-18': { o: 159.19, h: 159.70, l: 150.40, c: 150.96, v: 349791400 },
  '2026-11-19': { o: 152.92, h: 158.13, l: 145.71, c: 145.98, v: 322940100 },
  '2026-11-20': { o: 143.52, h: 143.73, l: 124.50, c: 125.53, v: 626373200 },
}
export const NVDA_PRESS = { '2026-11-23': 0.315 } // +31,5% según prensa; cierre aún no publicado en Yahoo
export const NVDA_AVG30_VOL_NOV12 = 144400000 // volumen promedio 30 días al 12/11 (Nasdaq.com vía Gotrade)
export const VIX_PREV = 17.49 // VIX 11/11 (FRED)
