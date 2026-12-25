# api

## Overview

Groups the site's server-side JSON route handlers under `/api`. This directory has no source files of its own. Each child is a single `route.ts`, with a `route.test.ts` beside it, that proxies one third-party API and returns `502` with an empty body on upstream failure.

Caching is on the upstream fetches (`next: { revalidate }`), not on the routes. Next's fetch cache stores only `200` responses, so a failure is retried on the next request and the last good response keeps being served once there is one. A route-level `export const revalidate` would cache a `502` for the whole window. Without it the routes are dynamic, so `next build` does not call them and an upstream outage cannot fail the build.

## Subdirectories & Boundaries

- github-stats: [./github-stats/README.md](./github-stats/README.md) - `GET /api/github-stats`. Returns `{ public_repos, followers, stars }` for GitHub user `yeboster` from two unauthenticated `api.github.com` calls, each cached for 3600 seconds.
- paris-weather: [./paris-weather/README.md](./paris-weather/README.md) - `GET /api/paris-weather`. Returns `{ temperature, code }` for fixed Paris coordinates from `api.open-meteo.com`, cached for 900 seconds.
