import * as React from 'react'
import { clsx } from 'clsx'

import { fadeUp, type Entrance } from '@/lib/motion'

import { RevealOnScroll } from './reveal-on-scroll'

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'dl' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'article'

type RevealProps = {
  children?: React.ReactNode
  className?: string
  id?: string
  /** Seconds before the animation starts. */
  delay?: number
  /**
   * For content above the fold: a CSS entrance (`.enter` in globals.css) that
   * runs with the first paint instead of waiting for JavaScript. Always a fade
   * and rise; `variants` only apply to scroll-in entrances.
   */
  immediate?: boolean
  variants?: Entrance
  as?: Tag
}

/** Fades its children in once, with the first paint or when scrolled into view. */
export function Reveal({ children, className, id, delay = 0, immediate = false, variants = fadeUp, as: Component = 'div' }: RevealProps) {
  if (immediate) {
    return (
      <Component id={id} className={clsx('enter', className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
        {children}
      </Component>
    )
  }
  return (
    <RevealOnScroll as={Component} id={id} className={className} delay={delay} from={variants}>
      {children}
    </RevealOnScroll>
  )
}

/** Staggers the entrance of its `<RevealItem>`s, which must be its direct children. */
export function RevealGroup({
  children,
  className,
  id,
  delay = 0,
  immediate = false,
  interval = 0.08,
  as: Component = 'div',
}: Omit<RevealProps, 'variants'> & { interval?: number }) {
  if (immediate) {
    const timing = { '--enter-delay': `${delay}s`, '--enter-step': `${interval}s` } as React.CSSProperties
    return (
      <Component id={id} className={clsx('enter-group', className)} style={timing}>
        {children}
      </Component>
    )
  }
  return (
    <RevealOnScroll as={Component} id={id} className={className} delay={delay} interval={interval}>
      {children}
    </RevealOnScroll>
  )
}

/** Plain markup: the group around it finds it by `data-reveal-from` and animates it. */
export function RevealItem({ children, className, id, variants = fadeUp, as: Component = 'div' }: Pick<RevealProps, 'children' | 'className' | 'id' | 'variants' | 'as'>) {
  return (
    <Component id={id} className={className} data-reveal-from={variants}>
      {children}
    </Component>
  )
}
