'use client'
import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'

const CARDS = [
  { start: [-14,  12, -8], end: [-2.5, 3.5, -6], color: '#9B59FF', delay: 0.4,  rot: [-0.3,  0.4, -0.6] },
  { start: [-16,  8,  -8], end: [-1.5, 3.0, -6], color: '#00BFFF', delay: 0.7,  rot: [-0.2,  0.3, -0.8] },
  { start: [ 15,  12, -8], end: [ 2.5, 3.5, -6], color: '#FF1744', delay: 1.0,  rot: [-0.3, -0.4,  0.6] },
  { start: [ 14,  9,  -8], end: [ 1.5, 3.0, -6], color: '#00E676', delay: 1.3,  rot: [-0.2, -0.3,  0.8] },
  { start: [ 12,  14, -8], end: [ 0.5, 3.8, -6], color: '#FFD600', delay: 1.6,  rot: [-0.4,  0.1,  0.3] },
]

function FlyingCard({
  start, end, color, delay, rot,
}: {
  start: number[]; end: number[]; color: string; delay: number; rot: number[]
}) {
  const grp   = useRef<THREE.Group>(null)
  const mat   = useRef<THREE.MeshStandardMaterial>(null)

  // Capture mount-time values in refs so the entry animation fires once
  // without needing prop values as reactive deps (they never change).
  const initStart = useRef(start)
  const initEnd   = useRef(end)
  const initRot   = useRef(rot)
  const initDelay = useRef(delay)

  useEffect(() => {
    if (!grp.current || !mat.current) return
    const { current: g } = grp
    const { current: m } = mat
    const s = initStart.current
    const e = initEnd.current
    const r = initRot.current
    const d = initDelay.current

    g.position.set(s[0], s[1], s[2])
    m.opacity = 0

    gsap.to(g.position, { x: e[0], y: e[1], z: e[2], duration: 2.2, delay: d, ease: 'power3.out' })
    gsap.to(m,          { opacity: 0.92,             duration: 0.8, delay: d, ease: 'power2.out' })
    gsap.to(g.rotation, { x: r[0], y: r[1], z: r[2], duration: 2.2, delay: d, ease: 'power3.out' })
  }, [])

  useFrame(({ clock }) => {
    if (!grp.current) return
    grp.current.position.y += Math.sin(clock.elapsedTime * 1.2 + delay * 5) * 0.003
  })

  return (
    <group ref={grp}>
      {/* Card body */}
      <mesh castShadow>
        <boxGeometry args={[0.7, 1.0, 0.06]} />
        <meshStandardMaterial
          ref={mat}
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.7}
          roughness={0.2}
          transparent
        />
      </mesh>
      {/* Frame glow */}
      <mesh>
        <boxGeometry args={[0.76, 1.06, 0.04]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} side={THREE.BackSide} />
      </mesh>
      {/* Trail light */}
      <pointLight color={color} intensity={1.2} distance={3} />
    </group>
  )
}

export default function FlyingCards() {
  return (
    <>
      {CARDS.map((c, i) => (
        <FlyingCard key={i} start={c.start} end={c.end} color={c.color} delay={c.delay} rot={c.rot} />
      ))}
    </>
  )
}
