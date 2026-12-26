import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { getCaseStudies, type CaseStudyMeta } from '@/lib/projects'
import { projects } from '@/lib/projects-data'

/** Case studies in the order the portfolio lists their projects; strays go last, newest first. */
function ordered(): CaseStudyMeta[] {
  const studies = getCaseStudies()
  const rank = (slug: string) => {
    const i = projects.findIndex((project) => project.slug === slug)
    return i === -1 ? projects.length : i
  }
  return [...studies].sort((a, b) => rank(a.slug) - rank(b.slug) || b.date.localeCompare(a.date))
}

/** The next case study, back to the first after the last, so the end of one is never a dead end. */
export function CaseStudyNav({ slug }: { slug: string }) {
  const studies = ordered()
  const next = studies[(studies.findIndex((study) => study.slug === slug) + 1) % studies.length]
  if (!next || next.slug === slug) return null

  return (
    <nav aria-label="More case studies" className="container mt-20 md:mt-28">
      <Link href={`/portfolio/${next.slug}`} className="group flex items-end justify-between gap-6 bg-subtle p-6 transition-colors hover:bg-muted sm:p-10">
        <span>
          <span className="text-lg text-muted-foreground">Next case study</span>
          <span className="mt-1 block text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">{next.title}</span>
        </span>
        <ArrowRight aria-hidden className="mb-1 size-8 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 md:size-10" />
      </Link>
    </nav>
  )
}
