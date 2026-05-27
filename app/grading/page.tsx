'use client'
import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import dynamic from 'next/dynamic'
import { getTheme } from '@/lib/card-themes'
import GoldButton from '@/components/ui/GoldButton'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

const CardSlab3D = dynamic(() => import('@/components/canvas/CardSlab3D'), { ssr: false })

const GRADES = [
  { score: '10', label: 'GEM MINT',       desc: 'Flawless in every dimension. The pinnacle of preservation.',              color: '#FFD700' },
  { score: '9',  label: 'MINT',           desc: 'Near-perfect with only the most minor allowable imperfections.',          color: '#C9A54C' },
  { score: '8',  label: 'NEAR MINT-MINT', desc: 'Excellent condition with only slight surface wear or minor centering.',   color: '#00BFFF' },
  { score: '7',  label: 'NEAR MINT',      desc: 'Light wear on corners or surfaces. Still exceptional overall.',           color: '#9B59FF' },
  { score: '6',  label: 'EXCELLENT-MINT', desc: 'Minor corner or edge wear. Slight surface marks permissible.',            color: '#00E676' },
  { score: '5',  label: 'EXCELLENT',      desc: 'Moderate corner/edge wear with minor creases acceptable.',                color: '#FF6B35' },
]

const CRITERIA = [
  { label: 'CENTERING', desc: 'Measured front/back and left/right. Grade 10 requires 55/45 or better on all axes.', icon: '⊕' },
  { label: 'CORNERS',   desc: 'Four corners examined under 4K magnification. Sharp, unfrayed corners earn perfect scores.', icon: '◱' },
  { label: 'EDGES',     desc: 'All four edges inspected for nicks, chips, or roughness. Smoothness is paramount.', icon: '⊟' },
  { label: 'SURFACE',   desc: 'Front and back surfaces checked for scratches, print defects, and loss of gloss.', icon: '◎' },
]

/** Animated grade score number */
function GradeNumber({ score, color }: { score: string; color: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center relative" style={{ borderColor: color + '55', border: '2px solid', background: color + '12' }}>
      <motion.span
        className="font-display font-black text-2xl"
        style={{ color }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={visible ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {score}
      </motion.span>
      {/* Pulse ring on GEM MINT */}
      {score === '10' && (
        <span className="absolute inset-0 rounded-full" style={{ border: '2px solid ' + color, animation: 'ping-gold 2s ease-out infinite' }} />
      )}
    </div>
  )
}

/** Tilt-on-hover grade card */
function GradeCard({ score, label, desc, color, index }: {
  score: string; label: string; desc: string; color: string; index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const r  = cardRef.current.getBoundingClientRect()
    const cx = r.left + r.width  / 2
    const cy = r.top  + r.height / 2
    const rx = ((e.clientY - cy) / (r.height / 2)) * -6
    const ry = ((e.clientX - cx) / (r.width  / 2)) * 6
    cardRef.current.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`
  }
  const onLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)'
  }

  return (
    <motion.div
      key={score}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.22,1,0.36,1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseEnter={e => {
          const el = e.currentTarget
          el.style.borderColor = color + '40'
          el.style.boxShadow   = `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${color}15`
          el.style.background  = color + '06'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget
          el.style.borderColor = ''
          el.style.boxShadow   = ''
          el.style.background  = 'rgba(255,255,255,0.02)'
          onLeave()
        }}
        className="flex items-center gap-6 rounded-xl p-5 border border-white/5 transition-all duration-200 group cursor-none"
        style={{
          background: 'rgba(255,255,255,0.02)',
          transition: 'transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          transformStyle: 'preserve-3d',
        }}
      >
        <GradeNumber score={score} color={color} />

        <div className="flex-1 min-w-0">
          <p className="font-display text-white text-sm tracking-widest uppercase mb-1 group-hover:text-gold transition-colors duration-200">{label}</p>
          <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
        </div>

        {/* Progress bar */}
        <div className="hidden md:block w-32 flex-shrink-0">
          <div className="h-1.5 rounded-full overflow-hidden bg-white/5">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(to right, ${color}88, ${color})` }}
              initial={{ width: 0 }}
              whileInView={{ width: `${(parseInt(score) / 10) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: [0.22,1,0.36,1] }}
            />
          </div>
          <p className="font-display text-[9px] text-text-muted mt-1 text-right">{score}/10</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function GradingPage() {
  const phoenixTheme = getTheme('luminous-phoenix')
  const heroRef  = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY   = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroOp  = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <main className="overflow-x-hidden" style={{ background: '#000' }}>

      {/* ── CINEMATIC HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated scan-line bg */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'linear-gradient(to bottom, #000 0%, #060610 50%, #000 100%)',
        }} />

        {/* Vertical light beams */}
        {[
          { left: '12%', color: '#FFD700', delay: 0 },
          { left: '28%', color: '#00BFFF', delay: 0.2 },
          { left: '50%', color: '#C9A54C', delay: 0.4 },
          { left: '72%', color: '#9B59FF', delay: 0.2 },
          { left: '88%', color: '#00E676', delay: 0 },
        ].map((b, i) => (
          <motion.div
            key={i}
            className="absolute top-0 bottom-0 w-px pointer-events-none"
            style={{ left: b.left, background: `linear-gradient(to bottom, transparent, ${b.color}30, transparent)` }}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: b.delay + 0.5, duration: 1.5, ease: [0.22,1,0.36,1] }}
          />
        ))}

        {/* Moving scan line */}
        <div className="scanline-overlay" />

        {/* Grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          opacity: 0.03,
          backgroundImage: 'linear-gradient(rgba(201,165,76,1) 1px,transparent 1px),linear-gradient(90deg,rgba(201,165,76,1) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Content */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
          style={{ y: heroY, opacity: heroOp }}
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ delay: 0.3, duration: 1 }}
            className="font-display text-[11px] uppercase text-gold mb-6"
          >
            THE STANDARD
          </motion.p>

          {/* Giant score + title */}
          <div className="relative mb-8">
            <motion.span
              className="absolute inset-0 flex items-center justify-center font-display font-black select-none pointer-events-none"
              style={{
                fontSize: 'clamp(180px, 30vw, 400px)',
                lineHeight: 1,
                color: 'transparent',
                WebkitTextStroke: '1px rgba(201,165,76,0.08)',
              }}
              initial={{ opacity: 0, scale: 1.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1.5, ease: [0.16,1,0.3,1] }}
            >
              10
            </motion.span>

            <motion.h1
              className="relative font-display font-black text-white uppercase leading-none"
              style={{ fontSize: 'clamp(44px, 8vw, 110px)' }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22,1,0.36,1] }}
            >
              THE ZON<br />
              <span className="text-shimmer">GRADING SCALE</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-text-muted text-lg leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Eight tiers of precision. One ultimate standard. Every score is earned, never given.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <GoldButton href="/submissions" variant="filled" size="lg">SUBMIT YOUR CARD</GoldButton>
            <GoldButton href="/cereal-lookup" variant="outline" size="lg">VERIFY A GRADE</GoldButton>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-48" style={{ background: 'linear-gradient(to top,#000,transparent)', zIndex: 2 }} />
      </section>

      {/* ── GRADE SCALE ── */}
      <section className="py-24 px-6" style={{ background: 'linear-gradient(to bottom,#000,#060610)' }}>
        <div className="max-w-[900px] mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">EIGHT TIERS</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">THE SCALE</h2>
          </motion.div>

          <div className="flex flex-col gap-3">
            {GRADES.map((g, i) => <GradeCard key={g.score} {...g} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── FOUR PILLARS ── */}
      <section className="py-24 px-6" style={{ background: '#060610' }}>
        <div className="max-w-[1100px] mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">THE PROCESS</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">FOUR PILLARS</h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {CRITERIA.map(({ label, icon, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22,1,0.36,1] }}
                whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 30px rgba(201,165,76,0.1)' }}
                className="flex flex-col gap-4 rounded-xl p-6 border border-gold/10 text-center cursor-none relative overflow-hidden group"
                style={{ background: 'rgba(201,165,76,0.03)' }}
              >
                {/* Hover shimmer */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                  background: 'linear-gradient(135deg,rgba(201,165,76,0.05),transparent,rgba(201,165,76,0.05))',
                }} />
                <div className="text-gold text-3xl mx-auto">{icon}</div>
                <h3 className="font-display text-white text-xs tracking-[0.2em] uppercase">{label}</h3>
                <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3D SHOWCASE ── */}
      <section className="py-24 px-6" style={{ background: '#000' }}>
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          >
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-4">GRADE 10</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl leading-tight mb-6">
              GEM MINT<br />
              <span className="text-shimmer">PERFECTION</span>
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              The ZON Grade 10 Gem Mint is awarded to fewer than 3% of submitted cards. It represents a card in
              flawless condition — impossible to improve upon. This is the collector&apos;s holy grail.
            </p>
            <GoldButton href="/submissions" variant="filled" size="md">SUBMIT YOUR CARD</GoldButton>
          </motion.div>

          <motion.div
            className="h-[500px]"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22,1,0.36,1] }}
          >
            <Canvas
              camera={{ position: [0, 0, 7], fov: 50 }}
              gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
              style={{ background: 'transparent' }}
            >
              <ambientLight intensity={0.7} />
              <pointLight position={[5, 5, 5]}   intensity={1.5} color="#ffffff" />
              <pointLight position={[-4, -4, 4]}  intensity={0.8} color="#FFD700" />
              <CardSlab3D theme={phoenixTheme} name="Luminous Phoenix" set="Starfall Chase" scale={1.1} autoRotate />
            </Canvas>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
