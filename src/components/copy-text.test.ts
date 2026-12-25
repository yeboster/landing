import { afterEach, expect, test, vi } from 'vitest'

import { copyText } from './copy-text'

afterEach(() => vi.unstubAllGlobals())

test('reports a successful copy', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  expect(await copyText('hi')).toBe(true)
  expect(writeText).toHaveBeenCalledWith('hi')
})

test('reports failure when the write is refused', async () => {
  vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } })
  expect(await copyText('hi')).toBe(false)
})

test('reports failure when the browser has no clipboard API', async () => {
  vi.stubGlobal('navigator', {})
  expect(await copyText('hi')).toBe(false)
})
