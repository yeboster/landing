import { describe, expect, it } from 'vitest'

import { parseFrontmatter } from './frontmatter'

const value = (raw: string) => parseFrontmatter(`---\nkey: ${raw}\n---\n`).data.key

describe('parseFrontmatter', () => {
  it('splits data from content', () => {
    expect(parseFrontmatter('---\ntitle: Rails: a love story\ndraft: false\n---\nBody\n\n---\n\nMore')).toEqual({
      data: { title: 'Rails: a love story', draft: false },
      content: 'Body\n\n---\n\nMore',
    })
  })

  it('reads files saved with Windows line endings', () => {
    expect(parseFrontmatter('---\r\ntitle: A\r\n---\r\nBody\r\n')).toEqual({ data: { title: 'A' }, content: 'Body\n' })
  })

  it('returns the whole source when there is no frontmatter', () => {
    expect(parseFrontmatter('Just text')).toEqual({ data: {}, content: 'Just text' })
    expect(parseFrontmatter('---\ntitle: never closed')).toEqual({ data: {}, content: '---\ntitle: never closed' })
  })

  it('parses booleans and lists', () => {
    expect(value('true')).toBe(true)
    expect(value('false')).toBe(false)
    expect(value('[Rails, "C++", \'Go\', ]')).toEqual(['Rails', 'C++', 'Go'])
    expect(value('[]')).toEqual([])
  })

  it('strips quotes only when they wrap the whole value', () => {
    expect(value('"Quoted: yes"')).toBe('Quoted: yes')
    expect(value('"Fast" and "correct"')).toBe('"Fast" and "correct"')
    expect(value(`"mismatched'`)).toBe(`"mismatched'`)
  })

  it('keeps a quoted value a string', () => {
    expect(value('"true"')).toBe('true')
    expect(value('"[a, b]"')).toBe('[a, b]')
  })
})
