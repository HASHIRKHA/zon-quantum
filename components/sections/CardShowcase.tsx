'use client'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { getTheme } from '@/lib/card-themes'
import { useState } from 'react'
import GoldButton from '@/components/ui/GoldButton'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

const CardSlab3D = dynamic(() => import('@/components/canvas/CardSlab3D'), { ssr: false })

const SHOWCASE_CARDS = [
  { id: 'luminous-phoenix',  name: 'Luminous Phoenix',  set: 'Starfall Chase' },
  { id: 'cosmic-eclipse',    name: 'Cosmic Eclipse',    set: 'Quantum Series' },
  { id: 'celestial-wraith',  name: 'Celestial Wraith',  set: 'Void Expansion' },
  { id: 'ember-dragon',      name: 'Ember Dragon',      set: 'Inferno Arc'    },
  { id: 'golden-legend',     name: 'Golden Legend',     set: 'Legacy Edition' },
  { id: 'omniverse-prime',   name: 'Omniverse Prime',   set: 'Prime Genesis'  },
]

export default function CardShowcase() {
  const [active, setActive] = useState(0)
  const theme = getTheme(SHOWCASE_CARDS[active].id)

  return (
    <section className="relative py-24 px-6 overflow-hidden" style={{
      background: 'linear-gradient(to bottom, #060610 0%, #000000 100%)',
    }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full blur-[180px] transition-all duration-700"
             style={{ background: theme.primaryColor + '16' }} />
      </div>

      {/* Title */}
      <div className="text-center mb-16 relative z-10">
        <motion.p initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
          className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-3">
          THE COLLECTION
        </motion.p>
        <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ delay:0.1 }}
          className="font-display font-black text-white uppercase text-4xl md:text-6xl">
          ICONIC CARDS
        </motion.h2>
      </div>

      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* 3D Canvas */}
        <motion.div key={active} initial={{ opacity:0, scale:0.92 }} animate={{ opacity:1, scale:1 }}
          transition={{ duration:0.5 }} className="h-[520px] w-full">
          <Canvas
            camera={{ position:[0, 0, 7], fov:50 }}
            gl={{ antialias:true, alpha:true, toneMapping:THREE.ACESFilmicToneMapping }}
            style={{ background:'transparent' }}
          >
            <ambientLight intensity={0.7} />
            <pointLight position={[5,  5,  5]} intensity={1.5} color="#ffffff" />
            <pointLight position={[-5, -3, 4]} intensity={0.8} color={theme.primaryColor} />
            <CardSlab3D
              theme={theme}
              name={SHOWCASE_CARDS[active].name}
              set={SHOWCASE_CARDS[active].set}
              scale={1.1}
              autoRotate
            />
          </Canvas>
        </motion.div>

        {/* Selector + info */}
        <div className="flex flex-col gap-6">
          {/* Card grid */}
          <div className="grid grid-cols-3 gap-3">
            {SHOWCASE_CARDS.map((card, i) => {
              const t = getTheme(card.id)
              return (
                <button key={card.id} onClick={() => setActive(i)}
                  className="group relative rounded-lg p-3 border transition-all duration-300 text-left"
                  style={{
                    borderColor: i === active ? t.primaryColor : 'rgba(255,255,255,0.08)',
                    background:  i === active ? t.primaryColor + '15' : 'rgba(255,255,255,0.02)',
                  }}>
                  <div className="w-3.5 h-3.5 rounded-full mb-2" style={{ background: t.primaryColor }} />
                  <p className="font-display text-[9px] tracking-widest text-white/70 uppercase leading-tight">
                    {card.name}
                  </p>
                  {i === active && (
                    <div className="absolute inset-0 rounded-lg pointer-events-none"
                         style={{ boxShadow: `0 0 18px ${t.primaryColor}28` }} />
                  )}
                </button>
              )
            })}
          </div>

          {/* Active card details */}
          <motion.div key={`info-${active}`} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}
            transition={{ duration:0.4 }} className="flex flex-col gap-4">
            <div>
              <p className="font-display text-[10px] tracking-[0.3em] uppercase mb-2"
                 style={{ color: theme.primaryColor }}>FEATURED CARD</p>
              <h3 className="font-display font-black text-white text-3xl uppercase">
                {SHOWCASE_CARDS[active].name}
              </h3>
              <p className="text-text-muted text-sm mt-1">{SHOWCASE_CARDS[active].set}</p>
            </div>

            <div className="h-px w-full"
                 style={{ background: `linear-gradient(to right, ${theme.primaryColor}50, transparent)` }} />

            <div className="grid grid-cols-2 gap-4">
              {[
                { label:'GRADE',      value:'10 GEM MINT' },
                { label:'POPULATION', value:'1 of 47' },
                { label:'SERIES',     value:SHOWCASE_CARDS[active].set },
                { label:'STATUS',     value:'VERIFIED' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="font-display text-[9px] tracking-widest text-text-muted uppercase">{label}</p>
                  <p className="font-display text-sm text-white mt-0.5">{value}</p>
                </div>
              ))}
            </div>

            <GoldButton href="/cereal-lookup" variant="outline" size="md">
              EXPLORE THE REGISTRY
            </GoldButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
