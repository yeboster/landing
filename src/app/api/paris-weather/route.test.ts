import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import * as route from './route'

const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => vi.stubGlobal('fetch', fetchMock))
afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

async function expect502() {
  const res = await route.GET()
  expect(res.status).toBe(502)
  expect(await res.text()).toBe('')
}

test('maps the current temperature and weather code', async () => {
  fetchMock.mockResolvedValue(Response.json({ current: { temperature_2m: 12.3, weather_code: 0 } }))
  const res = await route.GET()
  expect(res.status).toBe(200)
  expect(await res.json()).toEqual({ temperature: 12.3, code: 0 })
})

test('returns 502 when the upstream response is not ok', async () => {
  fetchMock.mockResolvedValue(new Response('down', { status: 503 }))
  await expect502()
})

test('returns 502 when current is missing', async () => {
  fetchMock.mockResolvedValue(Response.json({}))
  await expect502()
})

test('returns 502 when the call throws', async () => {
  fetchMock.mockRejectedValue(new DOMException('timed out', 'TimeoutError'))
  await expect502()
})

test('caches and times out the fetch, and leaves the route itself uncached', async () => {
  const timeout = vi.spyOn(AbortSignal, 'timeout')
  fetchMock.mockResolvedValue(Response.json({ current: { temperature_2m: 1, weather_code: 1 } }))
  await route.GET()
  const init = fetchMock.mock.calls[0][1]
  expect(init?.next).toEqual({ revalidate: 900 })
  expect(init?.signal).toBe(timeout.mock.results[0].value)
  timeout.mockRestore()
  // A `revalidate` export would make Next cache a 502 for the whole window.
  expect(route).not.toHaveProperty('revalidate')
})
