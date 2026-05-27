'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

const LINKS = [
  { href: '/',              label: 'HOME' },
  { href: '/about',         label: 'ABOUT' },
  { href: '/grading',       label: 'GRADING' },
  { href: '/events',        label: 'EVENTS' },
  { href: '/submissions',   label: 'SUBMISSIONS' },
  { href: '/cereal-lookup', label: 'CEREAL LOOK UP' },
  { href: '/contact',       label: 'CONTACT' },
]

function ZonLogo() {
  return (
    <Link href="/" className="flex flex-col items-start cursor-none group">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="font-display font-black tracking-widest text-xl text-white flex items-center"
      >
        <motion.span whileHover={{ color: '#C9A54C' }} transition={{ duration: 0.15 }}>Z</motion.span>
        <span className="orbital-o mx-[2px]">O</span>
        <motion.span whileHover={{ color: '#C9A54C' }} transition={{ duration: 0.15 }}>N</motion.span>
      </motion.div>
      <span className="font-display tracking-[0.4em] text-gold/70 text-[8px] -mt-1">QUANTUM</span>
    </Link>
  )
}

/** Nav link with magnetic hover */
function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [xy, setXY] = useState({ x: 0, y: 0 })

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r  = ref.current.getBoundingClientRect()
    const cx = r.left + r.width  / 2
    const cy = r.top  + r.height / 2
    setXY({ x: (e.clientX - cx) * 0.3, y: (e.clientY - cy) * 0.3 })
  }
  const onLeave = () => setXY({ x: 0, y: 0 })

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ x: xy.x, y: xy.y }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`relative font-display text-[10px] tracking-[0.2em] cursor-none group py-1 ${
        active ? 'text-gold' : 'text-white/60 hover:text-white'
      }`}
      style={{ transition: 'color 0.2s' }}
    >
      {label}
      {/* Underline */}
      <motion.span
        className="absolute bottom-0 left-0 h-px"
        style={{ background: '#C9A54C' }}
        initial={false}
        animate={{ width: active ? '100%' : '0%' }}
        transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
      />
      {/* Hover glow dot */}
      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: '#C9A54C', boxShadow: '0 0 6px #C9A54C' }} />
    </motion.a>
  )
}

export default function Navbar() {
  const pathname       = usePathname()
  const { scrollY }   = useScroll()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [navVisible, setNavVisible] = useState(true)
  const lastY = useRef(0)

  useEffect(() => {
    return scrollY.on('change', v => {
      setScrolled(v > 50)
      // Hide on scroll down, show on scroll up
      if (v > lastY.current + 4 && v > 120) setNavVisible(false)
      if (v < lastY.current - 4)            setNavVisible(true)
      lastY.current = v
    })
  }, [scrollY])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      animate={{ y: navVisible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
      style={{
        background:    scrolled ? 'rgba(0,0,0,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(1.5)' : 'none',
        borderBottom:  scrolled ? '1px solid rgba(201,165,76,0.1)' : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s',
      }}
    >
      {/* Thin gold progress bar at very top */}
      <motion.div
        className="absolute top-0 left-0 h-px"
        style={{
          background: 'linear-gradient(to right,#C9A54C,#D4AF37)',
          scaleX: scrolled ? 1 : 0,
          transformOrigin: 'left',
          width: '100%',
          opacity: 0.6,
          transition: 'transform 0.4s',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
        <ZonLogo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.map(({ href, label }) => (
            <NavLink key={href} href={href} label={label} active={pathname === href} />
          ))}
        </nav>

        <div className="hidden lg:block">
          <GoldButton href="/submissions" variant="outline" size="sm" showDot>
            SUBMIT NOW
          </GoldButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 cursor-none p-1 relative z-10"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menu"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="block h-px w-6"
              style={{ background: '#C9A54C' }}
              animate={{
                rotate:  menuOpen ? (i === 0 ? 45  : i === 2 ? -45 : 0)  : 0,
                y:       menuOpen ? (i === 0 ? 8   : i === 2 ? -8  : 0)  : 0,
                opacity: menuOpen && i === 1 ? 0 : 1,
                width:   menuOpen && i === 1 ? '0' : '24px',
              }}
              transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'rgba(0,0,0,0.97)', borderTop: '1px solid rgba(201,165,76,0.1)' }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {LINKS.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, ease: [0.22,1,0.36,1] }}
                >
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-display text-xs tracking-[0.25em] cursor-none ${
                      pathname === href ? 'text-gold' : 'text-white/70'
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <GoldButton href="/submissions" variant="filled" size="sm">SUBMIT NOW</GoldButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
