# writing

## Overview

Components for the writing index and post pages: post list, post header and footer, metadata line and tags, table of contents, and an empty state. Post types and helpers come from `@/lib/post` (`PostMeta`, `formatDate`) and `@/lib/markdown` (`Heading`).

## Interface

- `EntryRow({ href, title, description?, meta })`: one row of the index, for a post or a case study. `[entry-row.tsx:EntryRow]`
- `PostList({ posts: PostMeta[] })`. `[post-list.tsx:PostList]`
- `PostHeader({ post: PostMeta })` and `BackLink({ href, children })`. `[post-header.tsx:PostHeader]` `[post-header.tsx:BackLink]`
- `PostFooter()`. `[post-footer.tsx:PostFooter]`
- `PostMetaLine({ post: Pick<PostMeta, 'date' | 'readingTime' | 'draft'>, dateStyle? = 'short', className? })` and `DraftBadge()`. `[post-meta.tsx:PostMetaLine]` `[post-meta.tsx:DraftBadge]`
- `TableOfContents({ items: Heading[], className? })`, `TableOfContentsDisclosure({ items, className? })` and `TOC_MIN_HEADINGS = 3`. `[table-of-contents.tsx:TableOfContents]` `[table-of-contents.tsx:TableOfContentsDisclosure]` `[table-of-contents.tsx:TOC_MIN_HEADINGS]`
- `TocLinks({ items: Heading[], spy? = false })`: the outline's links; `spy` marks the section being read with `aria-current="location"`. `[toc-links.tsx:TocLinks]`
- `WritingEmptyState()`: lists the case studies (newest first) to read meanwhile, then the queued topics. `[empty-state.tsx:WritingEmptyState]`
- Only `toc-links.tsx` has `'use client'`; all exports are named.

## Invariants

- `PostList` renders posts in the order it receives them, linking to `/writing/${post.slug}`. `[post-list.tsx:PostList]`
- `PostMetaLine` renders `<time dateTime={post.date}>` with `formatDate(post.date, dateStyle)`, the text "{readingTime} min read", and `DraftBadge` only when `post.draft` is set. `[post-meta.tsx:PostMetaLine]`
- `TOC_MIN_HEADINGS` is exported but not enforced in this directory. `[table-of-contents.tsx:TOC_MIN_HEADINGS]`
- In the table of contents, headings with `level === 3` get `pl-3`, and links point to `#${item.id}`. `[toc-links.tsx:TocLinks]`

## Side Effects

- `TocLinks` with `spy` adds a passive window `scroll` listener and calls `requestAnimationFrame`. `WritingEmptyState` reads the case studies from disk through `@/lib/projects`. Nothing else here adds side effects itself. `[toc-links.tsx:TocLinks]`

## Verification

- Run: `pnpm verify` (runs `pnpm lint && pnpm build`)
