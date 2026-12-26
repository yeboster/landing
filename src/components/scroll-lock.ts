let locks = 0
let previousOverflow = ''

/**
 * Stops the page scrolling behind an overlay; call the result to release.
 *
 * Counted, because overlays overlap: opening the palette from the mobile menu
 * closes the menu while the palette is up. When each saved and restored
 * `overflow` itself, the palette put the menu's `hidden` back on close and the
 * page could not be scrolled any more.
 *
 * Hiding the overflow also removes a classic scrollbar (Windows, or macOS with a
 * mouse). `--scrollbar-gap` holds its width while locked, and globals.css and
 * the navbar pad by it, so nothing moves sideways.
 */
export function lockScroll() {
  if (locks === 0) {
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.setProperty('--scrollbar-gap', `${gap}px`)
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  locks++

  let released = false
  return () => {
    if (released) return
    released = true
    locks--
    if (locks === 0) {
      document.body.style.overflow = previousOverflow
      document.documentElement.style.removeProperty('--scrollbar-gap')
    }
  }
}
