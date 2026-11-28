import { useState } from 'react'
import { DAYS, KEY, INDEX_NAMES, SOURCES, SP_OHLC, NVDA, NVDA_PRESS, NVDA_AVG30_VOL_NOV12, BASE } from '../data'
import { IDX_STATS, MARKET, buildCsv } from '../stats'
import { PANELS } from '../content'
import Chart from './Chart'
import Candles from './Candles'

const nvdaChg = (date) => {
  const keys = Object.keys(NVDA).sort()
  const i = keys.indexOf(date)
  if (i > 0) return NVDA[date].c / NVDA[keys[i - 1]].c - 1
  return NVDA_PRESS[date] ?? null
}
const bn = (f, v) => f.num(v / 1e9, 2)
const mn = (f, v) => f.num(v / 1e6, 0)

export function AeroWindow({ title, icon = '◆', children, className = '' }) {
  return (
    <section className={'aero ' + className}>
      <header className="aero-bar">
        <span className="aero-ico">{icon}</span>
        <span className="aero-title">{title}</span>
        <span className="aero-btns">
          <i />
          <i />
          <i className="x" />
        </span>
      </header>
      <div className="aero-body">{children}</div>
    </section>
  )
}

const pctClass = (v) => (v >= 0 ? 'up' : 'down')

function KeyNumbers({ t, f }) {
  return (
    <AeroWindow title={t.title} icon="#">
      <table className="tbl key">
        <thead>
          <tr>{t.cols.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {KEY.map((k) => (
            <tr key={k.key}>
              <td className="name">{INDEX_NAMES[k.key]}</td>
              <td>{f.num(k.start, 0)}</td>
              <td>{f.num(k.low, 0)}</td>
              <td>{f.num(k.end, 0)}<sup>*</sup></td>
              <td className={pctClass(k.toLow)}>{f.pct(k.toLow)}</td>
              <td className={pctClass(k.rebound)}>{f.pct(k.rebound)}</td>
              <td className={'total ' + pctClass(k.total)}>{f.pct(k.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="vixrow">
        <div className="vixbig">×{f.num(35.89 / 18.7, 1)}</div>
        <div>
          <b>{t.vix}</b>
          <div>{t.vixText}</div>
        </div>
      </div>
      <p className="note">{t.note}</p>
      <p className="note small">* {f.lang === 'es' ? 'Cierre del 27/11 provisional.' : 'Nov 27 close is provisional.'}</p>
    </AeroWindow>
  )
}

function ChartPanel({ t, f }) {
  return (
    <AeroWindow title={t.title} icon="~">
      <Chart f={f} actLabels={t.acts} />
      <p className="note small">{t.note}</p>
    </AeroWindow>
  )
}

function Daily({ t, f }) {
  return (
    <AeroWindow title={t.title} icon="≡">
      <table className="tbl daily">
        <thead>
          <tr>{t.cols.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {DAYS.map((d) => (
            <tr key={d.date} className={'act' + d.act + (d.date === '2026-11-20' || d.date === '2026-11-23' ? ' strong' : '')}>
              <td>{f.date(d.date, true)}</td>
              <td>{f.num(d.sp, 0)}{d.provisional && <sup>*</sup>}</td>
              <td className={pctClass(d.spChg)}>{f.pct(d.spChg)}</td>
              <td>{d.vix != null ? f.num(d.vix, 1) : '—'}</td>
              <td className="ev">{t.events[d.date]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note small">* {f.lang === 'es' ? 'Provisional. VIX del 25 y 27/11 aún no publicado.' : 'Provisional. VIX for Nov 25 and 27 not yet published.'}</p>
    </AeroWindow>
  )
}

function Act({ slide, t, f, lang }) {
  const [a, b] = slide.range
  return (
    <AeroWindow title={slide.section[lang]} icon="!">
      <div className="stats">
        {slide.stats.map((s, i) => {
          const v = s.value(f)
          const cls = v.startsWith('+') ? 'up' : v.startsWith('−') ? 'down' : ''
          return (
            <div className="stat" key={i}>
              <div className={'v ' + cls}>{v}</div>
              <div className="l">{s.label[lang]}</div>
            </div>
          )
        })}
      </div>
      <Chart f={f} range={slide.range} showTabs height={200} />
      <h4 className="sub">{t.actWindow}</h4>
      <table className="tbl actraw">
        <thead>
          <tr>{t.actRaw.cols.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {DAYS.slice(a, b + 1).map((d) => {
            const o = SP_OHLC[d.date]
            const nv = nvdaChg(d.date)
            return [
              <tr key={d.date} className="num">
                <td className="d">{f.date(d.date, true)}</td>
                <td>
                  <b>{f.num(d.sp, 2)}</b>
                  {d.provisional && <sup>*</sup>} <span className={pctClass(d.spChg)}>{f.pct(d.spChg)}</span>
                </td>
                <td className={pctClass(d.dowChg)}>{f.pct(d.dowChg)}</td>
                <td className={pctClass(d.nasChg)}>{f.pct(d.nasChg)}</td>
                <td>{d.vix != null ? f.num(d.vix, 2) : '—'}</td>
                <td className={nv == null ? '' : pctClass(nv)}>{nv == null ? '—' : f.pct(nv)}{NVDA_PRESS[d.date] != null && <sup>†</sup>}</td>
              </tr>,
              <tr key={d.date + 'e'} className="evrow">
                <td colSpan={6}>
                  {o && <span className="meta">{t.actRaw.range} {f.num(o.h - o.l, 0)} pts · {t.actRaw.vol} {bn(f, o.v)}B ·</span>} {PANELS[lang].daily.events[d.date]}
                </td>
              </tr>,
            ]
          })}
        </tbody>
      </table>
      <p className="note small">
        {lang === 'es' ? 'Variaciones contra el cierre anterior. Rango = máximo − mínimo del S&P en el día.' : 'Changes vs. prior close. Range = S&P daily high − low.'}
        {DAYS.slice(a, b + 1).some((d) => d.provisional) && (lang === 'es' ? ' * Provisional.' : ' * Provisional.')}
        {DAYS.slice(a, b + 1).some((d) => NVDA_PRESS[d.date] != null) && (lang === 'es' ? ' † Dato de prensa.' : ' † Press figure.')}
      </p>
    </AeroWindow>
  )
}

function RawData({ t, f }) {
  const [tab, setTab] = useState(0)
  const download = () => {
    const blob = new Blob([buildCsv()], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'bolsa_eeuu_12-27nov2026.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  const ohlcDates = Object.keys(SP_OHLC).sort()
  const nd = Object.keys(NVDA).sort()
  return (
    <AeroWindow title={t.title} icon="#">
      <div className="rawbar">
        <div className="tabs">
          {t.tabs.map((x, i) => (
            <button key={x} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{x}</button>
          ))}
        </div>
        <button className="glossy small" onClick={download}>⇩ {t.download}</button>
      </div>
      {tab === 0 && (
        <>
          <Candles f={f} />
          <p className="note small">{t.candles}</p>
          <table className="tbl raw">
            <thead><tr>{t.ohlc.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {ohlcDates.slice(1).map((d) => {
                const o = SP_OHLC[d]
                return (
                  <tr key={d} className={o.c >= o.o ? 'gr' : 'rd'}>
                    <td>{f.date(d)}</td><td>{f.num(o.o, 2)}</td><td>{f.num(o.h, 2)}</td><td>{f.num(o.l, 2)}</td><td><b>{f.num(o.c, 2)}</b></td><td>{bn(f, o.v)}B</td>
                  </tr>
                )
              })}
              <tr><td>{f.date('2026-11-27')}</td><td>—</td><td>—</td><td>—</td><td><b>{f.num(7297.49, 2)}</b><sup>*</sup></td><td>—</td></tr>
            </tbody>
          </table>
          <p className="note small">{t.ohlcNote}</p>
        </>
      )}
      {tab === 1 && (
        <table className="tbl raw">
          <thead><tr>{t.idx.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            <tr className="base"><td>{f.date(BASE.date)}</td><td>{f.num(BASE.sp, 2)}</td><td>{f.num(BASE.dow, 2)}</td><td>{f.num(BASE.nas, 2)}</td><td>{f.num(BASE.vix, 2)}</td></tr>
            {DAYS.map((d) => (
              <tr key={d.date}>
                <td>{f.date(d.date)}</td>
                <td>{f.num(d.sp, 2)}{d.provisional && <sup>*</sup>}<small className={pctClass(d.spChg)}>{f.pct(d.spChg, 2)}</small></td>
                <td>{f.num(d.dow, 2)}<small className={pctClass(d.dowChg)}>{f.pct(d.dowChg, 2)}</small></td>
                <td>{f.num(d.nas, 2)}<small className={pctClass(d.nasChg)}>{f.pct(d.nasChg, 2)}</small></td>
                <td>{d.vix != null ? f.num(d.vix, 2) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {tab === 2 && (
        <>
          <table className="tbl raw">
            <thead><tr>{t.nvda.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {nd.map((d, i) => {
                const o = NVDA[d]
                const ch = i ? o.c / NVDA[nd[i - 1]].c - 1 : null
                return (
                  <tr key={d}>
                    <td>{f.date(d)}</td><td>{f.num(o.o, 2)}</td><td>{f.num(o.h, 2)}</td><td>{f.num(o.l, 2)}</td><td><b>{f.num(o.c, 2)}</b></td>
                    <td className={ch == null ? '' : pctClass(ch)}>{ch == null ? '—' : f.pct(ch, 2)}</td><td>{mn(f, o.v)}M</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="note small">{t.nvdaNote}</p>
        </>
      )}
    </AeroWindow>
  )
}

function StatsPanel({ t, f, lang }) {
  const r = t.rows
  const cell = (s, k) => {
    switch (k) {
      case 'updown': return <span><span className="up">{s.up}</span> / <span className="down">{s.down}</span></span>
      case 'best': return <span className="up">{f.pct(s.best.v, 2)} <small>{f.date(s.best.date)}</small></span>
      case 'worst': return <span className="down">{f.pct(s.worst.v, 2)} <small>{f.date(s.worst.date)}</small></span>
      case 'avgAbs': return f.num(s.avgAbs * 100, 2) + '%'
      case 'vol': return f.num(s.vol * 100, 2) + '%'
      case 'annVol': return f.num(s.annVol * 100, 1) + '%'
      case 'mdd': return <span className="down">{f.pct(s.mdd, 2)}</span>
    }
  }
  const M = MARKET
  const tiles = [
    [f.pct(M.maxVol.vsAvg, 0), t.tiles.maxVol, bn(f, M.maxVol.v) + 'B vs ' + bn(f, M.avgVol) + 'B'],
    [f.num(M.maxRange.pts, 0) + ' pts', t.tiles.maxRange, f.num(M.maxRange.pct * 100, 1) + '%'],
    [f.num(M.avgRange * 100, 1) + '%', t.tiles.avgRange, ''],
    [f.pct(M.intradayDrawdown, 1), t.tiles.intraday, f.num(M.intradayLow, 2)],
    [f.num(M.corrSpNas, 2), t.tiles.corrNas, ''],
    [f.num(M.corrSpVix, 2), t.tiles.corrVix, ''],
    ['×' + f.num(M.nasVsSp, 2), t.tiles.nasVsSp, ''],
  ]
  const N = M.nvda
  const ntiles = [
    [f.pct(N.total, 1), t.nvdaTiles.total, 'US$' + f.num(BASE.nvda, 2) + ' → US$' + f.num(NVDA['2026-11-20'].c, 2)],
    [N.down + '/' + N.n, t.nvdaTiles.streak, ''],
    [f.pct(N.worst.v, 1), t.nvdaTiles.worst, ''],
    ['×' + f.num(NVDA['2026-11-12'].v / NVDA_AVG30_VOL_NOV12, 1), t.nvdaTiles.vol12, mn(f, NVDA['2026-11-12'].v) + 'M'],
    [f.num(N.beta, 1), t.nvdaTiles.beta, ''],
  ]
  return (
    <AeroWindow title={t.title} icon="Σ">
      <table className="tbl statt">
        <thead><tr>{t.cols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
        <tbody>
          {Object.keys(r).map((k) => (
            <tr key={k}>
              <td className="name">{r[k]}</td>
              {IDX_STATS.map((s) => <td key={s.key}>{cell(s, k)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <h4 className="sub">{t.market}</h4>
      <div className="mtiles">
        {tiles.map(([v, l, x], i) => (
          <div className="mtile" key={i}><b className={v.startsWith('−') ? 'down' : v.startsWith('+') ? 'up' : ''}>{v}</b><span>{l}</span>{x && <small>{x}</small>}</div>
        ))}
      </div>
      <h4 className="sub">{t.nvda}</h4>
      <div className="mtiles">
        {ntiles.map(([v, l, x], i) => (
          <div className="mtile nv" key={i}><b className={v.startsWith('−') ? 'down' : ''}>{v}</b><span>{l}</span>{x && <small>{x}</small>}</div>
        ))}
      </div>
      <p className="note small">{t.note}</p>
    </AeroWindow>
  )
}

function Context({ t }) {
  return (
    <AeroWindow title={t.title} icon="?">
      {[t.fed, t.ai].map((c, i) => (
        <div className="ctx" key={i}>
          <div className="ctxbig">
            <b>{c.big}</b>
            <span>{c.bigLabel}</span>
          </div>
          <div>
            <h4>{c.h}</h4>
            <p>{c.p}</p>
          </div>
        </div>
      ))}
    </AeroWindow>
  )
}

function Facts({ t }) {
  return (
    <AeroWindow title={t.title} icon="★">
      <div className="facts">
        {t.items.map((it, i) => (
          <div className="fact" key={i} style={{ animationDelay: i * 0.18 + 's' }}>
            <div className="n">{i + 1}</div>
            <b className="big">{it.big}</b>
            <h4>{it.h}</h4>
            <p>{it.p}</p>
          </div>
        ))}
      </div>
    </AeroWindow>
  )
}

function Method({ t }) {
  return (
    <AeroWindow title={t.title} icon="⚙">
      <ol className="steps">
        {t.steps.map((s, i) => (
          <li key={i} style={{ animationDelay: i * 0.12 + 's' }}>
            <span className="k">{i + 1}</span>
            <div>
              <b>{s.h}</b>
              <p>{s.p}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="roles">
        <div className="role me"><b>{t.me}</b><span>{t.meItems}</span></div>
        <div className="role ai"><b>{t.ai}</b><span>{t.aiItems}</span></div>
      </div>
    </AeroWindow>
  )
}

function Sources({ t, lang }) {
  return (
    <AeroWindow title={t.title} icon="✓">
      <table className="tbl src">
        <thead>
          <tr>{t.cols.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {SOURCES.map((s, i) => (
            <tr key={i}>
              <td>{s.data[lang]}</td>
              <td>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {typeof s.source === 'string' ? s.source : s.source[lang]} ↗
                </a>
              </td>
              <td>
                <span className={'badge ' + s.level}>{t.levels[s.level]}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note small">{t.note}</p>
    </AeroWindow>
  )
}

function Conclusion({ t }) {
  return (
    <AeroWindow title={t.title} icon="✎" className="concl">
      <p className="verdict">{t.verdict}</p>
      {t.blocks.map((b, i) => (
        <div className="cblock" key={i} style={{ animationDelay: i * 0.1 + 's' }}>
          <h4>{b.h}</h4>
          <p>{b.p}</p>
          <div className="chips">
            {b.chips.map((c) => (
              <span key={c} className={'chip' + (/^(S&P|Nvidia|Nasdaq|Rebote|Rebound|Caída|Max)/.test(c) && /[−+]\d/.test(c) ? (c.includes('−') ? ' down' : ' up') : '')}>{c}</span>
            ))}
          </div>
        </div>
      ))}
      <div className="watch">
        <h4>{t.watchH}</h4>
        <ul>{t.watch.map((w, i) => <li key={i}>{w}</li>)}</ul>
      </div>
      <div className="limits">
        <h4>{t.limitsH}</h4>
        <p>{t.limits}</p>
      </div>
    </AeroWindow>
  )
}

function End({ t, onRestart, restartLabel }) {
  return (
    <AeroWindow title={t.title} icon="♥" className="end">
      <h2 className="endh">{t.title}</h2>
      <p>{t.p}</p>
      <p className="note small">{t.disclaimer}</p>
      <button className="glossy green" onClick={onRestart}>↺ {restartLabel}</button>
    </AeroWindow>
  )
}

export default function Panel({ slide, lang, f, onRestart, restartLabel }) {
  const P = PANELS[lang]
  switch (slide.panel) {
    case 'keynumbers': return <KeyNumbers t={P.keynumbers} f={f} />
    case 'chart': return <ChartPanel t={P.chart} f={f} />
    case 'daily': return <Daily t={P.daily} f={f} />
    case 'act': return <Act slide={slide} t={P} f={f} lang={lang} />
    case 'raw': return <RawData t={P.raw} f={f} />
    case 'stats': return <StatsPanel t={P.statsP} f={f} lang={lang} />
    case 'context': return <Context t={P.context} />
    case 'facts': return <Facts t={P.facts} />
    case 'method': return <Method t={P.method} />
    case 'sources': return <Sources t={P.sources} lang={lang} />
    case 'conclusion': return <Conclusion t={P.conclusion} />
    case 'end': return <End t={P.end} onRestart={onRestart} restartLabel={restartLabel} />
    default: return null
  }
}
