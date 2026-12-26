'use client'

import { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'

import { createSpring } from '@/components/spring'
import { useReducedMotion } from '@/components/use-reduced-motion'

const HOVER_TARGET_SELECTOR = 'a, button, [role="button"], [role="option"], input, textarea, select, label, summary, [data-cursor]'

/**
 * Accent dot + trailing ring that reacts to interactive elements.
 * Desktop only: gated on prefers-reduced-motion and a fine pointer
 * with hover support, so touch devices never mount the DOM nodes or
 * lose their native cursor.
 */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressing, setPressing] = useState(false)

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce) {
      setEnabled(false)
      return
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setEnabled(mq.matches)
    const listener = (e: MediaQueryListEvent) => setEnabled(e.matches)
    mq.addEventListener('change', listener)
    return () => mq.removeEventListener('change', listener)
  }, [reduce])

  useEffect(() => {
    if (!enabled) return

    document.documentElement.classList.add('custom-cursor')

    // Position is the `translate` property, so it never mixes with the scale transitions below.
    const ring = createSpring(2, { stiffness: 250, damping: 22, mass: 0.6 }, ([x, y]) => {
      if (ringRef.current) ringRef.current.style.translate = `${x}px ${y}px`
    })
    let inside = false

    function handleMouseMove(e: MouseEvent) {
      if (dotRef.current) dotRef.current.style.translate = `${e.clientX}px ${e.clientY}px`
      // Entering the window: start under the pointer rather than fly in from where it left.
      if (inside) ring.to(e.clientX, e.clientY)
      else ring.jump(e.clientX, e.clientY)
      inside = true
      setVisible(true)
    }
    function handleDocumentMouseLeave() {
      inside = false
      setVisible(false)
    }
    // `mouseover` fires for every element entered, so it alone tracks the
    // hover target; pairing it with `mouseout` flickered between a link and
    // its own children.
    function handleMouseOver(e: MouseEvent) {
      setHovering(Boolean((e.target as Element | null)?.closest?.(HOVER_TARGET_SELECTOR)))
    }
    function handleMouseDown() {
      setPressing(true)
    }
    function handleMouseUp() {
      setPressing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleDocumentMouseLeave)
    document.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      ring.stop()
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleDocumentMouseLeave)
      document.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [enabled])

  if (reduce || !enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={clsx(
          'pointer-events-none fixed -left-1 -top-1 z-[300] size-2 rounded-full bg-brand transition-[opacity,transform] duration-150',
          visible ? 'opacity-100' : 'opacity-0',
          hovering && 'scale-50'
        )}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={clsx(
          'pointer-events-none fixed -left-4 -top-4 z-[300] size-8 rounded-full border border-brand/50 transition-[opacity,transform] duration-300 ease-out-expo',
          visible ? 'opacity-100' : 'opacity-0',
          pressing ? 'scale-[0.85]' : hovering && 'scale-[1.6]'
        )}
      />
    </>
  )
}
