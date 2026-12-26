import { site } from '@/lib/site'

/**
 * The /now page, in the spirit of nownownow.com. Bump `updated` whenever the
 * focus list changes, or the page quietly goes stale.
 */

export const updated = 'August 2026'

export type FocusItem = {
  /** Picks the icon; see `focusIcons` in components/now/focus-grid.tsx. */
  kind: 'work' | 'infra' | 'agents' | 'site'
  title: string
  description: string
  /** Where to read more, when the site has a page for it. */
  link?: { href: string; label: string }
}

export const focus: FocusItem[] = [
  {
    kind: 'work',
    title: `${site.company}, Paris`,
    description: `${site.role} building anti-fraud products on Rails 8 with Sidekiq. Designed TrustAI, the internal LLM framework behind our AI features, and shipped generative AI features to production.`,
    link: { href: '/about', label: 'Career so far' },
  },
  {
    kind: 'infra',
    title: 'Home Kubernetes cluster',
    description: 'A Talos cluster at home, managed through GitOps with FluxCD, Helm and Kustomize.',
    link: { href: '/portfolio/gitops-k8s-cluster', label: 'Read the case study' },
  },
  {
    kind: 'agents',
    title: 'AI automation agents',
    description: 'Agents that automate parts of my own workflow, from code review to infra maintenance.',
  },
  {
    kind: 'site',
    title: 'bon.so',
    description: 'This site, built with Next.js, where I try out interaction and motion ideas.',
  },
]

export const stack = ['TypeScript', 'Rust', 'Kubernetes', 'Rails']
