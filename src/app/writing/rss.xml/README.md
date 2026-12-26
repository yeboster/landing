# writing/rss.xml

## Overview

A route handler at `GET /writing/rss.xml`. It returns an RSS 2.0 feed of the writing section, built from `getPosts()` in `src/lib/writing.ts`.

## Interface

- `[route.ts:GET]` - `GET()` returns a `Response` with an RSS 2.0 XML body and the header `Content-Type: application/rss+xml; charset=utf-8`. The body has one `<item>` per non-draft post, containing `title`, `link`, `guid isPermaLink="true"`, `pubDate`, `description` and one `<category>` per tag.
- `[route.ts:dynamic]` - `'force-static'`: the feed is rendered once per build, not per request.
- `[route.ts:escapeXml]` - module-private helper. Escapes `<`, `>`, `&`, `'` and `"`, and drops the control characters XML 1.0 forbids.

## Invariants

- `[route.ts:GET]` - posts with `draft` set are excluded (`getPosts().filter((post) => !post.draft)`).
- `[route.ts:GET]` - `escapeXml` is applied to post `title`, `description`, each tag and `site.person`. URLs built from `siteUrl` and `post.slug` are not escaped.
- `[route.ts:GET]` - `lastBuildDate` is the date of `posts[0]`, the newest post. With no posts the element is left out and the channel has no items, which is still valid RSS 2.0.
- `[route.ts:GET]` - the channel's `atom:link rel="self"` points to `${siteUrl}/writing/rss.xml`.

## Side Effects

- `[route.ts:GET]` - `getPosts` in `src/lib/writing.ts` reads Markdown files from `src/content/writing` with `readdirSync` and `readFileSync`.

## Verification

- Run: `pnpm exec vitest run src/app/writing`, then `pnpm verify`
