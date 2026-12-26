'use client'

import { useEffect, useRef, useState } from 'react'

import { createSpring } from '@/components/spring'
import { useReducedMotion } from '@/components/use-reduced-motion'
import { cn } from '@/lib/utils'

interface TiltCardProps {
  children: React.ReactNode
  /** Max degrees of rotation per axis. Defaults to 3. */
  maxTilt?: number
  /** CSS perspective for the rotate, in px. Defaults to 900. */
  perspective?: number
  /** Apply the standard card surface (border, background, radius). */
  surface?: boolean
  className?: string
}

const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v))

/**
 * Card with a slight 3D tilt toward a mouse pointer.
 *
 * The perspective is part of the element's own transform
 * (`perspective()`), so there is no wrapper and no `preserve-3d`: the
 * whole card, border included, tilts as one flat plane and nothing can
 * z-fight with a background behind it.
 *
 * A spring writes the transform directly, so moving the mouse never
 * re-renders the card. Touch, pen and reduced-motion visitors get a static card.
 */
export function TiltCard({ children, maxTilt = 3, perspective = 900, surface = false, className }: TiltCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const rect = useRef<DOMRect | null>(null)
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFinePointer(mql.matches)
    const handler = (e: MediaQueryListEvent) => setFinePointer(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  const interactive = !reduce && finePointer

  const [spring] = useState(() =>
    createSpring(2, { stiffness: 200, damping: 24, mass: 0.5 }, ([x, y]) => {
      if (ref.current) ref.current.style.transform = x || y ? `perspective(${perspective}px) rotateX(${x}deg) rotateY(${y}deg)` : ''
    })
  )

  useEffect(() => {
    if (!interactive) spring.jump(0, 0)
    return spring.stop
  }, [interactive, spring])

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    // Measured once per hover rather than on every move.
    rect.current = ref.current.getBoundingClientRect()
  }
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = rect.current
    if (e.pointerType !== 'mouse' || !r) return
    // Clamped: the cached rect drifts if the page scrolls mid-hover.
    const px = clamp((e.clientX - r.left) / r.width - 0.5)
    const py = clamp((e.clientY - r.top) / r.height - 0.5)
    spring.to(-py * 2 * maxTilt, px * 2 * maxTilt)
  }
  const handlePointerLeave = () => {
    rect.current = null
    spring.to(0, 0)
  }

  return (
    <div
      ref={ref}
      onPointerEnter={interactive ? handlePointerEnter : undefined}
      onPointerMove={interactive ? handlePointerMove : undefined}
      onPointerLeave={interactive ? handlePointerLeave : undefined}
      className={cn('relative', surface && 'rounded-3xl border border-border bg-card shadow-sm', className)}
      style={
        interactive
          ? // The spring owns `transform`; a CSS transition on it (e.g. a caller's
            // `transition-all`) would lag every frame and make the tilt judder.
            { transitionProperty: 'color, background-color, border-color, box-shadow, opacity' }
          : undefined
      }
    >
      {children}
    </div>
  )
}
