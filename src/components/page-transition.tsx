'use client'

import { motion } from 'motion/react'

import { useHydrated } from '@/components/use-hydrated'
import { useReducedMotion } from '@/components/use-reduced-motion'
import { duration, ease } from '@/lib/motion'

/**
 * Short fade-and-rise on every route change (mounted by app/template.tsx).
 *
 * Not on the first load: there the fade would ship the whole page at
 * `opacity: 0` and leave it blank until the JavaScript has arrived and run.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  // A page mounted by client navigation is already hydrated. Motion only reads `initial` on mount.
  const firstLoad = !useHydrated()
  return (
    <motion.div
      initial={reduce || firstLoad ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.fast, ease }}
    >
      {children}
    </motion.div>
  )
}
