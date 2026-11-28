import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Muñequito "glossy" de traje, diseño original.
// mood: calm | shock | worry | panic | cheer | think

const glossy = (color, extra = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, ...extra })

const matCache = new Map()
const mat = (color) => {
  if (!matCache.has(color)) matCache.set(color, glossy(color))
  return matCache.get(color)
}
const EYE = glossy('#141820', { roughness: 0.1 })
const SHADOW = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.22, depthWrite: false })

const legGeo = new THREE.CapsuleGeometry(0.12, 0.5, 6, 14)
const torsoGeo = new THREE.CapsuleGeometry(0.28, 0.42, 8, 20)
const armGeo = new THREE.CapsuleGeometry(0.085, 0.4, 6, 12)
const handGeo = new THREE.SphereGeometry(0.095, 16, 12)
const headGeo = new THREE.SphereGeometry(0.26, 28, 20)
const eyeGeo = new THREE.SphereGeometry(0.036, 12, 10)
const hairGeo = new THREE.SphereGeometry(0.272, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5)
const shirtGeo = new THREE.ConeGeometry(0.15, 0.34, 3)
const tieGeo = new THREE.BoxGeometry(0.07, 0.34, 0.04)
const shadowGeo = new THREE.CircleGeometry(0.42, 24)
const micGeo = new THREE.CylinderGeometry(0.03, 0.025, 0.22, 10)
const micHeadGeo = new THREE.SphereGeometry(0.055, 12, 10)

function targets(mood, t, ph, isBoss) {
  // devuelve [lx, lz, rx, rz, bounce, sway, lean]
  const s = Math.sin
  switch (mood) {
    case 'shock':
      return [-2.75, 0.42 + s(t * 20 + ph) * 0.04, -2.75, -0.42, 0, s(t * 18 + ph) * 0.05, -0.14]
    case 'worry':
      return [-2.7, 0.4, -1.25 + s(t * 16 + ph) * 0.15, 0.12, 0, s(t * 3 + ph) * 0.15, 0.06]
    case 'panic':
      return [
        s(t * 9 + ph) * 0.7,
        -(2.3 + s(t * 14 + ph) * 0.6),
        s(t * 9 + ph + 2) * 0.7,
        2.3 + s(t * 14 + ph + 1) * 0.6,
        Math.abs(s(t * 10 + ph)) * 0.1,
        s(t * 7 + ph) * 0.45,
        0,
      ]
    case 'cheer':
      return [
        -0.3,
        -(2.75 + s(t * 12 + ph) * 0.2),
        -0.3,
        2.75 + s(t * 12 + ph + 1) * 0.2,
        Math.abs(s(t * 6 + ph)) * (isBoss ? 0.22 : 0.42),
        s(t * 3 + ph) * 0.2,
        0,
      ]
    case 'think':
      return [-0.9, 0.55, -2.35, -0.38, 0, s(t * 1.2 + ph) * 0.1, 0.03]
    default: // calm: tipeando
      return [-1.12 + s(t * 15 + ph) * 0.07, -0.12, -1.12 + s(t * 15 + ph + 1.5) * 0.07, 0.12, 0, s(t * 0.8 + ph) * 0.06, 0.04]
  }
}

function bossTargets(mood, t) {
  const s = Math.sin
  // mano derecha con micrófono cerca de la boca; izquierda gesticula
  const talk = [-1.3 + s(t * 2.2) * 0.35, -0.55 + s(t * 1.7) * 0.15, -2.15, -0.62, 0, s(t * 0.9) * 0.12, 0]
  if (mood === 'panic') return [-2.75, 0.42, -2.15, -0.62, Math.abs(s(t * 8)) * 0.05, s(t * 6) * 0.2, 0]
  if (mood === 'shock') return [-2.7, 0.42, -2.15, -0.62, 0, 0, -0.08]
  if (mood === 'cheer') return [-0.3, -(2.7 + s(t * 10) * 0.25), -2.15, -0.62, Math.abs(s(t * 6)) * 0.18, s(t * 3) * 0.15, 0]
  return talk
}

export default function Character({ position, rotation = 0, suit, shirt = '#f4f7fb', tie, skin, hair, mood, isBoss = false, scale = 1 }) {
  const root = useRef()
  const body = useRef()
  const lArm = useRef()
  const rArm = useRef()
  const head = useRef()
  const ph = useMemo(() => Math.random() * Math.PI * 2, [])
  const speed = useMemo(() => 0.85 + Math.random() * 0.3, [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime * speed
    const [lx, lz, rx, rz, bounce, sway, lean] = isBoss ? bossTargets(mood, t) : targets(mood, t, ph, false)
    const k = Math.min(1, dt * 9)
    const d = THREE.MathUtils.lerp
    lArm.current.rotation.x = d(lArm.current.rotation.x, lx, k)
    lArm.current.rotation.z = d(lArm.current.rotation.z, lz, k)
    rArm.current.rotation.x = d(rArm.current.rotation.x, rx, k)
    rArm.current.rotation.z = d(rArm.current.rotation.z, rz, k)
    body.current.position.y = d(body.current.position.y, bounce, k)
    body.current.rotation.y = d(body.current.rotation.y, sway, k * 0.6)
    body.current.rotation.x = d(body.current.rotation.x, lean, k * 0.5)
    const nod = isBoss && mood !== 'panic' ? Math.sin(t * 3.1) * 0.06 : mood === 'shock' ? Math.sin(t * 22) * 0.02 : 0
    head.current.rotation.x = d(head.current.rotation.x, nod, k)
    head.current.rotation.z = d(head.current.rotation.z, mood === 'think' ? 0.18 : mood === 'panic' ? Math.sin(t * 11 + ph) * 0.25 : 0, k)
  })

  return (
    <group ref={root} position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh geometry={shadowGeo} material={SHADOW} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} />
      <group ref={body}>
        <mesh geometry={legGeo} material={mat(suit)} position={[-0.13, 0.37, 0]} />
        <mesh geometry={legGeo} material={mat(suit)} position={[0.13, 0.37, 0]} />
        <mesh geometry={torsoGeo} material={mat(suit)} position={[0, 1.08, 0]} />
        <mesh geometry={shirtGeo} material={mat(shirt)} position={[0, 1.36, 0.215]} rotation={[0.18, Math.PI / 3, Math.PI]} scale={[1, 1, 0.45]} />
        <mesh geometry={tieGeo} material={mat(tie)} position={[0, 1.28, 0.285]} rotation={[0.16, 0, 0]} />
        <group ref={head} position={[0, 1.66, 0]}>
          <mesh geometry={headGeo} material={mat(skin)} position={[0, 0.22, 0]} />
          <mesh geometry={eyeGeo} material={EYE} position={[-0.09, 0.26, 0.228]} />
          <mesh geometry={eyeGeo} material={EYE} position={[0.09, 0.26, 0.228]} />
          {hair && <mesh geometry={hairGeo} material={mat(hair)} position={[0, 0.27, -0.025]} rotation={[-0.35, 0, 0]} />}
        </group>
        <group ref={lArm} position={[-0.3, 1.42, 0]}>
          <mesh geometry={armGeo} material={mat(suit)} position={[0, -0.27, 0]} />
          <mesh geometry={handGeo} material={mat(skin)} position={[0, -0.55, 0]} />
        </group>
        <group ref={rArm} position={[0.3, 1.42, 0]}>
          <mesh geometry={armGeo} material={mat(suit)} position={[0, -0.27, 0]} />
          <mesh geometry={handGeo} material={mat(skin)} position={[0, -0.55, 0]} />
          {isBoss && (
            <group position={[0, -0.6, 0.06]} rotation={[-0.4, 0, 0]}>
              <mesh geometry={micGeo} material={mat('#22262c')} position={[0, -0.02, 0]} />
              <mesh geometry={micHeadGeo} material={mat('#3a3f47')} position={[0, -0.14, 0]} />
            </group>
          )}
        </group>
      </group>
    </group>
  )
}
