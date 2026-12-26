'use client'

import * as React from 'react'

import { watchView } from '@/components/in-view'
import { useHydrated } from '@/components/use-hydrated'
import { duration, easing, type Entrance } from '@/lib/motion'

type RevealOnScrollProps = {
  children?: React.ReactNode
  className?: string
  id?: string
  as: React.ElementType
  delay: number
  from?: Entrance
  /** Set for a group: its direct `RevealItem` children enter this many seconds apart. */
  interval?: number
}

/**
 * The scroll-in half of `Reveal` and `RevealGroup`.
 *
 * The server sends the content visible. On the first load only what is still
 * below the fold gets hidden, once the page is interactive, so nothing depends
 * on JavaScript to be readable and nothing already on screen blinks. A page
 * reached by client navigation hides everything before its first paint instead,
 * and what is in view enters right away.
 */
export function RevealOnScroll({ children, className, id, as: Component, delay, from, interval }: RevealOnScrollProps) {
  const ref = React.useRef<HTMLElement>(null)
  const done = React.useRef(false)
  const hydrated = useHydrated()
  // As it was on mount: false only for content that arrived as HTML.
  const [clientNavigation] = React.useState(hydrated)

  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element || done.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = interval === undefined ? [element] : Array.from(element.querySelectorAll<HTMLElement>(':scope > [data-reveal-from]'))
    let hidden = false
    const hide = () => {
      hidden = true
      targets.forEach((target) => (target.dataset.reveal = 'hidden'))
    }
    const unhide = () => {
      hidden = false
      targets.forEach((target) => delete target.dataset.reveal)
    }

    if (clientNavigation) hide()

    const stop = watchView(element, (entry, viewportHeight) => {
      if (!entry.isIntersecting && (hidden || entry.boundingClientRect.top >= viewportHeight)) {
        if (!hidden) hide()
        return
      }
      stop()
      done.current = true
      if (!hidden) return
      unhide()
      targets.forEach((target, i) => {
        target.animate([{ opacity: 0, transform: from ?? target.dataset.revealFrom }, {}], {
          duration: duration.base * 1000,
          delay: (delay + i * (interval ?? 0)) * 1000,
          easing,
          fill: 'backwards',
        })
      })
    })
    return () => {
      stop()
      unhide()
    }
  }, [clientNavigation, delay, from, interval])

  return (
    <Component ref={ref} id={id} className={className}>
      {children}
    </Component>
  )
}
