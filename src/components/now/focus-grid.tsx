import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Bot, Briefcase, Code2, Server } from 'lucide-react'

import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { Card, CardIcon } from '@/components/ui/card'
import { Section } from '@/components/ui/section'
import { focus, stack, type FocusItem } from '@/content/now'
import { cn } from '@/lib/utils'

const focusIcons: Record<FocusItem['kind'], ReactNode> = {
  work: <Briefcase aria-hidden />,
  infra: <Server aria-hidden />,
  agents: <Bot aria-hidden />,
  site: <Code2 aria-hidden />,
}

/** The job leads at full width; side projects share the row below, then the stack. */
export function FocusGrid() {
  return (
    <Section tone="subtle" aria-labelledby="focus-title" className="py-12 md:py-20">
      {/* The page title already says it on screen. */}
      <h2 id="focus-title" className="sr-only">
        Work and side projects
      </h2>

      <RevealGroup as="ul" interval={0.06} className="grid gap-4 md:grid-cols-3 md:gap-6">
        {focus.map((item) => {
          const lead = item.kind === 'work'
          return (
            <RevealItem as="li" key={item.title} className={cn(lead && 'md:col-span-3')}>
              <Card className="group flex h-full flex-col">
                <div className="flex items-center gap-4">
                  <CardIcon>{focusIcons[item.kind]}</CardIcon>
                  <h3 className={cn('font-semibold tracking-tight', lead ? 'text-xl md:text-2xl' : 'text-lg')}>{item.title}</h3>
                </div>
                <p className={cn('mt-4 grow leading-relaxed text-muted-foreground', lead && 'max-w-3xl md:text-lg')}>
                  {item.description}
                </p>
                {item.link && (
                  <Link
                    href={item.link.href}
                    className="mt-4 inline-flex items-center gap-1.5 self-start rounded-sm py-1 text-sm font-medium text-brand-ink hover:underline hover:underline-offset-4"
                  >
                    {item.link.label}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                )}
              </Card>
            </RevealItem>
          )
        })}
      </RevealGroup>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
        <h2 className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Current stack</h2>
        <ul className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech} className="rounded-full border border-border bg-card px-3 py-1 text-sm font-medium">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
