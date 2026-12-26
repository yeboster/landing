# components

## Overview

The site's React components. This directory holds the shared interactive files: the theme provider, the command palette and its store, the page transition, the terminal card, GitHub stats and the Konami-code Matrix easter egg, plus small helpers. Page sections live in the subdirectories below. Every export is named.

There is no animation library: motion is CSS in `src/app/globals.css`, and `element.animate()` or `requestAnimationFrame` where a value has to be computed. The components on every page join classes with `clsx`, not `cn`, which keeps `tailwind-merge` (about 8 kB) off routes that do not need it.

## Interface

### Providers and global state

- `ThemeProvider({ children })` and `useTheme(): { theme: 'light' | 'dark', toggleTheme, setTheme }`. `[theme-provider.tsx:ThemeProvider]` `[theme-provider.tsx:useTheme]`
- `ThemeToggle({ className? })`. `[theme-toggle.tsx:ThemeToggle]`
- `PageTransition({ children })`: its doc comment says `app/template.tsx` mounts it. It animates client navigations only; the first load renders without the `page-enter` class. `[page-transition.tsx:PageTransition]`
- Command palette store: `isPaletteOpen`, `openCommandPalette`, `closeCommandPalette`, `subscribeToPalette(listener) => unsubscribe`, `usePaletteOpen()`. `[command-palette-store.ts:openCommandPalette]` `[command-palette-store.ts:closeCommandPalette]` `[command-palette-store.ts:subscribeToPalette]` `[command-palette-store.ts:usePaletteOpen]` `[command-palette-store.ts:isPaletteOpen]`
- `CommandPaletteHost({ posts? = [] })`: binds the keyboard shortcut and lazy-loads the palette. `[command-palette-host.tsx:CommandPaletteHost]`
- `CommandPalette({ posts? = [] })`: the modal dialog with a combobox. `[command-palette.tsx:CommandPalette]`

### Helpers

- `useReducedMotion(): boolean`: `false` for the server render and hydration, then the real setting. `[use-reduced-motion.ts:useReducedMotion]`
- `onceInView(element, callback) => stop`: runs `callback` once, when `element` first comes into view. `[in-view.ts:onceInView]`
- `useHydrated(): boolean`: `false` on the server and until hydration. `[use-hydrated.ts:useHydrated]`
- `usePresence(open, exitMs): boolean`: keeps an overlay mounted while its `.pop` exit transition (`globals.css`) plays. `[use-presence.ts:usePresence]`
- `lockScroll() => release`: counted page-scroll lock for overlays. `[scroll-lock.ts:lockScroll]`
- `copyText(text): Promise<boolean>`: clipboard write that resolves to `false` instead of throwing. `[copy-text.ts:copyText]`
- `timeoutSignal(ms): AbortSignal`: aborts a fetch, body included, after `ms`. `[timeout-signal.ts:timeoutSignal]`

### Widgets

- `TerminalCard()`: an interactive terminal with a fixed command set. `[terminal-card.tsx:TerminalCard]`
- `GithubStats()`. `[github-stats.tsx:GithubStats]`
- `KonamiMatrix()` and `MatrixRain({ onDismiss })`. `[konami-matrix.tsx:KonamiMatrix]` `[matrix-rain.tsx:MatrixRain]`

### Subdirectories

- [about](./about/README.md): sections for the about/résumé page and print-only pieces.
- [chrome](./chrome/README.md): navigation link lists, `isActivePath`, the command palette trigger and hint, and the closing band.
- [contact](./contact/README.md): contact page sections and the FormSubmit enquiry form.
- [home](./home/README.md): home page sections and their copy in `data.ts`.
- [now](./now/README.md): `/now` page sections, including the live Paris clock and weather.
- [portfolio](./portfolio/README.md): portfolio and case-study components.
- [ui](./ui/README.md): `Button`, `ButtonLink`, `ArrowLink`, `Availability`, `Mark`, `Section`, `SectionTitle` and `PageHeader`.
- [writing](./writing/README.md): writing index and post page components.

## Invariants

- The palette store is module-level singleton state (`paletteOpen`, `lastActiveElement`, `listeners`). A doc comment says it is kept separate from `command-palette.tsx` so the triggers do not add the palette to the initial bundle. `[command-palette-store.ts:emitChange]`
- `CommandPaletteHost` loads `./command-palette` with a plain `import()` on first open. If the chunk fails to load it closes the palette, and the next open tries again. Cmd/Ctrl+K (`(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'`) toggles it. `[command-palette-host.tsx:CommandPaletteHost]`
- Palette groups render in the order `['Pages', 'Writing', 'Actions', 'Elsewhere']`. Option ids are `${uid}-${action.id}`, and the input is the dialog's only tab stop (the close button has `tabIndex={-1}`). Query, highlight and copied state reset once the palette has faded out; it is `inert` while it does. `[command-palette.tsx:GROUP_ORDER]` `[command-palette.tsx:CommandPalette]`
- `useTheme` does not throw outside `ThemeProvider`. The default context is `{ theme: 'light', toggleTheme: () => {}, setTheme: () => {} }`. `[theme-provider.tsx:useTheme]`
- The `dark` class on `<html>` is the theme's source of truth. The server snapshot is always `'light'`. Only `'dark'` or `'light'` is accepted from storage. An OS theme change applies only when no theme is stored. `[theme-provider.tsx:readTheme]` `[theme-provider.tsx:storedTheme]` `[theme-provider.tsx:ThemeProvider]`
- `ThemeToggle` falls back to a plain `toggleTheme()` when reduced motion is on or `document.startViewTransition` is unavailable. `[theme-toggle.tsx:ThemeToggle]`
- Reduced motion:
  - The local `useReducedMotion()` returns `false` for the server render and hydration, then the real value, and follows later changes. `[use-reduced-motion.ts:useReducedMotion]`
  - `useReducedMotion()` disables or simplifies the effect in `CommandPalette` (duration 0), `MatrixRain` (skips the draw loop), `GithubStats`, `KonamiMatrix` (renders `null`), `TerminalCard` and `ThemeToggle`. `[konami-matrix.tsx:KonamiMatrix]`
- `TerminalCard`:
  - keeps at most `MAX_HISTORY = 100` lines `[terminal-card.tsx:MAX_HISTORY]`
  - types at `TYPE_INTERVAL_MS = 18` per character `[terminal-card.tsx:TYPE_INTERVAL_MS]`
  - output is a `role="log"` region, live only once the intro has been typed; a click focuses the prompt unless text is selected `[terminal-card.tsx:TerminalCard]`
  - `open <target>` accepts the keys of `ROUTES` (`about`, `portfolio` or `work`, `writing`, `contact`, `now`, `home`) `[terminal-card.tsx:ROUTES]`
- `KonamiMatrix`:
  - matches `KONAMI_SEQUENCE` on `e.key.toLowerCase()` `[konami-matrix.tsx:KONAMI_SEQUENCE]`
  - ignores keys typed into `INPUT`, `TEXTAREA` or contentEditable targets `[konami-matrix.tsx:KonamiMatrix]`
  - loads `./matrix-rain` with a plain `import()` when the code is entered; a failed load does nothing `[konami-matrix.tsx:KonamiMatrix]`
- `MatrixRain` auto-dismisses after `AUTO_DISMISS_MS = 12000` and draws at 24 fps. It holds `lockScroll()` and keeps Tab on its exit button. `[matrix-rain.tsx:MatrixRain]`
- `TerminalCard` carries the `dark` class, so it is dark in both themes. `[terminal-card.tsx:TerminalCard]`
- `GithubStats` expects `{ public_repos, followers, stars }` (numbers). A response that is not OK, or none within 10 s, switches it to an error state that shows a link to `site.socials.github`. `[github-stats.tsx:GithubStats]`

## Side Effects

- Network:
  - `fetch('/api/github-stats')` on mount `[github-stats.tsx:GithubStats]`
  - lazy chunk imports of `./command-palette` and `./matrix-rain` `[command-palette-host.tsx:CommandPaletteHost]` `[konami-matrix.tsx:KonamiMatrix]`
- Storage: `localStorage` key `'theme'` (read, and written by `toggleTheme` and `setTheme` through `applyTheme(next, true)`). A window `storage` listener filtered on `e.key === 'theme'` syncs tabs. `[theme-provider.tsx:applyTheme]` `[theme-provider.tsx:storedTheme]` `[theme-provider.tsx:ThemeProvider]`
- DOM mutations:
  - `<html>` class `dark` and `style.colorScheme` `[theme-provider.tsx:applyTheme]`; `ThemeProvider` also sets `style.colorScheme = readTheme()` on mount `[theme-provider.tsx:ThemeProvider]`
  - `<meta name="theme-color">` tags, set to `--background` on every theme change and navigation `[theme-provider.tsx:syncThemeColor]`
  - scroll position: `scrollTop = scrollHeight` whenever `lines` changes `[terminal-card.tsx:TerminalCard]`; `scrollIntoView({ block: 'nearest' })` on the highlighted option `[command-palette.tsx:CommandPalette]`
  - CSS vars `--tx`, `--ty` and `--tr` on `<html>`, a `<style>` element appended once to `document.head`, and `document.startViewTransition` `[theme-toggle.tsx:ThemeToggle]`
  - `document.body.style.overflow = 'hidden'` while at least one `lockScroll()` is held (palette, mobile menu, Matrix rain), plus `--scrollbar-gap` on `<html>` with the scrollbar's width, both restored after the last release `[scroll-lock.ts:lockScroll]`
- Global listeners:
  - window `keydown` `[command-palette-host.tsx:CommandPaletteHost]` `[command-palette.tsx:CommandPalette]` `[konami-matrix.tsx:KonamiMatrix]` `[matrix-rain.tsx:MatrixRain]`
  - window `resize` `[matrix-rain.tsx:MatrixRain]`
  - MediaQueryList `change` `[use-reduced-motion.ts:useReducedMotion]` `[theme-provider.tsx:ThemeProvider]`
- Navigation:
  - `router.push` to `/`, `/portfolio`, `/about`, `/writing`, `/now`, `/contact` and `/writing/${slug}` `[command-palette.tsx:CommandPalette]`
  - `router.push(path)` for `open <target>` `[terminal-card.tsx:runCommand]`
  - `window.open(url, '_blank', 'noopener,noreferrer')` `[command-palette.tsx:openExternal]`
- Clipboard: `copyText(site.email)`; if it fails, `window.location.href = mailto:${site.email}`. `[command-palette.tsx:CommandPalette]`
- Focus:
  - `closeCommandPalette` restores focus to the element that was active when the palette opened, without scrolling to it `[command-palette-store.ts:closeCommandPalette]`
  - `CommandPalette` focuses its input on open and again on every Tab press `[command-palette.tsx:CommandPalette]`
  - `TerminalCard` focuses its input when the card is clicked `[terminal-card.tsx:TerminalCard]`
  - `MatrixRain` moves focus to its exit button and restores it on unmount `[matrix-rain.tsx:MatrixRain]`
- Timers and animation frames:
  - `setTimeout`: `[terminal-card.tsx:typeLine]` `[matrix-rain.tsx:MatrixRain]` `[command-palette.tsx:CommandPalette]` (2000 ms, cleared on unmount) `[timeout-signal.ts:timeoutSignal]`
  - `requestAnimationFrame`: `[matrix-rain.tsx:MatrixRain]` `[github-stats.tsx:Count]`
- Canvas 2D drawing `[matrix-rain.tsx:MatrixRain]`; an `IntersectionObserver` per watched element `[in-view.ts:onceInView]`.

## Verification

- Run: `pnpm verify`
