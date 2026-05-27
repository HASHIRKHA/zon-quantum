'use client'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function GalaxySpiral({ count = 8000 }: { count?: number }) {
  const pts = useRef<THREE.Points>(null)

  const [pos, col] = useMemo(() => {
    const p = new Float32Array(count * 3)
    const c = new Float32Array(count * 3)
    const arms  = 3
    const spread = 0.4
    const radius = 12

    for (let i = 0; i < count; i++) {
      const r     = Math.random() * radius
      const arm   = (i % arms) * ((Math.PI * 2) / arms)
      const spin  = r * 0.5
      const angle = arm + spin + (Math.random() - 0.5) * spread
      const x     = Math.cos(angle) * r + (Math.random()-0.5) * spread * r
      const y     = (Math.random()-0.5) * 0.6
      const z     = Math.sin(angle) * r + (Math.random()-0.5) * spread * r
      p[i*3]   = x; p[i*3+1] = y; p[i*3+2] = z

      const mix = r / radius
      c[i*3]   = 0.6 + mix * 0.4
      c[i*3+1] = 0.5 + mix * 0.3
      c[i*3+2] = 0.2 + mix * 0.1
    }
    return [p, c]
  }, [count])

  useFrame(({ clock }) => {
    if (!pts.current) return
    pts.current.rotation.y = clock.elapsedTime * 0.06
    pts.current.rotation.x = 0.35
  })

  return (
    <group position={[0, 14, -30]}>
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
          <bufferAttribute attach="attributes-color"    args={[col, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.09} vertexColors transparent opacity={0.9} sizeAttenuation />
      </points>
      {/* Bright core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#FFD700" />
      </mesh>
      <pointLight color="#FFD700" intensity={4} distance={10} />
    </group>
  )
}
