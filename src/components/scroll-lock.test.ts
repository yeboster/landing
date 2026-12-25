import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import { lockScroll } from './scroll-lock'

const body = { style: { overflow: '' } }

beforeEach(() => {
  body.style.overflow = 'clip'
  vi.stubGlobal('document', { body })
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
