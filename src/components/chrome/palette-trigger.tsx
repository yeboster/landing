'use client'

import { Search } from 'lucide-react'
import { clsx } from 'clsx'

import { openCommandPalette } from '@/components/command-palette-store'

/**
 * "⌘ K" on Apple platforms, "Ctrl K" elsewhere. Both are in the markup and the
 * `ctrl-key` class, set before first paint in layout.tsx, picks one: swapping
 * the text after hydration nudged the navigation sideways.
 */
function Shortcut() {
  return (
    // One element, or a flex parent would swallow the space.
    <span>
      <span className="[.ctrl-key_&]:hidden">⌘</span>
      <span className="hidden [.ctrl-key_&]:inline">Ctrl</span> K
    </span>
  )
}

type PaletteTriggerProps = {
  /** `field` is the search-box look for wide screens; `icon` a bare icon button. */
  variant?: 'field' | 'icon'
  className?: string
}

/** Opens the ⌘K command palette. */
export function PaletteTrigger({ variant = 'field', className }: PaletteTriggerProps) {
  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={() => openCommandPalette()}
        aria-label="Search the site"
        aria-haspopup="dialog"
        className={clsx(
          'inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground',
          className
        )}
      >
        <Search aria-hidden="true" className="size-[18px]" />
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => openCommandPalette()}
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+K Control+K"
      className={clsx(
        'group inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card/60 pl-3 pr-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:border-foreground/20 hover:text-foreground',
        className
      )}
    >
      <Search aria-hidden="true" className="size-3.5" />
      <span className="hidden lg:inline">Search</span>
      <span className="sr-only lg:hidden">Search</span>
      <kbd className="ml-1 lg:ml-2 inline-flex h-6 items-center rounded-full border border-border bg-muted px-2 font-mono text-[10px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
        <span className="sr-only">Shortcut: </span>
        <Shortcut />
      </kbd>
    </button>
  )
}

/** Inline "press ⌘K" hint that also opens the palette when clicked. */
export function PaletteHint({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => openCommandPalette()}
      aria-haspopup="dialog"
      className={clsx('inline-flex items-center gap-1.5 transition-colors hover:text-foreground', className)}
    >
      {children ?? 'press'}
      <kbd className="rounded border border-border bg-muted/60 px-1.5 py-px font-mono text-[11px]">
        <Shortcut />
      </kbd>
      to search
    </button>
  )
}
