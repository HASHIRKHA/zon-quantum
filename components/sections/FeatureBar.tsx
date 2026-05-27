'use client'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    title: 'PREMIER GRADING',
    desc:  'Industry leading standards.',
    color: '#C9A54C',
    stat:  '99.97%',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
    title: 'STARFALL EVENTS',
    desc:  'Real life events. Real excitement.',
    color: '#9B59FF',
    stat:  '12+',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253M3.157 7.582A8.959 8.959 0 0 0 3 12c0 .778.099 1.533.284 2.253" />
      </svg>
    ),
    title: 'GLOBAL REACH',
    desc:  'Connecting collectors worldwide.',
    color: '#00BFFF',
    stat:  '40+',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
    title: 'LEGACY PROTECTED',
    desc:  'Your cards. Your legacy.',
    color: '#00E676',
    stat:  '∞',
  },
]

export default function FeatureBar() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  return (
    <section className="relative py-20 px-6 overflow-hidden" style={{
      background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(6,6,16,0.95) 100%)',
      borderTop: '1px solid rgba(201,165,76,0.08)',
    }}>
      {/* Animated connector line */}
      <motion.div
        className="absolute top-1/2 left-[10%] right-[10%] h-px hidden md:block pointer-events-none"
        style={{ background: 'linear-gradient(to right,transparent,rgba(201,165,76,0.15),transparent)' }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22,1,0.36,1] }}
      />

      {/* Animated data stream */}
      <motion.div
        className="absolute top-1/2 h-px w-20 pointer-events-none hidden md:block"
        style={{ background: 'linear-gradient(to right,transparent,#C9A54C,transparent)' }}
        animate={{ x: ['-10%', '110%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
        {FEATURES.map(({ icon, title, desc, color, stat }, i) => {
          const isHovered = hoveredIdx === i
          return (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22,1,0.36,1] }}
              onHoverStart={() => setHoveredIdx(i)}
              onHoverEnd={() => setHoveredIdx(null)}
              className="flex flex-col items-center text-center gap-3 cursor-none group"
            >
              {/* Icon with orbital ring */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                {/* Orbital */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ border: `1px solid ${color}30` }}
                  animate={{ rotate: isHovered ? 360 : 0, scale: isHovered ? 1.2 : 1 }}
                  transition={{ duration: isHovered ? 2 : 0.4, ease: 'linear', repeat: isHovered ? Infinity : 0 }}
                />
                {/* Outer ping */}
                {isHovered && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${color}` }}
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                {/* Icon */}
                <motion.div
                  animate={{ scale: isHovered ? 1.15 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10"
                  style={{
                    color: isHovered ? color : '#C9A54C',
                    filter: isHovered ? `drop-shadow(0 0 12px ${color})` : 'none',
                    transition: 'filter 0.3s, color 0.3s',
                  }}
                >
                  {icon}
                </motion.div>
              </div>

              {/* Stat badge */}
              <motion.div
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 6 }}
                transition={{ duration: 0.25 }}
                className="font-display font-black text-sm"
                style={{ color }}
              >
                {stat}
              </motion.div>

              <h3 className="font-display text-[11px] tracking-[0.22em] text-white uppercase transition-colors duration-300"
                  style={{ color: isHovered ? color : 'white' }}>
                {title}
              </h3>
              <p className="text-text-muted text-xs leading-relaxed">{desc}</p>

              {/* Bottom glow line */}
              <motion.div
                className="h-px"
                style={{ background: `linear-gradient(to right,transparent,${color},transparent)` }}
                animate={{ width: isHovered ? '80%' : '0%', opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.35 }}
              />
            </motion.div>
          )
        })}
      </div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="text-center mt-14 relative z-10"
      >
        <p className="font-display text-[11px] tracking-[0.3em] uppercase">
          <span className="text-white/40">NOT JUST A GRADE. </span>
          <motion.span
            className="text-gold"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            IT&apos;S A MOMENT.{' '}
          </motion.span>
          <span className="text-white/40">IT&apos;S HISTORY.</span>
        </p>
      </motion.div>
    </section>
  )
}
