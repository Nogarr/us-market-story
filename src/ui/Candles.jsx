import { DAYS, SP_OHLC } from '../data'

// Velas del S&P 500 + barras de volumen (datos crudos de Yahoo Finance)
export default function Candles({ f, height = 250 }) {
  const W = 520, H = height, padL = 54, padR = 12, padT = 10
  const volH = 50, gap = 18, padB = 26
  const priceH = H - padT - volH - gap - padB
  const days = DAYS.map((d, i) => ({ i, d, o: SP_OHLC[d.date] }))
  const highs = days.map((x) => (x.o ? x.o.h : x.d.sp))
  const lows = days.map((x) => (x.o ? x.o.l : x.d.sp))
  const mx = Math.max(...highs) + 20, mn = Math.min(...lows) - 20
  const maxV = Math.max(...days.filter((x) => x.o).map((x) => x.o.v))
  const step = (W - padL - padR) / DAYS.length
  const cx = (i) => padL + step * (i + 0.5)
  const y = (v) => padT + (1 - (v - mn) / (mx - mn)) * priceH
  const vy0 = padT + priceH + gap + volH
  const ticks = [0, 1, 2, 3].map((k) => mn + ((mx - mn) * k) / 3)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="candles" role="img" aria-label="S&P 500 OHLC">
      {ticks.map((v, k) => (
        <g key={k}>
          <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} className="grid" />
          <text x={padL - 8} y={y(v) + 4} textAnchor="end" className="ax">{f.num(v, 0)}</text>
        </g>
      ))}
      <text x={padL - 8} y={vy0 - volH + 8} textAnchor="end" className="ax">Vol</text>
      {days.map(({ i, d, o }) => {
        if (!o) {
          return (
            <g key={i}>
              <circle cx={cx(i)} cy={y(d.sp)} r="4.5" fill="#fff" stroke="#1f6fd1" strokeWidth="2" strokeDasharray="2 2">
                <title>{`${f.date(d.date)} · ${f.num(d.sp, 2)} (prov.)`}</title>
              </circle>
              <text x={cx(i)} y={H - 8} textAnchor="middle" className="ax">{f.date(d.date)}</text>
            </g>
          )
        }
        const up = o.c >= o.o
        const col = up ? '#12955a' : '#d23b3b'
        const bw = step * 0.56
        const vh = (o.v / maxV) * volH
        return (
          <g key={i}>
            <line x1={cx(i)} x2={cx(i)} y1={y(o.h)} y2={y(o.l)} stroke={col} strokeWidth="1.6" />
            <rect x={cx(i) - bw / 2} y={y(Math.max(o.o, o.c))} width={bw} height={Math.max(1.5, Math.abs(y(o.o) - y(o.c)))} fill={up ? '#e6f7ee' : col} stroke={col} strokeWidth="1.4" rx="1.5">
              <title>{`${f.date(d.date)} · O ${f.num(o.o, 2)} · H ${f.num(o.h, 2)} · L ${f.num(o.l, 2)} · C ${f.num(o.c, 2)} · Vol ${f.num(o.v / 1e9, 2)}B`}</title>
            </rect>
            <rect x={cx(i) - bw / 2} y={vy0 - vh} width={bw} height={vh} fill={col} opacity="0.45" rx="1.5" />
            <text x={cx(i)} y={H - 8} textAnchor="middle" className="ax">{f.date(d.date)}</text>
          </g>
        )
      })}
    </svg>
  )
}
