import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ClosingBand } from '@/components/chrome/closing-band'
import { CaseStudyMeta } from '@/components/portfolio/case-study-meta'
import { CaseStudyNav } from '@/components/portfolio/case-study-nav'
import { CaseStudySummary } from '@/components/portfolio/case-study-summary'
import { ProjectDiagram } from '@/components/portfolio/project-diagram'
import { BackLink } from '@/components/writing/post-header'
import { TableOfContents, TableOfContentsDisclosure, TOC_MIN_HEADINGS } from '@/components/writing/table-of-contents'
import { headings, Markdown } from '@/lib/markdown'
import { articleJsonLd, articleMetadata, breadcrumbJsonLd } from '@/lib/metadata'
import { getCaseStudies, getCaseStudy } from '@/lib/projects'
import { getProject } from '@/lib/projects-data'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}

  // A project's name alone says little in a list of results.
  return articleMetadata({ ...study, title: `${study.title} case study`, path: `/portfolio/${slug}` })
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  // A case study usually has a matching card, but the page must not depend on it.
  const project = getProject(slug)
  const outline = headings(study.content)
  const path = `/portfolio/${slug}`
  const toc = outline.length >= TOC_MIN_HEADINGS ? outline : null

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd('Article', { ...study, path }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd([{ name: 'Work', path: '/portfolio' }, { name: study.title, path }]) }}
      />
      <article className="container pt-14 md:pt-20">
        <header className="enter-group">
          <BackLink href="/portfolio">All work</BackLink>
          <h1 className="mt-8 text-[clamp(2.75rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">{study.title}</h1>
          {study.description && (
            <p className="mt-7 max-w-3xl text-xl leading-relaxed text-muted-foreground md:text-2xl md:leading-snug">{study.description}</p>
          )}
        </header>

        <div className="draw-in-view mt-12 bg-subtle p-4 empty:hidden sm:p-10 md:mt-16">
          <ProjectDiagram slug={slug} className="mx-auto w-full max-w-3xl" />
        </div>

        {study.summary && (
          <div className="mt-12 md:mt-16">
            <CaseStudySummary summary={study.summary} />
          </div>
        )}

        <div className="mt-14 grid gap-x-14 gap-y-10 border-t border-border pt-10 md:mt-20 md:pt-16 lg:grid-cols-12">
          <aside className="lg:col-span-4 lg:col-start-9 lg:row-start-1">
            <div className="lg:sticky lg:top-24">
              <CaseStudyMeta study={study} project={project} />
              {toc && <TableOfContents items={toc} className="mt-10 hidden lg:block" />}
            </div>
          </aside>

          {/* ~65ch at the body size: the measure stays readable on any screen. */}
          <div className="min-w-0 max-w-2xl lg:col-span-8 lg:row-start-1">
            {toc && <TableOfContentsDisclosure items={toc} className="mb-10 lg:hidden" />}
            <Markdown source={study.content} />
          </div>
        </div>
      </article>

      <CaseStudyNav slug={study.slug} />
      <div className="h-20 md:h-28" />
      <ClosingBand title="Want something built like this?" about={project?.slug} />
    </main>
  )
}
