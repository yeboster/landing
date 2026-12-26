import { ArrowLink } from '@/components/ui/arrow-link'
import { Section, SectionTitle } from '@/components/ui/section'
import { education, experience, sideWork } from '@/content/about'
import { highlightedProjects } from '@/lib/projects-data'

/** Jobs as a table read down the dates; projects and education under them. */
export function CareerSection({ caseStudies }: { caseStudies: string[] }) {
  return (
    <Section aria-labelledby="career-title" className="pt-0 md:pt-0">
      <SectionTitle id="career-title">Where I&apos;ve worked</SectionTitle>
      <ol className="divide-y divide-border border-y border-border">
        {experience.map((job) => (
          <li key={`${job.org}-${job.period}`} className="grid gap-x-14 gap-y-2 py-8 md:grid-cols-12 md:py-10">
            <p className="text-lg tabular-nums md:col-span-3 md:pt-1">{job.period}</p>
            <div className="md:col-span-9">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{job.org}</h3>
              <p className="mt-1 text-lg">
                {job.role}
                {job.place && `, ${job.place}`}
              </p>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{job.description}</p>
              {job.highlights && (
                <ul className="mt-4 max-w-2xl space-y-1.5 text-lg font-semibold leading-snug">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3.5">
                      <span aria-hidden className="mt-[0.5em] size-2 shrink-0 rounded-full bg-brand" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-x-14 gap-y-16 lg:grid-cols-2">
        <Column title="Side projects">
          {highlightedProjects.map((project) => (
            <li key={project.slug} className="py-6">
              <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mt-1.5 text-lg leading-relaxed text-muted-foreground">{project.description}</p>
              {caseStudies.includes(project.slug) && (
                <ArrowLink href={`/portfolio/${project.slug}`} about={`about ${project.title}`} className="mt-2 text-brand-ink">
                  Read the case study
                </ArrowLink>
              )}
            </li>
          ))}
          {sideWork.map((entry) => (
            <li key={entry.org} className="py-6 text-lg leading-relaxed text-muted-foreground">
              Also: {entry.description}
            </li>
          ))}
        </Column>

        <Column title="Education">
          {education.map((entry) => (
            <li key={entry.org} className="py-6">
              <h3 className="flex flex-wrap items-baseline justify-between gap-x-6 text-xl font-semibold tracking-tight">
                {entry.org}
                <span className="text-lg font-normal tabular-nums tracking-normal">{entry.period}</span>
              </h3>
              <p className="mt-1.5 text-lg leading-relaxed text-muted-foreground">{entry.description}</p>
            </li>
          ))}
        </Column>
      </div>
    </Section>
  )
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-3xl font-semibold tracking-[-0.03em]">{title}</h2>
      <ul className="mt-5 divide-y divide-border border-y border-border">{children}</ul>
    </div>
  )
}
