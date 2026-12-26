'use client'

import { useEffect, useRef } from 'react'
import { clsx } from 'clsx'

import { createSpring } from '@/components/spring'
import { useReducedMotion } from '@/components/use-reduced-motion'

interface AuroraProps {
  /** Maximum parallax offset per axis, in px. Defaults to 12. */
  maxOffset?: number
  className?: string
}

/*
 * Radial gradients rather than `blur-3xl` on solid shapes: same soft glow,
 * but no filter to rasterise, so the float animation stays on the compositor.
 * `inset-x-0 mx-auto` centres the main glow because the `aurora` keyframes
 * own `transform`, which would discard a `-translate-x-1/2`.
 */
function Glow() {
  return (
    <>
      <div
        className="aurora absolute inset-x-0 -top-48 mx-auto h-[520px] w-[min(880px,140%)] opacity-70 dark:opacity-100"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--brand) / 0.28), transparent)' }}
      />
      <div
        className="aurora absolute -right-40 top-16 h-[360px] w-[480px] opacity-60 [animation-delay:-8s] dark:opacity-90"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--brand-strong) / 0.18), transparent)' }}
      />
    </>
  )
}

/**
 * Soft brand glow behind a hero, drifting a few px toward the pointer.
 *
 * The layer itself ignores the pointer (it sits under the content), so the
 * parallax listens on the parent section instead. Touch and reduced-motion
 * visitors get the static glow; the CSS float is neutralised globally under
 * reduced motion.
 */
export function Aurora({ maxOffset = 12, className }: AuroraProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current?.parentElement
    if (reduce || !host || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const spring = createSpring(2, { stiffness: 50, damping: 16, mass: 0.6 }, ([x, y]) => {
      if (layerRef.current) layerRef.current.style.transform = x || y ? `translate3d(${x}px, ${y}px, 0)` : ''
    })
    let frame = 0
    const onMove = (e: PointerEvent) => {
      if (frame) return
      // One read per frame at most.
      frame = requestAnimationFrame(() => {
        frame = 0
        const r = host.getBoundingClientRect()
        spring.to(((e.clientX - r.left) / r.width - 0.5) * maxOffset, ((e.clientY - r.top) / r.height - 0.5) * maxOffset)
      })
    }
    const onLeave = () => {
      // A move still waiting for its frame would pull the glow back out.
      cancelAnimationFrame(frame)
      frame = 0
      spring.to(0, 0)
    }
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      spring.jump(0, 0)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, maxOffset])

  return (
    <div ref={ref} aria-hidden="true" className={clsx(
        // Faded out before the bottom edge, so the glow never ends in a hard line.
        'pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent)]',
        className
      )}>
      <div ref={layerRef} className="absolute inset-0">
        <Glow />
      </div>
    </div>
  )
}
