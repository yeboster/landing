/**
 * Career, skills and principles for /about, which is also the printable CV.
 * These are real dates, roles and places: edit them here, never in the page.
 */

export type TimelineEntry = {
  /** Which list the entry belongs to: jobs, education, or work outside both. */
  kind: 'work' | 'education' | 'side'
  period: string
  role: string
  org: string
  place?: string
  description: string
  /** What came out of the role, one line each. */
  highlights?: string[]
  /** The role I hold today; highlighted on the timeline. */
  current?: boolean
}

export const timeline: TimelineEntry[] = [
  {
    kind: 'work',
    period: '2022 — Now',
    role: 'Software Developer',
    org: 'Trustpair',
    place: 'Paris',
    description: 'Building anti-fraud products on Rails 8 with Sidekiq, plus React on the front end.',
    highlights: [
      'Designed TrustAI, the internal LLM framework behind our AI features.',
      'Shipped generative AI features to production.',
    ],
    current: true,
  },
  {
    kind: 'work',
    period: '2020 — 2022',
    role: 'Web Developer',
    org: 'Develon Group',
    description:
      'Built and maintained web apps with Ruby on Rails 4/5 and JavaScript/TypeScript (Adonis, NestJS, Nuxt), deployed with Docker and Kubernetes.',
  },
  {
    kind: 'education',
    period: '2020',
    role: 'Cybersecurity Student',
    org: 'CyberChallenge.IT',
    place: 'Udine',
    description: 'Training in software security, cryptography, web security and hardware security.',
  },
  {
    kind: 'work',
    period: '2018 — 2019',
    role: 'Software Developer',
    org: 'Satelicom',
    place: 'Vicenza',
    description: 'Built web applications with Ruby on Rails (up to 5.2) and Android apps in Kotlin and Java.',
  },
  {
    kind: 'education',
    period: '2013 — 2018',
    role: 'Computer Science',
    org: 'ITT G. Chilesotti',
    place: 'Thiene',
    description: 'Technical secondary school, computer science track.',
  },
  {
    kind: 'side',
    period: 'Alongside',
    role: 'Builder',
    org: 'Side projects',
    // The home cluster has its own entry in lib/projects-data.ts, listed next to this one.
    description: 'AI agents that automate parts of my own workflow, and bon.so, built with Next.js.',
  },
]

/** Jobs only, newest first. */
export const experience = timeline.filter((entry) => entry.kind === 'work')

export const education = timeline.filter((entry) => entry.kind === 'education')

export const sideWork = timeline.filter((entry) => entry.kind === 'side')

export type SkillGroup = { title: string; items: string[] }

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Ruby', 'TypeScript', 'Rust', 'Python', 'Elixir', 'Elm'] },
  {
    title: 'Frameworks',
    items: ['Rails 4 → 8', 'Sidekiq', 'Next.js', 'NestJS', 'Nuxt', 'React', 'SvelteKit', 'Vue', 'Tailwind CSS'],
  },
  { title: 'Infrastructure', items: ['Kubernetes', 'FluxCD', 'Helm', 'Kustomize', 'Docker', 'Linux', 'Cloud'] },
  { title: 'Security & Web3', items: ['Web security', 'Pen-testing', 'Rust smart contracts'] },
]

export type Principle = { title: string; description: string }

export const principles: Principle[] = [
  { title: 'Readable code', description: 'Code is written for the next person who has to change it.' },
  { title: 'Keep learning', description: 'I learn a new tool by building something real with it.' },
  { title: 'Ship, then improve', description: 'Release a small working version first, then improve it with real feedback.' },
  { title: 'User first', description: 'Start from the problem the user has, not from the technology.' },
  { title: 'Deep work', description: 'Long focused blocks on one problem, not constant context switching.' },
  { title: 'Simplicity', description: 'Choose the simplest design that solves the problem. Add complexity only when it is needed.' },
]
