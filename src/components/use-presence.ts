import { useEffect, useState } from 'react'

/**
 * Keeps an overlay mounted for `exitMs` after `open` turns false, so its exit
 * transition can play. Render while this is `true`, and mark the element
 * `data-closing` while `open` is false (see `.pop` in globals.css).
 */
export function usePresence(open: boolean, exitMs: number) {
  const [present, setPresent] = useState(open)
  if (open && !present) setPresent(true)

  useEffect(() => {
    if (open || !present) return
    const id = setTimeout(() => setPresent(false), exitMs)
    return () => clearTimeout(id)
  }, [open, present, exitMs])

  return open || present
}
