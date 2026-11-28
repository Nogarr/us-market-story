import { DAYS, KEY, INDEX_NAMES, SOURCES } from '../data'
import { PANELS } from '../content'
import Chart from './Chart'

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
      <ul className="evlist">
        {DAYS.slice(a, b + 1).map((d) => (
          <li key={d.date}>
            <span className="d">{f.date(d.date, true)}</span>
            <span className={'c ' + pctClass(d.spChg)}>{f.pct(d.spChg)}</span>
            <span className="e">{PANELS[lang].daily.events[d.date]}{d.provisional ? ` (${lang === 'es' ? 'provisional' : 'provisional'})` : ''}</span>
          </li>
        ))}
      </ul>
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
    case 'context': return <Context t={P.context} />
    case 'facts': return <Facts t={P.facts} />
    case 'method': return <Method t={P.method} />
    case 'sources': return <Sources t={P.sources} lang={lang} />
    case 'end': return <End t={P.end} onRestart={onRestart} restartLabel={restartLabel} />
    default: return null
  }
}
