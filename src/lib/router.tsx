import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import type { L, Lang } from '../data/types'
import { discipline } from '../data/disciplines'
import { project } from '../data/projects'
import { href, match, pick, ui, type Route, type RouteName } from '../i18n'
import { curtain } from '../app/Curtain'
import { reduced, scrollTo, ScrollTrigger } from './motion'

type Router = {
  route: Route
  /** query string without "?" */
  query: string
  navigate: (to: string) => void
  setQuery: (q: string) => void
  setLang: (lang: Lang) => void
}
const Ctx = createContext<Router | null>(null)
export const useRouter = () => useContext(Ctx)!

/** Current language and its translator */
export function useLang() {
  const { lang } = useRouter().route
  const t = useCallback((v: L | string) => pick(v, lang), [lang])
  return { lang, t }
}

/** Label shown while travelling to a page */
function destination(to: string) {
  const r = match(new URL(to, 'http://x').pathname)
  const p = r.name === 'project' ? project(r.param!) : undefined
  const d = discipline(p ? p.d : r.name === 'discipline' ? r.param! : '')
  const label = p ? p.title : d ? d.name : ({ work: ui.workTitle, about: ui.about, contact: ui.contact } as Record<string, L>)[r.name] ?? 'Asmae Badaoui'
  return { label: pick(label, r.lang) }
}

const here = () => location.pathname + location.search
const frame = () => new Promise<void>((r) => { const t = setTimeout(r, 120); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); r() })) })

export function RouterProvider({ url, children }: { url: string; children: ReactNode }) {
  // The query is read after mounting: static pages are generated without one.
  const [loc, setLoc] = useState({ path: url.split('?')[0]!, query: '' })
  const busy = useRef(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    setLoc({ path: location.pathname, query: location.search.slice(1) })
    let timer = 0
    const save = () => { clearTimeout(timer); timer = window.setTimeout(() => history.replaceState({ y: scrollY }, ''), 120) }
    const pop = async (e: PopStateEvent) => {
      clearTimeout(timer)
      flushSync(() => setLoc({ path: location.pathname, query: location.search.slice(1) }))
      await frame()
      scrollTo((e.state as { y?: number } | null)?.y ?? 0, true)
      ScrollTrigger.refresh()
    }
    const y = (history.state as { y?: number } | null)?.y
    if (y) void frame().then(() => scrollTo(y, true))
    addEventListener('scroll', save, { passive: true })
    addEventListener('popstate', pop)
    return () => { removeEventListener('scroll', save); removeEventListener('popstate', pop) }
  }, [])

  const navigate = useCallback(async (to: string) => {
    if (busy.current) return
    if (to === here()) return scrollTo(0)
    busy.current = true
    try {
      const smooth = !reduced()
      if (smooth) await curtain.cover(destination(to))
      history.replaceState({ y: scrollY }, '')
      history.pushState({ y: 0 }, '', to)
      flushSync(() => setLoc({ path: location.pathname, query: location.search.slice(1) }))
      scrollTo(0, true)
      await frame()
      ScrollTrigger.refresh()
      document.getElementById('main')?.focus({ preventScroll: true })
      if (smooth) await curtain.open()
    } finally { busy.current = false }
  }, [])

  const setQuery = useCallback((q: string) => {
    history.replaceState(history.state, '', location.pathname + (q ? `?${q}` : ''))
    setLoc((l) => ({ ...l, query: q }))
  }, [])

  const setLang = useCallback((lang: Lang) => {
    try { localStorage.setItem('lang', lang) } catch { /* private mode */ }
    const r = match(location.pathname)
    if (r.lang === lang) return
    // Same page, same place, other language: only the words change.
    history.replaceState(history.state, '', href(lang, r.name, r.param) + location.search)
    setLoc({ path: location.pathname, query: location.search.slice(1) })
    void frame().then(() => ScrollTrigger.refresh())
  }, [])

  const value = useMemo<Router>(() => {
    let route = match(loc.path)
    if ((route.name === 'project' && !project(route.param!)) || (route.name === 'discipline' && !discipline(route.param!))) route = { name: 'notfound', lang: route.lang }
    return { route, query: loc.query, navigate: (to) => void navigate(to), setQuery, setLang }
  }, [loc, navigate, setQuery, setLang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: RouteName; param?: string; query?: string }
export function Link({ to, param, query, onClick, ...rest }: LinkProps) {
  const { route, navigate } = useRouter()
  const url = href(route.lang, to, param) + (query ? `?${query}` : '')
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(url)
  }
  const current = route.name === to && route.param === param
  return <a href={url} onClick={click} aria-current={current ? 'page' : undefined} {...rest} />
}
