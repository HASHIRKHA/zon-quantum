'use client'
import { motion } from 'framer-motion'

interface SectionTitleProps {
  eyebrow?: string
  title: string
  subtitle?: string
  center?: boolean
  goldWords?: string[]
}

export default function SectionTitle({ eyebrow, title, subtitle, center = true, goldWords = [] }: SectionTitleProps) {
  const renderTitle = () => {
    if (!goldWords.length) return title
    let result: React.ReactNode = title
    goldWords.forEach(word => {
      const parts = (result as string).split(word)
      result = parts.flatMap((part, i) =>
        i < parts.length - 1
          ? [part, <span key={i} className="text-gold">{word}</span>]
          : [part]
      )
    })
    return result
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={center ? 'text-center' : ''}
    >
      {eyebrow && (
        <p className="font-display text-gold tracking-[0.3em] text-xs uppercase mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display font-black text-3xl md:text-5xl tracking-tight leading-tight text-white uppercase">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-muted text-sm md:text-base tracking-wide max-w-xl mx-auto">{subtitle}</p>
      )}
      <div className="mt-5 divider-gold w-24 mx-auto" />
    </motion.div>
  )
}
