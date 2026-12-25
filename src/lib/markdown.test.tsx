import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { headings, Markdown } from './markdown'

const render = (source: string) => renderToStaticMarkup(<Markdown source={source} />)

/** The rendered tree with every attribute and the outer wrapper removed. */
const tree = (source: string) =>
  render(source)
    .replace(/<(\w+)[^>]*?(\/?)>/g, '<$1$2>')
    .replace(/^<div>|<\/div>$/g, '')

const attrs = (source: string, name: string) =>
  [...render(source).matchAll(new RegExp(` ${name}="([^"]*)"`, 'g'))].map((match) => match[1])

const headingIds = (source: string) => [...render(source).matchAll(/<h[2-4] id="([^"]*)"/g)].map((match) => match[1])

describe('URL filtering', () => {
  it.each(['https://example.com', 'http://example.com', '/about', '/', '#top', 'mailto:a@example.com'])('keeps %s', (url) => {
    expect(attrs(`[x](${url})`, 'href')).toEqual([url])
  })

  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    'data:text/html,x',
    '//evil.example',
    '/\\evil.example',
    '\\\\evil.example',
  ])('neutralises the link target %s', (url) => {
    expect(attrs(`[x](${url})`, 'href')).toEqual(['#'])
  })

  it.each(['javascript:alert(1)', 'data:image/svg+xml,x', '//evil.example/x.png', '/\\evil.example/x.png'])(
    'drops the image source %s and keeps the alt text',
    (url) => {
      expect(tree(`![block](${url})`)).toBe('<p>block</p>')
      expect(tree(`An ![inline](${url}) image`)).toBe('<p>An inline image</p>')
    },
  )

  it('opens only external links in a new tab', () => {
    expect(attrs('[x](https://example.com)', 'rel')).toEqual(['noopener noreferrer'])
    expect(attrs('[x](HTTPS://example.com)', 'rel')).toEqual(['noopener noreferrer'])
    expect(attrs('[x](/about)', 'target')).toEqual([])
  })

  it('never emits markup from the source', () => {
    expect(render('<script>alert(1)</script>')).not.toContain('<script')
  })
})

describe('inline', () => {
  it('keeps nested parentheses in a URL and reads the title', () => {
    const source = '[Foo](https://example.com/Foo_(bar) "A title").'
    expect(attrs(source, 'href')).toEqual(['https://example.com/Foo_(bar)'])
    expect(attrs(source, 'title')).toEqual(['A title'])
  })

  it.each([
    ['**bold with *italic* inside**', '<strong>bold with <em>italic</em> inside</strong>'],
    ['**bold ending in *italic***', '<strong>bold ending in <em>italic</em></strong>'],
    ['*italic with **bold** inside*', '<em>italic with <strong>bold</strong> inside</em>'],
    ['**call `a * b` twice**', '<strong>call <code>a * b</code> twice</strong>'],
    ['`**not bold**`', '<code>**not bold**</code>'],
    ['**one** and **two**', '<strong>one</strong> and <strong>two</strong>'],
    ['*one* and *two*', '<em>one</em> and <em>two</em>'],
  ])('renders %s', (source, expected) => {
    expect(tree(source)).toBe(`<p>${expected}</p>`)
  })

  it('formats a link label', () => {
    expect(tree('[**bold** `code`](/x)')).toBe('<p><a><strong>bold</strong> <code>code</code></a></p>')
  })

  it('leaves spaced asterisks alone', () => {
    expect(tree('2 * 3 * 4')).toBe('<p>2 * 3 * 4</p>')
  })

  it('stays fast on unclosed emphasis', () => {
    const started = performance.now()
    render('**' + 'a `b` *c* '.repeat(400))
    expect(performance.now() - started).toBeLessThan(1000)
  })
})

describe('headings', () => {
  it('lists h2 and h3, with the ids the renderer uses', () => {
    const source = '# Title\n\n## Été & après\n\n### Third\n\n#### Fourth\n\n## !!!'
    expect(headings(source)).toEqual([
      { id: 'title', text: 'Title', level: 2 },
      { id: 'ete-apres', text: 'Été & après', level: 2 },
      { id: 'third', text: 'Third', level: 3 },
      { id: 'section', text: '!!!', level: 2 },
    ])
    expect(headingIds(source)).toEqual(['title', 'ete-apres', 'third', 'fourth', 'section'])
  })

  it('gives every heading a distinct id, even when a title looks like a suffix', () => {
    const source = '## Notes\n## Notes\n## Notes 1\n#### Notes\n## Notes'
    const ids = headingIds(source)
    expect(new Set(ids).size).toBe(5)
    expect(headings(source).map((h) => h.id)).toEqual(ids.filter((_, i) => i !== 3))
  })

  it('reduces inline markup to the text a reader sees', () => {
    const text = (source: string) => headings(source)[0].text
    expect(text('## See [Foo](https://example.com/Foo_(bar)) now')).toBe('See Foo now')
    expect(text('## The `*args` syntax')).toBe('The *args syntax')
    expect(text('## A **bold *move***')).toBe('A bold move')
    expect(text('## Why C#')).toBe('Why C#')
    expect(text('## Closed ##')).toBe('Closed')
  })

  it.each([
    ['a fence', '## A\n```\n## not a heading\n```\n## B'],
    ['a longer fence around a shorter one', '## A\n````md\n```js\n## not a heading\n```\n````\n## B'],
    ['an indented fence', '## A\n  ```\n## not a heading\n  ```\n## B'],
    ['a line of inline triple backticks', '## A\n\n```inline``` code\n\n## B'],
    ['a table directly above', '## A\n\n| x | y |\n|---|---|\n| 1 | 2 |\n## B'],
    ['a list item', '## A\n\n- item\n\n  ```\n  ## not a heading\n  ```\n\n## B'],
  ])('agrees with the renderer around %s', (_, source) => {
    expect(headings(source).map((h) => h.id)).toEqual(['a', 'b'])
    expect(headingIds(source)).toEqual(['a', 'b'])
  })

  it('agrees with the renderer when a heading holding a pipe follows a table', () => {
    const source = '| x | y |\n|---|---|\n| 1 | 2 |\n## A | B'
    expect(headingIds(source)).toEqual(headings(source).map((h) => h.id))
    expect(headingIds(source)).toEqual(['a-b'])
  })
})

describe('code fences', () => {
  const code = (source: string) => [...render(source).matchAll(/<code[^>]*>([\s\S]*?)<\/code>/g)].map((match) => match[1])

  it('keeps the body verbatim and names the language', () => {
    const source = '```ts\nconst a = "**b**"\n\n  indented()\n```'
    expect(code(source)).toEqual(['const a = &quot;**b**&quot;\n\n  indented()'])
    expect(attrs(source, 'data-lang')).toEqual(['ts'])
  })

  it('runs an unclosed fence to the end of the document', () => {
    expect(code('```\na\n\nb')).toEqual(['a\n\nb'])
  })

  it('closes only on a bare fence at least as long as the opening one', () => {
    expect(code('````md\n```js\nx\n```\n````')).toEqual(['```js\nx\n```'])
    expect(code('```\n```js\n```')).toEqual(['```js'])
  })

  it('accepts a slightly indented fence and removes that indent from the body', () => {
    expect(code('  ```\n  a\n    b\n  ```')).toEqual(['a\n  b'])
  })

  it('does not open a fence on inline triple backticks', () => {
    expect(render('```inline``` code\n\nNext paragraph')).toContain('Next paragraph</p>')
  })
})

describe('tables', () => {
  it('keeps escaped pipes in their cell, including the last one', () => {
    expect(tree('| a | b |\n|---|---|\n| `x \\| y` | z \\| |')).toContain('<tbody><tr><td><code>x | y</code></td><td>z |</td></tr></tbody>')
  })

  it('pads short rows and works without outer pipes', () => {
    expect(tree('a | b\n--- | ---\n1 | 2\n| 3 |')).toContain('<tr><td>1</td><td>2</td></tr><tr><td>3</td><td></td></tr>')
  })

  it('does not take prose containing a pipe for a table', () => {
    expect(tree('a | b\nc')).toBe('<p>a | b c</p>')
  })
})

describe('lists', () => {
  it('joins indented wrapped lines into their item', () => {
    expect(tree('- one\n  wrapped\n- two')).toBe('<ul><li>one wrapped</li><li>two</li></ul>')
  })

  it.each(['  ', '   ', '    ', '\t'])('nests a list indented by %j', (indent) => {
    expect(tree(`- a\n${indent}- b\n${indent}- c\n- d`)).toBe('<ul><li>a<ul><li>b</li><li>c</li></ul></li><li>d</li></ul>')
  })

  it('nests one kind of list in the other, several levels deep', () => {
    expect(tree('1. a\n   - b\n     1. c\n2. d')).toBe('<ol><li>a<ul><li>b<ol><li>c</li></ol></li></ul></li><li>d</li></ol>')
  })

  it('keeps items separated by blank lines in one list', () => {
    expect(tree('1. a\n\n2. b\n\n\n3. c\n\nAfter')).toBe('<ol><li>a</li><li>b</li><li>c</li></ol><p>After</p>')
  })

  it('splits when the kind of marker changes', () => {
    expect(tree('- a\n1. b')).toBe('<ul><li>a</li></ul><ol><li>b</li></ol>')
  })

  it('keeps counting after an interruption', () => {
    expect(attrs('1. a\n2. b\n\nAside.\n\n3. c', 'start')).toEqual(['3'])
  })

  it('holds paragraphs and code belonging to an item', () => {
    const html = render('1. a\n\n   More.\n\n   ```sh\n   run\n   ```\n2. b')
    expect(html.match(/<ol/g)).toHaveLength(1)
    expect(html).toMatch(/More\.<\/p>/)
    expect(html).toMatch(/data-lang="sh">run<\/code>/)
  })

  it('does not start a list when wrapped prose happens to begin with a number', () => {
    expect(tree('It shipped in\n2026. It still runs.')).toBe('<p>It shipped in 2026. It still runs.</p>')
  })
})

describe('other blocks', () => {
  it('renders quotes, rules and captioned images', () => {
    expect(tree('> a\n> b\n>\n> c')).toBe('<blockquote><p>a b</p><p>c</p></blockquote>')
    expect(tree('a\n\n---\n\nb')).toBe('<p>a</p><hr/><p>b</p>')
    expect(tree('![alt](/x.png "Caption")')).toBe('<figure><img/><figcaption>Caption</figcaption></figure>')
  })

  it('keeps two images on one line apart', () => {
    expect(attrs('![a](/a.png)![b](/b.png)', 'src')).toEqual(['/a.png', '/b.png'])
  })

  it('treats Windows line endings like Unix ones', () => {
    const source = '## A\n\ntext\n\n```\ncode\n```'
    expect(render(source.replace(/\n/g, '\r\n'))).toBe(render(source))
  })

  it('renders an empty document', () => {
    expect(tree('')).toBe('')
    expect(headings('')).toEqual([])
  })
})
