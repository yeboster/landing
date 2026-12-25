'use client'

import * as React from 'react'
import { motion, type Variants } from 'motion/react'

import { fadeUp, inView, stagger } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'dl' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'article'

function withDelay(variants: Variants, delay: number): Variants {
  const visible = variants.visible
  if (!delay || !visible || typeof visible !== 'object') return variants
  const transition = (visible as { transition?: object }).transition
  return { ...variants, visible: { ...visible, transition: { ...transition, delay } } }
}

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
  variants?: Variants
  as?: Tag
}

const onScrollIn = { initial: 'hidden', whileInView: 'visible', viewport: inView } as const

/**
 * Fades its children in once, with the first paint or when scrolled into view.
 * A client island that Server Components can wrap content in.
 */
export function Reveal({ children, className, id, delay = 0, immediate = false, variants = fadeUp, as = 'div' }: RevealProps) {
  if (immediate) {
    const Plain = as
    return (
      <Plain id={id} className={cn('enter', className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
        {children}
      </Plain>
    )
  }
  const Component = motion[as]
  return (
    <Component id={id} className={className} {...onScrollIn} variants={withDelay(variants, delay)}>
      {children}
    </Component>
  )
}

/** Staggers the entrance of its `<RevealItem>`s. With `immediate` they must be its direct children. */
export function RevealGroup({
  children,
  className,
  id,
  delay = 0,
  immediate = false,
  interval = 0.08,
  as = 'div',
}: Omit<RevealProps, 'variants'> & { interval?: number }) {
  if (immediate) {
    const Plain = as
    const timing = { '--enter-delay': `${delay}s`, '--enter-step': `${interval}s` } as React.CSSProperties
    return (
      <Plain id={id} className={cn('enter-group', className)} style={timing}>
        {children}
      </Plain>
    )
  }
  const Component = motion[as]
  return (
    <Component id={id} className={className} {...onScrollIn} variants={stagger(interval, delay)}>
      {children}
    </Component>
  )
}

export function RevealItem({ children, className, id, variants = fadeUp, as = 'div' }: Pick<RevealProps, 'children' | 'className' | 'id' | 'variants' | 'as'>) {
  const Component = motion[as]
  return (
    <Component id={id} className={className} variants={variants}>
      {children}
    </Component>
  )
}
