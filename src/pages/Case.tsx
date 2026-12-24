import { useRef, type CSSProperties } from 'react'
import { BlockView } from '../blocks/Blocks'
import { Card } from '../components/Card'
import { Icon } from '../components/Icon'
import { Lightbox } from '../components/Lightbox'
import { Melt } from '../components/Melt'
import { Cover, ratio } from '../components/Pic'
import { Words } from '../components/Words'
import { discipline } from '../data/disciplines'
import { nextOf, project, siblings } from '../data/projects'
import type { DisciplineId } from '../data/types'
import { factLabels, ui } from '../i18n'
import { Link, useLang, useRouter } from '../lib/router'

/** The opening of a case study follows its medium. */
const opening: Record<DisciplineId, 'screen' | 'sheet' | 'object' | 'post' | 'product'> = {
  '3d-2d': 'screen', spots: 'screen', xr: 'screen', 'ai-art': 'screen', branding: 'sheet', print: 'sheet', packaging: 'object', social: 'post', 'ui-ux': 'product',
}

export default function Case() {
  const { t } = useLang()
  const { route } = useRouter()
  const p = useRef(project(route.param!)!).current
  const d = discipline(p.d)!, next = nextOf(p), same = siblings(p)
  const [first, ...rest] = p.blocks
  const ids = p.blocks.flatMap((b) => (b.k === 'media' ? b.ids : []))
  const film = first!.k === 'film' && first!.vertical ? 'vertical' : ''

  return (
    <Lightbox ids={ids}>
      <article className="case" data-open={opening[p.d]} data-d={p.d}>
        <header className={`case-head ${film}`}>
          <Link to="discipline" param={p.d} className="case-k"><Icon n={p.d} />{t(d.name)}</Link>
          <Words as="h1" text={t(p.title)} />
          <p className="case-sub">{t(p.sub)}</p>
          <div className="case-first"><BlockView b={first!} p={p} eager /></div>
          <p className="case-intro">{t(p.intro)}</p>
          <dl className="facts">{p.facts.map((f) => <div key={f.l}><dt>{t(factLabels[f.l])}</dt><dd>{t(f.v)}</dd></div>)}</dl>
        </header>
        <div className="case-body">{rest.map((b, i) => <BlockView key={i} b={b} p={p} />)}</div>
        {same.length > 0 && (
          <section className="same" aria-labelledby="same">
            <Words id="same" text={t(ui.sameBrand)} />
            <div>{same.map((x) => <Card key={x.slug} p={x} sub={false} sizes="(max-width: 760px) 70vw, 26vw" />)}</div>
          </section>
        )}
        <Melt way="in" />
        <Link to="project" param={next.slug} className="next-p" data-cursor={t(ui.openDiscipline)} style={{ '--r': ratio(next.cover) } as CSSProperties}>
          <span className="next-k">{t(ui.next)}</span><span className="next-t">{t(next.title)}</span><Cover p={next} sizes="(max-width: 760px) 80vw, 44vw" />
        </Link>
      </article>
    </Lightbox>
  )
}
