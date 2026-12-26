import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import { lockScroll } from './scroll-lock'

const body = { style: { overflow: '' } }
const rootStyle = new Map<string, string>()
const documentElement = {
  clientWidth: 1265,
  style: {
    setProperty: (name: string, value: string) => rootStyle.set(name, value),
    removeProperty: (name: string) => rootStyle.delete(name),
  },
}

beforeEach(() => {
  body.style.overflow = 'clip'
  rootStyle.clear()
  vi.stubGlobal('document', { body, documentElement })
  vi.stubGlobal('window', { innerWidth: 1280 })
})
afterEach(() => vi.unstubAllGlobals())

test('overlapping locks released in opening order leave the page scrollable', () => {
  const releaseMenu = lockScroll()
  const releasePalette = lockScroll()
  releaseMenu()
  expect(body.style.overflow).toBe('hidden')
  releasePalette()
  expect(body.style.overflow).toBe('clip')
})

test('releasing twice does not drop another lock', () => {
  const releaseFirst = lockScroll()
  const releaseSecond = lockScroll()
  releaseFirst()
  releaseFirst()
  expect(body.style.overflow).toBe('hidden')
  releaseSecond()
  expect(body.style.overflow).toBe('clip')
})

test('holds the width of the scrollbar until the last lock is released', () => {
  const releaseFirst = lockScroll()
  const releaseSecond = lockScroll()
  releaseFirst()
  expect(rootStyle.get('--scrollbar-gap')).toBe('15px')
  releaseSecond()
  expect(rootStyle.has('--scrollbar-gap')).toBe(false)
})
