import { site } from '@/lib/site'

/**
 * What I can be hired for, each with the experience that backs it. Keyed by
 * `site.engagements`, so changing that list fails the type check here until
 * the new entry has its own proof.
 */
export const proof: Record<(typeof site.engagements)[number], string> = {
  'Rails & backend architecture': 'Rails 4 to Rails 8, across three jobs. The first was in 2018.',
  'LLM / AI features in production': `Generative AI features shipped at ${site.company}, on an LLM framework I designed.`,
  'Kubernetes & platform engineering':
    'Web apps deployed on Kubernetes at Develon Group, and my own Talos cluster run through GitOps.',
}
