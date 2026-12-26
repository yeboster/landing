'use client'

import { useEffect, useRef } from 'react'

import { createSpring } from '@/components/spring'
import { useReducedMotion } from '@/components/use-reduced-motion'

/**
 * Hairline reading-progress bar pinned to the top of the viewport.
 *
 * It sits above the navbar (z-60) and is independent of it: when the navbar
 * hides on scroll-down the bar stays put, and when the navbar is shown the
 * bar simply overlays its top edge. Not rendered under reduced motion.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce) return
    const page = document.documentElement
    const spring = createSpring(1, { stiffness: 220, damping: 32, mass: 0.4, precision: 0.0005 }, ([progress]) => {
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`
    })
    const update = () => {
      const range = page.scrollHeight - page.clientHeight
      spring.to(range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0)
    }
    // The page also changes height without scrolling: a new route, an opened section, a rotated phone.
    // Its first callback comes right after `observe`, which sets the starting value.
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      spring.stop()
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [reduce])

  if (reduce) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-print="hide"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-brand via-brand-strong to-brand"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
