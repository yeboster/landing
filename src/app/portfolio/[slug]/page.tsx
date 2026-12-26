import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

import { Reveal } from '@/components/motion/reveal'
import { CaseStudyMeta } from '@/components/portfolio/case-study-meta'
import { CaseStudyNav } from '@/components/portfolio/case-study-nav'
import { CaseStudySummary } from '@/components/portfolio/case-study-summary'
import { ContactCta } from '@/components/portfolio/contact-cta'
import { ProjectLogo } from '@/components/portfolio/project-logo'
import { Eyebrow } from '@/components/ui/eyebrow'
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
      <article className="container pt-12 md:pt-20">
        <header className="mx-auto max-w-5xl">
          <Reveal immediate>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden className="size-4" />
              All work
            </Link>
          </Reveal>

          <div className="mt-8 flex flex-col-reverse gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <Reveal immediate delay={0.05}>
                <Eyebrow>Case study</Eyebrow>
              </Reveal>
              <Reveal immediate delay={0.1}>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{study.title}</h1>
              </Reveal>
              {study.description && (
                <Reveal immediate delay={0.15}>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">{study.description}</p>
                </Reveal>
              )}
            </div>
            {project && (
              <Reveal immediate delay={0.2} className="shrink-0">
                <ProjectLogo project={project} size="md" className="max-md:size-16 max-md:rounded-xl max-md:p-2" />
              </Reveal>
            )}
          </div>

          {study.summary && (
            <Reveal immediate delay={0.2} className="mt-10 md:mt-12">
              <CaseStudySummary summary={study.summary} />
            </Reveal>
          )}
        </header>

        <div className="mx-auto mt-10 grid max-w-5xl gap-10 border-t border-border pt-10 md:mt-12 md:pt-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <aside className="lg:order-last">
            <Reveal immediate delay={0.18} className="lg:sticky lg:top-24">
              <CaseStudyMeta study={study} project={project} />
              {toc && <TableOfContents items={toc} className="mt-10 hidden lg:block" />}
            </Reveal>
          </aside>

          {/* ~65ch at the body size: the measure stays readable on any screen. */}
          <Reveal immediate delay={0.2} className="min-w-0 max-w-2xl">
            {toc && <TableOfContentsDisclosure items={toc} className="mb-10 lg:hidden" />}
            <Markdown source={study.content} />
          </Reveal>
        </div>
      </article>

      <CaseStudyNav slug={study.slug} />
      <ContactCta title="Want something built like this?" about={project?.slug} />
    </main>
  )
}
