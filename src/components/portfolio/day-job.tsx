import Link from 'next/link'
import { ArrowRight, Building2 } from 'lucide-react'

import { Card, CardIcon } from '@/components/ui/card'
import { timeline } from '@/content/about'

/**
 * The current job, above the side projects. Its code is not public, so it has no
 * project card, but without it this page would leave out most of the work.
 */
export function DayJob() {
  const job = timeline.find((entry) => entry.current)
  if (!job) return null
  return (
    <Card interactive className="group flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-5 md:p-6">
      <CardIcon>
        <Building2 aria-hidden />
      </CardIcon>
      <div className="min-w-0 grow">
        <h3 className="font-semibold">
          <Link
            href="/about"
            className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--accent)]"
          >
            {job.role} at {job.org}
            <span className="sr-only">: career details</span>
          </Link>
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{[job.description, ...(job.highlights ?? [])].join(' ')}</p>
      </div>
      <span aria-hidden className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-ink">
        Career details
        <ArrowRight className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
      </span>
    </Card>
  )
}
