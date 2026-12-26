import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ClosingBand } from '@/components/chrome/closing-band'
import { PostFooter } from '@/components/writing/post-footer'
import { PostHeader } from '@/components/writing/post-header'
import { TableOfContents, TableOfContentsDisclosure, TOC_MIN_HEADINGS } from '@/components/writing/table-of-contents'
import { headings, Markdown } from '@/lib/markdown'
import { articleJsonLd, articleMetadata, breadcrumbJsonLd } from '@/lib/metadata'
import { getPost, getPosts } from '@/lib/writing'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  return articleMetadata({ ...post, path: `/writing/${slug}` })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const outline = headings(post.content)
  const path = `/writing/${slug}`
  const toc = outline.length >= TOC_MIN_HEADINGS ? outline : null

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd('BlogPosting', { ...post, path }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd([{ name: 'Writing', path: '/writing' }, { name: post.title, path }]) }}
      />
      <div className="container pb-24 pt-12 md:pb-32 md:pt-20">
        {/* Three columns on wide screens keep the article centred with the outline beside it. */}
        <div className="mx-auto max-w-2xl xl:grid xl:max-w-none xl:grid-cols-[minmax(0,1fr)_minmax(0,42rem)_minmax(0,1fr)] xl:gap-12">
          <div className="xl:col-start-2 xl:row-start-1">
            <article>
              <PostHeader post={post} />
              {toc ? <TableOfContentsDisclosure items={toc} className="mt-10 xl:hidden" /> : null}
              <hr className="my-10 border-border md:my-12" />
              <Markdown source={post.content} />
            </article>
            <PostFooter />
          </div>
          {toc ? (
            <aside className="hidden xl:col-start-3 xl:row-start-1 xl:block">
              <TableOfContents items={toc} className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pt-2" />
            </aside>
          ) : null}
        </div>
      </div>
      <ClosingBand title="Working on something like this?" />
    </main>
  )
}
