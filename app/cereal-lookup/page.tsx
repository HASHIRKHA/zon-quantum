'use client'
import { useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { searchCards, POPULATION_DATA, PROOF_IMAGES } from '@/lib/mock-data'
import { getTheme } from '@/lib/card-themes'
import type { CardData } from '@/lib/mock-data'
import GoldButton from '@/components/ui/GoldButton'

const CardSlab3D = dynamic(() => import('@/components/canvas/CardSlab3D'), { ssr: false })

const _sr = (seed: number) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x) }
const DS_CHARS = '01ZNQX∑Ω◈⬡⬢◉★ZQN10'
const DS_COLS = 8
const DS_DATA = Array.from({ length: DS_COLS }, (_, col) =>
  Array.from({ length: 30 }, (_, r) => ({
    opacity: _sr(col * 31 + r + 1) * 0.6 + 0.4,
    char: DS_CHARS[Math.floor(_sr(col * 31 + r + 500) * DS_CHARS.length)],
  }))
)

/** Animated data-stream columns — matrix-like */
function DataStream() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.06]">
      {DS_DATA.map((col, c) => (
        <motion.div
          key={c}
          className="absolute top-0 flex flex-col font-display text-[10px] text-gold"
          style={{ left: `${(c / DS_COLS) * 100 + 6}%` }}
          animate={{ y: ['-100%', '110%'] }}
          transition={{ duration: 8 + c * 1.5, delay: c * 0.8, repeat: Infinity, ease: 'linear' }}
        >
          {col.map((cell, r) => (
            <span key={r} style={{ opacity: cell.opacity }}>{cell.char}</span>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

function SubGradeBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-display text-[9px] tracking-widest uppercase text-text-muted w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(score / 10) * 100}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
      <span className="font-display text-sm font-bold text-white w-6 text-right">{score}</span>
    </div>
  )
}

export default function CerealLookupPage() {
  const [query,   setQuery]   = useState('')
  const [result,  setResult]  = useState<CardData | null>(null)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  function handleSearch() {
    if (!query.trim()) return
    setLoading(true)
    setTimeout(() => {
      const results = searchCards(query)
      setResult(results[0] ?? null)
      setSearched(true)
      setLoading(false)
    }, 600)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSearch()
  }

  const theme = result ? getTheme(result.themeId) : null

  const SUB_GRADES = result
    ? [
        { label: 'CENTERING', score: result.centering, color: '#C9A54C' },
        { label: 'CORNERS',   score: result.corners,   color: '#00BFFF' },
        { label: 'EDGES',     score: result.edges,     color: '#9B59FF' },
        { label: 'SURFACE',   score: result.surface,   color: '#00E676' },
      ]
    : []

  return (
    <main className="pt-24 min-h-screen" style={{ background: '#000' }}>

      {/* ─── SEARCH HERO ─── */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-6 py-24 overflow-hidden">
        {/* Ambient radial */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(201,165,76,0.09) 0%, transparent 65%)' }} />

        {/* Matrix data stream */}
        <DataStream />

        {/* Beam accents — animated scaleY */}
        {['#00BFFF','#9B59FF','#FF1744','#00E676','#C9A54C'].map((c, i) => (
          <motion.div
            key={i}
            className="absolute top-0 bottom-0 w-px pointer-events-none"
            style={{ left: `${12 + i * 18}%`, background: `linear-gradient(to bottom, transparent, ${c}, transparent)` }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 0.18 }}
            transition={{ delay: 0.5 + i * 0.12, duration: 1.2, ease: [0.22,1,0.36,1] }}
          />
        ))}

        {/* Scanline */}
        <div className="absolute inset-0 scanline-overlay pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="font-display text-[11px] uppercase text-gold mb-5"
          >
            DISCOVER. VERIFY. TRUST.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16,1,0.3,1] }}
            className="font-display font-black text-white uppercase leading-none mb-4"
            style={{ fontSize: 'clamp(44px, 9vw, 120px)' }}
          >
            CEREAL<br/><span className="text-shimmer">LOOK UP</span>
          </motion.h1>

          {/* Animated divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.9 }}
            style={{ height: 1, background: 'linear-gradient(to right,transparent,#C9A54C,#9B59FF,transparent)', transformOrigin: 'center', maxWidth: 300, margin: '0 auto 2rem' }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-text-muted mb-10 text-base"
          >
            Search by Cereal ID (e.g. ZNQ-2024-00012345) or card name
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex gap-3 max-w-xl mx-auto"
          >
            <div className="flex-1 relative">
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search by Cereal ID or Card Name"
                className="w-full rounded-full px-6 py-4 text-white text-sm outline-none transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(201,165,76,0.25)',
                  boxShadow: 'none',
                }}
                onFocus={e => {
                  e.currentTarget.style.borderColor = 'rgba(201,165,76,0.65)'
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(201,165,76,0.1)'
                }}
                onBlur={e => {
                  e.currentTarget.style.borderColor = 'rgba(201,165,76,0.25)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
              {/* Search icon */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg viewBox="0 0 20 20" fill="none" stroke="rgba(201,165,76,0.4)" strokeWidth={1.5} className="w-4 h-4">
                  <circle cx="9" cy="9" r="6"/><path d="M15 15l3 3" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            <motion.button
              onClick={handleSearch}
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(201,165,76,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="flex-shrink-0 px-7 py-4 rounded-full font-display text-[11px] tracking-widest uppercase transition-all duration-200 cursor-none"
              style={{ background: 'linear-gradient(135deg,#C9A54C,#D4AF37,#C9A54C)', backgroundSize: '200% 100%', color: '#000' }}
            >
              {loading ? (
                <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>
                  SCANNING
                </motion.span>
              ) : 'SEARCH'}
            </motion.button>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="flex flex-wrap gap-2 justify-center mt-6"
          >
            {['Luminous Phoenix', 'Cosmic Eclipse', 'Ember Dragon'].map((name, i) => (
              <motion.button
                key={name}
                whileHover={{ scale: 1.05, borderColor: 'rgba(201,165,76,0.5)', color: '#C9A54C' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setQuery(name); setTimeout(handleSearch, 0) }}
                className="font-display text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/10 text-text-muted cursor-none transition-all duration-200"
              >
                {name}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
             style={{ background: 'linear-gradient(to top,#000,transparent)' }} />
      </section>

      {/* ─── RESULT ─── */}
      <AnimatePresence mode="wait">
        {searched && (
          <motion.div
            key={result?.id ?? 'no-result'}
            initial={{ opacity:0, y:40 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-20 }}
            transition={{ duration:0.6 }}
          >
            {!result ? (
              <div className="text-center py-20 text-text-muted">
                <p className="font-display text-lg uppercase tracking-widest">No results found</p>
                <p className="text-sm mt-2">Try &quot;Luminous Phoenix&quot; or &quot;ZNQ-2024-00012345&quot;</p>
              </div>
            ) : (
              <>
                {/* ── RESULT PREVIEW ── */}
                <section className="py-16 px-6" style={{ background: 'linear-gradient(to bottom,#000,#060610)' }}>
                  <div className="max-w-[1100px] mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 items-center rounded-2xl p-8 border border-gold/15"
                         style={{ background: 'rgba(201,165,76,0.03)' }}>

                      {/* Left: ID + grade badge */}
                      <div className="flex flex-col gap-6">
                        <div>
                          <p className="font-display text-[9px] tracking-widest uppercase text-text-muted mb-2">CEREAL ID</p>
                          <p className="font-display font-black text-gold text-lg">{result.cerealId}</p>
                        </div>
                        <div>
                          {/* Shield badge */}
                          <div className="inline-flex items-center gap-3 rounded-xl px-4 py-3 border border-gold/25"
                               style={{ background: 'rgba(201,165,76,0.08)' }}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="#C9A54C" strokeWidth={1.5} className="w-8 h-8">
                              <path strokeLinecap="round" strokeLinejoin="round"
                                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                            </svg>
                            <div>
                              <p className="font-display font-black text-white text-2xl leading-none">{result.grade}</p>
                              <p className="font-display text-[9px] tracking-widest uppercase text-gold">{result.gradeLabel}</p>
                            </div>
                          </div>
                        </div>
                        <div>
                          <p className="font-display text-[9px] tracking-widest uppercase text-text-muted mb-1">ESTIMATED VALUE</p>
                          <p className="font-display font-bold text-white text-sm">{result.estimatedValue}</p>
                        </div>
                        <div>
                          <p className="font-display text-[9px] tracking-widest uppercase text-text-muted mb-1">POPULATION</p>
                          <p className="font-display font-bold text-white text-sm">{result.population}</p>
                        </div>
                      </div>

                      {/* Center: 3D Card */}
                      {theme && (
                        <div className="h-[380px]">
                          <Canvas
                            camera={{ position:[0,0,7], fov:50 }}
                            gl={{ antialias:true, alpha:true, toneMapping:THREE.ACESFilmicToneMapping }}
                            style={{ background:'transparent' }}
                          >
                            <ambientLight intensity={0.75} />
                            <pointLight position={[5, 5, 5]}  intensity={1.5} color="#ffffff" />
                            <pointLight position={[5, 5, 5]}  intensity={1.2} color={theme.primaryColor} />
                            <pointLight position={[-4,-3, 4]} intensity={0.7} color={theme.secondaryColor} />
                            <CardSlab3D theme={theme} name={result.name} set={result.set} scale={1.0} autoRotate />
                          </Canvas>
                        </div>
                      )}

                      {/* Right: Metadata */}
                      <div className="flex flex-col gap-5">
                        <div>
                          <p className="font-display text-[9px] tracking-widest uppercase text-text-muted mb-1">CARD NAME</p>
                          <h2 className="font-display font-black text-white text-2xl uppercase">{result.name}</h2>
                        </div>
                        {[
                          { label: 'SET',          value: result.set },
                          { label: 'CARD NUMBER',  value: result.cardNumber },
                          { label: 'VARIANT',      value: result.variant },
                          { label: 'RELEASE DATE', value: result.releaseDate },
                          { label: 'SUBMITTED BY', value: result.submittedBy },
                        ].map(({ label, value }) => (
                          <div key={label}>
                            <p className="font-display text-[9px] tracking-widest uppercase text-text-muted">{label}</p>
                            <p className="text-white text-sm mt-0.5">{value}</p>
                          </div>
                        ))}
                        <div className="flex gap-3 mt-2">
                          <GoldButton href={`/cereal-lookup/${result.id}`} variant="filled" size="sm">
                            FULL DETAILS
                          </GoldButton>
                          <button
                            onClick={() => { setQuery(''); setResult(null); setSearched(false) }}
                            className="font-display text-[10px] tracking-widest uppercase text-text-muted hover:text-white transition-colors px-4 py-2 border border-white/10 rounded-full">
                            VERIFY ANOTHER
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* ── GRADE BREAKDOWN ── */}
                <section className="py-24 px-6" style={{ background: '#060610' }}>
                  <div className="max-w-[1100px] mx-auto">
                    <div className="text-center mb-16">
                      <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">
                        TRANSPARENCY. PRECISION. TRUST.
                      </p>
                      <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">GRADE BREAKDOWN</h2>
                    </div>

                    <div className="grid md:grid-cols-5 gap-5">
                      {/* ZON Grade overall */}
                      <motion.div
                        initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
                        className="md:col-span-1 flex flex-col items-center justify-center gap-3 rounded-2xl border border-gold/20 p-8"
                        style={{ background: 'rgba(201,165,76,0.05)' }}>
                        <p className="font-display text-[9px] tracking-widest uppercase text-gold">ZON GRADE</p>
                        <span className="font-display font-black text-gold"
                              style={{ fontSize: '5rem', lineHeight:1, textShadow:'0 0 40px rgba(201,165,76,0.6)' }}>
                          {result.grade}
                        </span>
                        <p className="font-display text-[9px] tracking-widest uppercase text-white/60">{result.gradeLabel}</p>
                      </motion.div>

                      {/* 4 sub-grades */}
                      {[
                        { label: 'CENTERING', score: result.centering, sublabel: 'Perfectly centered',    color: '#C9A54C' },
                        { label: 'CORNERS',   score: result.corners,   sublabel: 'Sharp & unfrayed',       color: '#00BFFF' },
                        { label: 'EDGES',     score: result.edges,     sublabel: 'Clean, no chips',        color: '#9B59FF' },
                        { label: 'SURFACE',   score: result.surface,   sublabel: 'Full gloss preserved',   color: '#00E676' },
                      ].map(({ label, score, sublabel, color }, i) => (
                        <motion.div key={label}
                          initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                          viewport={{ once:true }} transition={{ delay: i * 0.1 }}
                          className="flex flex-col gap-4 rounded-2xl border p-6"
                          style={{ borderColor: color + '25', background: color + '06' }}>
                          <p className="font-display text-[9px] tracking-widest uppercase" style={{ color }}>{label}</p>
                          <span className="font-display font-black text-white text-5xl leading-none">{score}</span>
                          <p className="text-text-muted text-xs">{sublabel}</p>
                          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width:0 }}
                              whileInView={{ width:`${(score/10)*100}%` }}
                              viewport={{ once:true }}
                              transition={{ duration:1, delay: i * 0.1 + 0.3, ease:[0.22,1,0.36,1] }}
                              className="h-full rounded-full"
                              style={{ background: color }}
                            />
                          </div>
                          <p className="font-display text-[9px] text-text-muted">{score}/10</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* ── PROOF & VERIFICATION ── */}
                <section className="py-24 px-6" style={{ background: '#000' }}>
                  <div className="max-w-[1100px] mx-auto">
                    <div className="text-center mb-16">
                      <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">DOCUMENTATION</p>
                      <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">PROOF & VERIFICATION</h2>
                    </div>

                    <div className="grid grid-cols-3 md:grid-cols-9 gap-3">
                      {PROOF_IMAGES.map((label, i) => (
                        <motion.div key={label}
                          initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }}
                          viewport={{ once:true }} transition={{ delay: i * 0.06 }}
                          className="group aspect-square rounded-xl flex flex-col items-center justify-center gap-2 border border-white/6 cursor-pointer hover:border-gold/30 transition-all duration-300 overflow-hidden relative"
                          style={{ background: theme ? theme.primaryColor + '0a' : 'rgba(255,255,255,0.02)' }}>
                          {/* Placeholder card image */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                               style={{ background: theme ? theme.primaryColor + '10' : '' }} />
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}
                               className="w-6 h-6 text-white/20">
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

                {/* ── BOTTOM 3-COL: GRADING INFO + QR + POPULATION ── */}
                <section className="py-24 px-6" style={{ background: '#060610' }}>
                  <div className="max-w-[1100px] mx-auto grid md:grid-cols-3 gap-8">

                    {/* Grading Info */}
                    <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
                      className="rounded-2xl border border-white/6 p-6"
                      style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <p className="font-display text-[10px] tracking-widest uppercase text-gold mb-6">GRADING INFO</p>
                      {[
                        { label: 'Date Graded',    value: result.dateGraded },
                        { label: 'Grading #',      value: result.gradingNumber },
                        { label: 'Centering',      value: `${result.centering}/10` },
                        { label: 'Grader',         value: 'ZON Certified #0071' },
                        { label: 'Time to Grade',  value: result.gradingTime },
                        { label: 'Method',         value: 'Optical + Manual' },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between items-center py-2 border-b border-white/4 last:border-0">
                          <span className="text-text-muted text-xs">{label}</span>
                          <span className="font-display text-white text-xs">{value}</span>
                        </div>
                      ))}
                    </motion.div>

                    {/* Scan to Verify */}
                    <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                      viewport={{ once:true }} transition={{ delay:0.1 }}
                      className="rounded-2xl border border-white/6 p-6 flex flex-col items-center justify-center text-center gap-4"
                      style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <p className="font-display text-[10px] tracking-widest uppercase text-gold">SCAN TO VERIFY</p>
                      {/* QR Code placeholder */}
                      <div className="w-32 h-32 rounded-xl flex items-center justify-center border border-gold/20"
                           style={{ background: 'rgba(201,165,76,0.06)' }}>
                        <svg viewBox="0 0 80 80" className="w-20 h-20 text-gold/60" fill="currentColor">
                          <rect x="5" y="5" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3"/>
                          <rect x="11" y="11" width="16" height="16"/>
                          <rect x="47" y="5" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3"/>
                          <rect x="53" y="11" width="16" height="16"/>
                          <rect x="5" y="47" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3"/>
                          <rect x="11" y="53" width="16" height="16"/>
                          <rect x="47" y="47" width="8" height="8"/>
                          <rect x="59" y="47" width="8" height="8"/>
                          <rect x="47" y="59" width="8" height="8"/>
                          <rect x="59" y="59" width="8" height="8"/>
                        </svg>
                      </div>
                      <p className="text-text-muted text-xs">verify.zonquantum.com</p>
                      <p className="font-display text-[9px] tracking-widest uppercase text-white/40">NFC ID: {result.nfcId}</p>
                    </motion.div>

                    {/* Population Report */}
                    <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                      viewport={{ once:true }} transition={{ delay:0.2 }}
                      className="rounded-2xl border border-white/6 p-6"
                      style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <p className="font-display text-[10px] tracking-widest uppercase text-gold mb-2">POPULATION REPORT</p>
                      <p className="text-text-muted text-xs mb-6">Total graded: 12</p>
                      <div className="flex flex-col gap-3">
                        {POPULATION_DATA.map(({ grade, count, max, color }, i) => (
                          <div key={grade} className="flex items-center gap-3">
                            <span className="font-display text-[8px] tracking-wider text-text-muted w-20 flex-shrink-0">{grade}</span>
                            <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                              <motion.div
                                initial={{ width:0 }}
                                whileInView={{ width:`${(count/max)*100}%` }}
                                viewport={{ once:true }}
                                transition={{ duration:0.8, delay: i * 0.1 + 0.3 }}
                                className="h-full rounded-full"
                                style={{ background: color }}
                              />
                            </div>
                            <span className="font-display text-[10px] text-white w-4 text-right">{count}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </section>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── DEFAULT (no search yet) ── */}
      {!searched && (
        <section className="py-16 px-6">
          <div className="max-w-[1100px] mx-auto text-center">
            <p className="text-text-muted text-sm">Enter a Cereal ID or card name above to begin verification</p>
            <div className="mt-12 grid grid-cols-3 md:grid-cols-6 gap-4">
              {['Luminous Phoenix','Cosmic Eclipse','Celestial Wraith','Ember Dragon','Golden Legend','Omniverse Prime'].map((name, i) => (
                <motion.button key={name}
                  initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => { setQuery(name); setTimeout(() => { const r = searchCards(name); setResult(r[0]??null); setSearched(true) }, 0) }}
                  className="rounded-xl p-4 border border-white/6 hover:border-gold/30 text-center transition-all duration-200 group"
                  style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="font-display text-[9px] tracking-wider uppercase text-text-muted group-hover:text-gold transition-colors leading-tight">{name}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
