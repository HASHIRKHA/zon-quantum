'use client'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function HeroPedestal() {
  const grp = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!grp.current) return
    grp.current.position.y = -3.5 + Math.sin(clock.elapsedTime * 0.6) * 0.06
  })

  const goldMat = (emissiveIntensity = 0.4) => (
    <meshStandardMaterial
      color="#C9A54C" emissive="#C9A54C"
      emissiveIntensity={emissiveIntensity}
      metalness={0.9} roughness={0.2}
    />
  )

  return (
    <group ref={grp} position={[0, -3.5, -10]}>
      {/* Tier 1 — base */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[3.2, 3.6, 0.25, 64]} />
        {goldMat(0.3)}
      </mesh>
      {/* Tier 2 */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[2.6, 3.2, 0.22, 64]} />
        {goldMat(0.35)}
      </mesh>
      {/* Tier 3 */}
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[2.0, 2.6, 0.2, 64]} />
        {goldMat(0.4)}
      </mesh>
      {/* Tier 4 — top platform */}
      <mesh position={[0, 0.74, 0]}>
        <cylinderGeometry args={[1.5, 2.0, 0.18, 64]} />
        {goldMat(0.5)}
      </mesh>

      {/* Rotating floor ring */}
      <group position={[0, 0.02, 0]}>
        <RingDecor radius={4.2} />
        <RingDecor radius={5.0} speed={-0.4} />
      </group>

      {/* Featured card on top */}
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.4, 2.0, 0.12]} />
        <meshStandardMaterial
          color="#1a0e00" emissive="#FF8C00" emissiveIntensity={0.3}
          metalness={0.6} roughness={0.3}
        />
      </mesh>
      {/* Card glow frame */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.46, 2.06, 0.1]} />
        <meshBasicMaterial color="#FF8C00" transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>

      {/* Pedestal glow */}
      <pointLight color="#C9A54C" intensity={3}  distance={8}  position={[0, 2,   0]} />
      <pointLight color="#FF8C00" intensity={2}  distance={10} position={[0, 0.5, 0]} />
    </group>
  )
}

function RingDecor({ radius, speed = 0.3 }: { radius: number; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = clock.elapsedTime * speed
  })
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.02, 4, 128]} />
      <meshBasicMaterial color="#C9A54C" transparent opacity={0.35} />
    </mesh>
  )
}
