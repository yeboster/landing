import * as React from 'react'

import { cn } from '@/lib/utils'

/** Small label above a heading, e.g. "Selected work". Plain text: a pill would look clickable. */
export function Eyebrow({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-ink',
        className
      )}
      {...props}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand print:hidden" />
      {children}
    </span>
  )
}
