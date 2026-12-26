import { DayJob } from '@/components/portfolio/day-job'
import { ProjectFeature } from '@/components/portfolio/project-feature'
import { ArrowLink } from '@/components/ui/arrow-link'
import { Section, SectionTitle } from '@/components/ui/section'
import { highlightedProjects } from '@/lib/projects-data'

/** The current job at full width, then the projects with a case study. */
export function Work({ caseStudies }: { caseStudies: string[] }) {
  return (
    <Section aria-labelledby="work-title" className="pt-0 md:pt-0">
      <SectionTitle id="work-title" action={<ArrowLink href="/portfolio">All projects</ArrowLink>}>
        Selected work
      </SectionTitle>
      <DayJob />
      <div className="mt-14 grid gap-x-8 gap-y-16 md:mt-8 md:grid-cols-2">
        {highlightedProjects
          .filter((project) => caseStudies.includes(project.slug))
          .map((project) => (
            <ProjectFeature key={project.slug} project={project} />
          ))}
      </div>
    </Section>
  )
}
