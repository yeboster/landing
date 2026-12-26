import type { PostMeta } from '@/lib/post'

import { EntryRow } from './entry-row'
import { PostMetaLine } from './post-meta'

/** One row per post, newest first. */
export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <EntryRow href={`/writing/${post.slug}`} title={post.title} description={post.description} meta={<PostMetaLine post={post} />} />
        </li>
      ))}
    </ol>
  )
}
