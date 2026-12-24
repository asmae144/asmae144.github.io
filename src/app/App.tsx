import { useEffect } from 'react'
import { ui } from '../i18n'
import { magnet } from '../lib/magnet'
import { metaFor } from '../lib/meta'
import { useSmoothScroll } from '../lib/motion'
import { reveal } from '../lib/reveal'
import { RouterProvider, useLang, useRouter } from '../lib/router'
import { Mark } from '../components/Mark'
import About from '../pages/About'
import Case from '../pages/Case'
import Contact from '../pages/Contact'
import Discipline from '../pages/Discipline'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import Work from '../pages/Work'
import { Cursor } from './Cursor'
import { Curtain } from './Curtain'
import { Footer } from './Footer'
import { Header } from './Header'

const pages = { home: Home, work: Work, project: Case, discipline: Discipline, about: About, contact: Contact, notfound: NotFound }

function Shell() {
  const { route } = useRouter()
  const { t } = useLang()
  const key = `${route.name}/${route.param ?? ''}`
  useSmoothScroll()

  // Document head follows the route and the language.
  useEffect(() => {
    const m = metaFor(route)
    document.title = m.title
    document.documentElement.lang = route.lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
  }, [key, route.lang]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(reveal, [key])
  useEffect(magnet, [])

  useEffect(() => {
    const h = document.documentElement
    h.dataset.ready = ''
    try { sessionStorage.setItem('seen', '1') } catch { /* private mode */ }
    const id = setTimeout(() => h.classList.remove('intro'), 1700)
    return () => clearTimeout(id)
  }, [])

  const Page = pages[route.name]
  return (
    <div className="app" data-page={route.name}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>{t(ui.skip)}</a>
      <Header />
      <main id="main" tabIndex={-1} key={key}><Page /></main>
      <Footer />
      <Curtain />
      <Cursor />
      <div className="loader" aria-hidden="true"><Mark /></div>
    </div>
  )
}

export function App({ url }: { url: string }) {
  return <RouterProvider url={url}><Shell /></RouterProvider>
}
