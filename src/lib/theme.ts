import { useSyncExternalStore } from 'react'
import { reduced } from './motion'

/**
 * Dark or light. The theme is written on <html data-theme>, where base.css reads it; the visitor's choice stays on their own
 * device. index.html applies it before the first paint. Without a choice the site is dark.
 */
export type Theme = 'dark' | 'light'
const KEY = 'theme', subs = new Set<() => void>()
const now = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

/** Calls `f` after each change: what is drawn on a canvas has to be drawn again. Returns the way to stop. */
export const onTheme = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useTheme = () => useSyncExternalStore(onTheme, now, (): Theme => 'dark')

/** The theme the page is going to: the change itself comes one frame after the press. */
let goal: Theme | undefined, turn = 0
function apply(theme: Theme) {
  if (theme === (goal ?? now())) return
  goal = theme
  const root = document.documentElement, mine = ++turn
  const change = () => {
    root.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--ground').trim())
    subs.forEach((f) => f())
  }
  // A quick second press takes over from the first.
  const end = () => { if (mine === turn) delete root.dataset.switch }
  if (reduced()) return change()
  if (document.startViewTransition) {
    root.dataset.switch = ''
    const fade = document.startViewTransition(change)
    fade.ready.catch(() => { /* taken over, or the page is hidden: the theme changes all the same */ })
    void fade.finished.finally(end)
  } else { root.dataset.switch = 'plain'; change(); setTimeout(end, 240) }
}

export function toggleTheme() {
  const theme = (goal ?? now()) === 'light' ? 'dark' : 'light'
  try { localStorage.setItem(KEY, theme) } catch { /* private mode */ }
  apply(theme)
}
// The other tabs of the site follow.
if (typeof window !== 'undefined') addEventListener('storage', (e) => { if (e.key === KEY) apply(e.newValue === 'light' ? 'light' : 'dark') })
