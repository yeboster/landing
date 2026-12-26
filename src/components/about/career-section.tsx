import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { Section, SectionHeader } from '@/components/ui/section'
import { education, experience, sideWork } from '@/content/about'
import { highlightedProjects } from '@/lib/projects-data'
import { cn } from '@/lib/utils'

import { TimelineRail } from './timeline-rail'

const label = 'font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground'

/** Jobs on a timeline; projects and education beside them, so the whole career fits one desktop screen. */
export function CareerSection({ caseStudies }: { caseStudies: string[] }) {
  return (
    <Section aria-labelledby="career-title">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <SectionHeader align="left" eyebrow="Career" titleId="career-title" title="Where I've worked" className="mb-8 md:mb-10" />
          <TimelineRail>
            <RevealGroup as="ol" interval={0.06} className="flex flex-col gap-10">
              {experience.map((job) => (
                <RevealItem as="li" key={`${job.org}-${job.period}`} className="relative pl-10">
                  <span
                    aria-hidden
                    className={cn(
                      'absolute left-0 top-1 size-[15px] rounded-full border-2 bg-background',
                      job.current ? 'border-brand shadow-glow' : 'border-border'
                    )}
                  >
                    {job.current && <span className="absolute inset-[3px] animate-pulse-dot rounded-full bg-brand" />}
                  </span>

                  <p className={label}>{job.period}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {job.role}, {job.org}
                    {job.place && <span className="font-normal text-muted-foreground"> · {job.place}</span>}
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{job.description}</p>
                  {job.highlights && (
                    <ul className="mt-3 flex max-w-xl flex-col gap-1.5">
                      {job.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 font-medium leading-relaxed">
                          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </RevealItem>
              ))}
            </RevealGroup>
          </TimelineRail>
        </div>

        <div className="flex flex-col gap-12">
          <Aside title="Side projects">
            {highlightedProjects.map((project) => (
              <RevealItem as="li" key={project.slug} className="py-4">
                <h3 className="font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                {caseStudies.includes(project.slug) && (
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium text-brand-ink hover:underline hover:underline-offset-4"
                  >
                    Case study<span className="sr-only">: {project.title}</span>
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                )}
              </RevealItem>
            ))}
            {sideWork.map((entry) => (
              <RevealItem as="li" key={entry.org} className="py-4 text-sm leading-relaxed text-muted-foreground">
                Also: {entry.description}
              </RevealItem>
            ))}
          </Aside>

          <Aside title="Education">
            {education.map((entry) => (
              <RevealItem as="li" key={entry.org} className="py-4">
                <h3 className="flex flex-wrap items-baseline justify-between gap-x-4 font-semibold tracking-tight">
                  {entry.org}
                  <span className="font-mono text-xs font-normal tracking-normal text-muted-foreground">{entry.period}</span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>
              </RevealItem>
            ))}
          </Aside>
        </div>
      </div>
    </Section>
  )
}

function Aside({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className={cn(label, 'border-b border-border pb-3')}>{title}</h2>
      <RevealGroup as="ul" interval={0.05} className="divide-y divide-border">
        {children}
      </RevealGroup>
    </div>
  )
}
