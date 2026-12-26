import { ArrowLink } from '@/components/ui/arrow-link'
import { readingTime } from '@/lib/post'
import { getCaseStudies, getCaseStudy } from '@/lib/projects'

import { EntryRow } from './entry-row'

/** Drafts in progress. Remove an entry when its post ships. */
const QUEUED = [
  'Designing a reusable LLM framework inside a Rails app',
  'Running Talos Kubernetes at home, reconciled by FluxCD',
  'Shipping a Rust smart contract with a TypeScript SDK',
]

/** No posts yet: say so, then offer the long-form writing the site does have. */
export function WritingEmptyState() {
  const studies = getCaseStudies().sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  return (
    <>
      <h2 className="text-3xl font-semibold tracking-[-0.03em]">The first post is being written</h2>
      {studies.length > 0 && (
        <>
          <p className="mt-3 text-lg text-muted-foreground">Until it is out, the case studies are the place to start.</p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {studies.map((study) => (
              <li key={study.slug}>
                <EntryRow
                  href={`/portfolio/${study.slug}`}
                  title={study.title}
                  description={study.description}
                  meta={`Case study, ${readingTime(getCaseStudy(study.slug)?.content ?? '')} min read`}
                />
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-14 grid gap-x-14 gap-y-3 md:grid-cols-12">
        <h2 className="text-xl font-semibold tracking-tight md:col-span-3">In the queue</h2>
        <div className="md:col-span-9">
          <ul className="space-y-1.5 text-lg text-muted-foreground">
            {QUEUED.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <ArrowLink href="/contact" className="mt-4 text-brand-ink">
            Ask me about one of these
          </ArrowLink>
        </div>
      </div>
    </>
  )
}
