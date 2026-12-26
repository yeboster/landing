import Link from 'next/link'
import { clsx } from 'clsx'

import { ArrowLink } from '@/components/ui/arrow-link'
import { projectLinks, type Project } from '@/lib/projects-data'

import { ProjectDiagram } from './project-diagram'

/**
 * A project with a case study: how it works, drawn, then what it is. The
 * drawing repeats the title's link for the pointer only, so the keyboard and
 * screen readers meet it once. `wide` puts the two side by side.
 */
export function ProjectFeature({ project, wide = false }: { project: Project; wide?: boolean }) {
  const href = `/portfolio/${project.slug}`
  return (
    <article className={clsx('group', wide && 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-14')}>
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={clsx('draw-in-view block bg-subtle p-4 empty:hidden transition-colors duration-300 group-hover:bg-muted sm:p-8', wide && 'lg:col-span-7')}
      >
        <ProjectDiagram slug={project.slug} className="mx-auto w-full max-w-[34rem]" />
      </Link>
      <div className={clsx('pt-6', wide && 'lg:col-span-5 lg:pt-0')}>
        <h3 className={clsx('font-semibold tracking-[-0.03em]', wide ? 'text-3xl md:text-5xl' : 'text-3xl')}>
          <Link href={href} className="rounded-sm">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
          <ArrowLink href={href} about={`about ${project.title}`} className="text-brand-ink">
            Read the case study
          </ArrowLink>
          {projectLinks(project).map((link) => (
            <ArrowLink key={link.href} href={link.href} about={`for ${project.title}`}>
              {link.label}
            </ArrowLink>
          ))}
        </div>
      </div>
    </article>
  )
}
