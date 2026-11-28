import { useState } from 'react'
import { DAYS, INDEX_NAMES } from '../data'

const ACTS = [
  [0, 1, 'rgba(255,196,77,0.16)'],
  [2, 6, 'rgba(255,82,82,0.13)'],
  [7, 10, 'rgba(61,220,132,0.15)'],
]

export default function Chart({ f, range, actLabels, showTabs = true, height = 230, initial = 'sp' }) {
  const [metric, setMetric] = useState(initial)
  const W = 520, H = height, padL = 54, padR = 14, padT = 16, padB = 34
  const pts = DAYS.map((d, i) => ({ i, v: d[metric], d })).filter((p) => p.v != null)
  const vals = pts.map((p) => p.v)
  const span = Math.max(...vals) - Math.min(...vals)
  const mn = Math.min(...vals) - span * 0.12
  const mx = Math.max(...vals) + span * 0.12
  const x = (i) => padL + (i / (DAYS.length - 1)) * (W - padL - padR)
  const y = (v) => padT + (1 - (v - mn) / (mx - mn)) * (H - padT - padB)
  const solid = pts.filter((p) => !p.d.provisional)
  const prov = pts.filter((p, k) => p.d.provisional || (pts[k + 1] && pts[k + 1].d.provisional))
  const path = (arr) => arr.map((p, k) => `${k ? 'L' : 'M'}${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ')
  const ticks = 4
  const isVix = metric === 'vix'
  const lineCol = isVix ? '#e2553f' : '#1f6fd1'

  return (
    <div className="chart">
      {showTabs && (
        <div className="tabs">
          {['sp', 'dow', 'nas', 'vix'].map((m) => (
            <button key={m} className={m === metric ? 'on' : ''} onClick={() => setMetric(m)}>
              {INDEX_NAMES[m]}
            </button>
          ))}
        </div>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={INDEX_NAMES[metric]}>
        {actLabels &&
          ACTS.map(([a, b, c], k) => (
            <g key={k}>
              <rect x={x(a) - 12} y={padT - 6} width={x(b) - x(a) + 24} height={H - padT - padB + 6} fill={c} rx="6" />
              <text x={(x(a) + x(b)) / 2} y={padT + 8} className="actlbl" textAnchor="middle">
                {actLabels[k]}
              </text>
            </g>
          ))}
        {range && (
          <rect x={x(range[0]) - 14} y={padT - 6} width={x(range[1]) - x(range[0]) + 28} height={H - padT - padB + 6} className="hl" rx="7" />
        )}
        {Array.from({ length: ticks + 1 }, (_, k) => {
          const v = mn + ((mx - mn) * k) / ticks
          return (
            <g key={k}>
              <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} className="grid" />
              <text x={padL - 8} y={y(v) + 4} textAnchor="end" className="ax">
                {f.num(v, isVix ? 0 : 0)}
              </text>
            </g>
          )
        })}
        {DAYS.map((d, i) => (
          <text key={i} x={x(i)} y={H - 12} textAnchor="middle" className="ax">
            {f.date(d.date)}
          </text>
        ))}
        <path d={path(solid)} fill="none" stroke={lineCol} strokeWidth="3.2" strokeLinejoin="round" />
        {prov.length > 1 && <path d={path(prov)} fill="none" stroke={lineCol} strokeWidth="3" strokeDasharray="5 5" />}
        {pts.map((p) => {
          const inR = !range || (p.i >= range[0] && p.i <= range[1])
          return (
            <circle key={p.i} cx={x(p.i)} cy={y(p.v)} r={inR ? 5.5 : 3.5} fill={p.d.provisional ? '#fff' : lineCol} stroke={lineCol} strokeWidth="2" opacity={inR ? 1 : 0.45}>
              <title>{`${f.date(p.d.date)}: ${f.num(p.v, 2)}${p.d.provisional ? ' (prov.)' : ''}`}</title>
            </circle>
          )
        })}
      </svg>
    </div>
  )
}
