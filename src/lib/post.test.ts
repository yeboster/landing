import { describe, expect, it } from 'vitest'

import { formatDate, readingTime } from './post'

const words = (count: number) => Array(count).fill('word').join(' ')

describe('formatDate', () => {
  it('prints the written day whatever the server timezone', () => {
    expect(formatDate('2026-09-05')).toBe('September 5, 2026')
    expect(formatDate('2026-09-05', 'short')).toBe('Sep 05, 2026')
    expect(formatDate('2026-01-01T00:00:00Z')).toBe('January 1, 2026')
  })
})

describe('readingTime', () => {
  it('rounds to whole minutes and never goes below one', () => {
    expect(readingTime('')).toBe(1)
    expect(readingTime(words(230 * 3))).toBe(3)
    expect(readingTime(words(230 * 3 + 120))).toBe(4)
  })

  it('counts accented and hyphenated words once', () => {
    expect(readingTime(Array(230 * 2).fill("l'été-même").join(' '))).toBe(2)
  })

  it.each([
    ['a fence', `\`\`\`\n${words(2300)}\n\`\`\``],
    ['a fence holding a shorter one', `\`\`\`\`md\n\`\`\`\n${words(2300)}\n\`\`\`\n${words(2300)}\n\`\`\`\``],
    ['an unclosed fence', `\`\`\`\n${words(2300)}`],
    ['a fence inside a list item', `- a\n  \`\`\`\n  ${words(2300)}\n  \`\`\``],
  ])('ignores code in %s', (_, code) => {
    expect(readingTime(`${words(460)}\n\n${code}`)).toBe(2)
  })

  it('still counts prose between inline triple backticks', () => {
    expect(readingTime(`Use \`\`\` to open. ${words(460)} Use \`\`\` to close.`)).toBe(2)
  })
})
