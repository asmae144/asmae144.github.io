import { ui } from '../i18n'
import { Link, useLang } from '../lib/router'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="nf">
      <h1><span className="mani-a">{t(ui.nfTitle)}</span><span className="mani-b" aria-hidden="true">{t(ui.nfTitle)}</span></h1>
      <p className="big">{t(ui.nfText)}</p>
      <p className="btns"><Link to="work" className="btn">{t(ui.heroCta)}</Link><Link to="home" className="btn line">{t(ui.home)}</Link></p>
    </section>
  )
}
