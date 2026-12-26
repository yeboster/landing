import { ChevronDown } from 'lucide-react'

import type { Heading } from '@/lib/markdown'
import { cn } from '@/lib/utils'

import { TocLinks } from './toc-links'

/** Only worth the space once a post has enough sections to get lost in. */
export const TOC_MIN_HEADINGS = 3

/** Sticky outline beside the article on wide screens. */
export function TableOfContents({ items, className }: { items: Heading[]; className?: string }) {
  return (
    <nav aria-labelledby="toc-title" className={className}>
      <p id="toc-title" className="mb-3 font-semibold">
        On this page
      </p>
      <TocLinks items={items} spy />
    </nav>
  )
}

/** The same outline, collapsed, for screens too narrow for a side column. Works without JS. */
export function TableOfContentsDisclosure({ items, className }: { items: Heading[]; className?: string }) {
  return (
    <details className={cn('group border-y border-border', className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
        On this page
        <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <nav aria-label="On this page" className="pb-5">
        <TocLinks items={items} />
      </nav>
    </details>
  )
}
