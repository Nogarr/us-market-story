import { useEffect, useState } from 'react'

export default function Loader({ t, ready, onDone }) {
  const [p, setP] = useState(0)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const t0 = performance.now()
    let raf
    const tick = () => {
      const k = Math.min(1, (performance.now() - t0) / 4200)
      const eased = 1 - Math.pow(1 - k, 2)
      setP((prev) => Math.max(prev, ready ? eased * 100 : Math.min(92, eased * 100)))
      if (k < 1 || !ready) raf = requestAnimationFrame(tick)
      else setTimeout(() => { setGone(true); onDone() }, 450)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ready])
  const step = t.loadSteps[Math.min(t.loadSteps.length - 1, Math.floor((p / 100) * t.loadSteps.length))]
  return (
    <div className={'loader' + (gone ? ' gone' : '')}>
      <div className="loader-glow" />
      <div className="loader-card">
        <div className="orb-spin">
          <div className="orb" />
          <svg viewBox="0 0 100 100" className="ring">
            <circle cx="50" cy="50" r="44" />
          </svg>
          <svg viewBox="0 0 40 40" className="orb-ico">
            <polyline points="6,30 15,20 22,25 34,10" />
            <polyline points="27,10 34,10 34,17" />
          </svg>
        </div>
        <h1>{t.loading}</h1>
        <div className="bar">
          <div className="fill" style={{ width: p + '%' }} />
          <div className="shine" />
        </div>
        <div className="loader-row">
          <span>{step}</span>
          <b>{Math.round(p)}%</b>
        </div>
      </div>
    </div>
  )
}
