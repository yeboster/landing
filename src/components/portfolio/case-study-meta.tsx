import { ArrowLink } from '@/components/ui/arrow-link'
import { formatDate, readingTime } from '@/lib/post'
import { projectLinks, type Project } from '@/lib/projects-data'
import type { CaseStudy } from '@/lib/projects'

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-muted-foreground">{term}</dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  )
}

/** Project facts beside the article on wide screens, above it on small ones. */
export function CaseStudyMeta({ study, project }: { study: CaseStudy; project?: Project }) {
  const links = project ? projectLinks(project) : []
  return (
    <section aria-label="Project details">
      <dl className="grid grid-cols-2 gap-5 lg:grid-cols-1">
        {project?.role && <Row term="Role">{project.role}</Row>}
        {study.tags.length > 0 && <Row term="Stack">{study.tags.join(', ')}</Row>}
        <Row term={study.updated ? 'Updated' : 'Published'}>
          <time dateTime={study.updated ?? study.date}>{formatDate(study.updated ?? study.date)}</time>
        </Row>
        <Row term="Reading time">{readingTime(study.content)} min</Row>
      </dl>
      <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1 lg:flex-col lg:items-start">
        {links.map((link) => (
          <ArrowLink key={link.href} href={link.href}>
            {link.label}
          </ArrowLink>
        ))}
        {project && (
          <ArrowLink href={`/contact?about=${project.slug}`} className="text-brand-ink">
            Ask me about this project
          </ArrowLink>
        )}
      </div>
    </section>
  )
}
