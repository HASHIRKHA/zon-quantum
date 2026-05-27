'use client'
import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useScroll, useTransform } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

gsap.registerPlugin(ScrollTrigger)

const SpaceCanvas = dynamic(() => import('@/components/canvas/SpaceCanvas'), { ssr: false })

/** Split text into per-char animated spans */
function SplitText({ text, className, style, delay = 0 }: {
  text: string; className?: string; style?: React.CSSProperties; delay?: number
}) {
  return (
    <span className={className} style={{ ...style, display: 'block' }}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className="char-reveal-wrap"
          style={{ display: ch === ' ' ? 'inline-block' : 'inline-block', width: ch === ' ' ? '0.3em' : undefined }}
        >
          <span
            className="char-reveal-char"
            style={{ animationDelay: `${delay + i * 0.03}s` }}
          >
            {ch === ' ' ? ' ' : ch}
          </span>
        </span>
      ))}
    </span>
  )
}

export default function HeroSection() {
  const sectionRef  = useRef<HTMLElement>(null)
  const videoRef    = useRef<HTMLVideoElement>(null)
  const contentRef  = useRef<HTMLDivElement>(null)
  const eyeRef      = useRef<HTMLParagraphElement>(null)
  const ctaRef      = useRef<HTMLDivElement>(null)
  const indicatorRef= useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  const videoY  = useTransform(scrollY, [0, 800], [0, 160])
  const textY   = useTransform(scrollY, [0, 800], [0, -60])
  const opacity = useTransform(scrollY, [0, 600], [1, 0])

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(eyeRef.current,
      { opacity: 0, y: 20, letterSpacing: '0.1em' },
      { opacity: 1, y: 0,  letterSpacing: '0.4em', duration: 1.2 },
      0.3
    )
    tl.fromTo(ctaRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0,  duration: 0.9 },
      1.8
    )
    tl.fromTo(indicatorRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0,  duration: 0.6 },
      2.2
    )

    // Indicator bounce loop
    gsap.to(indicatorRef.current, {
      y: 12, duration: 1.2, ease: 'sine.inOut',
      yoyo: true, repeat: -1, delay: 2.5,
    })

    return () => { tl.kill() }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[700px] overflow-hidden noise"
    >
      {/* Video with parallax */}
      <motion.div
        className="absolute inset-0 w-full h-[115%]"
        style={{ y: videoY, top: '-7%' }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero-video.mp4"
          autoPlay muted loop playsInline
          style={{ filter: 'brightness(0.38) saturate(1.3) contrast(1.05)' }}
        />
      </motion.div>

      {/* Vignette overlays */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,1) 100%)',
        zIndex: 1,
      }} />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.6) 100%)',
        zIndex: 1,
      }} />

      {/* 3D Canvas — stars + beams */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        <SpaceCanvas />
      </div>

      {/* Horizontal scan line */}
      <div className="scanline-overlay" style={{ zIndex: 3 }} />

      {/* Content with parallax */}
      <motion.div
        ref={contentRef}
        className="relative flex flex-col items-center justify-center h-full text-center px-6"
        style={{ zIndex: 4, y: textY, opacity }}
      >
        <p
          ref={eyeRef}
          className="font-display text-white/50 text-[11px] md:text-[13px] uppercase mb-6 opacity-0"
          style={{ letterSpacing: '0.4em' }}
        >
          FROM THE GALAXY
        </p>

        <h1
          className="font-display font-black text-white uppercase leading-none tracking-tight mb-4 perspective-[600px]"
          style={{ fontSize: 'clamp(48px, 9vw, 128px)' }}
        >
          <SplitText
            text="INTO OUR"
            delay={0.6}
            style={{ textShadow: '0 0 80px rgba(255,255,255,0.12)' }}
          />
          <SplitText
            text="WORLD"
            delay={0.75}
            style={{ textShadow: '0 0 120px rgba(201,165,76,0.25)', color: '#fff' }}
          />
        </h1>

        {/* Gold accent line */}
        <motion.div
          className="mb-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.4, duration: 1.2, ease: [0.22,1,0.36,1] }}
          style={{ height: 1, width: 120, background: 'linear-gradient(to right, transparent, #C9A54C, transparent)', transformOrigin: 'center' }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="font-display text-gold text-[11px] md:text-[13px] uppercase mb-12"
          style={{ letterSpacing: '0.35em' }}
        >
          WELCOME TO THE GRADING WORLD
        </motion.p>

        <div ref={ctaRef} className="opacity-0">
          <GoldButton href="/cereal-lookup" variant="outline" size="lg">
            EXPLORE THE UNIVERSE
          </GoldButton>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div ref={indicatorRef} className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 flex flex-col items-center gap-3" style={{ zIndex: 5 }}>
        <span className="font-display text-[8px] tracking-[0.35em] uppercase text-white/30">SCROLL</span>
        <div className="w-px h-10 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <motion.div
            className="absolute top-0 left-0 w-full"
            style={{ height: '40%', background: 'linear-gradient(to bottom, transparent, #C9A54C)' }}
            animate={{ y: ['-100%', '250%'] }}
            transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.4 }}
          />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
           style={{ zIndex: 3, background: 'linear-gradient(to top, #000, transparent)' }} />
    </section>
  )
}
