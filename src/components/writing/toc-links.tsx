'use client'

import { useEffect, useState } from 'react'
import { clsx } from 'clsx'

import type { Heading } from '@/lib/markdown'

/** A heading counts as reached once it is this close to the top, just past the navbar. */
const READING_LINE_PX = 120

/** The outline's links. With `spy`, the section being read is marked as the page scrolls. */
export function TocLinks({ items, spy = false }: { items: Heading[]; spy?: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (!spy) return
    let frame = 0
    const update = () => {
      frame = 0
      let current: string | null = null
      for (const { id } of items) {
        const heading = document.getElementById(id)
        if (!heading || heading.getBoundingClientRect().top > READING_LINE_PX) break
        current = id
      }
      setActiveId(current)
    }
    // One read per frame at most.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [items, spy])

  return (
    <ol className="space-y-1 border-l border-border text-base">
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <li key={item.id} className={clsx(item.level === 3 && 'pl-3')}>
            <a
              href={`#${item.id}`}
              aria-current={active ? 'location' : undefined}
              className={clsx(
                '-ml-px block border-l py-1 pl-4 leading-snug transition-colors hover:border-brand hover:text-foreground',
                active ? 'border-brand font-medium text-foreground' : 'border-transparent text-muted-foreground'
              )}
            >
              {item.text}
            </a>
          </li>
        )
      })}
    </ol>
  )
}
