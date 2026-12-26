import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { clearDraft, mailtoHref, opener, readDraft, saveDraft } from './draft'

let store: Map<string, string>

beforeEach(() => {
  store = new Map()
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key),
  })
})
afterEach(() => vi.unstubAllGlobals())

describe('draft', () => {
  it('comes back as typed, without the blank fields', () => {
    saveDraft({ name: 'Ada', email: ' ', message: 'Two\nlines ' })
    expect(readDraft()).toEqual({ name: 'Ada', message: 'Two\nlines ' })
  })

  it('leaves nothing behind once cleared or emptied', () => {
    saveDraft({ name: 'Ada' })
    clearDraft()
    expect(store.size).toBe(0)
  })

  it.each(['not json', 'null', '[]', '"text"', '{"name":1,"other":"x"}'])('ignores a stored value it did not write: %s', (value) => {
    store.set('contact-draft', value)
    expect(readDraft()).toEqual({})
  })

  it('does without storage when the browser blocks it', () => {
    vi.stubGlobal('sessionStorage', undefined)
    expect(() => saveDraft({ name: 'Ada' })).not.toThrow()
    expect(readDraft()).toEqual({})
  })
})

describe('opener', () => {
  const topics = [{ slug: 'meta-names', title: 'Meta Names' }]

  it('names the project the visitor came from', () => {
    expect(opener('?about=meta-names', topics)).toBe('I read about Meta Names. ')
  })

  it.each(['', '?about=', '?about=buy-now', '?other=meta-names'])('says nothing for "%s"', (search) => {
    expect(opener(search, topics)).toBe('')
  })
})

describe('mailtoHref', () => {
  const body = (href: string) => decodeURIComponent(href.split('&body=')[1] ?? '')

  it('carries the message and who sent it', () => {
    const href = mailtoHref({ name: 'Ada', email: 'ada@example.com', timeline: 'ASAP', message: 'R&D?\n100% + more' })
    expect(href).toMatch(/^mailto:contact@yeboster\.com\?subject=New%20message%20from%20bon\.so&body=/)
    expect(body(href)).toBe('R&D?\r\n100% + more\r\n\r\nAda\r\nTimeline: ASAP')
  })

  it('leaves out a message too long for a link, and an empty body', () => {
    expect(body(mailtoHref({ name: 'Ada', message: 'x'.repeat(5000) }))).toBe('Ada')
    expect(mailtoHref({})).not.toContain('body')
  })
})
