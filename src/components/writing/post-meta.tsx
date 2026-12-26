import { formatDate, type PostMeta } from '@/lib/post'
import { cn } from '@/lib/utils'

/** Drafts only ever render in `next dev`, so the badge is a reminder, not a feature. */
export function DraftBadge() {
  return (
    <span className="bg-amber-500/15 px-2 py-0.5 text-sm font-medium text-amber-700 dark:text-amber-300">
      Draft
    </span>
  )
}

/** "Sep 05, 2026 · 6 min read", with the tags after it. */
export function PostMetaLine({
  post,
  dateStyle = 'short',
  className,
}: {
  post: Pick<PostMeta, 'date' | 'readingTime' | 'draft' | 'tags'>
  dateStyle?: 'long' | 'short'
  className?: string
}) {
  return (
    <p className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground', className)}>
      <time dateTime={post.date}>{formatDate(post.date, dateStyle)}</time>
      <span aria-hidden>·</span>
      <span>{post.readingTime} min read</span>
      {post.tags.length > 0 && (
        <>
          <span aria-hidden>·</span>
          <span>{post.tags.join(', ')}</span>
        </>
      )}
      {post.draft ? <DraftBadge /> : null}
    </p>
  )
}
