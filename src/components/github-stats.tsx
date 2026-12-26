'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { onceInView } from '@/components/in-view'
import { timeoutSignal } from '@/components/timeout-signal'
import { useReducedMotion } from '@/components/use-reduced-motion'
import { site } from '@/lib/site'

type Stats = { public_repos: number; followers: number; stars: number }

type State = { status: 'loading' } | { status: 'ready'; stats: Stats } | { status: 'error' }

const STATS = [
  { key: 'public_repos', label: 'Repos' },
  { key: 'followers', label: 'Followers' },
  { key: 'stars', label: 'Stars' },
] as const

/**
 * Live GitHub counts. Holds its height through loading and failure, so the
 * card beside it never jumps, and a failure still points at the profile.
 */
export function GithubStats() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const ref = useRef<HTMLDListElement>(null)
  const [inView, setInView] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => (ref.current ? onceInView(ref.current, () => setInView(true)) : undefined), [])

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        // Aggregated + hourly-cached server-side; the client never downloads
        // the full repo list just to sum stars.
        const res = await fetch('/api/github-stats', { signal: timeoutSignal(10_000) })
        if (!res.ok) throw new Error(`github-stats ${res.status}`)
        const stats = (await res.json()) as Stats
        if (active) setState({ status: 'ready', stats })
      } catch {
        if (active) setState({ status: 'error' })
      }
    }
    void load()
    return () => {
      active = false
    }
  }, [])

  if (state.status === 'error') {
    return (
      <div className="flex min-h-[90px] flex-col items-start justify-center gap-2 border-t border-foreground/15 pt-4">
        <p className="text-muted-foreground">Live stats are unavailable right now.</p>
        <a
          href={site.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-brand-ink hover:underline"
        >
          Browse on GitHub
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    )
  }

  const loading = state.status === 'loading'

  return (
    <div>
      <dl ref={ref} className="grid grid-cols-3 gap-6 border-t border-foreground/15" aria-busy={loading || undefined}>
        {STATS.map(({ key, label }) => (
          // dt comes first for assistive tech; `order` puts the number on top.
          <div key={key} className="flex min-w-0 flex-col pt-4">
            <dt className="order-2 text-muted-foreground">{label}</dt>
            <dd className="order-1 text-4xl font-semibold tabular-nums tracking-[-0.03em] md:text-5xl">
              {loading ? (
                <span className="my-[0.1em] block h-[0.8em] w-[1.4em] animate-pulse bg-foreground/10" aria-hidden="true" />
              ) : (
                <Count value={state.stats[key]} animate={inView && !reduce} />
              )}
            </dd>
          </div>
        ))}
      </dl>
      {loading && <span className="sr-only">Loading GitHub stats</span>}
    </div>
  )
}

const COUNT_MS = 1200

function Count({ value, animate: shouldAnimate }: { value: number; animate: boolean }) {
  const [display, setDisplay] = useState(shouldAnimate ? 0 : value)

  useEffect(() => {
    if (!shouldAnimate) {
      setDisplay(value)
      return
    }
    let start = 0
    let frame = requestAnimationFrame(function step(now) {
      start ||= now
      const progress = Math.min(1, (now - start) / COUNT_MS)
      // Ease out: fast at first, slowing into the final number.
      setDisplay(Math.round(value * (1 - (1 - progress) ** 2)))
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [shouldAnimate, value])

  return <>{display}</>
}
