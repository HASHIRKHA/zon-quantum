'use client'
import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { CardTheme } from '@/lib/card-themes'

function makeCardTexture(name: string, set: string, theme: CardTheme): THREE.CanvasTexture {
  const W = 512, H = 716
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')!

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, theme.bgFrom)
  bg.addColorStop(1, theme.bgTo)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Center radial glow
  const rad = ctx.createRadialGradient(W/2, H*0.45, 0, W/2, H*0.45, 230)
  rad.addColorStop(0, theme.primaryColor + '55')
  rad.addColorStop(1, 'transparent')
  ctx.fillStyle = rad
  ctx.fillRect(0, 0, W, H)

  // Outer border
  ctx.shadowColor = theme.primaryColor
  ctx.shadowBlur  = 30
  ctx.strokeStyle = theme.primaryColor
  ctx.lineWidth   = 3
  ctx.strokeRect(10, 10, W - 20, H - 20)
  ctx.shadowBlur  = 0

  // Inner border
  ctx.strokeStyle = theme.primaryColor + '35'
  ctx.lineWidth   = 1
  ctx.strokeRect(24, 24, W - 48, H - 48)

  // ZON header
  ctx.fillStyle   = '#ffffff'
  ctx.font        = 'bold 52px Arial'
  ctx.textAlign   = 'center'
  ctx.shadowColor = theme.primaryColor
  ctx.shadowBlur  = 18
  ctx.fillText('ZON', W/2, 80)
  ctx.font        = '20px Arial'
  ctx.fillStyle   = theme.primaryColor
  ctx.shadowBlur  = 10
  ctx.fillText('QUANTUM', W/2, 108)
  ctx.shadowBlur  = 0

  // Divider
  ctx.strokeStyle = theme.primaryColor + '45'
  ctx.lineWidth   = 1
  ctx.beginPath(); ctx.moveTo(44, 122); ctx.lineTo(W - 44, 122); ctx.stroke()

  // Concentric hexagonal energy rings
  ctx.save()
  ctx.translate(W/2, H * 0.46)
  for (let ring = 1; ring <= 4; ring++) {
    const r = ring * 46
    ctx.beginPath()
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2 - Math.PI / 6
      s === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r)
              : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    }
    ctx.closePath()
    ctx.strokeStyle = ring <= 2 ? theme.primaryColor : theme.secondaryColor
    ctx.lineWidth   = ring === 1 ? 2.5 : 1
    ctx.globalAlpha = 1 - ring * 0.14
    ctx.shadowColor = theme.primaryColor
    ctx.shadowBlur  = 14
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.arc(0, 0, 12, 0, Math.PI * 2)
  ctx.fillStyle   = theme.primaryColor
  ctx.globalAlpha = 1
  ctx.fill()
  ctx.restore()

  // Card name
  ctx.fillStyle   = '#ffffff'
  ctx.font        = 'bold 36px Arial'
  ctx.textAlign   = 'center'
  ctx.shadowColor = theme.primaryColor
  ctx.shadowBlur  = 14
  ctx.fillText(name.toUpperCase(), W/2, H - 96)
  ctx.font        = '18px Arial'
  ctx.fillStyle   = theme.primaryColor
  ctx.shadowBlur  = 8
  ctx.fillText(set.toUpperCase(), W/2, H - 66)
  ctx.shadowBlur  = 0

  // Bottom divider
  ctx.strokeStyle = theme.primaryColor + '45'
  ctx.lineWidth   = 1
  ctx.beginPath(); ctx.moveTo(44, H - 50); ctx.lineTo(W - 44, H - 50); ctx.stroke()

  return new THREE.CanvasTexture(canvas)
}

interface CardSlab3DProps {
  theme: CardTheme
  name?: string
  set?: string
  scale?: number
  autoRotate?: boolean
}

export default function CardSlab3D({
  theme, name = 'LUMINOUS PHOENIX', set = 'STARFALL CHASE',
  scale = 1, autoRotate = false,
}: CardSlab3DProps) {
  const grp      = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const ptsRef   = useRef<THREE.Points>(null)

  const cardTex = useMemo(() => makeCardTexture(name, set, theme), [name, set, theme])

  // Mouse parallax tilt
  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      if (!grp.current || autoRotate) return
      const nx = (e.clientX / window.innerWidth  - 0.5) * 0.25
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.18
      grp.current.rotation.y = nx
      grp.current.rotation.x = -ny
    }
    window.addEventListener('mousemove', onMouse)
    return () => window.removeEventListener('mousemove', onMouse)
  }, [autoRotate])

  // Particle positions
  const [pPos] = useMemo(() => {
    const n = 200
    const p = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const θ = Math.random() * Math.PI * 2
      const r = 1.6 + Math.random() * 2.4
      p[i*3]   = Math.cos(θ) * r
      p[i*3+1] = (Math.random() - 0.5) * 4
      p[i*3+2] = Math.sin(θ) * r
    }
    return [p]
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.8
    if (ring2Ref.current) { ring2Ref.current.rotation.z = -t * 0.5; ring2Ref.current.rotation.x = t * 0.3 }
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.6
    if (ptsRef.current)   ptsRef.current.rotation.y   = t * 0.12
    if (autoRotate && grp.current) grp.current.rotation.y = t * 0.35
  })

  const [c1, c2, c3] = theme.ringColors

  return (
    <Float speed={1.4} rotationIntensity={0.07} floatIntensity={0.35}>
      <group ref={grp} scale={scale}>

        {/* Slab frame — simple transparent border, no transmission */}
        <mesh>
          <boxGeometry args={[2.68, 3.83, 0.16]} />
          <meshStandardMaterial
            color={theme.primaryColor}
            emissive={theme.primaryColor}
            emissiveIntensity={0.4}
            metalness={0.95}
            roughness={0.05}
            transparent
            opacity={0.35}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Slab body — frosted glass look */}
        <mesh>
          <boxGeometry args={[2.65, 3.8, 0.15]} />
          <meshStandardMaterial
            color="#0a0a18"
            transparent
            opacity={0.55}
            metalness={0.1}
            roughness={0.4}
          />
        </mesh>

        {/* Card face — clearly in front of slab */}
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[2.38, 3.46]} />
          <meshStandardMaterial
            map={cardTex}
            metalness={0.1}
            roughness={0.55}
            emissiveMap={cardTex}
            emissive="#ffffff"
            emissiveIntensity={0.08}
          />
        </mesh>

        {/* Energy rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.2, 0.022, 6, 128]} />
          <meshBasicMaterial color={c1} transparent opacity={0.85} />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.8, 0.016, 6, 128]} />
          <meshBasicMaterial color={c2} transparent opacity={0.65} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[Math.PI/3, 0, 0]}>
          <torusGeometry args={[3.4, 0.012, 6, 128]} />
          <meshBasicMaterial color={c3} transparent opacity={0.45} />
        </mesh>

        {/* Particles */}
        <points ref={ptsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[pPos, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.05} color={theme.particleColor} transparent opacity={0.75} sizeAttenuation />
        </points>

        {/* Lights — white key light ensures card texture reads clearly */}
        <pointLight color="#ffffff"          intensity={2.5} distance={7}  position={[0, 0, 3]} />
        <pointLight color={theme.primaryColor}  intensity={2.5} distance={8}  position={[0, 0, 2]} />
        <pointLight color={theme.secondaryColor} intensity={1.2} distance={5} position={[0, -2, 2]} />
      </group>
    </Float>
  )
}
