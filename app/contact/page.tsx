'use client'
import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

const CHANNELS = [
  {
    label: 'EMAIL',
    value: 'support@zonquantum.com',
    desc: 'For submission inquiries and general questions',
    color: '#C9A54C',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: 'INSTAGRAM',
    value: '@zonquantum',
    desc: 'Daily reveals, event coverage, and community highlights',
    color: '#9B59FF',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: 'DISCORD',
    value: 'discord.gg/zonquantum',
    desc: 'Live grader chat, pop reports, and trader corner',
    color: '#00BFFF',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028Z"/>
      </svg>
    ),
  },
]

const FAQS = [
  { q: 'How do I track my submission?',        a: 'Once received, you\'ll get a ZON Portal link via email. Log in to see real-time status updates for every card in your order.' },
  { q: 'What happens if a card is damaged?',   a: 'Cards are fully insured while in our custody. Any damage claim is handled within 48 hours with full declared-value reimbursement.' },
  { q: 'Do you accept walk-in submissions?',   a: 'Walk-in submissions are by appointment only at our Las Vegas facility. Book through the portal or contact us directly.' },
  { q: 'Can I cancel or upgrade my tier?',     a: 'You can upgrade your service tier at any time before grading begins. Cancellations are accepted within 48 hours of submission receipt.' },
]

/** Radar animation — concentric pinging rings + sweep */
function RadarPing() {
  return (
    <div className="relative w-[320px] h-[320px]">
      {/* Concentric static rings */}
      {[60, 100, 140, 160].map((r, i) => (
        <div
          key={r}
          className="absolute rounded-full"
          style={{
            width: r * 2, height: r * 2,
            top: '50%', left: '50%',
            marginLeft: -r, marginTop: -r,
            border: `1px solid rgba(201,165,76,${0.08 + i * 0.02})`,
          }}
        />
      ))}

      {/* Ping waves */}
      {[0, 0.8, 1.6].map((delay, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 10, height: 10,
            top: '50%', left: '50%',
            marginLeft: -5, marginTop: -5,
            border: '1px solid #C9A54C',
          }}
          animate={{ scale: [1, 32], opacity: [0.8, 0] }}
          transition={{ duration: 3, delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      {/* Radar sweep */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      >
        {/* Sweep conic gradient */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, rgba(201,165,76,0) 0deg, rgba(201,165,76,0) 330deg, rgba(201,165,76,0.15) 350deg, rgba(201,165,76,0.4) 360deg)',
          }}
        />
        {/* Leading edge line */}
        <div
          className="absolute top-0 left-1/2 h-1/2 w-px origin-bottom"
          style={{ background: 'linear-gradient(to top,#C9A54C,rgba(201,165,76,0.2))', marginLeft: -0.5 }}
        />
      </motion.div>

      {/* Blips — signal contacts */}
      {[
        { r: 90,  a: 40,  delay: 0.5  },
        { r: 130, a: 150, delay: 1.2  },
        { r: 70,  a: 240, delay: 2.1  },
        { r: 115, a: 310, delay: 3.0  },
      ].map(({ r, a, delay }, i) => {
        const rad = (a * Math.PI) / 180
        const x = 160 + r * Math.cos(rad)
        const y = 160 + r * Math.sin(rad)
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ width: 5, height: 5, left: x - 2.5, top: y - 2.5, background: '#C9A54C', boxShadow: '0 0 8px #C9A54C' }}
            animate={{ opacity: [0, 1, 0.6, 0] }}
            transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeOut' }}
          />
        )
      })}

      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="rounded-full"
          style={{ width: 10, height: 10, background: '#C9A54C', boxShadow: '0 0 20px #C9A54C' }}
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Range labels */}
      {['25km', '50km', '75km'].map((label, i) => (
        <div
          key={label}
          className="absolute font-display text-[7px] tracking-widest"
          style={{
            color: 'rgba(201,165,76,0.35)',
            left: '50%',
            top: `calc(50% - ${(i + 1) * 40}px)`,
            transform: 'translateX(6px)',
          }}
        >
          {label}
        </div>
      ))}
    </div>
  )
}

export default function ContactPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroOp = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroY  = useTransform(scrollYProgress, [0, 1], [0, 80])

  const [formFocus, setFormFocus] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [sent, setSent] = useState(false)

  const sr = (seed: number) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x) }
  const STARS = Array.from({ length: 50 }, (_, i) => ({
    w: sr(i * 6 + 1) * 1.5 + 0.5, h: sr(i * 6 + 2) * 1.5 + 0.5,
    top: sr(i * 6 + 3) * 100, left: sr(i * 6 + 4) * 100,
    dur: 2 + sr(i * 6 + 5) * 4, delay: sr(i * 6 + 6) * 3,
  }))

  return (
    <main className="overflow-x-hidden" style={{ background: '#000' }}>

      {/* ── RADAR HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Ambient bg */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 40%,rgba(201,165,76,0.07) 0%,rgba(0,0,0,0) 65%)' }} />

        {/* Star field — seeded for SSR safety */}
        {STARS.map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ width: s.w, height: s.h, top: `${s.top}%`, left: `${s.left}%`, background: i % 4 === 0 ? '#C9A54C' : 'white' }}
            animate={{ opacity: [0.1, 0.7, 0.1] }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }}
          />
        ))}

        {/* Scanline */}
        <div className="absolute inset-0 scanline-overlay pointer-events-none" />

        <motion.div
          className="relative z-10 max-w-6xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16"
          style={{ y: heroY, opacity: heroOp }}
        >
          {/* Left: Radar */}
          <motion.div
            className="flex-shrink-0 relative"
            initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.16,1,0.3,1] }}
          >
            <RadarPing />
            {/* Radar label */}
            <div className="absolute bottom-0 inset-x-0 text-center">
              <span className="font-display text-[8px] tracking-[0.3em] uppercase" style={{ color: 'rgba(201,165,76,0.4)' }}>SIGNAL ACTIVE</span>
            </div>
          </motion.div>

          {/* Right: Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.p
              className="font-display text-[11px] tracking-[0.4em] uppercase text-gold mb-6"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              GET IN TOUCH
            </motion.p>

            <motion.h1
              className="font-display font-black text-white uppercase leading-none mb-6"
              style={{ fontSize: 'clamp(48px, 8vw, 110px)' }}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.6, duration: 1, ease: [0.16,1,0.3,1] }}
            >
              CON<span className="text-shimmer">TACT</span><br/>
              US
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              style={{ height: 1, background: 'linear-gradient(to right,#C9A54C,transparent)', transformOrigin: 'left' }}
              className="mb-6 max-w-xs"
            />

            <motion.p
              className="text-text-muted text-lg leading-relaxed mb-10 max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Questions about submissions, grading, or events? We're always reachable — our team responds within 24 hours.
            </motion.p>

            <motion.div
              className="flex gap-4 flex-wrap justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <GoldButton href="#message" variant="filled" size="lg">SEND A MESSAGE</GoldButton>
              <GoldButton href="#channels" variant="outline" size="lg">FIND US</GoldButton>
            </motion.div>
          </div>
        </motion.div>

        <div className="absolute bottom-0 inset-x-0 h-40" style={{ background: 'linear-gradient(to top,#000,transparent)' }} />
      </section>

      {/* ── CHANNELS ── */}
      <section id="channels" className="py-32 px-6" style={{ background: 'linear-gradient(to bottom,#000,#060610)' }}>
        <div className="max-w-[1000px] mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">REACH US</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">FIND US HERE</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {CHANNELS.map(({ label, value, desc, color, icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                whileHover={{ y: -8, boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 40px ${color}15` }}
                className="group rounded-2xl border p-8 flex flex-col gap-5 relative overflow-hidden cursor-none transition-all duration-400"
                style={{ borderColor: color + '25', background: color + '05' }}
              >
                {/* Hover radial */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 30% 30%,${color}10,transparent 60%)` }}
                />

                {/* Icon with ring */}
                <div className="relative w-12 h-12 flex items-center justify-center" style={{ color }}>
                  <div className="absolute inset-0 rounded-full" style={{ border: `1px solid ${color}30`, background: color + '10' }} />
                  <motion.div
                    className="absolute inset-[-6px] rounded-full"
                    style={{ border: `1px solid ${color}15` }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="relative">{icon}</div>
                </div>

                <div>
                  <p className="font-display text-[9px] tracking-widest uppercase mb-1" style={{ color: color + 'aa' }}>{label}</p>
                  <p className="font-display text-white text-sm group-hover:text-gold transition-colors duration-300">{value}</p>
                </div>

                <p className="text-text-muted text-xs leading-relaxed">{desc}</p>

                {/* Bottom color bar */}
                <motion.div
                  className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(to right,${color},transparent)` }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <section id="message" className="py-32 px-6 relative overflow-hidden" style={{ background: '#060610' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 60% at 80% 50%,rgba(155,89,255,0.05),transparent)' }} />

        <div className="max-w-[640px] mx-auto relative z-10">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">DIRECT LINE</p>
            <h2 className="font-display font-black text-white uppercase text-4xl md:text-5xl">SEND A<br/>MESSAGE</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl p-8 relative overflow-hidden"
            style={{ border: '1px solid rgba(201,165,76,0.12)', background: 'rgba(201,165,76,0.02)' }}
          >
            <div className="absolute inset-0 rounded-2xl pointer-events-none border-glow-animated opacity-25" />

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center flex flex-col items-center gap-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center relative"
                  style={{ background: 'rgba(201,165,76,0.15)', border: '1px solid #C9A54C' }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C9A54C" strokeWidth={2} className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: '1px solid #C9A54C' }}
                    animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                </motion.div>
                <h3 className="font-display font-black text-white uppercase text-2xl">MESSAGE SENT</h3>
                <p className="text-text-muted text-sm">We'll respond within 24 hours. Check your inbox.</p>
                <GoldButton variant="outline" size="sm" onClick={() => setSent(false)}>SEND ANOTHER</GoldButton>
              </motion.div>
            ) : (
              <div className="grid gap-5 relative z-10">
                <div className="grid md:grid-cols-2 gap-5">
                  {['First Name', 'Last Name'].map(label => {
                    const focused = formFocus === label
                    return (
                      <div key={label}>
                        <label className="block font-display text-[9px] tracking-widest uppercase mb-2 transition-colors duration-200"
                               style={{ color: focused ? '#C9A54C' : 'rgba(255,255,255,0.4)' }}>
                          {label}
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-lg px-4 py-3.5 text-white text-sm outline-none transition-all duration-300"
                          style={{
                            background: focused ? 'rgba(201,165,76,0.05)' : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${focused ? 'rgba(201,165,76,0.4)' : 'rgba(255,255,255,0.07)'}`,
                            boxShadow: focused ? '0 0 20px rgba(201,165,76,0.08)' : 'none',
                          }}
                          onFocus={() => setFormFocus(label)}
                          onBlur={() => setFormFocus(null)}
                        />
                      </div>
                    )
                  })}
                </div>

                {['Email Address', 'Subject'].map(label => {
                  const focused = formFocus === label
                  return (
                    <div key={label}>
                      <label className="block font-display text-[9px] tracking-widest uppercase mb-2 transition-colors duration-200"
                             style={{ color: focused ? '#C9A54C' : 'rgba(255,255,255,0.4)' }}>
                        {label}
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-lg px-4 py-3.5 text-white text-sm outline-none transition-all duration-300"
                        style={{
                          background: focused ? 'rgba(201,165,76,0.05)' : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${focused ? 'rgba(201,165,76,0.4)' : 'rgba(255,255,255,0.07)'}`,
                          boxShadow: focused ? '0 0 20px rgba(201,165,76,0.08)' : 'none',
                        }}
                        onFocus={() => setFormFocus(label)}
                        onBlur={() => setFormFocus(null)}
                      />
                    </div>
                  )
                })}

                <div>
                  <label className="block font-display text-[9px] tracking-widest uppercase text-text-muted mb-2">MESSAGE</label>
                  <textarea
                    rows={5}
                    className="w-full rounded-lg px-4 py-3.5 text-white text-sm outline-none resize-none transition-all duration-300"
                    style={{
                      background: formFocus === 'message' ? 'rgba(201,165,76,0.05)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${formFocus === 'message' ? 'rgba(201,165,76,0.4)' : 'rgba(255,255,255,0.07)'}`,
                    }}
                    onFocus={() => setFormFocus('message')}
                    onBlur={() => setFormFocus(null)}
                  />
                </div>

                <GoldButton variant="filled" size="lg" onClick={() => setSent(true)}>SEND MESSAGE</GoldButton>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-32 px-6" style={{ background: '#000' }}>
        <div className="max-w-[700px] mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">QUICK ANSWERS</p>
            <h2 className="font-display font-black text-white uppercase text-4xl">FAQ</h2>
          </motion.div>

          <div className="flex flex-col gap-3">
            {FAQS.map(({ q, a }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border overflow-hidden transition-all duration-300 cursor-none"
                style={{
                  borderColor: openFaq === i ? 'rgba(201,165,76,0.3)' : 'rgba(255,255,255,0.06)',
                  background:  openFaq === i ? 'rgba(201,165,76,0.04)' : 'rgba(255,255,255,0.02)',
                }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="flex items-center justify-between p-5">
                  <h3 className="font-display text-white text-sm tracking-wide flex-1 pr-4">{q}</h3>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ border: '1px solid rgba(201,165,76,0.4)', color: '#C9A54C' }}
                  >
                    <svg viewBox="0 0 10 10" fill="none" className="w-3 h-3">
                      <path d="M5 2v6M2 5h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </motion.div>
                </div>

                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <p className="text-text-muted text-sm leading-relaxed px-5 pb-5">{a}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6 text-center relative overflow-hidden" style={{ background: '#060610' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 50%,rgba(201,165,76,0.06),transparent)' }} />
        <motion.h2
          className="font-display font-black text-white uppercase text-4xl md:text-5xl mb-8"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          READY TO<br/><span className="text-shimmer">SUBMIT?</span>
        </motion.h2>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <GoldButton href="/submissions" variant="filled" size="lg">START SUBMISSION</GoldButton>
        </motion.div>
      </section>
    </main>
  )
}
