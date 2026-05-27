'use client'
import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

const TIMELINE = [
  { year: '2019', title: 'FOUNDED',             desc: 'ZON Quantum was born from a single belief: every card deserves perfect documentation.' },
  { year: '2021', title: 'FIRST 10,000 GRADES', desc: 'Achieved our first 10,000 certified grades. The community took notice.' },
  { year: '2022', title: 'STARFALL EVENTS',      desc: 'Launched our live event grading series — bringing the experience to collectors everywhere.' },
  { year: '2024', title: 'BLOCKCHAIN REGISTRY',  desc: 'Every ZON-graded card now lives on an immutable digital ledger. Tamper-proof forever.' },
  { year: '2025', title: 'QUANTUM ERA',           desc: 'New optical scanning tech. Sub-0.1mm precision. The highest standard in the industry.' },
]

const TEAM = [
  { name: 'AXIOM VALE', role: 'Chief Grading Officer',  color: '#C9A54C', initials: 'AV' },
  { name: 'NOVA CHEN',  role: 'Head of Authentication', color: '#00BFFF', initials: 'NC' },
  { name: 'REX STORM',  role: 'Technology Director',    color: '#9B59FF', initials: 'RS' },
  { name: 'LYRA MOSS',  role: 'Events & Community',     color: '#00E676', initials: 'LM' },
]

const STATS = [
  { num: 200000, suffix: '+', label: 'Cards Graded',       display: '200K+' },
  { num: 99.4,   suffix: '%', label: 'Accuracy Rate',      display: '99.4%', decimals: 1 },
  { num: 47,     suffix: '',  label: 'Inspection Points',  display: '47'   },
  { num: 8,      suffix: '',  label: 'Grading Tiers',      display: '8'    },
]

/** Animated count-up number */
function CountUp({ display, color }: { display: string; color?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const [shown, setShown] = useState('0')

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); obs.disconnect() }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let frame = 0
    const total = 60
    const timer = setInterval(() => {
      frame++
      const progress = frame / total
      const eased = 1 - Math.pow(1 - progress, 3)
      // Extract numeric part
      const numeric = parseFloat(display.replace(/[^0-9.]/g, ''))
      const current = numeric * eased
      const suffix  = display.replace(/[0-9.]/g, '')
      if (display.includes('K')) {
        setShown(current >= 100 ? `${Math.floor(current / 1000)}K${suffix.replace('K','+')}` : `${Math.floor(current / 1000)}K+`)
      } else if (display.includes('.')) {
        setShown(`${(numeric * eased).toFixed(1)}${suffix}`)
      } else {
        setShown(`${Math.floor(numeric * eased)}${suffix}`)
      }
      if (frame >= total) { setShown(display); clearInterval(timer) }
    }, 25)
    return () => clearInterval(timer)
  }, [started, display])

  return (
    <div ref={ref} className="font-display font-black text-3xl" style={{ color: color ?? '#C9A54C' }}>
      {shown}
    </div>
  )
}

/** Constellation particle hero background */
function ConstellationBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = canvas.width  = window.innerWidth
    let H = canvas.height = 700
    let raf: number
    const mouse = { x: W / 2, y: H / 2 }

    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 0.5,
    }))

    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('mousemove', onMove)

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      // Connect nearby pts
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(201,165,76,${0.12 * (1 - d / 120)})`
            ctx.lineWidth   = 0.5
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
        // Mouse influence
        const dx = pts[i].x - mouse.x
        const dy = pts[i].y - mouse.y
        const d  = Math.sqrt(dx * dx + dy * dy)
        if (d < 150) {
          pts[i].vx += (dx / d) * 0.03
          pts[i].vy += (dy / d) * 0.03
        }

        pts[i].x += pts[i].vx
        pts[i].y += pts[i].vy
        pts[i].vx *= 0.99
        pts[i].vy *= 0.99
        if (pts[i].x < 0 || pts[i].x > W) pts[i].vx *= -1
        if (pts[i].y < 0 || pts[i].y > H) pts[i].vy *= -1

        ctx.beginPath()
        ctx.fillStyle = `rgba(201,165,76,0.6)`
        ctx.arc(pts[i].x, pts[i].y, pts[i].r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => { W = canvas.width = window.innerWidth }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full pointer-events-none"
      style={{ height: '100%', opacity: 0.7 }}
    />
  )
}

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY  = useTransform(scrollYProgress, [0, 1], [0, 100])
  const heroOp = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <main className="pt-24 overflow-x-hidden" style={{ background: '#000' }}>

      {/* ── CONSTELLATION HERO ── */}
      <section ref={heroRef} className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(201,165,76,0.06), transparent)' }} />
        <ConstellationBg />

        <motion.div
          className="text-center relative z-10 max-w-4xl mx-auto px-6"
          style={{ y: heroY, opacity: heroOp }}
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ delay: 0.2, duration: 1.1 }}
            className="font-display text-[11px] uppercase text-gold mb-5"
          >
            WHO WE ARE
          </motion.p>

          <motion.h1
            className="font-display font-black text-white uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(44px, 8vw, 110px)' }}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.35, duration: 1.1, ease: [0.16,1,0.3,1] }}
          >
            BEYOND THE<br />
            <span className="text-shimmer">GRADE</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.0, duration: 1.2, ease: [0.22,1,0.36,1] }}
            style={{ height: 1, background: 'linear-gradient(to right,transparent,#C9A54C,transparent)', transformOrigin: 'center' }}
            className="mb-6"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-text-muted text-lg leading-relaxed max-w-2xl mx-auto"
          >
            ZON Quantum isn&apos;t just a grading company. We are custodians of culture — the bridge between
            a card&apos;s present condition and its eternal legacy.
          </motion.p>
        </motion.div>

        <div className="absolute bottom-0 inset-x-0 h-32" style={{ background: 'linear-gradient(to top,#000,transparent)' }} />
      </section>

      {/* ── MISSION + STATS ── */}
      <section className="py-24 px-6" style={{ background: 'linear-gradient(to bottom,#000,#060610)' }}>
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          >
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-4">OUR MISSION</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl leading-tight mb-6">
              PRECISION IS<br />NOT OPTIONAL
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              Every card that enters our facility undergoes a 47-point inspection. We measure centering to
              the hundredth of a millimeter. We photograph every corner under 4K magnification.
              We do not cut corners — we grade them.
            </p>
            <GoldButton href="/grading" variant="filled" size="md">VIEW GRADING STANDARDS</GoldButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            className="grid grid-cols-2 gap-4"
          >
            {STATS.map(({ display, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.04, borderColor: 'rgba(201,165,76,0.3)', boxShadow: '0 0 30px rgba(201,165,76,0.08)' }}
                className="rounded-xl p-6 border border-gold/10 cursor-none relative overflow-hidden"
                style={{ background: 'rgba(201,165,76,0.04)' }}
              >
                <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                     style={{ background: 'radial-gradient(circle at center,rgba(201,165,76,0.06),transparent)' }} />
                <CountUp display={display} />
                <p className="text-text-muted text-sm mt-1">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-24 px-6" style={{ background: '#060610' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">HISTORY</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">OUR JOURNEY</h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <motion.div
              className="absolute left-[72px] top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom,transparent,rgba(201,165,76,0.3),transparent)' }}
              initial={{ scaleY: 0, transformOrigin: 'top' }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22,1,0.36,1] }}
            />

            {TIMELINE.map(({ year, title, desc }, i) => (
              <motion.div
                key={year}
                className="flex gap-8 mb-12 last:mb-0"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22,1,0.36,1] }}
              >
                {/* Year + dot */}
                <div className="flex-shrink-0 w-[72px] flex flex-col items-end gap-2 pt-1">
                  <span className="font-display font-black text-gold text-lg leading-none">{year}</span>
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-gold" />
                    <div className="absolute inset-0 rounded-full" style={{ background: '#C9A54C', animation: 'ping-gold 2s ease-out infinite' }} />
                  </div>
                </div>
                <div className="flex-1 rounded-xl p-5 border border-white/5 hover:border-gold/20 transition-all duration-300 group" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="font-display text-white text-sm tracking-widest uppercase mb-2 group-hover:text-gold transition-colors">{title}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 px-6" style={{ background: '#000' }}>
        <div className="max-w-[1100px] mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">THE TEAM</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">BUILT BY COLLECTORS</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TEAM.map(({ name, role, color, initials }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 40px ${color}15` }}
                className="flex flex-col items-center gap-4 rounded-xl p-6 border border-white/6 cursor-none relative overflow-hidden group"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full flex items-center justify-center relative" style={{ background: color + '15', border: `2px solid ${color}40` }}>
                  <span className="font-display font-black text-lg" style={{ color }}>{initials}</span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ border: `2px solid ${color}80`, animation: 'ping-gold 1.5s ease-out infinite' }} />
                </div>
                <div className="text-center">
                  <p className="font-display text-white text-xs tracking-widest uppercase mb-1">{name}</p>
                  <p className="text-text-muted text-xs">{role}</p>
                </div>
                {/* Bottom color bar */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(to right,transparent,${color},transparent)` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-6 text-center relative overflow-hidden" style={{ background: 'linear-gradient(to bottom,#000,#060610,#000)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(201,165,76,0.06),transparent)',
        }} />
        <motion.h2
          className="font-display font-black text-white uppercase text-4xl md:text-6xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          READY TO PROTECT<br />
          <span className="text-shimmer">YOUR LEGACY?</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <GoldButton href="/submissions" variant="filled" size="lg">START GRADING</GoldButton>
        </motion.div>
      </section>
    </main>
  )
}
