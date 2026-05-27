'use client'
import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'

const BEAMS = [
  { x: -9,   color: '#00BFFF', delay: 0.2  },
  { x: -5.5, color: '#9B59FF', delay: 0.45 },
  { x: -2,   color: '#FF1744', delay: 0.7  },
  { x:  2.5, color: '#FF6B35', delay: 0.95 },
  { x:  6,   color: '#00E676', delay: 1.2  },
  { x:  9.5, color: '#FFD600', delay: 1.45 },
]

function SingleBeam({ x, color, delay }: { x: number; color: string; delay: number }) {
  const matCore  = useRef<THREE.MeshBasicMaterial>(null)
  const matGlow  = useRef<THREE.MeshBasicMaterial>(null)

  useEffect(() => {
    if (!matCore.current || !matGlow.current) return
    matCore.current.opacity = 0
    matGlow.current.opacity = 0
    gsap.to(matCore.current, { opacity: 0.75, duration: 1.8, delay, ease: 'power2.out' })
    gsap.to(matGlow.current, { opacity: 0.07, duration: 2,   delay, ease: 'power2.out' })
  }, [delay])

  useFrame(({ clock }) => {
    if (matCore.current)
      matCore.current.opacity = 0.5 + Math.sin(clock.elapsedTime * 1.8 + delay * 4) * 0.2
  })

  return (
    <group position={[x, -2, -18]}>
      <mesh>
        <cylinderGeometry args={[0.012, 0.035, 45, 5]} />
        <meshBasicMaterial ref={matCore} color={color} transparent side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.07, 0.18, 45, 5]} />
        <meshBasicMaterial ref={matGlow} color={color} transparent side={THREE.DoubleSide} />
      </mesh>
      <pointLight color={color} intensity={1.5} distance={6} position={[0, -20, 0]} />
    </group>
  )
}

export default function LightBeams() {
  return (
    <>
      {BEAMS.map((b, i) => <SingleBeam key={i} {...b} />)}
    </>
  )
}
