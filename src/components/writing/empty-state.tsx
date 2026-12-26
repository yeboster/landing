import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { readingTime } from '@/lib/post'
import { getCaseStudies, getCaseStudy } from '@/lib/projects'

/** Drafts in progress. Remove an entry when its post ships. */
const QUEUED = [
  'Designing a reusable LLM framework inside a Rails app',
  'Running Talos Kubernetes at home, reconciled by FluxCD',
  'Shipping a Rust smart contract with a TypeScript SDK',
]

const label = 'font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground'

/** No posts yet: say so, then offer the long-form writing the site does have. */
export function WritingEmptyState() {
  const studies = getCaseStudies().sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  return (
    <RevealGroup immediate delay={0.2}>
      <RevealItem className="text-center">
        <h2 className="text-xl font-semibold tracking-tight">The first post is being written</h2>
        {studies.length > 0 && <p className="mt-2 text-muted-foreground">Until it is out, the case studies are the place to start.</p>}
      </RevealItem>

      {studies.length > 0 && (
        <RevealItem as="ul" className="mt-8 divide-y divide-border border-y border-border">
          {studies.map((study) => (
            <li key={study.slug} className="group relative py-7">
              <p className={label}>Case study · {readingTime(getCaseStudy(study.slug)?.content ?? '')} min read</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {/* The ::after stretches the link over the row, as in the post list. */}
                <Link
                  href={`/portfolio/${study.slug}`}
                  className="inline-flex items-center gap-2 transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-brand-ink"
                >
                  {study.title}
                  <ArrowRight
                    aria-hidden
                    className="size-4 text-muted-foreground transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:text-brand-ink"
                  />
                </Link>
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{study.description}</p>
            </li>
          ))}
        </RevealItem>
      )}

      <RevealItem className="mt-12">
        <h3 className={label}>Posts in the queue</h3>
        <ul className="mt-3 space-y-2 text-muted-foreground">
          {QUEUED.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted-foreground">
          Want to talk about one of these now?{' '}
          <Link
            href="/contact"
            className="inline-block py-1 font-medium text-brand-ink underline decoration-brand-ink/30 underline-offset-4 transition-colors hover:decoration-brand-ink"
          >
            Ask me directly
          </Link>
        </p>
      </RevealItem>
    </RevealGroup>
  )
}
