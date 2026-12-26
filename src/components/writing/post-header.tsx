import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import type { PostMeta } from '@/lib/post'

import { PostMetaLine } from './post-meta'

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-sm py-1 font-medium underline decoration-tint-strong underline-offset-[6px] transition-colors hover:decoration-current"
    >
      <ArrowLeft aria-hidden className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5" />
      {children}
    </Link>
  )
}

export function PostHeader({ post }: { post: PostMeta }) {
  return (
    <header className="enter-group">
      <BackLink href="/writing">All writing</BackLink>
      <h1 className="mt-10 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em]">{post.title}</h1>
      {post.description ? <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{post.description}</p> : null}
      <PostMetaLine post={post} dateStyle="long" className="mt-6" />
    </header>
  )
}
