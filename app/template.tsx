'use client'
import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Gold wipe bar — enters left→right, then exits right→left */}
      <motion.div
        className="fixed inset-0 z-[9990] pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #C9A54C 0%, #D4AF37 50%, #C9A54C 100%)' }}
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
        transition={{
          duration: 0.9,
          times:    [0, 0.38, 0.52, 1],
          ease:     'easeInOut',
        }}
      />

      {/* Content enters after wipe */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1,  y: 0,  scale: 1   }}
        transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  )
}
