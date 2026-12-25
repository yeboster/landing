let locks = 0
let previousOverflow = ''

/**
 * Stops the page scrolling behind an overlay; call the result to release.
 *
 * Counted, because overlays overlap: opening the palette from the mobile menu
 * closes the menu while the palette is up. When each saved and restored
 * `overflow` itself, the palette put the menu's `hidden` back on close and the
 * page could not be scrolled any more.
 */
export function lockScroll() {
  if (locks === 0) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  locks++

  let released = false
  return () => {
    if (released) return
    released = true
    locks--
    if (locks === 0) document.body.style.overflow = previousOverflow
  }
}
