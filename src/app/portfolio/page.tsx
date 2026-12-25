import type { Metadata } from 'next'

import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { ContactCta } from '@/components/portfolio/contact-cta'
import { PortfolioHero } from '@/components/portfolio/portfolio-hero'
import { ProjectCard } from '@/components/portfolio/project-card'
import { ProfileLinks } from '@/components/portfolio/profile-links'
import { StackGrid } from '@/components/portfolio/stack-grid'
import { Section, SectionHeader } from '@/components/ui/section'
import { pageMetadata } from '@/lib/metadata'
import { caseStudySlugs } from '@/lib/projects'
import { projects } from '@/lib/projects-data'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  path: '/portfolio',
  title: 'Work',
  description: `${site.person}'s projects and case studies: Rust smart contracts, TypeScript, and a GitOps Kubernetes cluster.`,
})

export default function PortfolioPage() {
  const caseStudies = new Set(caseStudySlugs())
  const featured = projects.find((project) => project.featured)
  // Projects with a write-up lead: there is more to read behind them.
  const rest = projects
    .filter((project) => project !== featured)
    .sort((a, b) => Number(caseStudies.has(b.slug)) - Number(caseStudies.has(a.slug)))
  const caseStudyCount = projects.filter((project) => caseStudies.has(project.slug)).length

  return (
    <main className="-mt-16 flex-1 overflow-hidden">
      <PortfolioHero projectCount={projects.length} caseStudyCount={caseStudyCount} />

      <section aria-labelledby="projects-title" className="pb-16 md:pb-24">
        <div className="container">
          <Reveal className="mb-4 lg:mb-6">
            <h2 id="projects-title" className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Projects
            </h2>
          </Reveal>

          {featured && (
            <Reveal className="mb-4 lg:mb-6">
              <ProjectCard project={featured} hasCaseStudy={caseStudies.has(featured.slug)} featured />
            </Reveal>
          )}

          <RevealGroup as="ul" className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {rest.map((project) => (
              <RevealItem as="li" key={project.slug}>
                <ProjectCard project={project} hasCaseStudy={caseStudies.has(project.slug)} />
              </RevealItem>
            ))}
          </RevealGroup>

          <ProfileLinks />
        </div>
      </section>

      <Section tone="subtle" aria-labelledby="stack-title">
        <SectionHeader eyebrow="Stack" title="What I work with" titleId="stack-title" />
        <StackGrid />
      </Section>

      <ContactCta />
    </main>
  )
}
