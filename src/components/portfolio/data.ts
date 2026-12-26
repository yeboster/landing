import { site } from '@/lib/site'

/**
 * Static copy for /portfolio. Rendered by Server Components only.
 */

export type Skill = { title: string; description: string; tags: string[] }

export const skills: Skill[] = [
  {
    title: 'TypeScript',
    description: 'Full-stack TypeScript across React, Next.js, Vue and Svelte.',
    tags: ['React', 'Next.js', 'Vue', 'Svelte'],
  },
  {
    title: 'Ruby',
    description: 'Backend work on every Rails version from 4 to 8, with Roda and Sidekiq.',
    tags: ['Rails', 'Roda', 'Sidekiq'],
  },
  {
    title: 'DevOps',
    description: 'Docker images, Kubernetes clusters and CI/CD pipelines.',
    tags: ['Docker', 'K8s', 'AWS', 'CI/CD'],
  },
]

export type Profile = { title: string; description: string; href: string }

export const profiles: Profile[] = [
  {
    title: 'GitHub',
    description: 'Current projects and open-source contributions.',
    href: site.socials.github,
  },
  {
    title: 'GitLab',
    description: 'More repositories.',
    href: site.socials.gitlab,
  },
]
