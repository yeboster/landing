import { timeline } from '@/content/about'
import { site } from '@/lib/site'

/** "Paris", from "Paris, France": the short form reads better mid-sentence. */
export const city = site.location.split(',')[0]

/** Cycled beside the role in the hero. Each one is backed by the work below. */
export const specialisms = ['Ruby on Rails', 'TypeScript & Rust', 'Kubernetes & GitOps', 'LLM features']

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

/** The professional card that leads the selected work, told by the CV entry so the two never disagree. */
export const currentWork = {
  entry: timeline.find((entry) => entry.current),
  tags: ['Rails 8', 'Sidekiq', 'LLM', 'React'],
}
