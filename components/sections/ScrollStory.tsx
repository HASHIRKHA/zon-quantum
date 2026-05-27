'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const PANELS = [
  {
    eyebrow: 'THE SCIENCE',
    title:   'PRECISION\nGRADING',
    body:    'Every card passes through our multi-point optical scanning system. Sub-millimeter measurements. Zero tolerance.',
    accent:  '#C9A54C',
    number:  '01',
    align:   'right',
  },
  {
    eyebrow: 'THE STANDARD',
    title:   'GEM MINT\nPERFECTION',
    body:    'Our ZON Grade 10 is the pinnacle. Awarded only to cards that meet the most exacting centering, corner, edge, and surface criteria.',
    accent:  '#00BFFF',
    number:  '02',
    align:   'left',
  },
  {
    eyebrow: 'THE LEGACY',
    title:   'YOUR CARD.\nYOUR HISTORY.',
    body:    'Once graded, your card lives in the ZON blockchain registry — tamper-proof, verifiable forever. Scan. Verify. Trust.',
    accent:  '#9B59FF',
    number:  '03',
    align:   'right',
  },
]

function ParallaxPanel({ panel, index }: { panel: typeof PANELS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ghostY   = useTransform(scrollYProgress, [0, 1], [80, -80])
  const textY    = useTransform(scrollYProgress, [0, 1], [40, -40])
  const opacity  = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const isRight  = panel.align === 'right'

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 py-28 overflow-hidden"
      style={{ borderTop: index > 0 ? '1px solid rgba(255,255,255,0.04)' : undefined }}
    >
      {/* Accent glow blob */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 50% 50% at ${isRight ? '70%' : '30%'} 50%, ${panel.accent}0c 0%, transparent 70%)`,
          opacity,
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.02,
          backgroundImage: `linear-gradient(${panel.accent} 1px, transparent 1px), linear-gradient(90deg, ${panel.accent} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Animated scan line */}
      <motion.div
        className="absolute inset-x-0 h-px pointer-events-none"
        style={{ background: `linear-gradient(to right,transparent,${panel.accent}30,transparent)` }}
        animate={{ y: ['-50vh', '150vh'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear', delay: index * 2 }}
      />

      <div className="max-w-[1100px] w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* Ghost Number — parallax */}
        <motion.div
          className={`hidden md:flex items-center justify-center ${isRight ? 'order-2' : 'order-1'}`}
          style={{ y: ghostY }}
        >
          <div className="relative">
            {/* Number */}
            <span
              className="font-display font-black select-none"
              style={{
                fontSize: 'clamp(160px, 22vw, 280px)',
                lineHeight: 1,
                color: 'transparent',
                WebkitTextStroke: `1px ${panel.accent}25`,
                textShadow: `0 0 120px ${panel.accent}10`,
              }}
            >
              {panel.number}
            </span>

            {/* Orbiting accent dot */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 10, height: 10,
                  background: panel.accent,
                  boxShadow: `0 0 20px ${panel.accent}`,
                  top: '-90px', left: '50%',
                  marginLeft: -5,
                }}
              />
            </motion.div>

            {/* Data lines */}
            {[...Array(3)].map((_, j) => (
              <motion.div
                key={j}
                className="absolute left-0 w-px"
                style={{
                  top: `${20 + j * 30}%`,
                  height: 1,
                  background: `linear-gradient(to right,${panel.accent}40,transparent)`,
                  width: `${40 + j * 20}px`,
                }}
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + j * 0.1 }}
              />
            ))}
          </div>
        </motion.div>

        {/* Text block */}
        <motion.div
          className={`flex flex-col gap-5 ${isRight ? 'order-1' : 'order-2'}`}
          style={{ y: textY }}
        >
          <motion.p
            className="font-display text-[11px] tracking-[0.3em] uppercase"
            style={{ color: panel.accent }}
            initial={{ opacity: 0, x: isRight ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {panel.eyebrow}
          </motion.p>

          <motion.h2
            className="font-display font-black text-white uppercase leading-tight"
            style={{
              fontSize: 'clamp(38px, 5vw, 76px)',
              textShadow: `0 0 60px ${panel.accent}25`,
              whiteSpace: 'pre-line',
            }}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16,1,0.3,1] }}
          >
            {panel.title}
          </motion.h2>

          {/* Animated divider */}
          <motion.div
            className="h-px"
            style={{ background: `linear-gradient(to right, ${panel.accent}, transparent)`, maxWidth: 120 }}
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.3 }}
          />

          <motion.p
            className="text-text-muted text-base leading-relaxed max-w-md"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            {panel.body}
          </motion.p>

          {/* Stat pill */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 self-start"
            style={{ border: `1px solid ${panel.accent}30`, background: panel.accent + '08' }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: panel.accent }} />
            <span className="font-display text-[9px] tracking-widest uppercase" style={{ color: panel.accent }}>
              {index === 0 ? '99.97% ACCURACY' : index === 1 ? 'GRADE 10 — ONLY THE BEST' : 'IMMUTABLE RECORD'}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default function ScrollStory() {
  return (
    <section style={{ background: 'linear-gradient(to bottom, #000 0%, #060610 40%, #060610 60%, #000 100%)' }}>
      {PANELS.map((panel, i) => (
        <ParallaxPanel key={panel.number} panel={panel} index={i} />
      ))}
    </section>
  )
}
