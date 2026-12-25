# api/github-stats

## Overview

A route handler at `GET /api/github-stats`. On the server, it combines the public GitHub profile and repository data for user `yeboster` and returns three counters as JSON. The upstream responses are cached for an hour.

## Interface

- `[route.ts:GET]` - `async GET()`. On success it returns `Response.json({ public_repos, followers, stars })`, where `stars` is the sum of `stargazers_count` across the fetched repos.
- No route segment config is exported, so the route is dynamic and not prerendered.

## Invariants

- `[route.ts:GET]` - returns `502` with an empty body when the profile or the repos request is not `ok`, and also when anything throws (`catch`). It never reports a star count it could not compute.
- `[route.ts:REVALIDATE_SECONDS]` - each upstream response is cached for `3600` seconds. Only `200`s are stored, so a failure is not cached.
- `[route.ts:TIMEOUT_MS]` - each upstream call is aborted after 5000 ms with `AbortSignal.timeout`, which gives a `502`. Next drops the signal when it refreshes a stale cache entry in the background; the stale data is served meanwhile.
- `[route.ts:GET]` - repos are fetched with `per_page=100` in a single request, with no pagination, so `stars` covers at most the first 100 repos returned.
- `[route.ts:GITHUB_USER]` - the username is hard-coded as `'yeboster'`.

## Side Effects

- `[route.ts:GET]` - two outbound HTTP `fetch` calls, run in parallel, to `https://api.github.com/users/yeboster` and `https://api.github.com/users/yeboster/repos?per_page=100`. Both pass `next: { revalidate: REVALIDATE_SECONDS }` and a timeout signal. No auth headers are sent.

## Verification

- Run: `pnpm exec vitest run src/app/api/github-stats` (mocked `fetch`, no network), then `pnpm verify`
