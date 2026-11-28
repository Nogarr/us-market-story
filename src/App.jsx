import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Office from './scene/Office'
import Loader from './ui/Loader'
import Bubbles from './ui/Bubbles'
import Panel, { AeroWindow } from './ui/Panels'
import { SLIDES, UI, PANELS } from './content'
import { idxOf } from './data'
import { makeFmt, sfx, setMuted } from './util'

const isNarrow = () => window.innerWidth < 860

export default function App() {
  const [lang, setLang] = useState(() => (navigator.language || 'es').startsWith('es') ? 'es' : 'en')
  const [step, setStep] = useState(0)
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [muted, setMutedState] = useState(false)
  const [skip, setSkip] = useState(0)
  const [narrow, setNarrow] = useState(isNarrow())
  const [toasts, setToasts] = useState([])
  const [bubbleIdx, setBubbleIdx] = useState(0)
  const doneRef = useRef(true)
  const anchorRef = useRef()

  const t = UI[lang]
  const f = useMemo(() => makeFmt(lang), [lang])
  const slide = SLIDES[step]
  const lines = slide.bubbles[lang]

  useEffect(() => {
    const r = () => setNarrow(isNarrow())
    window.addEventListener('resize', r)
    return () => window.removeEventListener('resize', r)
  }, [])

  useEffect(() => { setMuted(muted) }, [muted])
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // efectos al entrar a cada escena
  useEffect(() => {
    if (!loaded) return
    if (slide.mood === 'panic') sfx.alarm()
    if (slide.mood === 'cheer' && step !== SLIDES.length - 1) sfx.cheer()
    const timers = (slide.toasts || []).map((ts, i) =>
      setTimeout(() => {
        const id = Math.random()
        setToasts((arr) => [...arr.slice(-2), { ...ts, id }])
        sfx.chime()
        setTimeout(() => setToasts((arr) => arr.filter((x) => x.id !== id)), 6500)
      }, 900 + i * 1400)
    )
    return () => timers.forEach(clearTimeout)
  }, [step, loaded])

  const go = useCallback(
    (dir) => {
      sfx.click()
      if (dir > 0 && !doneRef.current) {
        setSkip((s) => s + 1)
        return
      }
      doneRef.current = false
      setToasts([])
      setStep((s) => Math.max(0, Math.min(SLIDES.length - 1, s + dir)))
    },
    []
  )

  useEffect(() => {
    const k = (e) => {
      if (!loaded) return
      if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); go(1) }
      if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(-1) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [go, loaded])

  const viewShift = narrow ? 0 : slide.panel === 'title' ? -0.2 : 0.2
  const P = PANELS[lang]

  return (
    <div className={'app mood-' + slide.mood + (narrow ? ' narrow' : '')}>
      <Canvas
        className="scene"
        dpr={[1, 1.75]}
        camera={{ fov: 50, near: 0.1, far: 80, position: [0, 4.1, 10.5] }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        onCreated={() => setTimeout(() => setReady(true), 300)}
      >
        <Suspense fallback={null}>
          <Office
            mood={loaded ? slide.mood : 'calm'}
            cam={slide.camera}
            viewShift={viewShift}
            focusIdx={idxOf(slide.date)}
            lang={lang}
            anchorRef={anchorRef}
          />
        </Suspense>
      </Canvas>

      <div className="vignette" />

      {/* barra superior */}
      <header className="topbar">
        <div className="brand">
          <span className="brand-orb" />
          <b>{t.appName}</b>
          <span className="status"><i />{t.online}</span>
        </div>
        <div className="tools">
          <div className="seg">
            {['es', 'en'].map((l) => (
              <button key={l} className={l === lang ? 'on' : ''} onClick={() => { sfx.click(); setLang(l) }}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="glossy icon" title={muted ? t.unmute : t.mute} onClick={() => setMutedState((m) => !m)}>
            {muted ? '🔇' : '🔊'}
          </button>
        </div>
      </header>

      {loaded && slide.section && (
        <div className="section-tag" key={slide.id}>
          <span>{slide.section[lang]}</span>
        </div>
      )}

      {/* globo de diálogo anclado al jefe */}
      {loaded && (
        <div className="anchor" ref={anchorRef}>
          <Bubbles
            lines={lines}
            name={t.boss}
            slideKey={slide.id}
            advanceSignal={skip}
            waitLabel={t.next}
            onDone={(d) => (doneRef.current = d)}
            onIndex={setBubbleIdx}
          />
        </div>
      )}

      {/* título */}
      {loaded && slide.panel === 'title' && (
        <div className="title-wrap">
          <AeroWindow title="wallstreet_15dias.exe" icon="▶" className="title-win">
            <div className="kicker">{P.title.kicker}</div>
            <h1 className="big-title">{P.title.title}</h1>
            <p className="subtitle">{P.title.sub}</p>
            <p className="byline">{P.title.by}</p>
            <button className="glossy green start" onClick={() => { sfx.start(); setStep(1) }}>
              ▶ {P.title.start}
            </button>
          </AeroWindow>
        </div>
      )}

      {loaded && slide.panel !== 'title' && (
        <div className={'panel-wrap' + (slide.attention === bubbleIdx ? ' attention' : '')} key={slide.id + lang}>
          {slide.attention === bubbleIdx && <div className="read-this">{t.readThis}</div>}
          <Panel slide={slide} lang={lang} f={f} onRestart={() => setStep(0)} restartLabel={t.restart} />
        </div>
      )}

      {/* notificaciones */}
      <div className="toasts">
        {toasts.map((ts) => (
          <div className="toast" key={ts.id}>
            <div className="toast-orb">{ts.icon}</div>
            <div>
              <b>{ts.who}</b>
              <span>{ts.text[lang]}</span>
            </div>
          </div>
        ))}
      </div>

      {/* navegación */}
      {loaded && step > 0 && (
        <nav className="nav">
          <button className="glossy" onClick={() => go(-1)} aria-label={t.prev}>◀</button>
          <div className="dots">
            {SLIDES.slice(1).map((s, i) => (
              <button
                key={s.id}
                className={'dot' + (i + 1 === step ? ' on' : '') + (i + 1 < step ? ' past' : '')}
                title={s.section[lang]}
                onClick={() => { sfx.click(); setToasts([]); setStep(i + 1) }}
              />
            ))}
          </div>
          <button className="glossy green" onClick={() => go(1)} aria-label={t.next} disabled={step === SLIDES.length - 1}>
            {t.next} ▶
          </button>
          <span className="hint">{t.hint}</span>
        </nav>
      )}

      {!loaded && <Loader t={t} ready={ready} onDone={() => setLoaded(true)} />}
    </div>
  )
}
