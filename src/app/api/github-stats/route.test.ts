import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import * as route from './route'

const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => vi.stubGlobal('fetch', fetchMock))
afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

const profile = () => Response.json({ public_repos: 2, followers: 7, login: 'yeboster' })
const repos = () => Response.json([{ stargazers_count: 3 }, { stargazers_count: 4 }])
const failure = () => new Response('rate limited', { status: 403 })

function upstream(profileRes: () => Response, reposRes: () => Response) {
  fetchMock.mockImplementation(async (url) => (String(url).includes('/repos') ? reposRes() : profileRes()))
}

async function expect502() {
  const res = await route.GET()
  expect(res.status).toBe(502)
  expect(await res.text()).toBe('')
}

test('returns the profile counters and the summed stars', async () => {
  upstream(profile, repos)
  const res = await route.GET()
  expect(res.status).toBe(200)
  expect(await res.json()).toEqual({ public_repos: 2, followers: 7, stars: 7 })
})

test('returns 502, not 0 stars, when the repos call fails', async () => {
  upstream(profile, failure)
  await expect502()
})

test('returns 502 when the profile call fails', async () => {
  upstream(failure, repos)
  await expect502()
})

test('returns 502 when a call throws', async () => {
  fetchMock.mockRejectedValue(new DOMException('timed out', 'TimeoutError'))
  await expect502()
})

test('caches and times out each fetch, and leaves the route itself uncached', async () => {
  const timeout = vi.spyOn(AbortSignal, 'timeout')
  upstream(profile, repos)
  await route.GET()
  expect(fetchMock).toHaveBeenCalledTimes(2)
  for (const [i, [, init]] of fetchMock.mock.calls.entries()) {
    expect(init?.next).toEqual({ revalidate: 3600 })
    expect(init?.signal).toBe(timeout.mock.results[i].value)
  }
  timeout.mockRestore()
  // A `revalidate` export would make Next cache a 502 for the whole window.
  expect(route).not.toHaveProperty('revalidate')
})
