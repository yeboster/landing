const OPEN_METEO =
  'https://api.open-meteo.com/v1/forecast?latitude=48.8566&longitude=2.3522&current=temperature_2m,weather_code'
const REVALIDATE_SECONDS = 900
const TIMEOUT_MS = 5000

type Forecast = { current?: { temperature_2m: number; weather_code: number } }

/**
 * Server-side Paris weather. One upstream call per 15 minutes instead of one
 * per visitor, and the client skips a third-party DNS + TLS handshake on
 * every page load.
 *
 * The cache sits on the fetch, not on the route: Next's fetch cache only
 * stores 200s, while `export const revalidate` would cache a 502 for the
 * whole window.
 */
export async function GET() {
  try {
    const res = await fetch(OPEN_METEO, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!res.ok) return new Response(null, { status: 502 })

    const data = (await res.json()) as Forecast
    if (!data.current) return new Response(null, { status: 502 })

    return Response.json({
      temperature: data.current.temperature_2m,
      code: data.current.weather_code,
    })
  } catch {
    return new Response(null, { status: 502 })
  }
}
