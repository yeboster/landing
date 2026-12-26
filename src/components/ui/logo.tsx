import * as React from 'react'
import { clsx } from 'clsx'

import { site } from '@/lib/site'
import logoLight from '../../../public/images/logo-light.svg'
import logoDark from '../../../public/images/logo-dark.svg'

export interface LogoProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  /** Defaults to the brand name. Pass "" when a visible name sits next to it. */
  alt?: string
  /** For the logo in the header: fetch it ahead of other images. */
  priority?: boolean
}

/**
 * The monogram. Both variants are rendered and the `dark` class picks one,
 * so the right logo is on screen at first paint, before React hydrates.
 * (`logo-dark.svg` has dark strokes for the light theme, and vice versa.)
 *
 * Plain `<img>`: next/image does not resize SVGs, and its client code would be
 * on every page just for this 1 kB file.
 */
/* eslint-disable @next/next/no-img-element */
const Logo = React.forwardRef<HTMLImageElement, LogoProps>(({ className, alt = `${site.name} logo`, priority = false, ...props }, ref) => {
  const shared = { ...props, decoding: 'async', loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  return (
    <>
      <img {...shared} ref={ref} alt={alt} src={logoDark.src} className={clsx('block', className, 'dark:hidden')} />
      <img {...shared} alt={alt} src={logoLight.src} className={clsx(className, 'hidden dark:block')} />
    </>
  )
})
Logo.displayName = 'Logo'

export { Logo }
