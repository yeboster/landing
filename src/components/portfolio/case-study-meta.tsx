import Link from 'next/link'
import { ArrowRight, Code2, Globe } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatDate, readingTime } from '@/lib/post'
import { projectLinks, type Project } from '@/lib/projects-data'
import type { CaseStudy } from '@/lib/projects'
import { cn } from '@/lib/utils'

import { TagList } from './tag-list'

const linkIcons = { website: Globe, source: Code2 }

function Row({ term, className, children }: { term: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{term}</dt>
      <dd className="text-sm text-foreground">{children}</dd>
    </div>
  )
}

/** Project facts beside the article: sticky on wide screens, a panel above the text on small ones. */
export function CaseStudyMeta({ study, project }: { study: CaseStudy; project?: Project }) {
  const links = project ? projectLinks(project) : []
  return (
    <Card className="p-6 md:p-6">
      <h2 className="sr-only">Project details</h2>
      <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
        {project?.role && (
          <Row term="Role" className="col-span-2 lg:col-span-1">
            {project.role}
          </Row>
        )}
        {study.tags.length > 0 && (
          <Row term="Stack" className="col-span-2 lg:col-span-1">
            <TagList tags={study.tags} label="Stack" />
          </Row>
        )}
        <Row term={study.updated ? 'Updated' : 'Published'}>
          <time dateTime={study.updated ?? study.date}>{formatDate(study.updated ?? study.date)}</time>
        </Row>
        <Row term="Reading time">{readingTime(study.content)} min</Row>
      </dl>
      {links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-6">
          {links.map((link) => {
            const Icon = linkIcons[link.kind]
            return (
              <ButtonLink key={link.href} href={link.href} variant="secondary" size="sm" external>
                <Icon aria-hidden />
                {link.label}
              </ButtonLink>
            )
          })}
        </div>
      )}
      {project && (
        <Link
          href={`/contact?about=${project.slug}`}
          className="group mt-5 inline-flex items-center gap-1.5 rounded py-1 text-sm font-medium text-brand-ink"
        >
          Ask me about this project
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
        </Link>
      )}
    </Card>
  )
}
