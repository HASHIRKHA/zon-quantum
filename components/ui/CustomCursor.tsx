'use client'
import { useEffect, useRef, useState } from 'react'

const TRAIL_COUNT = 10

export default function CustomCursor() {
  const dotRef    = useRef<HTMLDivElement>(null)
  const ringRef   = useRef<HTMLDivElement>(null)
  const labelRef  = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLDivElement | null)[]>([])
  const [label, setLabel] = useState('')
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    const mouse = { x: 0, y: 0 }
    const trail: { x: number; y: number }[] = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 }))
    let ring = { x: 0, y: 0 }
    let raf: number
    let isHovering = false

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x - 4}px, ${mouse.y - 4}px) scale(${isHovering ? 0 : 1})`
      }
    }

    const onDown = () => {
      setClicked(true)
      setTimeout(() => setClicked(false), 400)
    }

    const animate = () => {
      // Ring smoothly follows
      ring.x += (mouse.x - ring.x) * 0.14
      ring.y += (mouse.y - ring.y) * 0.14

      if (ringRef.current) {
        const size = isHovering ? 48 : 36
        ringRef.current.style.transform = `translate(${ring.x - size / 2}px, ${ring.y - size / 2}px) scale(${isHovering ? 1.4 : 1})`
        ringRef.current.style.width  = `${size}px`
        ringRef.current.style.height = `${size}px`
      }

      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${ring.x + 24}px, ${ring.y - 16}px)`
        labelRef.current.style.opacity   = isHovering ? '1' : '0'
      }

      // Trail: each dot follows the previous
      trail[0].x += (mouse.x - trail[0].x) * 0.2
      trail[0].y += (mouse.y - trail[0].y) * 0.2
      for (let i = 1; i < TRAIL_COUNT; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.22
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.22
      }
      trailRefs.current.forEach((el, i) => {
        if (!el) return
        const t      = 1 - i / TRAIL_COUNT
        const size   = 6 * t
        const opacity = isHovering ? 0 : t * 0.4
        el.style.transform = `translate(${trail[i].x - size / 2}px, ${trail[i].y - size / 2}px)`
        el.style.width     = `${size}px`
        el.style.height    = `${size}px`
        el.style.opacity   = `${opacity}`
      })

      raf = requestAnimationFrame(animate)
    }

    const getLabel = (el: Element): string => {
      if (el.closest('[data-cursor-text]')) return el.closest('[data-cursor-text]')?.getAttribute('data-cursor-text') ?? ''
      const tag = el.tagName.toLowerCase()
      if (el.closest('a[href]'))            return 'VIEW'
      if (el.closest('button[type="submit"]') || el.closest('[data-submit]')) return 'SEND'
      if (el.closest('button'))             return 'CLICK'
      if (tag === 'input' || tag === 'textarea') return 'TYPE'
      return ''
    }

    const onEnter = (e: MouseEvent) => {
      isHovering = true
      const lbl = getLabel(e.target as Element)
      setLabel(lbl)
      if (ringRef.current) {
        ringRef.current.style.borderColor = 'rgba(201,165,76,0.9)'
        ringRef.current.style.boxShadow   = '0 0 20px rgba(201,165,76,0.5)'
      }
    }
    const onLeave = () => {
      isHovering = false
      setLabel('')
      if (ringRef.current) {
        ringRef.current.style.borderColor = 'rgba(201,165,76,0.45)'
        ringRef.current.style.boxShadow   = '0 0 10px rgba(201,165,76,0.15)'
      }
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.querySelectorAll('a,button,input,textarea,[data-cursor-text]').forEach(el => {
      el.addEventListener('mouseenter', onEnter as EventListener)
      el.addEventListener('mouseleave', onLeave)
    })

    raf = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Main dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: 8, height: 8,
          background: '#C9A54C',
          boxShadow: '0 0 12px rgba(201,165,76,1), 0 0 24px rgba(201,165,76,0.5)',
          transition: 'transform 0.05s linear, opacity 0.2s',
        }}
      />

      {/* Lagging ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: 36, height: 36,
          border: '1px solid rgba(201,165,76,0.45)',
          boxShadow: '0 0 10px rgba(201,165,76,0.15)',
          transition: 'border-color 0.2s, box-shadow 0.2s, width 0.2s, height 0.2s',
        }}
      />

      {/* Hover label */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          fontFamily: 'var(--font-orbitron, Orbitron, monospace)',
          fontSize: 9,
          letterSpacing: '0.25em',
          color: '#C9A54C',
          opacity: 0,
          transition: 'opacity 0.2s',
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>

      {/* Click burst ring */}
      {clicked && (
        <div
          className="fixed pointer-events-none z-[9998] rounded-full"
          style={{
            width: 40, height: 40,
            border: '2px solid rgba(201,165,76,0.8)',
            boxShadow: '0 0 30px rgba(201,165,76,0.4)',
            animation: 'ping-gold 0.4s ease-out forwards',
            top: 0, left: 0,
            transform: `translate(${(dotRef.current?.getBoundingClientRect().left ?? 0) - 20}px, ${(dotRef.current?.getBoundingClientRect().top ?? 0) - 20}px)`,
          }}
        />
      )}

      {/* Trail dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={el => { trailRefs.current[i] = el }}
          className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full"
          style={{ background: '#C9A54C' }}
        />
      ))}
    </>
  )
}
