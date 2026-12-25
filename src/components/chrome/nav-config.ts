import { site } from '@/lib/site'

export type NavLink = { href: string; label: string }

/**
 * Primary navigation, in the order a hiring manager or a client wants it:
 * proof first, then who, then thinking, then contact. Until a post is
 * published /now takes the third spot, so the top bar never leads to an empty
 * page; the footer links to both.
 */
export function primaryNav(hasPosts: boolean): NavLink[] {
  return [
    { href: '/portfolio', label: 'Work' },
    { href: '/about', label: 'About' },
    hasPosts ? { href: '/writing', label: 'Writing' } : { href: '/now', label: 'Now' },
    { href: '/contact', label: 'Contact' },
  ]
}

/** The footer lists every page, plus the printable résumé. */
export const footerNav: NavLink[] = [
  { href: '/portfolio', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/writing', label: 'Writing' },
  { href: '/now', label: 'Now' },
  { href: site.resumePath, label: 'Résumé' },
  { href: '/contact', label: 'Contact' },
]

/** A section is active on its own page and on anything nested under it. */
export function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
