import { ArrowLink } from '@/components/ui/arrow-link'
import { projectLinks, type Project } from '@/lib/projects-data'

import { profiles } from './data'

type Row = { title: string; description: string; links: { label: string; href: string }[] }

/** Smaller projects, then where the rest of the code lives: one line each. */
export function ProjectRows({ projects }: { projects: Project[] }) {
  const rows: Row[] = [
    ...projects.map((project) => ({ title: project.title, description: project.description, links: projectLinks(project) })),
    ...profiles.map(({ title, description, href }) => ({ title, description, links: [{ label: 'Profile', href }] })),
  ]
  return (
    <ul className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <li key={row.title} className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-12 md:items-baseline">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] md:col-span-4">{row.title}</h3>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:col-span-5">{row.description}</p>
          <div className="flex flex-wrap gap-x-6 md:col-span-3 md:justify-end">
            {row.links.map((link) => (
              <ArrowLink key={link.href} href={link.href} about={`for ${row.title}`}>
                {link.label}
              </ArrowLink>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}
