import * as React from 'react'

import { cn } from '@/lib/utils'

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  /** `subtle` tints the background to separate the section from its neighbours. */
  tone?: 'default' | 'subtle'
}

/** Vertical rhythm + centered container for a page section. */
export function Section({ className, tone = 'default', children, ...props }: SectionProps) {
  return (
    <section className={cn('w-full py-20 md:py-28', tone === 'subtle' && 'bg-subtle', className)} {...props}>
      <div className="container">{children}</div>
    </section>
  )
}

/** A section's `<h2>`, with an optional link on the same line. */
export function SectionTitle({ id, action, className, children }: { id?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 md:mb-14', className)}>
      <h2 id={id} className="text-4xl font-semibold tracking-[-0.035em] md:text-5xl">
        {children}
      </h2>
      {action}
    </div>
  )
}

/** Top of every page but the homepage: a large title, one paragraph, and whatever the page adds below. */
export function PageHeader({ id, title, lead, children, className }: { id?: string; title: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <header className={cn('enter-group pb-14 pt-16 md:pb-20 md:pt-28', className)}>
      <h1 id={id} className="max-w-[14ch] text-[clamp(2.75rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
        {title}
      </h1>
      {lead && <p className="mt-7 max-w-2xl text-xl leading-relaxed text-muted-foreground md:mt-9 md:text-2xl md:leading-snug">{lead}</p>}
      {children}
    </header>
  )
}
