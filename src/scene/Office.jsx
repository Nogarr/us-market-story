import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import Character from './Character'
import { createSpBoard, createVixBoard, createTape, createCrt } from './textures'

// Paleta tomada de la foto de referencia (paredes verde azulado, grises, luz fría)
export const PAL = {
  wall: '#3f8d90',
  wallDark: '#2f6f72',
  glass: '#d5eef0',
  floor: '#56656f',
  ceiling: '#c7cfd0',
  desk: '#9aa2a4',
  deskDark: '#6f777a',
  crt: '#d9d3c1',
  bg: '#7fb0b3',
}

const BOSS_POS = [0, 0.45, -8.6]
export const BOSS_HEAD = new THREE.Vector3(0, 0.45 + 2.15 * 1.12, -8.6)

// ---------- Cámara ----------
const CAMS = {
  title: { p: [0, 4.15, 10.2], t: [0, 1.5, -5] },
  boss: { p: [1.4, 2.5, -3.6], t: [0.15, 2.1, -8.6] },
  crowd: { p: [3.2, 3.6, -10.2], t: [-0.6, 1.0, 1.5] },
  wide: { p: [-9.5, 6.8, 7.5], t: [0.5, 0.6, -3] },
  board: { p: [-3.4, 3.1, 0.6], t: [-3.6, 2.0, -10] },
  boss2: { p: [-1.7, 2.3, -4.3], t: [-0.2, 2.05, -8.6] },
}

function CameraRig({ cam, viewShift }) {
  const { camera, size } = useThree()
  const target = useRef(new THREE.Vector3(...CAMS.title.t))
  const shift = useRef(viewShift)
  useFrame((_, dt) => {
    const c = CAMS[cam] || CAMS.title
    const k = 1 - Math.exp(-dt * 2.2)
    camera.position.lerp(new THREE.Vector3(...c.p), k)
    target.current.lerp(new THREE.Vector3(...c.t), k)
    camera.lookAt(target.current)
    // desplaza el centro óptico para dejar lugar al panel lateral
    shift.current = THREE.MathUtils.lerp(shift.current, viewShift, k)
    const w = size.width, h = size.height
    camera.setViewOffset(w, h, shift.current * w, 0, w, h)
    camera.updateProjectionMatrix()
  })
  return null
}

// Proyecta la cabeza del jefe a pantalla para ubicar el globo de diálogo
function BossTracker({ anchorRef }) {
  const { camera, size } = useThree()
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const el = anchorRef.current
    if (!el) return
    v.copy(BOSS_HEAD).project(camera)
    let x = (v.x * 0.5 + 0.5) * size.width
    let y = (-v.y * 0.5 + 0.5) * size.height
    const behind = v.z > 1
    if (behind) { x = size.width * 0.25; y = size.height * 0.6 }
    // mantener el globo dentro de la mitad izquierda y sin salirse de la pantalla
    const maxX = Math.max(110, size.width * 0.56 - 360)
    x = Math.min(Math.max(x, 110), maxX)
    y = Math.min(Math.max(y, 340), size.height - 120)
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
  })
  return null
}

// ---------- Ambiente ----------
function GlassBlocks() {
  const ref = useRef()
  const cols = 19, rows = 9, s = 0.38
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    let i = 0
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        m.setPosition(-((cols - 1) * s) / 2 + c * s, 0.75 + r * s, -10.85)
        ref.current.setMatrixAt(i++, m)
      }
    ref.current.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <group>
      <mesh position={[0, 0.75 + ((rows - 1) * s) / 2, -10.9]}>
        <planeGeometry args={[cols * s + 0.3, rows * s + 0.3]} />
        <meshStandardMaterial color="#7fa9ab" />
      </mesh>
      <instancedMesh ref={ref} args={[null, null, cols * rows]}>
        <boxGeometry args={[0.35, 0.35, 0.08]} />
        <meshPhysicalMaterial color={PAL.glass} emissive="#bfe9ec" emissiveIntensity={0.35} roughness={0.15} clearcoat={1} />
      </instancedMesh>
    </group>
  )
}

function Room() {
  const lights = []
  for (const x of [-8, -4, 0, 4, 8]) for (const z of [-8, -4, 0, 4, 8]) lights.push([x, z])
  return (
    <group>
      {/* piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1]}>
        <planeGeometry args={[28, 24]} />
        <meshStandardMaterial color={PAL.floor} roughness={0.95} />
      </mesh>
      {/* techo */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.2, -1]}>
        <planeGeometry args={[28, 24]} />
        <meshStandardMaterial color={PAL.ceiling} emissive="#6d7c7e" emissiveIntensity={0.5} />
      </mesh>
      {lights.map(([x, z], i) => (
        <mesh key={i} position={[x, 5.17, z]}>
          <boxGeometry args={[2.4, 0.04, 0.55]} />
          <meshStandardMaterial color="#ffffff" emissive="#e9fbff" emissiveIntensity={1.6} />
        </mesh>
      ))}
      {/* pared del fondo */}
      <mesh position={[0, 2.6, -11]}>
        <planeGeometry args={[28, 5.2]} />
        <meshStandardMaterial color={PAL.wall} />
      </mesh>
      {/* zócalo */}
      <mesh position={[0, 0.15, -10.98]}>
        <planeGeometry args={[28, 0.3]} />
        <meshStandardMaterial color={PAL.wallDark} />
      </mesh>
      {/* paredes laterales */}
      <mesh position={[-13, 2.6, -1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[24, 5.2]} />
        <meshStandardMaterial color={PAL.wall} />
      </mesh>
      <mesh position={[13, 2.6, -1]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[24, 5.2]} />
        <meshStandardMaterial color={PAL.wall} />
      </mesh>
      {/* columnas */}
      {[[-10.5, -6], [10.5, -6], [-10.5, 2], [10.5, 2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 2.6, z]}>
          <boxGeometry args={[0.7, 5.2, 0.7]} />
          <meshStandardMaterial color={PAL.wallDark} />
        </mesh>
      ))}
      {/* cuadro en la pared */}
      <group position={[-10.4, 2.4, -10.95]}>
        <mesh>
          <planeGeometry args={[1.4, 1]} />
          <meshStandardMaterial color="#3a2a1e" />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[1.2, 0.8]} />
          <meshStandardMaterial color="#c9772f" emissive="#4a2a10" emissiveIntensity={0.3} />
        </mesh>
      </group>
      {/* puerta */}
      <mesh position={[10.6, 1.2, -10.96]}>
        <planeGeometry args={[1.3, 2.4]} />
        <meshStandardMaterial color="#2e5e77" />
      </mesh>
      {/* tarima del jefe */}
      <mesh position={[0, 0.225, -8.6]}>
        <boxGeometry args={[1.6, 0.45, 1.3]} />
        <meshStandardMaterial color={PAL.deskDark} />
      </mesh>
      <GlassBlocks />
    </group>
  )
}

const deskTop = new THREE.BoxGeometry(2.6, 0.08, 1.1)
const deskSide = new THREE.BoxGeometry(2.6, 0.72, 0.06)
const crtBody = new THREE.BoxGeometry(0.5, 0.42, 0.45)
const crtScreen = new THREE.PlaneGeometry(0.4, 0.3)
const kbGeo = new THREE.BoxGeometry(0.45, 0.03, 0.16)
const paperGeo = new THREE.BoxGeometry(0.22, 0.04, 0.3)
const phoneGeo = new THREE.BoxGeometry(0.2, 0.08, 0.16)

function Desk({ position, rotation = 0, screenMat }) {
  const m = useMemo(
    () => ({
      top: new THREE.MeshStandardMaterial({ color: PAL.desk, roughness: 0.6 }),
      side: new THREE.MeshStandardMaterial({ color: PAL.deskDark }),
      crt: new THREE.MeshStandardMaterial({ color: PAL.crt, roughness: 0.5 }),
      kb: new THREE.MeshStandardMaterial({ color: '#e7e2d3' }),
      paper: new THREE.MeshStandardMaterial({ color: '#fbfbf7' }),
      phone: new THREE.MeshStandardMaterial({ color: '#2b2f34' }),
    }),
    []
  )
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={deskTop} material={m.top} position={[0, 0.76, 0]} />
      <mesh geometry={deskSide} material={m.side} position={[0, 0.38, -0.52]} />
      {[-0.65, 0.65].map((x, i) => (
        <group key={i} position={[x, 1.01, -0.18]}>
          <mesh geometry={crtBody} material={m.crt} />
          <mesh geometry={crtScreen} material={screenMat} position={[0, 0.02, 0.226]} />
          <mesh geometry={kbGeo} material={m.kb} position={[0, -0.22, 0.48]} />
        </group>
      ))}
      <mesh geometry={paperGeo} material={m.paper} position={[0, 0.82, 0.1]} rotation={[0, 0.3, 0]} />
      <mesh geometry={phoneGeo} material={m.phone} position={[1.1, 0.84, 0.25]} />
    </group>
  )
}

// ---------- Tableros ----------
function Boards({ focusIdx, lang }) {
  const sp = useMemo(createSpBoard, [])
  const vix = useMemo(createVixBoard, [])
  const tape = useMemo(createTape, [])
  useEffect(() => {
    sp.draw(focusIdx, lang)
    sp.tex.needsUpdate = true
    vix.draw(focusIdx, lang)
    vix.tex.needsUpdate = true
    tape.draw(focusIdx, lang)
  }, [focusIdx, lang])
  useFrame((_, dt) => {
    tape.tex.offset.x = (tape.tex.offset.x + dt * 0.035) % 1
  })
  return (
    <group>
      {[[-6.4, sp], [6.4, vix]].map(([x, b], i) => (
        <group key={i} position={[x, 2.35, -10.9]}>
          <mesh position={[0, 0, -0.02]}>
            <boxGeometry args={[4.1, 2.45, 0.12]} />
            <meshStandardMaterial color="#1b2326" />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[3.84, 2.16]} />
            <meshBasicMaterial map={b.tex} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 4.55, -10.9]}>
        <planeGeometry args={[26, 0.4]} />
        <meshBasicMaterial map={tape.tex} toneMapped={false} />
      </mesh>
    </group>
  )
}

// ---------- Partículas: papeles (pánico) y confeti (festejo) ----------
function Particles({ mood }) {
  const papers = useRef()
  const confetti = useRef()
  const P = 60, C = 260
  const pData = useMemo(
    () => Array.from({ length: P }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), s: 0, life: Math.random() * 3 })),
    []
  )
  const cData = useMemo(
    () =>
      Array.from({ length: C }, () => ({
        p: new THREE.Vector3((Math.random() - 0.5) * 22, 5 + Math.random() * 4, -9 + Math.random() * 14),
        r: new THREE.Euler(Math.random() * 6, Math.random() * 6, 0),
        sp: 0.6 + Math.random() * 0.8,
        ph: Math.random() * 6,
        s: 0,
      })),
    []
  )
  const colors = useMemo(() => {
    const pal = ['#5dff9e', '#ffd34d', '#ffffff', '#3fc7d0', '#7aa7ff']
    const arr = new Float32Array(C * 3)
    const c = new THREE.Color()
    for (let i = 0; i < C; i++) {
      c.set(pal[i % pal.length])
      arr.set([c.r, c.g, c.b], i * 3)
    }
    return arr
  }, [])
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05)
    const t = state.clock.elapsedTime
    const panic = mood === 'panic'
    pData.forEach((d, i) => {
      d.life -= dt
      if (d.life <= 0 && panic) {
        d.p.set((Math.random() - 0.5) * 18, 1.0, -6 + Math.random() * 11)
        d.v.set((Math.random() - 0.5) * 1.5, 2.5 + Math.random() * 2.5, (Math.random() - 0.5) * 1.5)
        d.life = 2.5 + Math.random() * 1.5
      }
      d.v.y -= dt * 1.6
      d.v.multiplyScalar(0.99)
      d.p.addScaledVector(d.v, dt)
      if (d.p.y < 0.05) { d.p.y = 0.05; d.v.set(0, 0, 0) }
      d.r.x += dt * 3; d.r.z += dt * 2
      d.s = THREE.MathUtils.lerp(d.s, panic ? 1 : 0, dt * 3)
      dummy.position.copy(d.p)
      dummy.rotation.copy(d.r)
      dummy.scale.setScalar(d.s)
      dummy.updateMatrix()
      papers.current.setMatrixAt(i, dummy.matrix)
    })
    papers.current.instanceMatrix.needsUpdate = true

    const cheer = mood === 'cheer'
    cData.forEach((d, i) => {
      d.p.y -= dt * d.sp
      d.p.x += Math.sin(t * 2 + d.ph) * dt * 0.4
      if (d.p.y < 0.03) d.p.y = cheer ? 5.0 + Math.random() * 0.4 : 0.03
      d.r.x += dt * 4; d.r.y += dt * 3
      d.s = THREE.MathUtils.lerp(d.s, cheer ? 1 : 0, dt * 2.5)
      dummy.position.copy(d.p)
      dummy.rotation.copy(d.r)
      dummy.scale.setScalar(d.s)
      dummy.updateMatrix()
      confetti.current.setMatrixAt(i, dummy.matrix)
    })
    confetti.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group>
      <instancedMesh ref={papers} args={[null, null, P]} frustumCulled={false}>
        <planeGeometry args={[0.24, 0.32]} />
        <meshStandardMaterial color="#fbfbf7" side={THREE.DoubleSide} />
      </instancedMesh>
      <instancedMesh ref={confetti} args={[null, null, C]} frustumCulled={false}>
        <planeGeometry args={[0.07, 0.12]}>
          <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
        </planeGeometry>
        <meshStandardMaterial vertexColors side={THREE.DoubleSide} emissive="#222" />
      </instancedMesh>
    </group>
  )
}

// ---------- Luz de alarma / festejo ----------
function MoodLight({ mood }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const l = ref.current
    if (mood === 'panic') {
      l.color.set('#ff2a2a')
      l.intensity = 25 + Math.sin(t * 9) * 22
    } else if (mood === 'cheer') {
      l.color.set('#4dff8f')
      l.intensity = 14 + Math.sin(t * 4) * 6
    } else if (mood === 'shock' || mood === 'worry') {
      l.color.set('#ffb347')
      l.intensity = 6
    } else {
      l.intensity = THREE.MathUtils.lerp(l.intensity, 0, 0.1)
    }
  })
  return <pointLight ref={ref} position={[0, 4.4, -3]} distance={22} decay={1.4} intensity={0} />
}

// ---------- Elenco ----------
const SKINS = ['#f2c9a5', '#e0ac85', '#c68863', '#8d5a3b', '#f7d9bd', '#b0764f']
const SUITS = ['#1f2a44', '#2b3a55', '#4b5563', '#2d2f36', '#3b4a63', '#5a6372']
const SHIRTS = ['#f4f7fb', '#cfe0f5', '#dbe9f9', '#f4f7fb']
const TIES = ['#d2343a', '#2f7de1', '#e9b221', '#2aa198', '#8e44ad', '#e3632d']
const HAIR = ['#2b1d14', '#5a3a22', '#1a1a1a', '#8a6a42', '#c9b089', null]

function useCast() {
  return useMemo(() => {
    const out = []
    let n = 0
    const rows = [-5.6, -2.6, 0.4, 3.4]
    const xs = [-7.2, -3.6, 3.6, 7.2]
    rows.forEach((z, ri) =>
      xs.forEach((x, xi) => {
        const count = (ri + xi) % 3 === 0 ? 1 : 2
        for (let k = 0; k < count; k++) {
          const dx = count === 1 ? (Math.random() - 0.5) * 0.6 : k ? 0.65 : -0.65
          // la mayoría mira al jefe, algunos de costado
          const face = Math.random() < 0.72 ? Math.atan2(-(x + dx), -8.6 - (z + 0.85)) : Math.random() * Math.PI * 2
          out.push({
            id: n,
            position: [x + dx, 0, z + 0.85],
            rotation: face,
            suit: SUITS[n % SUITS.length],
            shirt: SHIRTS[n % SHIRTS.length],
            tie: TIES[(n * 7) % TIES.length],
            skin: SKINS[(n * 5) % SKINS.length],
            hair: HAIR[(n * 3) % HAIR.length],
          })
          n++
        }
      })
    )
    // operadores en el pasillo central
    ;[[-0.9, -1.2], [1.0, 1.8], [-1.1, 4.4]].forEach(([x, z], i) => {
      out.push({
        id: n,
        position: [x, 0, z],
        rotation: Math.atan2(-x, -8.6 - z) + (i % 2 ? 0.4 : -0.4),
        suit: SUITS[(n + 2) % SUITS.length],
        shirt: SHIRTS[n % SHIRTS.length],
        tie: TIES[(n * 5) % TIES.length],
        skin: SKINS[(n * 3) % SKINS.length],
        hair: HAIR[(n * 2) % HAIR.length],
      })
      n++
    })
    return out
  }, [])
}

export default function Office({ mood, cam, viewShift, focusIdx, lang, anchorRef }) {
  const cast = useCast()
  const crt = useMemo(createCrt, [])
  const screenMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: crt.tex, toneMapped: false, color: '#ffffff' }),
    []
  )
  useEffect(() => {
    const c = mood === 'panic' ? '#ff8080' : mood === 'cheer' ? '#a6ffb9' : mood === 'shock' || mood === 'worry' ? '#ffe0a0' : '#ffffff'
    screenMat.color.set(c)
  }, [mood])

  const desks = []
  ;[-5.6, -2.6, 0.4, 3.4].forEach((z) => [-7.2, -3.6, 3.6, 7.2].forEach((x) => desks.push([x, z])))

  return (
    <>
      <color attach="background" args={[PAL.bg]} />
      <fog attach="fog" args={['#8fb9bc', 16, 38]} />
      <CameraRig cam={cam} viewShift={viewShift} />
      <BossTracker anchorRef={anchorRef} />
      <hemisphereLight args={['#eef9fa', '#3c4d55', 1.1]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 9, 6]} intensity={1.3} />
      <directionalLight position={[-6, 6, -4]} intensity={0.35} color="#bfe9ec" />
      <MoodLight mood={mood} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#9fe3e6" position={[0, 2, -8]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={0.8} position={[8, 2, 4]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
      </Environment>

      <Room />
      <Boards focusIdx={focusIdx} lang={lang} />
      {desks.map(([x, z], i) => (
        <Desk key={i} position={[x, 0, z]} screenMat={screenMat} />
      ))}
      {cast.map((c) => (
        <Character key={c.id} {...c} mood={mood} />
      ))}
      <Character
        position={BOSS_POS}
        rotation={0}
        suit="#262a31"
        shirt="#f4f7fb"
        tie="#d2343a"
        skin="#efc29b"
        hair="#3a2614"
        mood={mood}
        isBoss
        scale={1.12}
      />
      <Particles mood={mood} />
    </>
  )
}
