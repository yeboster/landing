import Image from 'next/image'

import type { Project } from '@/lib/projects-data'
import { cn } from '@/lib/utils'

const sizes = {
  sm: { tile: 'size-12 rounded-xl p-1.5', image: 48, icon: 'size-6' },
  md: { tile: 'size-24 rounded-2xl p-3', image: 96, icon: 'size-10' },
  lg: { tile: 'size-32 rounded-3xl p-4 md:size-40', image: 160, icon: 'size-14' },
}

/**
 * The project's logo on a white tile. The logos ship with opaque white
 * backgrounds, so a deliberate white plate reads as intended in both themes
 * instead of as a white box on a dark card.
 */
export function ProjectLogo({
  project,
  size = 'md',
  alt = project.alt,
  className,
}: {
  project: Project
  size?: keyof typeof sizes
  /** Pass "" when the project's name sits right beside the logo. */
  alt?: string
  className?: string
}) {
  const s = sizes[size]
  const Icon = project.icon
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center bg-white shadow-soft ring-1 ring-black/5 dark:ring-white/10',
        s.tile,
        className
      )}
    >
      {project.image ? (
        <Image src={project.image} alt={alt} height={s.image} className="h-full w-auto max-w-full object-contain" />
      ) : Icon ? (
        <Icon aria-hidden className={cn('text-brand', s.icon)} />
      ) : null}
    </div>
  )
}

/** Framed preview on wide or featured cards; just the logo, beside the text, on small ones. */
export function ProjectPreview({
  project,
  featured = false,
}: {
  project: Project
  featured?: boolean
}) {
  return (
    <div
      className={cn(
        'relative flex justify-center',
        featured
          ? 'min-h-52 items-center overflow-hidden border-b border-border bg-subtle md:min-h-80 md:border-b-0 md:border-r'
          : 'items-start pl-5 pt-5 lg:h-44 lg:items-center lg:border-b lg:border-border lg:bg-subtle lg:p-0'
      )}
    >
      <div aria-hidden className={cn('bg-grid mask-radial absolute inset-0', !featured && 'hidden lg:block')} />
      <ProjectLogo
        project={project}
        size={featured ? 'lg' : 'md'}
        className={cn(
          'transition-transform duration-500 ease-out-expo group-hover:scale-105',
          !featured && 'max-lg:size-14 max-lg:rounded-xl max-lg:p-2'
        )}
      />
    </div>
  )
}
