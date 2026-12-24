import { useState } from 'react'
import { disciplines } from '../data/disciplines'
import { contact } from '../data/profile'
import type { DisciplineId } from '../data/types'
import { ui } from '../i18n'
import { useLang } from '../lib/router'
import { Icon } from './Icon'
import { Reach } from './Reach'
import { Words } from './Words'

/** Direct links first, then a message without a fake form: the choices write a real e-mail, opened in the visitor's own mail app. */
export function Composer({ as = 'h2' }: { as?: 'h1' | 'h2' }) {
  const { t, lang } = useLang()
  const [why, setWhy] = useState('project')
  const [about, setAbout] = useState<DisciplineId[]>([])
  const [copied, setCopied] = useState<'' | 'ok' | 'no'>('')

  const reason = t(ui.reasons.find((r) => r.id === why)!.t)
  const list = disciplines.filter((d) => about.includes(d.id)).map((d) => t(d.name)).join(', ')
  const sentence = `${t(ui.mailBody)} ${reason}${list ? ` ${t(ui.aboutWhat)} ${list}` : ''}.`
  const plain = (s: string) => encodeURIComponent(s.replace(/\u00a0/g, ' '))
  const subject = reason.replace(/^(un |une |le |a )/, '')
  const link = `mailto:${contact.email}?subject=${plain(`${subject[0]!.toUpperCase()}${subject.slice(1)}${list ? `${lang === 'fr' ? ' : ' : ': '}${list}` : ''}`)}&body=${plain(`${t(ui.mailHello)}\n\n${sentence}\n\n`)}`

  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied('ok') } catch { setCopied('no') }
    setTimeout(() => setCopied(''), 2600)
  }
  const toggle = (id: DisciplineId) => setAbout((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))

  return (
    <section className="contact" aria-labelledby="contact">
      <Words as={as} id="contact" text={t(ui.contactTitle)} />
      <p className="big">{t(ui.contactText)}</p>
      <Reach big />
      <div className="compose">
        <fieldset>
          <legend>{t(ui.iWant)}</legend>
          <div className="chips">
            {ui.reasons.map((r) => <label key={r.id} className="chip"><input type="radio" name="why" value={r.id} checked={why === r.id} onChange={() => setWhy(r.id)} /><span>{t(r.t)}</span></label>)}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t(ui.aboutWhat)}</legend>
          <div className="chips">
            {disciplines.map((d) => <label key={d.id} className="chip"><input type="checkbox" checked={about.includes(d.id)} onChange={() => toggle(d.id)} /><span><Icon n={d.id} />{t(d.short)}</span></label>)}
          </div>
        </fieldset>
        <div className="letter">
          <p>{t(ui.mailHello)}</p><p aria-live="polite">{sentence}</p>
          <a className="btn" href={link}>{t(ui.openMail)}</a>
        </div>
      </div>
      <dl className="direct">
        <div><dt>{t(ui.email)}</dt><dd><button type="button" className="mini" onClick={copy}>{t(ui.copy)}</button><span role="status">{copied && t(copied === 'ok' ? ui.copied : ui.copyFail)}</span></dd></div>
        <div><dt>{t(ui.place)}</dt><dd>{t(contact.place)}</dd></div>
        <div><dt>CV</dt><dd><a href={contact.cv.fr} download><Icon n="down" />{t(ui.cvFr)}</a><a href={contact.cv.en} download><Icon n="down" />{t(ui.cvEn)}</a></dd></div>
      </dl>
    </section>
  )
}
