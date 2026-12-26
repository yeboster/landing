import { education, experience, sideWork, skills } from '@/content/about'
import { highlightedProjects, projectLinks } from '@/lib/projects-data'
import { site, siteUrl } from '@/lib/site'

const bare = (url: string) => url.replace(/^https?:\/\/(www\.|fr\.)?/, '')

/** Prints as its own address, so the URL that globals.css appends to links on paper is switched off. */
function PrintLink({ href }: { href: string }) {
  return (
    <a href={href} className="after:!content-none">
      {bare(href)}
    </a>
  )
}

/**
 * The CV on paper: one A4 page, built from the same content as the screen
 * sections, which are all hidden in print. Its own layout because the web one,
 * restyled for paper, ran to four pages.
 */
export function PrintResume() {
  return (
    <div className="print-only text-[10pt] leading-snug">
      <header className="border-b border-black pb-3">
        <p className="text-[22pt] font-bold leading-tight tracking-tight">{site.person}</p>
        <p className="mt-0.5 text-[12pt]">
          {site.role} at {site.company}, {site.location}
        </p>
        <p className="mt-1.5">
          <a href={`mailto:${site.email}`}>{site.email}</a> · <PrintLink href={siteUrl} /> ·{' '}
          <PrintLink href={site.socials.github} /> · <PrintLink href={site.socials.linkedin} />
        </p>
        <p className="mt-1.5">{site.pitch}</p>
      </header>

      <Block title="Experience">
        {experience.map((job) => (
          <Entry
            key={`${job.org}-${job.period}`}
            title={`${job.role}, ${job.org}`}
            place={job.place}
            period={job.period}
            description={job.description}
            highlights={job.highlights}
          />
        ))}
      </Block>

      <Block title="Side projects">
        {highlightedProjects.map((project) => {
          // Some projects have nothing public to open.
          const link = projectLinks(project)[0]
          return (
            <Entry
              key={project.slug}
              title={project.title}
              aside={link && <PrintLink href={link.href} />}
              description={project.description}
            />
          )
        })}
        {sideWork.map((entry) => (
          <li key={entry.org}>Also: {entry.description}</li>
        ))}
      </Block>

      <Block title="Skills">
        {skills.map((group) => (
          <li key={group.title} className="grid grid-cols-[32mm_1fr] !mt-1">
            <span className="font-semibold">{group.title}</span>
            <span>{group.items.join(', ')}</span>
          </li>
        ))}
      </Block>

      <Block title="Education">
        {education.map((entry) => (
          <Entry
            key={entry.org}
            title={`${entry.role}, ${entry.org}`}
            place={entry.place}
            period={entry.period}
            description={entry.description}
          />
        ))}
      </Block>
    </div>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h2 className="text-[9pt] font-bold uppercase tracking-[0.12em]">{title}</h2>
      <ul className="mt-2 space-y-3">{children}</ul>
    </section>
  )
}

type EntryProps = {
  title: string
  place?: string
  period?: string
  /** Shown at the right edge when there is no period. */
  aside?: React.ReactNode
  description: string
  highlights?: string[]
}

function Entry({ title, place, period, aside, description, highlights }: EntryProps) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="text-[11pt] font-semibold">
          {title}
          {place && <span className="font-normal"> · {place}</span>}
        </h3>
        <span className="shrink-0">{period ?? aside}</span>
      </div>
      <p className="mt-0.5">{description}</p>
      {highlights && (
        <ul className="mt-1 list-disc space-y-0.5 pl-4">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </li>
  )
}
