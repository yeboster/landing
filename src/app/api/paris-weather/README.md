# api/paris-weather

## Overview

A route handler at `GET /api/paris-weather`. On the server, it fetches the current Paris temperature and weather code from Open-Meteo and returns them as JSON. The upstream response is cached for 15 minutes.

## Interface

- `[route.ts:GET]` - `async GET()`. On success it returns `Response.json({ temperature, code })`, mapped from `current.temperature_2m` and `current.weather_code`.
- No route segment config is exported, so the route is dynamic and not prerendered.

## Invariants

- `[route.ts:GET]` - returns `502` with an empty body when the upstream response is not `ok`, when `data.current` is missing, or when anything throws.
- `[route.ts:REVALIDATE_SECONDS]` - the upstream response is cached for `900` seconds. Only `200`s are stored, so a failure is not cached.
- `[route.ts:TIMEOUT_MS]` - the upstream call is aborted after 5000 ms with `AbortSignal.timeout`, which gives a `502`. Next drops the signal when it refreshes a stale cache entry in the background; the stale data is served meanwhile.
- `[route.ts:OPEN_METEO]` - the coordinates are fixed at `latitude=48.8566&longitude=2.3522`, and the requested fields are `current=temperature_2m,weather_code`.

## Side Effects

- `[route.ts:GET]` - one outbound HTTP `fetch` to the `OPEN_METEO` URL (`https://api.open-meteo.com/v1/forecast?...`) with `next: { revalidate: REVALIDATE_SECONDS }` and a timeout signal.

## Verification

- Run: `pnpm exec vitest run src/app/api/paris-weather` (mocked `fetch`, no network), then `pnpm verify`
