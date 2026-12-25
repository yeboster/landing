'use client'

import { useEffect, useState, type ComponentType } from 'react'
import type { PostMeta } from '@/lib/post'
import {
  closeCommandPalette,
  isPaletteOpen,
  openCommandPalette,
  subscribeToPalette,
} from './command-palette-store'

/**
 * Owns the global Cmd+K / Ctrl+K shortcut and mounts the palette lazily:
 * the palette chunk is fetched the first time it is opened, so visitors who
 * never use it never download it. Loaded by hand rather than with
 * `next/dynamic`, which throws when the chunk cannot be fetched (offline, or a
 * tab left open across a deploy) and takes the whole page down with it. Here
 * the palette just stays closed and the next open tries again.
 */
export function CommandPaletteHost({ posts = [] }: { posts?: PostMeta[] }) {
  const [Palette, setPalette] = useState<ComponentType<{ posts?: PostMeta[] }> | null>(null)

  useEffect(() => {
    let mounted = true
    function load() {
      import('./command-palette')
        .then((m) => mounted && setPalette(() => m.CommandPalette))
        .catch(() => closeCommandPalette())
    }
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isPaletteOpen()) closeCommandPalette()
        else openCommandPalette()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    const unsubscribe = subscribeToPalette(() => {
      if (isPaletteOpen()) load()
    })
    if (isPaletteOpen()) load()
    return () => {
      mounted = false
      window.removeEventListener('keydown', handleKeyDown)
      unsubscribe()
    }
  }, [])

  return Palette ? <Palette posts={posts} /> : null
}
