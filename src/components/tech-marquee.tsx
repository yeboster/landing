'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

import { cn } from '@/lib/utils'

const technologies = ['TypeScript', 'React', 'Next.js', 'Ruby', 'Rust', 'Kubernetes', 'Docker', 'AWS']

/**
 * How many times the list repeats inside one copy of the track.
 *
 * The animation travels `translateX(-50%)` of the track, which is exactly one
 * copy, so the loop only looks infinite if a single copy is at least as wide as
 * the viewport. One pass of the list is ~960px, which left a visible gap on
 * every screen — the track ran out before the animation did.
 *
 * Three passes put a copy at ~2890px, wider than any ordinary desktop, so the
 * items keep their natural spacing instead of being stretched apart. The
 * `min-w-[100vw]` below covers the rest: on an ultrawide display the copy is
 * grown to the viewport, which keeps the invariant true rather than merely
 * likely.
 */
const REPEATS_PER_COPY = 3

/**
 * One pass of the strip. Rendered twice: the second is a visual duplicate that
 * completes the loop, so it is hidden from assistive tech.
 *
 * `pr-8` matches the `gap-8` between items. Without it the seam between the two
 * copies has no spacing where every other item boundary has some, and on a wide
 * screen — where `justify-around` spreads the free space — the seam reads as a
 * stutter once per loop.
 */
function Track({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className="flex min-w-[100vw] shrink-0 items-center justify-around gap-8 whitespace-nowrap pr-8"
      aria-hidden={duplicate || undefined}
    >
      {Array.from({ length: REPEATS_PER_COPY }).flatMap((_, pass) =>
        technologies.map((technology) => (
          // Only the first pass is content; the repeats just fill the width.
          <li key={`${pass}-${technology}`} aria-hidden={pass > 0 || undefined} className="font-mono text-sm text-muted-foreground">
            <span className="mr-8 text-brand" aria-hidden="true">
              ✦
            </span>
            {technology}
          </li>
        )),
      )}
    </ul>
  )
}

/**
 * Looping strip of the stack. Edges fade out so it sits inside a container.
 * The button is there because it never stops by itself (WCAG 2.2.2) and
 * hovering to pause is no use to keyboard and touch visitors.
 */
export function TechMarquee({ className }: { className?: string }) {
  const [paused, setPaused] = useState(false)
  const Icon = paused ? Play : Pause

  return (
    <div className={cn('relative', className)}>
      <div
        data-paused={paused || undefined}
        className="marquee overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="marquee-track flex w-max">
          <Track />
          <Track duplicate />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume the scrolling list' : 'Pause the scrolling list'}
        className="absolute right-0 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground motion-reduce:hidden"
      >
        <Icon aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  )
}
