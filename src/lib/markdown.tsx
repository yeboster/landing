import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * A deliberately small Markdown renderer for posts and case studies.
 *
 * It emits React elements rather than an HTML string, so content can never
 * inject markup — there is no `dangerouslySetInnerHTML` anywhere in the path.
 * It covers what the content here uses: headings, paragraphs, fenced code,
 * blockquotes, nested lists, tables, images, rules, and inline
 * emphasis/code/links. Anything outside that set renders as literal text
 * instead of failing.
 *
 * `parse` turns the source into blocks, and both `<Markdown>` and `headings()`
 * read its result, so an outline link always has a matching anchor.
 */

// The URL arm allows one level of nested parens, so `.../Foo_(bar)` survives.
const URL_PATTERN = String.raw`(?:[^()]|\([^()]*\))*`
const IMAGE = String.raw`!\[(?<alt>[^\]]*)\]\((?<src>${URL_PATTERN})\)`
// Plain text and code spans, the latter whole so an asterisk in code can't close emphasis.
const TEXT = '[^*`]|`[^`]*`|`(?![^`]*`)'

// Image before link so `![alt](src)` isn't read as `!` + a link. As in
// CommonMark, emphasis can't start or end on a space: `2 * 3 * 4` is prose.
const INLINE = new RegExp(
  [
    IMAGE,
    '`(?<code>[^`]+)`',
    String.raw`\*\*(?!\s)(?<strong>(?:${TEXT}|\*[^*]+\*)+)(?<!\s)\*\*`,
    String.raw`\*(?![\s*])(?<em>(?:${TEXT}|\*\*[^*]+\*\*)+)(?<!\s)\*`,
    String.raw`\[(?<label>[^\]]+)\]\((?<href>${URL_PATTERN})\)`,
  ].join('|'),
  'g',
)

/**
 * Only http(s), fragments, mailto and site-relative paths — no `javascript:`
 * targets. Browsers read `//host` and `/\host` as another site, so neither
 * counts as site-relative.
 */
function safeHref(href: string) {
  return /^(https?:\/\/|\/(?![/\\])|#|mailto:)/i.test(href) ? href : '#'
}

function safeSrc(src: string) {
  return /^(https?:\/\/|\/(?![/\\]))/i.test(src) ? src : undefined
}

/** Splits `url "title"` into its parts. */
function target(raw: string) {
  const [, url = '', title] = raw.trim().match(/^(\S+)(?:\s+"([^"]*)")?$/) ?? []
  return { url, title }
}

function inline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0

  for (const match of text.matchAll(INLINE)) {
    const key = match.index
    const { alt, src: rawSrc, code, strong, em, label, href: rawHref } = match.groups!
    if (match.index > last) nodes.push(text.slice(last, match.index))
    last = match.index + match[0].length

    if (alt !== undefined) {
      const src = safeSrc(target(rawSrc).url)
      nodes.push(
        src ? (
          // eslint-disable-next-line @next/next/no-img-element -- Markdown images carry no dimensions for next/image.
          <img key={key} src={src} alt={alt} loading="lazy" decoding="async" className="inline-block max-h-[1.5em] align-middle" />
        ) : (
          alt
        ),
      )
    } else if (code !== undefined) {
      nodes.push(
        <code
          key={key}
          className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-foreground"
        >
          {code}
        </code>,
      )
    } else if (strong !== undefined) {
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {inline(strong)}
        </strong>,
      )
    } else if (em !== undefined) {
      nodes.push(<em key={key}>{inline(em)}</em>)
    } else {
      const { url: href, title } = target(rawHref)
      const url = safeHref(href)
      const external = /^http/i.test(url)
      nodes.push(
        <a
          key={key}
          href={url}
          title={title}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="font-medium text-brand-ink underline decoration-brand-ink/30 decoration-1 underline-offset-[5px] transition-colors hover:decoration-brand-ink"
        >
          {inline(label)}
          {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>,
      )
    }
  }

  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

/** Inline Markdown reduced to its visible text, for ids and labels. */
function plain(text: string): string {
  let out = ''
  let last = 0
  for (const match of text.matchAll(INLINE)) {
    const { alt, code, strong, em, label } = match.groups!
    out += text.slice(last, match.index) + (alt ?? code ?? plain(strong ?? em ?? label))
    last = match.index + match[0].length
  }
  return out + text.slice(last)
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/[\s-]+/g, '-') || 'section'
  )
}

/** Hands out a unique id per heading, so two "Notes" sections still get distinct anchors. */
function idFactory() {
  const used = new Set<string>()
  return (text: string) => {
    const base = slugify(text)
    let id = base
    for (let n = 1; used.has(id); n++) id = `${base}-${n}`
    used.add(id)
    return id
  }
}

export type Heading = { id: string; text: string; level: 2 | 3 }

type Block =
  | { type: 'heading'; id: string; text: string; source: string; level: 2 | 3 | 4 }
  | { type: 'paragraph'; source: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'rule' }
  | { type: 'image'; src: string; alt: string; title?: string }
  | { type: 'quote'; paragraphs: string[] }
  | { type: 'table'; head: string[]; align: (keyof typeof ALIGN)[]; rows: string[][] }
  | { type: 'list'; ordered: boolean; start: number; items: Block[][] }

type HeadingBlock = Extract<Block, { type: 'heading' }>

// A trailing `##` closes a heading only after a space, so "Why C#" keeps its `#`.
const HEADING = /^(#{1,4})\s+(.*?)(?:\s+#+)?\s*$/
// No backticks after the opening run: "```code``` like this" is prose, not a fence.
const FENCE = /^( {0,3})(`{3,})([^`]*)$/
const RULE = /^(---|\*\*\*)\s*$/
const BLOCK_IMAGE = new RegExp(String.raw`^${IMAGE}\s*$`)
const BULLET = /^[-*]\s+/
const NUMBERED = /^\d+\.\s+/
const INDENTED = /^(?: {2}|\t)/
const TABLE_SEPARATOR = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

function isTableStart(line: string, next: string | undefined) {
  return line.includes('|') && next !== undefined && next.includes('|') && TABLE_SEPARATOR.test(next)
}

/** Cells of a `| a | b |` row. `\|` stays a literal pipe. */
function cells(row: string) {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|$/, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replace(/\\\|/g, '|'))
}

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' } as const

function alignment(spec: string): keyof typeof ALIGN {
  const s = spec.trim()
  if (s.startsWith(':') && s.endsWith(':')) return 'center'
  if (s.endsWith(':')) return 'right'
  return 'left'
}

/**
 * True when a line ends the paragraph above it. Only `1.` does so among
 * numbers, or prose wrapped just before "2026. " would turn into a list.
 */
function interrupts(line: string, next?: string) {
  return (
    FENCE.test(line) ||
    HEADING.test(line) ||
    RULE.test(line) ||
    line.startsWith('>') ||
    BULLET.test(line) ||
    /^1\.\s/.test(line) ||
    isTableStart(line, next)
  )
}

/** Index of the first non-blank line at or after `i`. */
function skipBlank(lines: string[], i: number) {
  while (i < lines.length && lines[i].trim() === '') i++
  return i
}

/** Removes the indentation shared by every non-blank line. */
function dedent(lines: string[]) {
  const indents = lines.filter((line) => line.trim() !== '').map((line) => line.search(/\S/))
  const shared = Math.min(...indents)
  return lines.map((line) => line.slice(shared))
}

/**
 * Splits lines into blocks. `outline` collects every heading in document
 * order. `lead` is the text on a list item's marker line, which opens the
 * item's first paragraph.
 */
function parse(lines: string[], nextId: (text: string) => string, outline: HeadingBlock[], lead = ''): Block[] {
  const blocks: Block[] = []
  let paragraph = lead ? [lead] : []
  let i = 0

  const flushParagraph = () => {
    if (paragraph.length) blocks.push({ type: 'paragraph', source: paragraph.join(' ') })
    paragraph = []
  }

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim() === '') {
      flushParagraph()
      i++
      continue
    }

    if (paragraph.length && !interrupts(line, lines[i + 1])) {
      paragraph.push(line.trim())
      i++
      continue
    }
    flushParagraph()

    // Fenced code block. Without a closing fence it runs to the end.
    const fence = line.match(FENCE)
    if (fence) {
      const [, indent, ticks, info] = fence
      const closing = new RegExp(`^ {0,3}\`{${ticks.length},}\\s*$`)
      const outdent = new RegExp(`^ {0,${indent.length}}`)
      const body: string[] = []
      i++
      while (i < lines.length && !closing.test(lines[i])) body.push(lines[i++].replace(outdent, ''))
      i++ // closing fence
      blocks.push({ type: 'code', lang: info.trim(), code: body.join('\n') })
      continue
    }

    // Headings. The page title owns the only h1, so `#` becomes an h2.
    const heading = line.match(HEADING)
    if (heading) {
      const text = plain(heading[2])
      const level = Math.max(2, heading[1].length) as 2 | 3 | 4
      const block: HeadingBlock = { type: 'heading', id: nextId(text), text, source: heading[2], level }
      outline.push(block)
      blocks.push(block)
      i++
      continue
    }

    if (RULE.test(line)) {
      blocks.push({ type: 'rule' })
      i++
      continue
    }

    // Block image: a line holding nothing but `![alt](src "caption")`.
    const image = line.match(BLOCK_IMAGE)?.groups
    if (image) {
      const { url, title } = target(image.src)
      const src = safeSrc(url)
      if (src) {
        blocks.push({ type: 'image', src, alt: image.alt, title })
        i++
        continue
      }
    }

    // Blockquote. A bare `>` line separates paragraphs inside the quote.
    if (line.startsWith('>')) {
      const paragraphs: string[][] = [[]]
      while (i < lines.length && lines[i].startsWith('>')) {
        const content = lines[i++].replace(/^>\s?/, '')
        if (content.trim() === '') paragraphs.push([])
        else paragraphs[paragraphs.length - 1].push(content.trim())
      }
      blocks.push({ type: 'quote', paragraphs: paragraphs.filter((p) => p.length).map((p) => p.join(' ')) })
      continue
    }

    // Table: a header row, a `---|---` separator, then body rows.
    if (isTableStart(line, lines[i + 1])) {
      const head = cells(line)
      const align = cells(lines[i + 1]).map(alignment)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].includes('|') && !interrupts(lines[i])) rows.push(cells(lines[i++]))
      blocks.push({ type: 'table', head, align, rows })
      continue
    }

    // Lists, bulleted or numbered. Indented lines below a marker belong to its
    // item, whether they wrap its text or hold blocks of their own; blank
    // lines between items don't end the list.
    if (BULLET.test(line) || NUMBERED.test(line)) {
      const ordered = NUMBERED.test(line)
      const marker = ordered ? NUMBERED : BULLET
      const items: Block[][] = []
      while (i < lines.length && marker.test(lines[i])) {
        const text = lines[i++].replace(marker, '')
        const body: string[] = []
        let next = skipBlank(lines, i)
        while (next < lines.length && INDENTED.test(lines[next])) {
          body.push(...lines.slice(i, next + 1))
          i = next + 1
          next = skipBlank(lines, i)
        }
        items.push(parse(dedent(body), nextId, outline, text))
        if (next < lines.length && marker.test(lines[next])) i = next
      }
      blocks.push({ type: 'list', ordered, start: ordered ? parseInt(line, 10) : 1, items })
      continue
    }

    paragraph.push(line.trim())
    i++
  }
  flushParagraph()

  return blocks
}

function parseDocument(source: string) {
  const outline: HeadingBlock[] = []
  const blocks = parse(source.replace(/\r\n?/g, '\n').split('\n'), idFactory(), outline)
  return { blocks, outline }
}

/** The h2/h3 outline of a document, with the ids `<Markdown>` renders, for building a table of contents. */
export function headings(source: string): Heading[] {
  return parseDocument(source).outline.flatMap(({ id, text, level }) => (level === 4 ? [] : [{ id, text, level }]))
}

const HEADING_STYLES = {
  2: 'mt-14 text-2xl leading-tight sm:text-[1.75rem]',
  3: 'mt-10 text-xl leading-snug',
  4: 'mt-8 text-lg leading-snug',
} as const

/** A list item's opening paragraph sits directly in its `<li>`; anything after it renders as blocks. */
function renderItem([first, ...rest]: Block[]) {
  if (first?.type !== 'paragraph') return [first, ...rest].map((block, n) => block && renderBlock(block, n, true))
  return [...inline(first.source), ...rest.map((block, n) => renderBlock(block, `b${n}`, true))]
}

function renderBlock(block: Block, key: React.Key, nested = false): ReactNode {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={key} className={nested ? 'mt-3' : 'mt-6'}>
          {inline(block.source)}
        </p>
      )

    case 'code':
      return (
        <figure key={key} className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {block.lang ? (
            <figcaption className="flex items-center gap-2 border-b border-border bg-subtle px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              {block.lang}
            </figcaption>
          ) : null}
          {/* Focusable so keyboard users can scroll long lines sideways. */}
          <pre tabIndex={0} className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-foreground/90 sm:text-sm sm:leading-7">
            <code {...(block.lang ? { 'data-lang': block.lang } : {})}>{block.code}</code>
          </pre>
        </figure>
      )

    case 'heading': {
      const Tag = `h${block.level}` as const
      return (
        <Tag
          key={key}
          id={block.id}
          className={cn('group scroll-mt-24 font-semibold tracking-tight text-foreground', HEADING_STYLES[block.level])}
        >
          {inline(block.source)}
          <a
            href={`#${block.id}`}
            aria-label={`Link to section: ${block.text}`}
            className="ml-2 inline-block font-mono text-[0.75em] font-normal text-muted-foreground no-underline opacity-0 transition-opacity duration-200 hover:text-brand-ink focus-visible:opacity-100 group-hover:opacity-100"
          >
            #
          </a>
        </Tag>
      )
    }

    case 'rule':
      return <hr key={key} className="my-12 border-border" />

    case 'image':
      return (
        <figure key={key} className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element -- Markdown images carry no dimensions for next/image. */}
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" className="w-full rounded-2xl border border-border bg-subtle" />
          {block.title ? <figcaption className="mt-3 text-center font-mono text-xs text-muted-foreground">{block.title}</figcaption> : null}
        </figure>
      )

    case 'quote':
      return (
        <blockquote key={key} className="mt-8 border-l-2 border-brand pl-6 text-[1.1em] italic text-foreground/75">
          {block.paragraphs.map((source, n) => (
            <p key={n} className={n ? 'mt-4' : undefined}>
              {inline(source)}
            </p>
          ))}
        </blockquote>
      )

    case 'table':
      return (
        <div key={key} tabIndex={0} className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full border-collapse text-[0.875em] leading-relaxed">
            <thead className="bg-subtle">
              <tr>
                {block.head.map((cell, c) => (
                  <th
                    key={c}
                    scope="col"
                    className={cn(
                      'border-b border-border px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground',
                      ALIGN[block.align[c] ?? 'left'],
                    )}
                  >
                    {inline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-border last:border-0">
                  {block.head.map((_, c) => (
                    <td key={c} className={cn('px-4 py-3 align-top', ALIGN[block.align[c] ?? 'left'])}>
                      {inline(row[c] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return (
        <List
          key={key}
          {...(block.start === 1 ? {} : { start: block.start })}
          className={cn(
            nested ? 'mt-3' : 'mt-6',
            'space-y-3 pl-6',
            block.ordered
              ? 'list-decimal marker:font-mono marker:text-[0.85em] marker:text-muted-foreground'
              : 'list-disc marker:text-brand',
          )}
        >
          {block.items.map((item, n) => (
            <li key={n} className="pl-1.5">
              {renderItem(item)}
            </li>
          ))}
        </List>
      )
    }
  }
}

export function Markdown({ source, className }: { source: string; className?: string }) {
  return (
    <div
      className={cn(
        // Measure comes from the parent column (max-w-2xl ≈ 70ch); this sets
        // the reading rhythm. Body text sits a step below full contrast so
        // headings and code stand out without shouting.
        'text-base leading-7 text-foreground/80 sm:text-[1.0625rem] sm:leading-8',
        '[&>:first-child]:mt-0 [&>h2+*]:mt-4 [&>h3+*]:mt-3 [&>h4+*]:mt-2',
        className,
      )}
    >
      {parseDocument(source).blocks.map((block, n) => renderBlock(block, n))}
    </div>
  )
}
