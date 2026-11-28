import { useEffect, useState } from 'react'
import { sfx } from '../util'

// Globos de diálogo tipo cómic. Cada globo se escribe letra por letra y queda
// en pausa hasta que el usuario toca "Siguiente".
// advanceSignal: cada cambio = un toque de "Siguiente" mientras quedan globos.
export default function Bubbles({ lines, name, slideKey, advanceSignal, onDone, onIndex, waitLabel }) {
  const [pos, setPos] = useState({ i: 0, c: 0 })

  useEffect(() => {
    setPos({ i: 0, c: 0 })
    if (lines.length) sfx.pop()
  }, [slideKey])

  // un toque: si está escribiendo, completa; si no, muestra el siguiente globo
  useEffect(() => {
    if (!advanceSignal) return
    setPos((p) => {
      const cur = lines[Math.min(p.i, lines.length - 1)] || ''
      if (p.c < cur.length) return { i: p.i, c: Infinity }
      if (p.i < lines.length - 1) {
        sfx.pop()
        return { i: p.i + 1, c: 0 }
      }
      return p
    })
  }, [advanceSignal])

  const i = Math.min(pos.i, Math.max(0, lines.length - 1))
  const cur = lines[i] || ''
  const typing = pos.c < cur.length
  const allDone = !lines.length || (!typing && i >= lines.length - 1)

  useEffect(() => {
    onIndex?.(i)
  }, [i, slideKey])

  useEffect(() => {
    onDone?.(allDone)
    if (!typing) return
    const id = setTimeout(() => setPos((p) => (p.i === i ? { i, c: p.c + 2 } : p)), 22)
    return () => clearTimeout(id)
  }, [pos, lines, allDone])

  if (!lines.length) return null
  const shown = i + 1
  const start = shown - 1 // solo el globo actual (cada uno espera a "Siguiente")
  return (
    <div className="bubbles">
      {lines.slice(start, shown).map((l, k) => {
        const idx = start + k
        const last = idx === shown - 1
        const txt = last ? l.slice(0, pos.c) : l
        return (
          <div key={slideKey + '-' + idx} className={'bubble' + (last ? ' last' : ' old')}>
            {k === 0 && <span className="who">{name}</span>}
            <span className="txt">{txt}</span>
            {last && typing && <span className="caret">▍</span>}
            {last && !typing && (
              <span className="more" title={waitLabel}>
                {idx < lines.length - 1 ? `${idx + 1}/${lines.length} ▼` : `${lines.length}/${lines.length}`}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
