'use client'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function StarField({ count = 3500 }: { count?: number }) {
  const pts = useRef<THREE.Points>(null)

  const [pos, col] = useMemo(() => {
    const p = new Float32Array(count * 3)
    const c = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      p[i*3]   = (Math.random()-0.5)*240
      p[i*3+1] = (Math.random()-0.5)*240
      p[i*3+2] = (Math.random()-0.5)*240
      const gold = Math.random() < 0.08
      c[i*3]   = gold ? 0.79 : 0.85+Math.random()*0.15
      c[i*3+1] = gold ? 0.65 : 0.85+Math.random()*0.15
      c[i*3+2] = gold ? 0.3  : 0.85+Math.random()*0.15
    }
    return [p, c]
  }, [count])

  useFrame(({ clock }) => {
    if (!pts.current) return
    pts.current.rotation.y = clock.elapsedTime * 0.008
    pts.current.rotation.x = Math.sin(clock.elapsedTime * 0.004) * 0.04
  })

  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color"    args={[col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.12} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  )
}
