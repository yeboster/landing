'use client'

import { useEffect, useState } from 'react'

import { useReducedMotion } from '@/components/use-reduced-motion'
import { duration } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** First change to last. WCAG 2.2.2 wants a pause control on anything that moves by itself for over 5 s. */
const MOTION_MS = 4800
/** A word leaving; the next one takes as long to enter. */
const LEAVE_MS = duration.fast * 1000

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
  const [step, setStep] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || words.length < 2) return
    const interval = (MOTION_MS - LEAVE_MS * 2) / (words.length - 1)
    let started = 0
    let swap: ReturnType<typeof setTimeout>
    const id = setInterval(() => {
      const next = ++started
      if (next >= words.length) clearInterval(id)
      setLeaving(true)
      swap = setTimeout(() => {
        setStep(next)
        setLeaving(false)
      }, LEAVE_MS)
    }, interval)
    return () => {
      clearInterval(id)
      clearTimeout(swap)
      setStep(0)
      setLeaving(false)
    }
  }, [words.length, reduce])

  return (
    <span className={cn('relative inline-grid text-left align-bottom', className)}>
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="invisible [grid-area:1/1]">
          {word}
        </span>
      ))}
      <span
        key={step}
        aria-hidden="true"
        className={cn(
          '[grid-area:1/1] transition-[opacity,transform] duration-300 ease-out-expo',
          step > 0 && 'enter [--enter-y:8px]',
          leaving && '-translate-y-2 opacity-0'
        )}
        style={{ animationDuration: `${duration.fast}s` }}
      >
        {words[step % words.length]}
      </span>
    </span>
  )
}
