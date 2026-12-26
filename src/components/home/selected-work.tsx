import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Building2 } from 'lucide-react'

import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { ProjectLogo } from '@/components/portfolio/project-logo'
import { TiltCard } from '@/components/tilt-card'
import { Card, CardIcon } from '@/components/ui/card'
import { Section, SectionHeader } from '@/components/ui/section'
import { highlightedProjects, projectLinks } from '@/lib/projects-data'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

import { currentWork } from './data'
import { TagList } from './tag-list'

const linkClass =
  'inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 [&_svg]:size-3.5'

// The title link covers the whole card, so its focus outline frames the card.
const stretched =
  "after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--accent)]"

/** One piece of work. The whole card opens `href`; `links` sit above that target. */
function WorkCard({
  icon,
  title,
  meta,
  description,
  highlights,
  tags,
  href,
  cue,
  links,
  className,
}: {
  icon: React.ReactNode
  title: string
  /** A short line under the title, e.g. role and dates. */
  meta?: string
  description: string
  highlights?: readonly string[]
  tags: readonly string[]
  href: string
  /** Says where the card leads. Visual only: the title link already carries it. */
  cue: string
  links?: React.ReactNode
  className?: string
}) {
  return (
    <RevealItem as="li" className={cn('h-full', className)}>
      <TiltCard maxTilt={3} className="h-full">
        {/* No hover lift: the tilt already responds to the cursor, and two motions fight. */}
        <Card className="group flex h-full flex-col transition-[border-color,box-shadow] duration-500 ease-out-expo hover:border-foreground/15 hover:shadow-lift">
          <div className="flex items-center gap-4">
            {icon}
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                <Link href={href} className={stretched}>
                  {title}
                  <span className="sr-only">: {cue.toLowerCase()}</span>
                </Link>
              </h3>
              {meta && <p className="mt-0.5 text-sm text-muted-foreground">{meta}</p>}
            </div>
          </div>
          {/* Side by side when there are highlights to fill a wide card. */}
          <div className={cn('mt-5 grow', highlights && 'grid gap-x-12 gap-y-4 md:grid-cols-2')}>
            <p className={cn('leading-relaxed text-muted-foreground', !highlights && 'text-sm')}>{description}</p>
            {highlights && (
              <ul className="flex flex-col gap-2">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 font-medium leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <TagList tags={tags} className="mt-5" />
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-4">
            <span aria-hidden="true" className={cn(linkClass, 'text-brand-ink')}>
              {cue}
              <ArrowRight className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
            </span>
            {links}
          </div>
        </Card>
      </TiltCard>
    </RevealItem>
  )
}

/** Current professional work leads at full width, then the highlighted side projects. */
export function SelectedWork({ caseStudies }: { caseStudies: string[] }) {
  const job = currentWork.entry

  return (
    <Section aria-labelledby="selected-work-title">
      <SectionHeader
        align="left"
        eyebrow="Selected work"
        titleId="selected-work-title"
        title={
          <>
            What I&apos;ve <em className="font-serif font-normal italic">shipped</em>
          </>
        }
        action={
          <Link href="/portfolio" className={cn(linkClass, 'text-muted-foreground hover:text-foreground')}>
            All projects
            <ArrowRight aria-hidden="true" />
          </Link>
        }
      />

      <RevealGroup as="ul" className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {job && (
          <WorkCard
            className="md:col-span-2"
            icon={
              <CardIcon className="size-12">
                <Building2 aria-hidden="true" />
              </CardIcon>
            }
            title={job.org}
            meta={`${job.role}, ${job.period}`}
            description={job.description}
            highlights={job.highlights}
            tags={currentWork.tags}
            href="/about"
            cue="Career details"
          />
        )}

        {highlightedProjects.map((project) => (
          <WorkCard
            key={project.slug}
            icon={<ProjectLogo project={project} size="sm" alt="" />}
            title={project.title}
            description={project.description}
            tags={project.tags}
            {...(caseStudies.includes(project.slug)
              ? { href: `/portfolio/${project.slug}`, cue: 'Read the case study' }
              : { href: '/portfolio', cue: 'See all projects' })}
            links={
              <>
                {projectLinks(project).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(linkClass, 'relative z-10 text-muted-foreground hover:text-foreground')}
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                  </a>
                ))}
              </>
            }
          />
        ))}
      </RevealGroup>
    </Section>
  )
}
