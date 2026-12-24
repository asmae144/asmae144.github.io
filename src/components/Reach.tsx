import { contact } from '../data/profile'
import { ui } from '../i18n'
import { useLang } from '../lib/router'
import { Icon } from './Icon'

/** LinkedIn, e-mail and WhatsApp. `big` is the version of the contact page. */
export function Reach({ big = false }: { big?: boolean }) {
  const { t } = useLang()
  const ways = [
    { n: 'linkedin', label: 'LinkedIn', text: 'asmae-badaoui', href: contact.linkedin, tab: true },
    { n: 'mail', label: t(ui.email), text: contact.email, href: `mailto:${contact.email}`, tab: false },
    { n: 'whatsapp', label: t(ui.whatsapp), text: contact.phone, href: contact.whatsapp, tab: true },
  ] as const
  return (
    <ul className={big ? 'reach big-reach' : 'reach'}>
      {ways.map((w) => (
        <li key={w.n}>
          <a href={w.href} {...(w.tab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <Icon n={w.n} /><span className={big ? 'reach-k' : 'sr'}>{w.label} </span><span className="reach-v">{w.text}</span>
            {w.tab && <span className="sr"> ({t(ui.newTab)})</span>}{big && <Icon n={w.tab ? 'out' : 'go'} className="reach-go" />}
          </a>
        </li>
      ))}
    </ul>
  )
}
