import type { CSSProperties } from 'react'
import { discipline } from '../data/disciplines'
import type { Project } from '../data/types'
import { ui } from '../i18n'
import { Link, useLang } from '../lib/router'
import { Icon } from './Icon'
import { Cover, ratio } from './Pic'

type Props = { p: Project; sizes?: string; sub?: boolean; kind?: boolean; eager?: boolean; as?: 'h2' | 'h3'; style?: CSSProperties; className?: string }

/** Project card */
export function Card({ p, sizes, sub = true, kind = true, eager, as: H = 'h3', style, className = '' }: Props) {
  const { t } = useLang()
  return (
    <article className={`card ${className}`} data-slug={p.slug} data-d={p.d} data-cursor={t(ui.openDiscipline)} style={{ '--r': ratio(p.cover).toFixed(4), ...style } as CSSProperties}>
      <Cover p={p} sizes={sizes} eager={eager} />
      <div className="card-tx">
        <H><Link to="project" param={p.slug} className="stretch">{t(p.title)}</Link></H>
        {kind && <p className="card-d"><Icon n={p.d} />{t(discipline(p.d)!.name)}</p>}
        {sub && <p className="card-s">{t(p.sub)}</p>}
      </div>
    </article>
  )
}
