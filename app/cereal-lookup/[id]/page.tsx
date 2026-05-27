'use client'
import { use } from 'react'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { getCardById, POPULATION_DATA, PROOF_IMAGES } from '@/lib/mock-data'
import { getTheme } from '@/lib/card-themes'
import GoldButton from '@/components/ui/GoldButton'

const CardSlab3D = dynamic(() => import('@/components/canvas/CardSlab3D'), { ssr: false })

export default function CardDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const card  = getCardById(id)
  if (!card) notFound()

  const theme = getTheme(card.themeId)

  return (
    <main className="pt-24 min-h-screen" style={{ background: '#000' }}>

      {/* ── HERO: left info + right 3D ── */}
      <section className="relative py-16 px-6 overflow-hidden min-h-screen flex items-center">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-end pr-[10%]">
          <div className="w-[700px] h-[700px] rounded-full blur-[200px]"
               style={{ background: theme.primaryColor + '15' }} />
        </div>

        <div className="max-w-[1200px] mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">

          {/* Left: card info */}
          <div className="flex flex-col gap-6">
            <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.2 }}>
              <p className="font-display text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: theme.primaryColor }}>
                {card.set}
              </p>
              <h1 className="font-display font-black text-white uppercase leading-tight mb-2"
                  style={{ fontSize: 'clamp(32px,5vw,60px)' }}>
                {card.name}
              </h1>
              <p className="text-text-muted text-sm">{card.variant} · #{card.cardNumber}</p>
            </motion.div>

            {/* Grade display */}
            <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.3 }}
              className="inline-flex items-center gap-5 rounded-2xl border p-5 self-start"
              style={{ borderColor: theme.primaryColor + '30', background: theme.primaryColor + '08' }}>
              <span className="font-display font-black leading-none" style={{
                fontSize: '5rem', color: theme.primaryColor,
                textShadow: `0 0 40px ${theme.primaryColor}80`,
              }}>
                {card.grade}
              </span>
              <div>
                <p className="font-display font-black text-white text-lg">{card.gradeLabel}</p>
                <p className="font-display text-[9px] tracking-widest uppercase text-text-muted mt-1">ZON QUANTUM GRADE</p>
              </div>
            </motion.div>

            {/* Metadata table */}
            <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.4 }}
              className="rounded-xl border border-white/6 overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              {[
                { label: 'CEREAL ID',      value: card.cerealId },
                { label: 'DATE GRADED',    value: card.dateGraded },
                { label: 'SUBMITTED BY',   value: card.submittedBy },
                { label: 'POPULATION',     value: card.population },
                { label: 'RELEASE DATE',   value: card.releaseDate },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center px-5 py-3 border-b border-white/4 last:border-0">
                  <span className="font-display text-[9px] tracking-widest uppercase text-text-muted">{label}</span>
                  <span className="text-white text-sm">{value}</span>
                </div>
              ))}
            </motion.div>

            {/* Estimated value */}
            <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.5 }}
              className="rounded-xl border px-5 py-4 flex items-center justify-between"
              style={{ borderColor: '#FFD70030', background: '#FFD70008' }}>
              <p className="font-display text-[9px] tracking-widest uppercase text-yellow-400">ESTIMATED VALUE</p>
              <p className="font-display font-black text-yellow-300 text-lg">{card.estimatedValue}</p>
            </motion.div>

            {/* Sub-grade accordion */}
            <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.6 }}>
              <p className="font-display text-[10px] tracking-widest uppercase text-gold mb-4">GRADE OVERVIEW</p>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'CENTERING', score: card.centering, color: '#C9A54C' },
                  { label: 'CORNERS',   score: card.corners,   color: '#00BFFF' },
                  { label: 'EDGES',     score: card.edges,     color: '#9B59FF' },
                  { label: 'SURFACE',   score: card.surface,   color: '#00E676' },
                ].map(({ label, score, color }) => (
                  <div key={label} className="flex items-center gap-4">
                    <span className="font-display text-[9px] tracking-widest uppercase text-text-muted w-20">{label}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width:0 }}
                        animate={{ width:`${(score/10)*100}%` }}
                        transition={{ duration:1, delay:0.8, ease:[0.22,1,0.36,1] }}
                        className="h-full rounded-full"
                        style={{ background: color }}
                      />
                    </div>
                    <span className="font-display text-sm font-bold text-white w-4">{score}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* NFC ID */}
            <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.9 }}
              className="font-display text-[9px] tracking-widest uppercase text-white/30">
              NFC ID: {card.nfcId}
            </motion.p>

            <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.0 }}>
              <GoldButton href="/cereal-lookup" variant="outline" size="md">VIEW GRADE DETAILS</GoldButton>
            </motion.div>
          </div>

          {/* Right: 3D card canvas */}
          <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
            transition={{ delay:0.3, duration:0.8 }}
            className="h-[600px] w-full">
            <Canvas
              camera={{ position:[0,0,7], fov:50 }}
              gl={{ antialias:true, alpha:true, toneMapping:THREE.ACESFilmicToneMapping, toneMappingExposure:1.3 }}
              style={{ background:'transparent' }}
            >
              <ambientLight intensity={0.75} />
              <pointLight position={[5, 5, 5]}  intensity={1.5} color="#ffffff" />
              <pointLight position={[5, 5, 5]}  intensity={1.5} color={theme.primaryColor} />
              <pointLight position={[-4,-4, 3]} intensity={0.8} color={theme.secondaryColor} />
              <CardSlab3D theme={theme} name={card.name} set={card.set} scale={1.2} autoRotate />
            </Canvas>
          </motion.div>
        </div>
      </section>

      {/* ── PROOF IMAGES ── */}
      <section className="py-24 px-6" style={{ background: '#060610' }}>
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-12">
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">DOCUMENTATION</p>
            <h2 className="font-display font-black text-white uppercase text-3xl md:text-4xl">PROOF IMAGES</h2>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-9 gap-3">
            {PROOF_IMAGES.map((label, i) => (
              <motion.div key={label}
                initial={{ opacity:0, scale:0.85 }} whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true }} transition={{ delay: i * 0.05 }}
                className="aspect-square rounded-xl flex flex-col items-center justify-center gap-2 border border-white/6 hover:border-gold/30 transition-all duration-300 cursor-pointer group"
                style={{ background: theme.primaryColor + '08' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}
                     className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                </svg>
                <p className="font-display text-[7px] tracking-wider uppercase text-text-muted text-center px-1 leading-tight">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULATION REPORT ── */}
      <section className="py-24 px-6" style={{ background: '#000' }}>
        <div className="max-w-[700px] mx-auto">
          <div className="text-center mb-12">
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">RARITY</p>
            <h2 className="font-display font-black text-white uppercase text-3xl md:text-4xl">POPULATION REPORT</h2>
          </div>
          <div className="rounded-2xl border border-white/6 p-8"
               style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-text-muted text-sm mb-8">Total graded: 12 cards across all grades</p>
            <div className="flex flex-col gap-5">
              {POPULATION_DATA.map(({ grade, count, max, color }, i) => (
                <div key={grade} className="flex items-center gap-4">
                  <span className="font-display text-[9px] tracking-wider text-text-muted w-28 flex-shrink-0">{grade}</span>
                  <div className="flex-1 h-3 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width:0 }}
                      whileInView={{ width:`${(count/max)*100}%` }}
                      viewport={{ once:true }}
                      transition={{ duration:1, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: color }}
                    />
                  </div>
                  <span className="font-display text-sm text-white w-6 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
