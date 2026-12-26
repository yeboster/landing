# Yeboster Landing

The personal landing site for Yeboster, built with Next.js 15, React 19, TypeScript, Tailwind CSS 3.4, and Lucide icons.

## System Overview

A Next.js App Router site. Pages are Server Components in `src/app`. They render
sections from `src/components` and read typed content from `src/content` plus shared
helpers from `src/lib`. Posts (`src/content/writing`) and case studies
(`src/content/projects`) are Markdown files read from disk by `src/lib/writing.ts` and
`src/lib/projects.ts`. The hand-written route handlers are `GET /api/github-stats`,
`GET /api/paris-weather` and `GET /writing/rss.xml`. Next also serves the metadata routes
`robots` and `sitemap` and the `opengraph-image.tsx` files (root, `about`, `contact`,
`now`, `portfolio`, `portfolio/[slug]`, `writing`, `writing/[slug]`). The contact form
sends messages from the browser straight to FormSubmit.

## Local Interface & Invariants

- `next.config.js` (`nextConfig`): `reactStrictMode: true`, `poweredByHeader: false`,
  `experimental.optimizePackageImports: ['lucide-react']`. `headers()` applies
  to `/:path*`: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`,
  `Permissions-Policy`, `Strict-Transport-Security` and a `Content-Security-Policy` with
  `base-uri`, `form-action 'self'`, `frame-ancestors 'none'`, `object-src 'none'` and
  `upgrade-insecure-requests`. The code comment says `script-src` is omitted on purpose,
  because a nonce would opt every page out of static rendering.
- `tailwind.config.ts` (`config`): `darkMode: 'class'`. Colors are built by `token(name)`
  as `rgb(var(--<name>) / <alpha-value>)`, reading CSS variables from
  `src/app/globals.css`. `content` globs cover `src/components`, `src/app` and `src/lib`.
  Fonts read `--font-sans` and `--font-mono`.
- `postcss.config.js`: plugins `tailwindcss` and `autoprefixer`.
- `tsconfig.json`: `strict: true`, path alias `@/*` → `./src/*`.
- `eslint.config.mjs`: flat config that loads `next/core-web-vitals` through `FlatCompat`
  and ignores `.next`, `node_modules` and `next-env.d.ts`.
- `vitest.config.mts`: Vitest 4 in the `node` environment, running `src/**/*.test.{ts,tsx}`
  with the `@` alias.
- `.github/workflows/ci.yml`: on pull requests and pushes to `main`, installs with
  `--frozen-lockfile` on Node 24, then runs lint, typecheck, test and build.
- `pnpm-workspace.yaml`: `allowBuilds` for `sharp` and `unrs-resolver` must be real
  booleans. Its comment says placeholder text there made `pnpm install --frozen-lockfile`
  fail. `overrides` lifts the `postcss` that Next pins to a patched version.

## Subdirectories & System Boundaries

- src: [./src/README.md](./src/README.md) - All application source, split into `app`,
  `components`, `content` and `lib` (see that file for the child contracts).
- docs: no README - `docs/plans/` holds Markdown plan notes only.
- public: no README - static icons, `site.webmanifest`, and `og-image.png` and
  `public/images/*` (project logos and the site logo), which no page uses any more; they
  stay for links from elsewhere.

## Global Invariants

- Site identity facts (name, role, company, email, booking, socials) live in `site` in
  `src/lib/site.ts`. Pages, content and the contact form read them from there.
- Only `*.md` files not starting with `_` are loaded from `src/content/writing` and
  `src/content/projects`. Frontmatter needs a string `title` and a `Date.parse`-able
  string `date`, and `draft`, when present, must be exactly `true` or `false`; otherwise
  the loader throws. `draft: true` files are included only when
  `NODE_ENV === 'development'`, and `sitemap` and the RSS feed exclude drafts.
- The root layout's `metadata.alternates` carries the RSS feed. A route that sets its own
  `alternates` replaces it and must pass `types: feedAlternates` (from `src/lib/site.ts`)
  again. `/` does so itself; every other page goes through `pageMetadata` or
  `articleMetadata` in `src/lib/metadata.ts`. The layout sets no canonical, so each page
  must set its own.
- Theme: the `dark` class on `<html>` is the source of truth. An inline script in
  `src/app/layout.tsx` sets it before hydration from `localStorage.theme` or
  `prefers-color-scheme`.
- Motion is CSS only (`src/app/globals.css`): entrances (`.enter`, `.enter-group`) play with
  the first paint, and the logo and the diagrams follow the scroll (`.mark-turn`,
  `.draw-in-view`) where the browser supports scroll timelines. Without them, without
  JavaScript, with reduced motion and on paper, everything is simply there.
- Markdown is rendered to React elements without `dangerouslySetInnerHTML`. Link and
  image URLs are filtered by `safeHref` / `safeSrc` in `src/lib/markdown.tsx`.

## Global Side Effects

- Build/render-time disk reads: `src/content/writing` and `src/content/projects`
  (through `loadEntries` in `src/lib/content.ts`), and the fonts in
  `src/lib/fonts` (`src/lib/og.tsx`).
- Outbound network calls from the server: `api.github.com` (`src/app/api/github-stats`,
  cached for 3600 seconds) and `api.open-meteo.com` (`src/app/api/paris-weather`,
  cached for 900 seconds).
- Fonts: `src/app/layout.tsx` loads `Schibsted_Grotesk` and `JetBrains_Mono`
  through `next/font/google`.
- Outbound network calls from the browser: `POST https://formsubmit.co/ajax/<site.email>`
  (`src/components/contact/contact-form.tsx`). Same-origin fetches go to
  `/api/github-stats` and `/api/paris-weather`.
- Browser storage and DOM: `localStorage` key `theme` and the `<html>` `dark` class
  (`src/components/theme-provider.tsx`), plus clipboard writes and `window.print()`.

## System Verification

- Run: `pnpm verify` (`pnpm lint && pnpm typecheck && pnpm test && pnpm build`)

## Commands

This project is managed with **pnpm** — the version is pinned in
`package.json` under `packageManager`. Do not run `npm install` here: npm
does not understand pnpm's store layout and will spend minutes revalidating
hundreds of packages before flattening `node_modules` and desyncing
`pnpm-lock.yaml`.

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint        # ESLint
pnpm typecheck   # next typegen (writes the gitignored next-env.d.ts), then tsc --noEmit
pnpm test        # Vitest, once
pnpm verify      # lint, typecheck, test and production build, the gate before pushing
```

## Deployment

Deployed on Vercel. The `main` branch is connected for automatic production deployments; pull requests receive preview deployments. GitHub Actions runs the `pnpm verify` steps on both (`.github/workflows/ci.yml`).

## Structure

- `src/app/` — App Router pages (Server Components with their own metadata), sitemap,
  robots, OG images, and shared chrome (navbar, footer, 404)
- `src/components/<area>/` — each page's sections (`home/`, `about/`, `now/`, `portfolio/`,
  `writing/`, `contact/`, `chrome/`). Static markup renders on the server; only interactive
  pieces are `'use client'` islands
- `src/components/ui/` — primitives: `Button`/`ButtonLink`, `ArrowLink`, `Availability`,
  `Section`/`SectionTitle`/`PageHeader`, and `Mark`, the logo
- `src/components/*.tsx` — shared interaction islands (command palette, terminal, theme…)
- `src/content/*.ts` — typed page content (about timeline, /now)
- `src/lib/site.ts` — canonical identity: name, role, employer, availability, socials.
  Change a fact here, not in the pages.
- `src/lib/projects-data.ts` — the project list shared by `/portfolio` and the homepage
- `src/content/projects/` — case studies. A file named for a project `slug` turns that
  project into a case study and links it from the homepage
- `src/content/writing/` — posts, read at build time
- `public/` — icons, logos, and Open Graph image

## Design

Everything comes from the logo: two discs stacked into an 8, with an S running through them.
It is the hero (`Mark` at poster size), it turns into an infinity sign as the page scrolls, it
lies down in the footer, and the project diagrams are drawn with the same discs and curves.
Flat colour, one typeface, large left-aligned titles, square tinted panels and hairline
tables. No gradients, glows, chips or bordered cards.

Colours are CSS variables in `src/app/globals.css`, exposed to Tailwind as `bg-background`,
`text-foreground`, `text-muted-foreground`, `bg-card`, `bg-subtle`, `border-border`, `bg-brand`,
`text-brand-ink` (links), and `bg-poster` / `fill-poster-disc` for the plum ground. The
`.poster` class sets that ground with white text and its own focus and selection colours. Use
these instead of raw palette classes or hex values: they switch with the theme and keep WCAG
AA contrast. `src/lib/og.tsx` repeats the poster colours for the share images. Fonts:
`font-sans` (Schibsted Grotesk) for everything, `font-mono` (JetBrains Mono) for the terminal
and code only.

## Content rules

- **Never invent a number.** A claim on this site should survive being asked about in an
  interview. If a metric is unknown, describe the outcome qualitatively instead.
- Verify with `pnpm verify` before pushing.
