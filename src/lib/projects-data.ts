/**
 * The project list, shared by /portfolio, /about and the homepage.
 *
 * `slug` is load-bearing: a matching Markdown file in `src/content/projects`
 * turns the project into a case study, and the homepage only shows projects
 * that have one.
 */

/** What an outbound project link points at. Stated in data so no UI has to guess from the URL. */
export type ProjectLinkKind = 'website' | 'source'

export interface ProjectLink {
  kind: ProjectLinkKind
  label: string
  href: string
}

export interface Project {
  /** Matches a file in src/content/projects; the project links to a case study when one exists. */
  slug: string
  title: string
  description: string
  /**
   * The project's primary outbound link, with whether it is the live product or
   * its repository. Leave both out when there is nothing a visitor can open: a
   * private repository is a 404 to them.
   */
  href?: string
  hrefKind?: ProjectLinkKind
  /** A live site, when `href` is the repository. */
  liveUrl?: string
  tags: string[]
  /** Only set where existing copy states it; shown beside the case study. */
  role?: string
  /** Shown on the homepage and in the CV, in order. */
  highlight?: boolean
}

export const projects: Project[] = [
  {
    slug: 'meta-names',
    title: 'Meta Names',
    description:
      'A Web3 DNS on Partisia Blockchain, built full stack: smart contracts in Rust, an SDK in TypeScript and front-end work in Svelte and React.',
    href: 'https://metanames.app',
    hrefKind: 'website',
    tags: ['Rust', 'TypeScript', 'Svelte', 'React', 'Blockchain'],
    role: 'Full stack',
    highlight: true,
  },
  {
    slug: 'jokehub',
    title: 'JokeHub',
    description: 'A web app to browse and share jokes.',
    href: 'https://github.com/yeboster/jokehub',
    hrefKind: 'source',
    liveUrl: 'https://jokehub.org',
    tags: ['TypeScript', 'Web App'],
  },
  {
    slug: 'todoist-actions',
    title: 'Todoist Actions',
    description: 'Workflow automation that adds custom behaviors to Todoist projects and tasks. A personal collection of workflows I use daily.',
    href: 'https://github.com/yeboster/todoist-actions',
    hrefKind: 'source',
    tags: ['Automation', 'Productivity'],
  },
  {
    slug: 'gitops-k8s-cluster',
    title: 'GitOps K8s Cluster',
    description: 'A Kubernetes cluster run through GitOps: bootstrapped with Ansible, reconciled by FluxCD.',
    // No link: github.com/yeboster/k8s is a 404 to visitors. Add it back here if it goes public.
    tags: ['Kubernetes', 'Ansible', 'FluxCD'],
    highlight: true,
  },
]

/** Projects shown next to the current job, on the homepage and in the CV. */
export const highlightedProjects = projects.filter((project) => project.highlight)

const linkLabels: Record<ProjectLinkKind, string> = { website: 'Website', source: 'Source' }

/** Every outbound link for a project, website first, labelled from data. Empty when nothing is public. */
export function projectLinks(project: Project): ProjectLink[] {
  const links: ProjectLink[] = []
  if (project.href && project.hrefKind) {
    links.push({ kind: project.hrefKind, label: linkLabels[project.hrefKind], href: project.href })
  }
  if (project.liveUrl) links.push({ kind: 'website', label: linkLabels.website, href: project.liveUrl })
  return links.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'website' ? -1 : 1))
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
