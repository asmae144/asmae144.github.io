import { Icon } from '../components/Icon'
import { Melt } from '../components/Melt'
import { Skills } from '../components/Skills'
import { Words } from '../components/Words'
import { contact, education, experience, languages } from '../data/profile'
import { ui } from '../i18n'
import { Link, useLang } from '../lib/router'
import { Photo } from './Home'

export default function About() {
  const { t } = useLang()
  return (
    <>
      <section className="about">
        <Photo />
        <div className="about-tx">
          <Words as="h1" text={t(ui.aboutTitle)} />
          <p className="big">{t(ui.aboutLead)}</p>
          <p>{t(ui.aboutMore)}</p>
          <p className="btns"><a className="btn" href={contact.cv.fr} download><Icon n="down" />{t(ui.cvFr)}</a><a className="btn line" href={contact.cv.en} download><Icon n="down" />{t(ui.cvEn)}</a></p>
        </div>
      </section>

      <Melt way="in" />
      <section className="philo" aria-labelledby="philo">
        <Words as="h2" id="philo" text={t(ui.philosophy)} />
        <ul>{ui.philo.map((x) => <li key={x.t.fr}><h3>{t(x.t)}</h3><p>{t(x.d)}</p></li>)}</ul>
      </section>

      <Melt way="out" />
      <section className="path">
        <div>
          <Words text={t(ui.experience)} />
          <ol>{experience.map((x) => <li key={x.place}><p className="path-w">{x.when}</p><h3>{t(x.role)}</h3><p>{x.place}</p></li>)}</ol>
        </div>
        <div>
          <Words text={t(ui.education)} />
          <ol>{education.map((x) => <li key={x.place}><p className="path-w">{t(x.when)}</p><h3>{t(x.what)}</h3><p>{x.place}</p></li>)}</ol>
          <Words text={t(ui.languages)} />
          <dl className="langs">{languages.map((x) => <div key={x.n.fr}><dt>{t(x.n)}</dt><dd>{t(x.l)}</dd></div>)}</dl>
          <Words text={t(ui.qualities)} />
          <p>{t(ui.qualitiesText)}</p>
        </div>
      </section>

      <Skills />
      <section className="out"><Link to="contact" className="big-link"><span>{t(ui.contactTitle)}</span><Icon n="go" /></Link></section>
    </>
  )
}
