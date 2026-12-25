'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { useReducedMotion } from '@/components/use-reduced-motion'
import { duration, ease } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** First change to last. WCAG 2.2.2 wants a pause control on anything that moves by itself for over 5 s. */
const MOTION_MS = 4800
/** Leaving and entering, one after the other. */
const SWAP_MS = duration.fast * 2 * 1000

/**
 * Cycles through `words` in place, once, and comes to rest on the first. The
 * pace follows the number of words, so a longer list still ends in time.
 *
 * Every word is laid out invisibly in the same grid cell, so the box is always
 * as wide as the longest word and the surrounding line never shifts. Solid
 * color and no blur: animating `filter` on clipped gradient text blanks it in
 * Chrome. Screen readers get the whole list once instead of a live ticker.
 */
export function RotatingText({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || words.length < 2) return
    const interval = (MOTION_MS - SWAP_MS) / (words.length - 1)
    let step = 0
    const id = setInterval(() => {
      step++
      setIndex(step % words.length)
      if (step >= words.length) clearInterval(id)
    }, interval)
    return () => clearInterval(id)
  }, [words.length, reduce])

  return (
    <span className={cn('relative inline-grid text-left align-bottom', className)}>
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="invisible [grid-area:1/1]">
          {word}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden="true"
          className="[grid-area:1/1]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: duration.fast, ease }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
