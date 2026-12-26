'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Menu, X } from 'lucide-react'
import { clsx } from 'clsx'

import { isActivePath, primaryNav } from '@/components/chrome/nav-config'
import { PaletteTrigger } from '@/components/chrome/palette-trigger'
import { ScrambleText } from '@/components/scramble-text'
import { lockScroll } from '@/components/scroll-lock'
import { ThemeToggle } from '@/components/theme-toggle'
import { Logo } from '@/components/ui/logo'
import { usePresence } from '@/components/use-presence'
import { useReducedMotion } from '@/components/use-reduced-motion'
import { easing } from '@/lib/motion'
import { site } from '@/lib/site'

/** Below this the bar is always shown and transparent. */
const TOP_ZONE = 80
/** Ignore scroll jitter smaller than this before hiding or revealing. */
const SCROLL_DELTA = 6
/** Mobile menu, in and out. */
const MENU_MS = 220

export default function Navbar({ hasPosts }: { hasPosts: boolean }) {
  const links = primaryNav(hasPosts)
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const menuId = useId()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const activePillRef = useRef<HTMLSpanElement>(null)
  const lastActiveLinkRef = useRef<HTMLElement | null>(null)
  const menuPresent = usePresence(open, reduce ? 0 : MENU_MS)

  // Glass once the page moves; hide on scroll down, reveal on scroll up. The
  // bar stays put under reduced motion, while the menu is open, and while
  // keyboard focus is inside it.
  useEffect(() => {
    let previous = window.scrollY
    const onScroll = () => {
      const latest = window.scrollY
      const delta = latest - previous
      previous = latest
      setScrolled(latest > 8)
      const focusInside = headerRef.current?.contains(document.activeElement) ?? false
      if (reduce || open || focusInside || latest < TOP_ZONE) setHidden(false)
      else if (delta > SCROLL_DELTA) setHidden(true)
      else if (delta < -SCROLL_DELTA) setHidden(false)
    }
    // A restored scroll position (back/forward, reload) should start as glass.
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduce, open])

  // Slide the active pill over from the link it was on. Both are measured now,
  // so a resize in between does not matter; `left`/`right` rather than a scale,
  // which would squash the rounded ends.
  useLayoutEffect(() => {
    const pill = activePillRef.current
    const link = pill?.parentElement ?? null
    const from = lastActiveLinkRef.current
    lastActiveLinkRef.current = link
    if (reduce || !pill || !link || !from || from === link) return
    const a = from.getBoundingClientRect()
    const b = link.getBoundingClientRect()
    if (!a.width || !b.width) return
    pill.animate([{ left: `${a.left - b.left}px`, right: `${b.right - a.right}px` }, {}], { duration: 350, easing })
  }, [pathname, reduce])

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // While the menu is open: lock page scroll, move focus into it, close on
  // Escape (returning focus to the toggle) and when the viewport grows past md.
  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    firstLinkRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = (e: MediaQueryListEvent) => e.matches && setOpen(false)

    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      unlock()
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const glass = scrolled || open

  return (
    <>
      {/* Outside the header: its backdrop-filter would make this fixed layer
          size itself to the 64px bar instead of the viewport. */}
      {menuPresent && (
        <div
          aria-hidden="true"
          data-closing={open ? undefined : ''}
          className="pop fixed inset-x-0 bottom-0 top-16 z-40 bg-background/40 backdrop-blur-sm data-[closing]:pointer-events-none md:hidden"
          style={{ '--pop-ms': `${MENU_MS}ms` } as CSSProperties}
          onClick={() => setOpen(false)}
        />
      )}

      <header
        ref={headerRef}
        onFocusCapture={() => setHidden(false)}
        // Tabbing out of the open menu closes it, like any disclosure. Only
        // when focus lands somewhere else: a click on bare page leaves
        // `relatedTarget` null and is handled by the backdrop instead.
        onBlur={(e) => {
          const next = e.relatedTarget as Node | null
          if (open && next && !e.currentTarget.contains(next)) setOpen(false)
        }}
        className={clsx(
          'fixed inset-x-0 top-0 z-50 border-b pr-[var(--scrollbar-gap,0px)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-expo',
          hidden && '-translate-y-full',
          glass
            ? 'border-border/70 bg-background/75 shadow-soft backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent'
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-6">
          <Link href="/" className="group -m-1.5 flex items-center gap-2.5 rounded-lg p-1.5">
            <Logo width={24} height={24} alt="" priority className="size-6 transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg]" />
            <span className="text-[15px] font-semibold tracking-tight text-foreground">{site.person}</span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-0.5">
                {links.map((link) => {
                  const active = isActivePath(pathname, link.href)
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={clsx(
                          'relative isolate block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200',
                          active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {active && (
                          <span ref={activePillRef} aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.07]" />
                        )}
                        <ScrambleText text={link.label} />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
            <PaletteTrigger />
            <ThemeToggle />
          </div>

          <div className="-mr-2.5 flex items-center md:hidden">
            <PaletteTrigger variant="icon" />
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={open ? menuId : undefined}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:bg-muted"
            >
              {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </div>

        {menuPresent && (
          <nav
            id={menuId}
            aria-label="Mobile"
            data-closing={open ? undefined : ''}
            // Inert while it fades out, so a stray tap or Tab cannot land in it.
            inert={!open}
            // Scrolls itself when zoom or a short screen leaves no room: the page behind is locked.
            className="pop absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background shadow-lift md:hidden"
            style={{ '--pop-ms': `${MENU_MS}ms`, '--pop-from': 'translateY(-8px)' } as CSSProperties}
          >
            <ul className="container flex flex-col gap-1 py-4">
              {links.map((link, i) => {
                const active = isActivePath(pathname, link.href)
                return (
                  <li key={link.href} className="pop" style={{ '--pop-from': 'translateY(-4px)', transitionDelay: `${30 * i}ms` } as CSSProperties}>
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                      )}
                    >
                      {link.label}
                      {active && <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </header>
    </>
  )
}
