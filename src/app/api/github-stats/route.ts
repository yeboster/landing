const GITHUB_USER = 'yeboster'
const REVALIDATE_SECONDS = 3600
const TIMEOUT_MS = 5000

type Profile = { public_repos: number; followers: number }
type Repo = { stargazers_count: number }

const github = (path: string) =>
  fetch(`https://api.github.com/users/${GITHUB_USER}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

/**
 * Server-side GitHub aggregate. Keeps the ~100-repo JSON payload (hundreds
 * of kB) off the client and shares one upstream call per hour across all
 * visitors, so traffic never hits the unauthenticated 60 req/h rate limit.
 *
 * The cache sits on the fetches, not on the route: Next's fetch cache only
 * stores 200s, while `export const revalidate` would cache a 502 for the
 * whole window. Both calls must succeed, or the star count would be false.
 */
export async function GET() {
  try {
    const [profileRes, reposRes] = await Promise.all([github(''), github('/repos?per_page=100')])
    if (!profileRes.ok || !reposRes.ok) return new Response(null, { status: 502 })

    const profile = (await profileRes.json()) as Profile
    const repos = (await reposRes.json()) as Repo[]

    return Response.json({
      public_repos: profile.public_repos,
      followers: profile.followers,
      stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    })
  } catch {
    return new Response(null, { status: 502 })
  }
}
