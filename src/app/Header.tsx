import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { Mark } from '../components/Mark'
import { Reach } from '../components/Reach'
import { disciplines } from '../data/disciplines'
import { href, ui } from '../i18n'
import { lockScroll } from '../lib/motion'
import { Link, useLang, useRouter } from '../lib/router'
import { toggleTheme, useTheme } from '../lib/theme'

/** FR and EN side by side: the active one is filled. */
export function LangSwitch() {
  const { route, setLang } = useRouter()
  const { lang, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t(ui.language)}>
      {(['fr', 'en'] as const).map((l) => (
        <a
          key={l} href={href(l, route.name, route.param)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}
          aria-label={l === 'fr' ? 'Français' : 'English'} onClick={(e) => { e.preventDefault(); setLang(l) }}
        >{l.toUpperCase()}</a>
      ))}
    </div>
  )
}

/** Light or dark, for the whole site. It shows the sign of the other theme: a sun in the dark, a moon in the light (shell.css). */
function ThemeToggle() {
  const { t } = useLang(), light = useTheme() === 'light'
  return <button type="button" className="theme" aria-label={t(ui.light)} aria-pressed={light} title={t(light ? ui.toDark : ui.toLight)} onClick={toggleTheme}><Icon n="sun" /><Icon n="moon" /></button>
}

export function Header() {
  const { route } = useRouter()
  const { t } = useLang()
  const bar = useRef<HTMLElement>(null), menu = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  // The bar stays in place, on a plain background, and closes with a line as soon as the page scrolls.
  // On the home page the name stays hidden until the opening is left behind.
  useEffect(() => {
    const f = () => {
      const el = bar.current!
      el.classList.toggle('scrolled', scrollY > 8)
      el.classList.toggle('past', scrollY > (document.querySelector<HTMLElement>('.hero')?.offsetHeight ?? 0) - 70)
    }
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [route.name])

  useEffect(() => {
    const d = menu.current!
    if (open && !d.open) d.showModal(); else if (!open && d.open) d.close()
    lockScroll(open)
  }, [open])
  useEffect(() => setOpen(false), [route.name, route.param])
  useEffect(() => {
    const wide = matchMedia('(min-width: 901px)'), f = () => { if (wide.matches) setOpen(false) }
    wide.addEventListener('change', f)
    return () => wide.removeEventListener('change', f)
  }, [])

  return (
    <header className="bar" ref={bar}>
      <Link to="home" className="brand" aria-label="Asmae Badaoui"><Mark /><span>Asmae Badaoui</span></Link>
      <nav className="bar-nav" aria-label={t(ui.mainNav)}>
        <Link to="work" className={route.name === 'project' || route.name === 'discipline' ? 'near' : ''}>{t(ui.work)}</Link>
        <Link to="about">{t(ui.about)}</Link>
        <Link to="contact">{t(ui.contact)}</Link>
      </nav>
      <LangSwitch />
      <ThemeToggle />
      <button type="button" className="burger" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}>{t(ui.menu)}</button>

      <dialog className="menu" ref={menu} aria-label={t(ui.menu)} onClose={() => setOpen(false)}
        onClick={(e) => { if ((e.target as Element).closest('a[aria-current="page"]')) setOpen(false) }}>
        <div className="menu-top"><Link to="home" className="brand" aria-label="Asmae Badaoui"><Mark /></Link><LangSwitch /><ThemeToggle /><button type="button" className="burger" onClick={() => setOpen(false)}>{t(ui.close)}</button></div>
        <nav className="menu-main" aria-label={t(ui.mainNav)}>
          <Link to="home">{t(ui.home)}</Link><Link to="work">{t(ui.work)}</Link><Link to="about">{t(ui.about)}</Link><Link to="contact">{t(ui.contact)}</Link>
        </nav>
        <nav className="menu-d" aria-label={t(ui.disciplines)}>
          {disciplines.map((d) => <Link key={d.id} to="discipline" param={d.id}><Icon n={d.id} />{t(d.short)}</Link>)}
        </nav>
        <Reach />
      </dialog>
    </header>
  )
}
