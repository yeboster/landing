'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { createSpring } from '@/components/spring'
import { buttonClasses, type ButtonStyleProps } from '@/components/ui/button'
import { useReducedMotion } from '@/components/use-reduced-motion'

/** Furthest the button drifts toward the cursor, in px per axis. */
const PULL = 10

type MagneticLinkProps = ButtonStyleProps & {
  href: string
  children: React.ReactNode
}

/**
 * Button-styled internal link that leans toward the cursor.
 *
 * A spring moves a wrapper directly, so pointer movement never re-renders the
 * link, and the wrapper's transform doesn't fight the button's
 * own hover lift. Reduced motion leaves a plain button.
 */
export function MagneticLink({ href, children, variant = 'primary', size = 'lg', className }: MagneticLinkProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  // Critically damped: it settles without overshooting.
  const [spring] = useState(() =>
    createSpring(2, { stiffness: 260, damping: 26, mass: 0.5 }, ([x, y]) => {
      if (ref.current) ref.current.style.transform = x || y ? `translate(${x}px, ${y}px)` : ''
    })
  )

  useEffect(() => {
    if (reduce) spring.jump(0, 0)
    return spring.stop
  }, [reduce, spring])

  function handleMouseMove(e: React.MouseEvent<HTMLSpanElement>) {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    spring.to(((e.clientX - rect.left) / rect.width - 0.5) * 2 * PULL, ((e.clientY - rect.top) / rect.height - 0.5) * 2 * PULL)
  }

  return (
    <span ref={ref} className="inline-flex" onMouseMove={handleMouseMove} onMouseLeave={() => spring.to(0, 0)}>
      <Link href={href} className={buttonClasses({ variant, size, className })}>
        {children}
      </Link>
    </span>
  )
}
