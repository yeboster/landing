import { describe, expect, it } from 'vitest'

import { projectLinks, projects, type Project } from './projects-data'

const project = (over: Partial<Project>): Project => ({ slug: 'a', title: 'A', description: '', alt: '', tags: [], ...over })

describe('projectLinks', () => {
  it('puts the live site before the code', () => {
    const links = projectLinks(project({ href: 'https://code', hrefKind: 'source', liveUrl: 'https://live' }))
    expect(links.map((link) => [link.label, link.href])).toEqual([
      ['Website', 'https://live'],
      ['Source', 'https://code'],
    ])
  })

  it('is empty when nothing is public', () => {
    expect(projectLinks(project({}))).toEqual([])
  })

  it('never offers the cluster repository, which is a 404 to visitors', () => {
    expect(projects.flatMap(projectLinks).map((link) => link.href)).not.toContain('https://github.com/yeboster/k8s')
  })
})
