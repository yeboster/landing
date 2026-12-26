import type { Metadata } from 'next'

import { ClosingBand } from '@/components/chrome/closing-band'
import { DayJob } from '@/components/portfolio/day-job'
import { ProjectFeature } from '@/components/portfolio/project-feature'
import { ProjectRows } from '@/components/portfolio/project-rows'
import { StackGrid } from '@/components/portfolio/stack-grid'
import { PageHeader, Section, SectionTitle } from '@/components/ui/section'
import { pageMetadata } from '@/lib/metadata'
import { caseStudySlugs } from '@/lib/projects'
import { projects } from '@/lib/projects-data'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  path: '/portfolio',
  title: 'Work: projects and case studies',
  description: `What ${site.person} has built: a blockchain naming system in Rust and TypeScript, a GitOps Kubernetes cluster, and anti-fraud work at ${site.company}.`,
})

export default function PortfolioPage() {
  const caseStudies = new Set(caseStudySlugs())
  const written = projects.filter((project) => caseStudies.has(project.slug))
  const rest = projects.filter((project) => !caseStudies.has(project.slug))

  return (
    <main className="flex-1">
      <div className="container">
        <PageHeader
          title="Things I've built"
          lead="From Rust smart contracts to a GitOps Kubernetes cluster. Case studies cover the decisions behind the work; the rest link straight to the code or the live product."
        />

        <section aria-labelledby="work-title">
          <h2 id="work-title" className="sr-only">
            Day job and case studies
          </h2>
          <DayJob />
          <div className="mt-16 space-y-20 md:mt-20 md:space-y-24">
            {written.map((project) => (
              <ProjectFeature key={project.slug} project={project} wide />
            ))}
          </div>
        </section>
      </div>

      <Section aria-labelledby="more-title">
        <SectionTitle id="more-title">More code</SectionTitle>
        <ProjectRows projects={rest} />
      </Section>

      <Section tone="subtle" aria-labelledby="stack-title">
        <SectionTitle id="stack-title">What I work with</SectionTitle>
        <StackGrid />
      </Section>

      <ClosingBand title="Have a project in mind?" />
    </main>
  )
}
