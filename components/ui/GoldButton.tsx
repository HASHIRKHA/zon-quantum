'use client'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface GoldButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'filled' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showDot?: boolean
}

export default function GoldButton({
  children, href, onClick,
  variant = 'outline', size = 'md',
  className = '', showDot = false,
}: GoldButtonProps) {
  const btnRef  = useRef<HTMLSpanElement>(null)
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const sizes = {
    sm: 'px-5 py-2.5 text-[10px]',
    md: 'px-7 py-3.5 text-[11px]',
    lg: 'px-9 py-4 text-[12px]',
  }

  const baseStyle: React.CSSProperties =
    variant === 'filled'
      ? {
          background: 'linear-gradient(135deg,#C9A54C,#D4AF37,#C9A54C)',
          backgroundSize: '200% 100%',
          color: '#000',
          boxShadow: '0 0 30px rgba(201,165,76,0.35)',
        }
      : {
          border: '1px solid rgba(201,165,76,0.55)',
          color: '#C9A54C',
          background: 'transparent',
        }

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!btnRef.current) return
    const rect   = btnRef.current.getBoundingClientRect()
    const cx     = rect.left + rect.width  / 2
    const cy     = rect.top  + rect.height / 2
    const dx     = (e.clientX - cx) * 0.25
    const dy     = (e.clientY - cy) * 0.25
    setPos({ x: dx, y: dy })
  }

  const handleMouseLeave = () => setPos({ x: 0, y: 0 })

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!btnRef.current) return
    const rect  = btnRef.current.getBoundingClientRect()
    const x     = e.clientX - rect.left
    const y     = e.clientY - rect.top
    const id    = Date.now()
    setRipples(r => [...r, { id, x, y }])
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 700)
  }

  const inner = (
    <motion.span
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      whileHover={
        variant === 'filled'
          ? { scale: 1.05, boxShadow: '0 0 50px rgba(201,165,76,0.7), 0 0 100px rgba(201,165,76,0.25)', backgroundPosition: '100% 0' }
          : { scale: 1.05, boxShadow: '0 0 30px rgba(201,165,76,0.35)', borderColor: 'rgba(201,165,76,0.9)', color: '#fff' }
      }
      whileTap={{ scale: 0.96 }}
      className={`ripple-container inline-flex items-center gap-2 rounded-full font-display tracking-widest uppercase cursor-none relative overflow-hidden ${sizes[size]} ${className}`}
      style={baseStyle}
    >
      {/* Shimmer sweep on filled */}
      {variant === 'filled' && (
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)',
            transform: 'skewX(-20deg) translateX(-100%)',
            transition: 'transform 0.5s ease',
          }}
        />
      )}

      {children}

      {showDot && (
        <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: '#C9A54C' }}>
          <span className="absolute inset-0 rounded-full" style={{
            background: '#C9A54C',
            animation: 'ping-gold 1.5s ease-out infinite',
          }} />
        </span>
      )}

      {/* Click ripples */}
      {ripples.map(({ id, x, y }) => (
        <span
          key={id}
          className="ripple"
          style={{
            left: x - 20,
            top:  y - 20,
            width: 40,
            height: 40,
          }}
        />
      ))}
    </motion.span>
  )

  if (href) return <Link href={href} style={{ display: 'inline-block' }}>{inner}</Link>
  return <button onClick={onClick} style={{ background: 'none', border: 'none', padding: 0 }}>{inner}</button>
}
