import type { Metadata } from 'next'

import { ClosingBand } from '@/components/chrome/closing-band'
import { PageHeader } from '@/components/ui/section'
import { WritingEmptyState } from '@/components/writing/empty-state'
import { PostList } from '@/components/writing/post-list'
import { pageMetadata } from '@/lib/metadata'
import { getPosts } from '@/lib/writing'

export const metadata: Metadata = {
  ...pageMetadata({
    path: '/writing',
    title: 'Writing',
    description: 'Long-form notes on Rails, Rust, Kubernetes, and the AI plumbing in between.',
  }),
  // An index with nothing in it is a poor search result. The first post lifts this by itself.
  ...(getPosts().length === 0 && { robots: { index: false, follow: true } }),
}

export default function WritingPage() {
  const posts = getPosts()

  return (
    <main className="flex-1">
      <div className="container pb-20 md:pb-28">
        <PageHeader
          title="Notes from the build"
          lead="Long-form notes on what I actually ship: Rails at scale, Rust on chain, Kubernetes at home, and the AI plumbing in between."
        >
          {/* A route handler, not a page, so a plain <a>: next/link would try to prefetch it. */}
          <a href="/writing/rss.xml" className="mt-7 inline-block rounded-sm font-medium underline decoration-tint-strong underline-offset-[6px] hover:decoration-current">
            RSS feed
          </a>
        </PageHeader>
        <section aria-label="Posts">{posts.length ? <PostList posts={posts} /> : <WritingEmptyState />}</section>
      </div>
      <ClosingBand />
    </main>
  )
}
