import { Icon } from '../components/Icon'
import { Mark } from '../components/Mark'
import { Melt } from '../components/Melt'
import { MotionToggle } from '../components/Pic'
import { Reach } from '../components/Reach'
import { disciplines } from '../data/disciplines'
import { contact } from '../data/profile'
import { ui } from '../i18n'
import { scrollTo } from '../lib/motion'
import { Link, useLang, useRouter } from '../lib/router'
import { LangSwitch } from './Header'

export function Footer() {
  const { t } = useLang()
  // On these pages a passage of dots leads to the footer; on the others, a line.
  const passage = ['home', 'contact', 'project', 'discipline'].includes(useRouter().route.name)
  return (
    <footer className={`foot ${passage ? 'after' : ''}`}>
      {passage && <Melt way="out" />}
      <div className="foot-top">
        <div className="foot-id">
          <Mark />
          <p className="foot-name">Asmae Badaoui</p>
          <p>{t(ui.role)}</p>
        </div>
        <nav aria-label={t(ui.mainNav)}>
          <ul>
            <li><Link to="home">{t(ui.home)}</Link></li><li><Link to="work">{t(ui.work)}</Link></li>
            <li><Link to="about">{t(ui.about)}</Link></li><li><Link to="contact">{t(ui.contact)}</Link></li>
          </ul>
        </nav>
        <nav aria-label={t(ui.disciplines)}>
          <ul className="foot-d">{disciplines.map((d) => <li key={d.id}><Link to="discipline" param={d.id}>{t(d.name)}</Link></li>)}</ul>
        </nav>
        <div>
          <Reach />
          <ul className="foot-cv">
            <li><a href={contact.cv.fr} download><Icon n="down" />{t(ui.cvFr)}</a></li>
            <li><a href={contact.cv.en} download><Icon n="down" />{t(ui.cvEn)}</a></li>
          </ul>
        </div>
      </div>
      <div className="foot-end">
        <p suppressHydrationWarning>© {new Date().getFullYear()} Asmae Badaoui. {t(ui.rights)} {t(ui.marks)}</p>
        <MotionToggle />
        <button type="button" className="to-top" onClick={() => { scrollTo(0); document.getElementById('main')?.focus({ preventScroll: true }) }}>{t(ui.top)}</button>
        <LangSwitch />
      </div>
    </footer>
  )
}
