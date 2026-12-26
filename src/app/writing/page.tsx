import type { Metadata } from 'next'

import { WritingEmptyState } from '@/components/writing/empty-state'
import { PostList } from '@/components/writing/post-list'
import { WritingHero } from '@/components/writing/writing-hero'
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
    <main className="-mt-16 flex-1 overflow-hidden">
      <WritingHero />
      <section aria-label="Posts" className="w-full pb-24 md:pb-32">
        <div className="container max-w-3xl">
          {posts.length ? <PostList posts={posts} /> : <WritingEmptyState />}
        </div>
      </section>
    </main>
  )
}
