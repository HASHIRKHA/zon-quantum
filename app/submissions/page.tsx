'use client'
import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

const STEPS = [
  { num: '01', title: 'PREPARE YOUR CARDS',    desc: 'Place each card in a penny sleeve, then a semi-rigid holder. No top loaders. Cards must be clean and dry.',                                          color: '#C9A54C', angle: 0   },
  { num: '02', title: 'COMPLETE THE FORM',      desc: 'Fill out our online submission form. List every card with set name, card number, and declared value.',                                              color: '#00BFFF', angle: 72  },
  { num: '03', title: 'SHIP SECURELY',          desc: 'Use a rigid mailer or small box with bubble wrap. Ship insured. We accept FedEx, UPS, and USPS.',                                                  color: '#9B59FF', angle: 144 },
  { num: '04', title: 'GRADING IN PROGRESS',    desc: "Your order enters our queue. You'll receive email updates as your cards move through each inspection stage.",                                       color: '#00E676', angle: 216 },
  { num: '05', title: 'RECEIVE YOUR SLABS',     desc: 'Graded cards are encapsulated, labeled, and shipped back. Track your order in the ZON portal.',                                                    color: '#FF6B35', angle: 288 },
]

const TIERS = [
  { name: 'STANDARD',     turnaround: '60–90 days', price: '$18',  highlight: false, desc: 'For bulk modern submissions. Best value for large orders.' },
  { name: 'EXPRESS',      turnaround: '20–30 days', price: '$35',  highlight: false, desc: 'Faster grading for mid-value cards. Priority queue access.' },
  { name: 'PRIORITY',     turnaround: '10 days',    price: '$65',  highlight: true,  desc: 'Near-immediate grading. Ideal for valuable singles.' },
  { name: 'QUANTUM',      turnaround: '5 days',     price: '$120', highlight: false, desc: 'Our fastest tier. White-glove handling. Dedicated grader.' },
  { name: 'WALK-THROUGH', turnaround: '1–2 days',   price: '$250', highlight: false, desc: 'Same or next-day turnaround for ultra-high-value cards only.' },
]

/** Orbital step indicator — 5 colored nodes spinning around a central core */
function OrbitalSystem() {
  const RADIUS = 160
  return (
    <div className="relative mx-auto" style={{ width: 400, height: 400 }}>
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: '1px solid rgba(201,165,76,0.12)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      {/* Mid ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: 40, border: '1px solid rgba(155,89,255,0.1)',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      />
      {/* Inner ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: 90, border: '1px dashed rgba(0,191,255,0.1)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />

      {/* Central core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-full"
          style={{ width: 80, height: 80, background: 'radial-gradient(circle,#C9A54C,#D4AF37,rgba(201,165,76,0.1))', boxShadow: '0 0 60px rgba(201,165,76,0.5), 0 0 120px rgba(201,165,76,0.2)' }}
        />
        {/* Inner shine */}
        <div className="absolute rounded-full" style={{ width: 30, height: 30, background: 'radial-gradient(circle,rgba(255,255,255,0.6),transparent)', top: '50%', left: '50%', marginTop: -15, marginLeft: -15 }} />
      </div>

      {/* Orbiting step nodes */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {STEPS.map(({ num, color, angle }) => {
          const rad = (angle * Math.PI) / 180
          const x = 200 + RADIUS * Math.cos(rad) - 22
          const y = 200 + RADIUS * Math.sin(rad) - 22
          return (
            <motion.div
              key={num}
              className="absolute flex items-center justify-center rounded-full"
              style={{
                width: 44, height: 44, left: x, top: y,
                background: color + '20',
                border: `2px solid ${color}60`,
                boxShadow: `0 0 20px ${color}40`,
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            >
              <span className="font-display text-[10px] font-black" style={{ color }}>{num}</span>
              {/* Ping effect */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: `1px solid ${color}` }}
                animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: parseInt(num) * 0.4 }}
              />
            </motion.div>
          )
        })}
      </motion.div>

      {/* Connector beams (lines from center to each node) */}
      <svg className="absolute inset-0 pointer-events-none" width="400" height="400">
        {STEPS.map(({ angle, color, num }) => {
          const rad = (angle * Math.PI) / 180
          const x2 = 200 + RADIUS * Math.cos(rad)
          const y2 = 200 + RADIUS * Math.sin(rad)
          return (
            <line
              key={num}
              x1="200" y1="200" x2={x2} y2={y2}
              stroke={color} strokeWidth="0.5" strokeOpacity="0.2"
              strokeDasharray="3 4"
            />
          )
        })}
      </svg>
    </div>
  )
}

/** Animated data-stream vertical line for step timeline */
function StreamLine({ color }: { color: string }) {
  return (
    <div className="absolute left-9 top-0 bottom-0 w-px overflow-hidden hidden md:block">
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, transparent, ${color}30, transparent)` }} />
      <motion.div
        style={{ position: 'absolute', width: '100%', height: 60, background: `linear-gradient(to bottom, transparent, ${color}, transparent)` }}
        animate={{ y: ['-100%', '200%'] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

export default function SubmissionsPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroOp = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroY  = useTransform(scrollYProgress, [0, 1], [0, 80])

  const [selectedTier, setSelectedTier] = useState('PRIORITY')
  const [formFocus, setFormFocus] = useState<string | null>(null)

  // Seeded random — deterministic for SSR/client match
  const sr = (seed: number) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x) }
  const STARS = Array.from({ length: 60 }, (_, i) => ({
    w: sr(i * 7 + 1) * 2 + 0.5, h: sr(i * 7 + 2) * 2 + 0.5,
    top: sr(i * 7 + 3) * 100, left: sr(i * 7 + 4) * 100,
    bg: ['#C9A54C','#00BFFF','#9B59FF','white'][Math.floor(sr(i * 7 + 5) * 4)],
    dur: 2 + sr(i * 7 + 6) * 4, delay: sr(i * 7 + 7) * 3,
  }))

  return (
    <main className="overflow-x-hidden" style={{ background: '#000' }}>

      {/* ── ORBITAL HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Deep space bg */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%,rgba(0,191,255,0.08) 0%,rgba(155,89,255,0.05) 40%,rgba(0,0,0,0) 70%)' }} />

        {/* Twinkling star field — seeded random for SSR safety */}
        {STARS.map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ width: s.w, height: s.h, top: `${s.top}%`, left: `${s.left}%`, background: s.bg }}
            animate={{ opacity: [0.1, 0.8, 0.1] }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }}
          />
        ))}

        {/* Scanline */}
        <div className="absolute inset-0 scanline-overlay pointer-events-none" />

        <motion.div
          className="relative z-10 flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto px-6 w-full"
          style={{ y: heroY, opacity: heroOp }}
        >
          {/* Left text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.p
              className="font-display text-[11px] tracking-[0.4em] uppercase text-gold mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              GET GRADED
            </motion.p>

            <motion.h1
              className="font-display font-black text-white uppercase leading-none mb-6"
              style={{ fontSize: 'clamp(48px, 8vw, 100px)' }}
              initial={{ opacity: 0, x: -50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.16,1,0.3,1] }}
            >
              SUBMIT<br/>
              <span className="text-shimmer">YOUR</span><br/>
              CARDS
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              style={{ height: 1, background: 'linear-gradient(to right,#C9A54C,#00BFFF,transparent)', transformOrigin: 'left' }}
              className="mb-6"
            />

            <motion.p
              className="text-text-muted text-lg leading-relaxed mb-8 max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              Five tiers. One standard. Your cards deserve the best — send them to ZON Quantum.
            </motion.p>

            <motion.div
              className="flex gap-4 flex-wrap justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <GoldButton href="#submit-form" variant="filled" size="lg">START SUBMISSION</GoldButton>
              <GoldButton href="#tiers" variant="outline" size="lg">VIEW TIERS</GoldButton>
            </motion.div>
          </div>

          {/* Right orbital */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 1.4, ease: [0.16,1,0.3,1] }}
          >
            <OrbitalSystem />
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="font-display text-[9px] tracking-[0.3em] text-white/30">SCROLL</span>
          <div className="relative w-px h-12 overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <motion.div
              className="absolute top-0 w-full"
              style={{ height: '50%', background: 'linear-gradient(to bottom,transparent,#C9A54C)' }}
              animate={{ y: ['0%', '200%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>

        <div className="absolute bottom-0 inset-x-0 h-40" style={{ background: 'linear-gradient(to top,#000,transparent)' }} />
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-32 px-6" style={{ background: 'linear-gradient(to bottom,#000,#060610)' }}>
        <div className="max-w-[900px] mx-auto">
          <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">THE PROCESS</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">HOW IT WORKS</h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ height: 1, background: 'linear-gradient(to right,transparent,#C9A54C,transparent)', transformOrigin: 'center', maxWidth: 200, margin: '1.5rem auto 0' }}
            />
          </motion.div>

          <div className="relative">
            {/* Animated stream line */}
            <StreamLine color="#C9A54C" />

            {STEPS.map(({ num, title, desc, color }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22,1,0.36,1] }}
                className="flex gap-8 mb-12 last:mb-0 group"
              >
                {/* Number circle with glow */}
                <div className="flex-shrink-0 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-[72px] h-[72px] rounded-full flex items-center justify-center relative"
                    style={{ border: `2px solid ${color}50`, background: color + '12' }}
                  >
                    <span className="font-display font-black text-lg" style={{ color }}>{num}</span>
                    {/* Orbit ring */}
                    <motion.div
                      className="absolute inset-[-8px] rounded-full"
                      style={{ border: `1px solid ${color}25` }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'linear' }}
                    />
                    {/* Ping on view */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ border: `1px solid ${color}` }}
                      initial={{ scale: 1, opacity: 0.6 }}
                      whileInView={{ scale: 2, opacity: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.8 }}
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div
                  className="pt-4 flex-1 rounded-xl p-5 border border-transparent group-hover:border-white/5 transition-all duration-500"
                  style={{ background: 'transparent' }}
                  whileHover={{ background: color + '05', borderColor: color + '20' }}
                >
                  <h3 className="font-display text-white text-sm tracking-widest uppercase mb-2 transition-colors duration-300"
                      style={{ color: 'white' }}
                      onMouseEnter={e => (e.currentTarget.style.color = color)}
                      onMouseLeave={e => (e.currentTarget.style.color = 'white')}
                  >
                    {title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIER SELECTOR ── */}
      <section id="tiers" className="py-32 px-6" style={{ background: '#060610' }}>
        <div className="max-w-[1100px] mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">SERVICE LEVELS</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">CHOOSE YOUR TIER</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {TIERS.map(({ name, turnaround, price, highlight, desc }, i) => {
              const isSelected = selectedTier === name
              return (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  onClick={() => setSelectedTier(name)}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="flex flex-col gap-4 rounded-xl p-5 border cursor-none relative overflow-hidden transition-all duration-300"
                  style={{
                    borderColor: isSelected ? '#C9A54C50' : 'rgba(255,255,255,0.05)',
                    background:  isSelected ? 'rgba(201,165,76,0.06)' : 'rgba(255,255,255,0.02)',
                    boxShadow:   isSelected ? '0 0 40px rgba(201,165,76,0.12)' : 'none',
                  }}
                >
                  {highlight && !isSelected && (
                    <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right,transparent,#C9A54C,transparent)' }} />
                  )}
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: 'radial-gradient(circle at 50% 0%,rgba(201,165,76,0.1),transparent 70%)' }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <p className="font-display text-[9px] tracking-widest uppercase text-gold">{name}</p>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-4 h-4 rounded-full flex items-center justify-center"
                        style={{ background: '#C9A54C' }}
                      >
                        <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                          <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </motion.div>
                    )}
                  </div>
                  <p className="font-display font-black text-white text-2xl">{price}</p>
                  <p className="font-display text-xs text-text-muted">{turnaround}</p>
                  <div className="h-px" style={{ background: isSelected ? 'rgba(201,165,76,0.2)' : 'rgba(255,255,255,0.05)' }} />
                  <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
                </motion.div>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTier}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-8 rounded-xl p-5 border border-gold/10 flex items-center justify-between gap-4"
              style={{ background: 'rgba(201,165,76,0.04)' }}
            >
              <p className="font-display text-white text-sm">
                Selected: <span className="text-gold">{selectedTier}</span> — {TIERS.find(t => t.name === selectedTier)?.turnaround} turnaround
              </p>
              <GoldButton href="#submit-form" variant="outline" size="sm">START NOW</GoldButton>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── SUBMISSION FORM ── */}
      <section id="submit-form" className="py-32 px-6 relative overflow-hidden" style={{ background: '#000' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%,rgba(155,89,255,0.06),transparent)' }} />

        <div className="max-w-[640px] mx-auto relative z-10">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">READY?</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">BEGIN YOUR<br/>SUBMISSION</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl p-8 relative overflow-hidden"
            style={{ border: '1px solid rgba(201,165,76,0.12)', background: 'rgba(201,165,76,0.02)' }}
          >
            {/* Animated border glow */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none border-glow-animated opacity-30" />

            <div className="grid gap-5 relative z-10">
              {/* Name */}
              {['Full Name', 'Email Address', 'Phone Number'].map(label => {
                const isFocused = formFocus === label
                return (
                  <div key={label}>
                    <label className="block font-display text-[9px] tracking-widest uppercase mb-2 transition-colors duration-200"
                           style={{ color: isFocused ? '#C9A54C' : 'rgba(255,255,255,0.4)' }}>
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full rounded-lg px-4 py-3.5 text-white text-sm outline-none transition-all duration-300"
                        style={{
                          background: isFocused ? 'rgba(201,165,76,0.05)' : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${isFocused ? 'rgba(201,165,76,0.4)' : 'rgba(255,255,255,0.07)'}`,
                          boxShadow: isFocused ? '0 0 20px rgba(201,165,76,0.08)' : 'none',
                        }}
                        onFocus={() => setFormFocus(label)}
                        onBlur={() => setFormFocus(null)}
                      />
                      {isFocused && (
                        <motion.div
                          className="absolute bottom-0 left-0 h-px"
                          style={{ transformOrigin: 'left', background: 'linear-gradient(to right,#C9A54C,#D4AF37)' }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                        />
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Tier select */}
              <div>
                <label className="block font-display text-[9px] tracking-widest uppercase text-text-muted mb-2">SERVICE TIER</label>
                <div className="relative">
                  <select
                    className="w-full rounded-lg px-4 py-3.5 text-white text-sm outline-none appearance-none cursor-none transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                    value={selectedTier}
                    onChange={e => setSelectedTier(e.target.value)}
                    onFocus={() => setFormFocus('tier')}
                    onBlur={() => setFormFocus(null)}
                  >
                    {TIERS.map(t => (
                      <option key={t.name} value={t.name} style={{ background: '#060610' }}>
                        {t.name} — {t.price}/card ({t.turnaround})
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg viewBox="0 0 10 6" fill="none" className="w-3 h-3">
                      <path d="M1 1l4 4 4-4" stroke="#C9A54C" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-display text-[9px] tracking-widest uppercase text-text-muted mb-2">NOTES</label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg px-4 py-3.5 text-white text-sm outline-none resize-none transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                  onFocus={() => setFormFocus('notes')}
                  onBlur={() => setFormFocus(null)}
                />
              </div>

              <GoldButton variant="filled" size="lg">SUBMIT ORDER</GoldButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="py-24 px-6 text-center relative overflow-hidden" style={{ background: '#060610' }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 40% 80% at 50% 50%,rgba(201,165,76,0.05),transparent)' }} />
        <motion.p
          className="font-display text-[11px] tracking-[0.4em] uppercase text-gold mb-4"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        >
          QUESTIONS?
        </motion.p>
        <motion.h2
          className="font-display font-black text-white uppercase text-3xl md:text-4xl mb-8"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          TALK TO OUR TEAM
        </motion.h2>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <GoldButton href="/contact" variant="outline" size="lg">CONTACT US</GoldButton>
        </motion.div>
      </section>
    </main>
  )
}
