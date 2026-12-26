import type { Metadata } from 'next'
import Link from 'next/link'

import { PaletteHint } from '@/components/chrome/palette-trigger'
import { Mark } from '@/components/ui/mark'

export const metadata: Metadata = { title: '404 — command not found' }

const routes = [
  { command: 'cd ~', href: '/', note: 'home' },
  { command: 'ls ~/work', href: '/portfolio', note: 'projects and case studies' },
  { command: 'whoami', href: '/about', note: 'career and skills' },
  { command: 'mail marco', href: '/contact', note: 'get in touch' },
]

function Prompt() {
  return (
    <span aria-hidden="true" className="select-none text-brand-ink">
      ❯
    </span>
  )
}

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-16 md:py-24">
      <div className="container grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          {/* 404, with the logo for a zero. The heading says it in words. */}
          <p aria-hidden="true" className="flex items-center gap-[0.06em] text-[clamp(7rem,24vw,13rem)] font-semibold leading-none tracking-[-0.05em]">
            4<Mark stroke={34} className="size-[0.78em]" />4
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] md:text-5xl">This page doesn&apos;t exist</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
            The link may be broken, or I haven&apos;t built this page yet. One of these will get you back on track.
          </p>
          <p className="mt-6 hidden text-muted-foreground md:block">
            <PaletteHint>Or press</PaletteHint>
          </p>
        </div>

        {/* The `dark` scope keeps the terminal dark in both themes while still using the tokens. */}
        <div className="dark w-full overflow-hidden rounded-xl bg-background font-mono text-[15px] text-foreground ring-1 ring-border lg:col-span-6">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-foreground/15" />
              <span className="size-2.5 rounded-full bg-foreground/15" />
              <span className="size-2.5 rounded-full bg-foreground/15" />
            </span>
            <span className="ml-2 text-xs text-muted-foreground">marco@bon.so ~ zsh</span>
          </div>

          <div className="space-y-3 px-5 py-5">
            <p className="flex gap-2">
              <Prompt />
              <span>open page</span>
            </p>
            <p className="text-muted-foreground">zsh: command not found: 404</p>

            <ul className="space-y-1.5 pt-2" aria-label="Places to go instead">
              {routes.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="group flex items-baseline gap-2 rounded-md py-0.5 transition-colors hover:text-brand-ink"
                  >
                    <Prompt />
                    <span className="underline decoration-border underline-offset-4 transition-colors group-hover:decoration-brand-ink">
                      {route.command}
                    </span>
                    <span className="text-xs text-muted-foreground"># {route.note}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="flex items-center gap-2 pt-1 text-muted-foreground">
              <Prompt />
              <span aria-hidden="true" className="inline-block h-4 w-2 animate-pulse bg-brand-ink/80" />
            </p>
          </div>
        </div>

      </div>
    </main>
  )
}
