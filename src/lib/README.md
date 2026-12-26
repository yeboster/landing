# src/lib

## Overview

Shared, framework-level helpers for the Next.js site: the canonical site identity
(`site.ts`), shared motion variants (`motion.ts`), the Tailwind class merger
(`utils.ts`), a small React-element Markdown renderer (`markdown.tsx`), a
frontmatter parser (`frontmatter.ts`), the Markdown collection loader
(`content.ts`) behind the indexes for writing posts (`writing.ts`, `post.ts`) and
case studies (`projects.ts`), the static portfolio project list
(`projects-data.ts`), page metadata and JSON-LD builders (`metadata.ts`), and the
shared Open Graph card renderer (`og.tsx`).

Content files read through `content.ts` live outside this package in
`src/content/writing` and `src/content/projects` (see `src/content/README.md`).

## Interface

### Site identity — `site.ts`

- `siteUrl` — `'https://bon.so'` [site.ts:siteUrl]
- `site` — `as const` identity object: `siteUrl`, `name`, `person`, `role`, `pitch`,
  `company`, `location`, `timezone`, `email`, `booking`, `tagline`, `responseTime`,
  `availability { label, detail }`, `engagements` (string list), `resumePath`,
  `socials { github, gitlab, twitter, linkedin }` [site.ts:site]
- `defaultTitle` — `` `${site.person} — ${site.role}` `` [site.ts:defaultTitle]
- `personId` — `` `${siteUrl}/#person` ``, the `@id` shared by the Person and author JSON-LD [site.ts:personId]
- `feedAlternates` — `{ 'application/rss+xml': [{ url: '/writing/rss.xml', title }] }` for `metadata.alternates.types`; every route that sets `alternates` passes it again [site.ts:feedAlternates]

### Styling and motion — `utils.ts`, `motion.ts`

- `cn(...inputs: ClassValue[]): string` — `twMerge(clsx(inputs))` (packages `clsx`, `tailwind-merge`) [utils.ts:cn]
- `ease` — `[0.16, 1, 0.3, 1] as const` [motion.ts:ease]
- `duration` — `{ fast: 0.3, base: 0.6, slow: 0.9 } as const` [motion.ts:duration]
- `easing` — the same curve as a CSS `cubic-bezier()` string [motion.ts:easing]
- `Entrance` — type, a CSS transform a scroll-in entrance starts from [motion.ts:Entrance]
- `fadeUp`, `fadeIn`, `scaleIn` — `Entrance` values [motion.ts:fadeUp] [motion.ts:fadeIn] [motion.ts:scaleIn]

### Markdown — `frontmatter.ts`, `markdown.tsx`

- `parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string }` [frontmatter.ts:parseFrontmatter]
- `Heading` — type `{ id: string; text: string; level: 2 | 3 }` [markdown.tsx:Heading]
- `headings(source: string): Heading[]` — h2/h3 outline with the ids `Markdown` renders [markdown.tsx:headings]
- `Markdown({ source: string; className?: string })` — React component rendering headings, paragraphs, fenced code, blockquotes, nested bullet/numbered lists, tables, block/inline images, rules, and inline code/bold/italic/links [markdown.tsx:Markdown]

### Page metadata — `metadata.ts`

- `pageMetadata({ path, title, description }): Metadata` — own canonical, feed link, `openGraph` and `twitter` for any page but the homepage; the shared title is `` `${title} | ${site.person}` `` [metadata.ts:pageMetadata]
- `articleMetadata({ path, title, description, date, updated?, tags }): Metadata` — the same with `openGraph.type: 'article'`, `publishedTime`, `modifiedTime` when `updated` is set, `tags`, and the bare title when shared [metadata.ts:articleMetadata]
- `articleJsonLd(type: 'BlogPosting' | 'Article', { path, title, description, date, updated? }): string` — serialized JSON-LD with `<` escaped; `image` is the route's `opengraph-image` [metadata.ts:articleJsonLd]
- `breadcrumbJsonLd(trail: { name, path }[]): string` — serialized `BreadcrumbList`; the homepage is added in front [metadata.ts:breadcrumbJsonLd]

### Content loader — `content.ts`

- `EntryMeta` — type `{ slug, title, description, date: string; updated?: string; tags: string[]; draft: boolean }` [content.ts:EntryMeta]
- `Entry` — type `EntryMeta & { content: string }` [content.ts:Entry]
- `loadEntries(dir: string, extra?: (data, file) => T): (Entry & T)[]` — included entries of a content directory, in directory order; `extra` reads frontmatter only that collection has [content.ts:loadEntries]

### Writing posts — `post.ts`, `writing.ts`

- `PostMeta` — type `{ slug, title, description, date: string; updated?: string; tags: string[]; draft: boolean; readingTime: number }` [post.ts:PostMeta]
- `Post` — type `PostMeta & { content: string }` [post.ts:Post]
- `formatDate(date: string, style: 'long' | 'short' = 'long'): string` [post.ts:formatDate]
- `readingTime(markdown: string): number` [post.ts:readingTime]
- `Post`, `PostMeta` — type re-exports from `./post` [writing.ts:Post] [writing.ts:PostMeta]
- `getPosts(): PostMeta[]` — included posts, newest first, without `content` [writing.ts:getPosts]
- `getPost(slug: string): Post | undefined` [writing.ts:getPost]

### Case studies — `projects.ts`

- `Summary` — type `{ problem, approach, result: string }`, from the frontmatter keys of the same names [projects.ts:Summary]
- `CaseStudyMeta` — `EntryMeta & { summary?: Summary }` [projects.ts:CaseStudyMeta]
- `CaseStudy` — `Entry & { summary?: Summary }` [projects.ts:CaseStudy]
- `getCaseStudies(): CaseStudyMeta[]` — included case studies without `content` [projects.ts:getCaseStudies]
- `getCaseStudy(slug: string): CaseStudy | undefined` [projects.ts:getCaseStudy]
- `caseStudySlugs(): string[]` [projects.ts:caseStudySlugs]

### Portfolio project list — `projects-data.ts`

- `ProjectLinkKind` — type `'website' | 'source'` [projects-data.ts:ProjectLinkKind]
- `ProjectLink` — interface `{ kind: ProjectLinkKind; label: string; href: string }` [projects-data.ts:ProjectLink]
- `Project` — interface with `slug`, `title`, `description`, `alt`, `tags`, and optional `href` with `hrefKind`, `image` (`StaticImageData`), `icon` (`LucideIcon`), `liveUrl`, `role`, `featured`, `highlight` [projects-data.ts:Project]
- `projects: Project[]` — static list (slugs `meta-names`, `jokehub`, `todoist-actions`, `gitops-k8s-cluster`) [projects-data.ts:projects]
- `highlightedProjects` — `projects.filter((project) => project.highlight)` [projects-data.ts:highlightedProjects]
- `projectLinks(project: Project): ProjectLink[]` [projects-data.ts:projectLinks]
- `getProject(slug: string): Project | undefined` [projects-data.ts:getProject]

### Open Graph images — `og.tsx`

- `size` — `{ width: 1200, height: 630 }` [og.tsx:size]
- `contentType` — `'image/png'` [og.tsx:contentType]
- `ogImage({ title: string; subtitle?: string; eyebrow?: string; picture?: { file, type } })` — async; `picture` is a file in `public/images`, shown on a white tile; returns a `next/og` `ImageResponse` card using `site.person`, the `siteUrl` host, `title`, optional `subtitle`, and `` `${site.role} at ${site.company}` `` / `site.name` [og.tsx:ogImage]

No subdirectories.

## Invariants

- Frontmatter: line endings are normalised (`\r\n?` to `\n`); the source must match `/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/` or the whole source is returned as `content` with empty `data`; keys must match `/^([A-Za-z_][\w-]*):\s*(.*)$/` (other lines are skipped); quotes are stripped only when one pair wraps the whole value, and a quoted value always stays a string; unquoted `true`/`false` become booleans; unquoted `[a, b]` values become trimmed string lists with empty items dropped. No nested YAML [frontmatter.ts:parseFrontmatter]
- Post and case-study files: only `*.md` not starting with `_` are read; `slug` is the filename without `.md` [content.ts:loadEntries]
- `title` and `date` must be strings, `date` must pass `Date.parse`, and `draft`, when present, must be a boolean (`yes`, `True` or `"true"` would otherwise publish the draft). Anything else throws an error naming the file [content.ts:parse]
- `updated`, when present, must be a date on or after `date`; it feeds the sitemap's `lastmod`, `dateModified` and `article:modified_time` [content.ts:parse]
- `problem`, `approach` and `result` in a case study come all three or not at all; otherwise the loader throws [projects.ts:readSummary]
- `description` defaults to `''`, `tags` to `[]` (items mapped through `String`), and `draft` to `false` [content.ts:parse]
- A content directory that `readdirSync` cannot read yields `[]` instead of an error [content.ts:loadEntries]
- Drafts are included only when `process.env.NODE_ENV === 'development'` [content.ts:includeDrafts]
- Posts are sorted by `Date.parse(date)` descending; case studies are not sorted (directory listing order) [writing.ts:allPosts] [content.ts:loadEntries]
- `getPosts` and `getCaseStudies` strip `content` from every entry [writing.ts:getPosts] [projects.ts:getCaseStudies]
- `post.ts` imports nothing from `node:fs`; its header comment states it is kept apart from `writing.ts` so components can import it without `node:fs` in the browser bundle [post.ts:PostMeta]
- `readingTime` removes fenced code (indented, longer than three backticks and unclosed fences included), counts words matching `/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu`, divides by 230, rounds, and returns at least 1 [post.ts:readingTime]
- `formatDate` always uses locale `'en-US'` and `timeZone: 'UTC'` [post.ts:formatDate]
- Markdown link hrefs must be `http(s)://`, `mailto:`, `#…` or site-relative, or become `'#'`; image srcs must be `http(s)://` or site-relative or are not rendered as images (the alt text is). `//host` and `/\host` are not site-relative: browsers resolve both to another site [markdown.tsx:safeHref] [markdown.tsx:safeSrc]
- The renderer emits React elements; the file contains no `dangerouslySetInnerHTML` [markdown.tsx:Markdown]
- Links whose sanitised href starts with `http` get `target="_blank"`, `rel="noopener noreferrer"`, and an sr-only "(opens in a new tab)" span [markdown.tsx:inline]
- `INLINE` matches image, code, bold, italic and link; URLs allow one level of nested parentheses. Bold and italic nest in each other, can hold code containing `*`, and cannot start or end on a space (`2 * 3 * 4` is prose) [markdown.tsx:INLINE] [markdown.tsx:inline]
- `Markdown` and `headings()` both read the blocks from `parse`, so outline ids always match the rendered ones. `headings()` returns only levels 2 and 3 [markdown.tsx:parse] [markdown.tsx:headings]
- Headings have 1 to 4 hashes and render at level `max(2, hashes)`; a closing `##` is dropped only after a space (`## Why C#` keeps its `#`). Ids come from `slugify` applied to the visible text (fallback `'section'`), and an id already taken gets the first free `-N` suffix [markdown.tsx:HEADING] [markdown.tsx:slugify] [markdown.tsx:idFactory]
- A code fence opens on three or more backticks, indented at most three spaces, with no backtick later on the line. It closes on a bare run at least as long, or at the end of the document [markdown.tsx:FENCE] [markdown.tsx:parse]
- A table starts when a line contains `|` and the next line contains `|` and matches `TABLE_SEPARATOR`, and ends at a line without `|` or one that starts another block; `\|` is a literal pipe; column alignment comes from `:` placement [markdown.tsx:isTableStart] [markdown.tsx:cells] [markdown.tsx:alignment]
- Lists: lines indented by two spaces or a tab below a marker belong to that item (wrapped text, nested lists, paragraphs, code). Blank lines between items keep one list, and a numbered list keeps its first number through `start`. A numbered line interrupts a paragraph only when it is `1.` [markdown.tsx:parse] [markdown.tsx:interrupts]
- `openGraph` and `twitter` from `metadata.ts` carry no `images` key, which would switch off the route's `opengraph-image.tsx`. `siteName`, `locale` and the Twitter handle repeat the values in `src/app/layout.tsx`, because Next replaces these objects instead of merging them [metadata.ts:pageMetadata]
- `projectLinks` puts `website` links before `source` links. The primary link (`href`) is labelled from `linkLabels[project.hrefKind]`; when `liveUrl` is set, a second link is added with kind and label always `'website'`. With neither, as for a private repository, the list is empty [projects-data.ts:projectLinks]
- OG title `fontSize` is 68 when `title.length > 20`, otherwise 92 [og.tsx:titleSize]
- If either font fetch fails, `loadFonts` returns `undefined` and `ImageResponse` is created without `fonts` [og.tsx:loadFonts] [og.tsx:ogImage]

## Side Effects

- Filesystem (sync): `readdirSync` / `readFileSync(..., 'utf8')` of `join(process.cwd(), 'src/content/writing')`, on every `getPosts` / `getPost` call [writing.ts:POSTS_DIR] [content.ts:loadEntries]
- Filesystem (sync): `readdirSync` / `readFileSync(..., 'utf8')` of `join(process.cwd(), 'src/content/projects')`, on every `getCaseStudies` / `getCaseStudy` / `caseStudySlugs` call [projects.ts:PROJECTS_DIR] [content.ts:loadEntries]
- Filesystem (module load): `readFileSync(join(process.cwd(), 'public/images/logo-light.svg'))`, base64-inlined as a data URI [og.tsx:logo]; a card's `picture` is read the same way when it renders [og.tsx:inline]
- Network: `fetch` of `https://github.com/rsms/inter/raw/v3.19/docs/font-files/Inter-Bold.woff` and `.../Inter-Regular.woff` [og.tsx:loadFonts]
- Module-level cache: `fontsPromise ??= loadFonts()` is reused across `ogImage` calls, including a cached `undefined` after a failure [og.tsx:fontsPromise] [og.tsx:ogImage]
- Environment: reads `process.env.NODE_ENV` [content.ts:includeDrafts]; resolves paths from `process.cwd()` [writing.ts:POSTS_DIR] [projects.ts:PROJECTS_DIR] [og.tsx:logo]
- Static image imports from `public/images/` (`meta-names.png`, `kubernetes.png`, `todoist-actions.png`) [projects-data.ts:projects]
- Rendered Markdown `<img>` elements use `loading="lazy"` and `decoding="async"`; the browser fetches their srcs [markdown.tsx:inline] [markdown.tsx:Markdown]
- `site.ts`, `metadata.ts`, `motion.ts`, `utils.ts`, `frontmatter.ts`, `post.ts`: None

## Verification

- Run: `pnpm exec vitest run src/lib` for the parsers, loaders and page metadata, `pnpm verify` for everything
