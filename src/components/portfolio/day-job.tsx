import { ArrowLink } from '@/components/ui/arrow-link'
import { timeline } from '@/content/about'

/**
 * The current job, ahead of the side projects. Its code is not public, so there
 * is nothing to draw or link to: what came out of it is set large instead.
 */
export function DayJob() {
  const job = timeline.find((entry) => entry.current)
  if (!job) return null
  return (
    <article className="grid gap-x-14 gap-y-8 bg-subtle p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
      <div className="lg:col-span-5">
        <h3 className="text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{job.org}</h3>
        <p className="mt-3 text-lg">
          {job.role}, {job.period}
        </p>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">{job.description}</p>
        <ArrowLink href="/about" className="mt-4 text-brand-ink">
          Career so far
        </ArrowLink>
      </div>
      {job.highlights && (
        <ul className="divide-y divide-foreground/15 border-y border-foreground/15 lg:col-span-7 lg:self-center">
          {job.highlights.map((highlight) => (
            <li key={highlight} className="text-balance py-6 text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-[2rem]">
              {highlight}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
