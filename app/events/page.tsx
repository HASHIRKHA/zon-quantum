'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

const EVENTS = [
  { id: 1, name: 'STARFALL SUMMIT',    date: 'JULY 12–13, 2025',     location: 'Las Vegas Convention Center', desc: 'The flagship ZON Quantum event. Live grading, exclusive reveals, and the annual Gem Mint ceremony.', status: 'UPCOMING', color: '#C9A54C', slots: 240 },
  { id: 2, name: 'VOID EXPANSION OPEN',date: 'AUGUST 3, 2025',       location: 'Chicago — Navy Pier',         desc: 'A one-day open grading event focused on the new Void Expansion set. Limited submissions accepted.',  status: 'UPCOMING', color: '#9B59FF', slots: 80  },
  { id: 3, name: 'COASTAL QUALIFIER',  date: 'SEPTEMBER 20, 2025',   location: 'Los Angeles — Convention Center', desc: 'West Coast regional qualifying event. Top 10 grade submissions compete for the Starfall trophy.', status: 'UPCOMING', color: '#00BFFF', slots: 120 },
  { id: 4, name: 'QUANTUM INVITATIONAL',date: 'MARCH 8, 2025',       location: 'New York — Javits Center',    desc: 'Our first sold-out invitational. Over 800 attendees, 2,400 cards graded live.',                     status: 'COMPLETED', color: '#00E676', slots: 0  },
]

const PERKS = [
  { icon: '⚡', title: 'SAME-DAY RESULTS',  desc: 'Cards submitted at events receive same-day grading and encapsulation.' },
  { icon: '🏷', title: 'EXCLUSIVE LABELS',  desc: "Event-graded cards receive a special edition event label — a collector's item in itself." },
  { icon: '🏆', title: 'LIVE CEREMONY',     desc: 'Top-graded submissions are announced on stage with the collector present.' },
  { icon: '🌐', title: 'COMMUNITY',         desc: 'Meet the rarest collectors in the world. Trade, share, celebrate.' },
]

const _sr = (seed: number) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x) }

/** Shooting star effect — seeded random */
const SHOOTING_STARS = Array.from({ length: 12 }, (_, i) => ({
  top:      `${_sr(i * 5 + 1) * 80}%`,
  left:     `${_sr(i * 5 + 2) * 100}%`,
  delay:    i * 0.7 + _sr(i * 5 + 3) * 2,
  duration: 1.2 + _sr(i * 5 + 4) * 0.8,
  width:    60 + _sr(i * 5 + 5) * 80,
  angle:    -30 + _sr(i * 5 + 6) * 20,
  repeatDelay: 4 + _sr(i * 5 + 7) * 6,
}))

function ShootingStars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {SHOOTING_STARS.map((s, i) => (
        <motion.div
          key={i}
          className="absolute h-px"
          style={{
            top: s.top, left: s.left,
            width: s.width,
            background: 'linear-gradient(to right,transparent,rgba(201,165,76,0.8),transparent)',
            transform: `rotate(${s.angle}deg)`,
            boxShadow: '0 0 6px rgba(201,165,76,0.5)',
          }}
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: [0, 1, 0], x: [0, s.width * 2] }}
          transition={{ delay: s.delay, duration: s.duration, repeat: Infinity, repeatDelay: s.repeatDelay }}
        />
      ))}
    </div>
  )
}

const STARS_80 = Array.from({ length: 80 }, (_, i) => ({
  w: _sr(i * 7 + 1) * 2 + 0.5, h: _sr(i * 7 + 2) * 2 + 0.5,
  top: _sr(i * 7 + 3) * 100, left: _sr(i * 7 + 4) * 100,
  dur: 2 + _sr(i * 7 + 5) * 4, delay: _sr(i * 7 + 6) * 4,
}))

export default function EventsPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY  = useTransform(scrollYProgress, [0, 1], [0, 100])
  const heroOp = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <main className="overflow-x-hidden" style={{ background: '#000' }}>

      {/* ── STARFALL HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Deep space background */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 0%,rgba(155,89,255,0.12) 0%,rgba(0,0,0,0) 60%), radial-gradient(ellipse 60% 40% at 80% 80%,rgba(201,165,76,0.06),transparent)' }} />

        {/* Animated star field — seeded for SSR safety */}
        {STARS_80.map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ width: s.w, height: s.h, top: `${s.top}%`, left: `${s.left}%`, background: i % 5 === 0 ? '#C9A54C' : 'white' }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }}
          />
        ))}

        <ShootingStars />

        {/* Center glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <motion.div
            className="rounded-full"
            style={{ width: 600, height: 600, background: 'radial-gradient(circle,rgba(155,89,255,0.08),transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Concentric rings */}
        {[200, 320, 440].map((size, i) => (
          <motion.div
            key={size}
            className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
            style={{
              width: size, height: size,
              marginLeft: -size / 2, marginTop: -size / 2,
              border: `1px solid rgba(155,89,255,${0.15 - i * 0.04})`,
            }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 20 + i * 10, repeat: Infinity, ease: 'linear' }}
          />
        ))}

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
            LIVE EVENTS
          </motion.p>

          <motion.h1
            className="font-display font-black text-white uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(48px, 10vw, 130px)' }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.1, ease: [0.16,1,0.3,1] }}
          >
            STARFALL<br />
            <span className="text-shimmer">EVENTS</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            style={{ height: 1, background: 'linear-gradient(to right,transparent,#9B59FF,#C9A54C,transparent)', transformOrigin: 'center' }}
            className="mb-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-text-muted text-lg leading-relaxed max-w-xl mx-auto mb-10"
          >
            Real life. Real grading. Real excitement. ZON Quantum events bring the grading experience to collectors around the world.
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <GoldButton href="/submissions" variant="filled" size="lg">REGISTER NOW</GoldButton>
            <GoldButton href="/about" variant="outline" size="lg">LEARN MORE</GoldButton>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-0 inset-x-0 h-48" style={{ background: 'linear-gradient(to top,#000,transparent)' }} />
      </section>

      {/* ── EVENT CARDS ── */}
      <section className="py-16 px-6" style={{ background: 'linear-gradient(to bottom,#000,#060610)' }}>
        <div className="max-w-[1000px] mx-auto flex flex-col gap-5">
          {EVENTS.map(({ id, name, date, location, desc, status, color, slots }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 40, x: -20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22,1,0.36,1] }}
              whileHover={{ scale: 1.015, boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${color}15` }}
              className="group rounded-2xl border p-8 transition-all duration-400 cursor-none relative overflow-hidden"
              style={{
                borderColor: status === 'UPCOMING' ? color + '35' : 'rgba(255,255,255,0.06)',
                background:  status === 'UPCOMING' ? color + '06' : 'rgba(255,255,255,0.02)',
              }}
            >
              {/* Hover shimmer sweep */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `linear-gradient(105deg,transparent 40%,${color}10 50%,transparent 60%)`, backgroundSize: '200% 100%' }}
                initial={{ backgroundPosition: '-100% 0' }}
                whileHover={{ backgroundPosition: '200% 0' }}
                transition={{ duration: 0.6 }}
              />

              <div className="flex flex-col md:flex-row md:items-center gap-6 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-display text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full"
                          style={{ background: status === 'UPCOMING' ? color + '20' : 'rgba(255,255,255,0.05)', color: status === 'UPCOMING' ? color : '#666' }}>
                      {status}
                    </span>
                    {slots > 0 && (
                      <span className="font-display text-[9px] tracking-widest uppercase text-text-muted">{slots} SLOTS</span>
                    )}
                  </div>
                  <h3 className="font-display font-black text-white text-2xl uppercase mb-1 group-hover:text-gold transition-colors duration-300">{name}</h3>
                  <p className="font-display text-sm mb-1" style={{ color }}>{date}</p>
                  <p className="text-text-muted text-sm mb-3">{location}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
                </div>
                {status === 'UPCOMING' && (
                  <div className="flex-shrink-0">
                    <GoldButton href="/submissions" variant="outline" size="sm">REGISTER</GoldButton>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EVENT PERKS ── */}
      <section className="py-24 px-6" style={{ background: '#060610' }}>
        <div className="max-w-[1100px] mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">WHY ATTEND</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">THE EXPERIENCE</h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-6">
            {PERKS.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 30px rgba(201,165,76,0.1)' }}
                className="flex flex-col gap-4 rounded-xl p-6 border border-gold/10 text-center cursor-none relative overflow-hidden group"
                style={{ background: 'rgba(201,165,76,0.03)' }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(circle at center,rgba(201,165,76,0.06),transparent)' }} />
                <div className="text-3xl">{icon}</div>
                <h3 className="font-display text-white text-xs tracking-[0.2em] uppercase">{title}</h3>
                <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-6 text-center relative overflow-hidden" style={{ background: '#000' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 50%,rgba(155,89,255,0.07),transparent)' }} />
        <motion.h2 className="font-display font-black text-white uppercase text-4xl md:text-6xl mb-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          JOIN THE<br /><span className="text-shimmer">STARFALL COMMUNITY</span>
        </motion.h2>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <GoldButton href="/submissions" variant="filled" size="lg">REGISTER FOR AN EVENT</GoldButton>
        </motion.div>
      </section>
    </main>
  )
}
