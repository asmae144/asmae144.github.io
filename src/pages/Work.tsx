import { useLayoutEffect, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Card } from '../components/Card'
import { Icon } from '../components/Icon'
import { MotionToggle, Pic, ratio } from '../components/Pic'
import { Words } from '../components/Words'
import { discipline, disciplines } from '../data/disciplines'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { ui } from '../i18n'
import { Flip, finePointer, gsap, reduced, ScrollTrigger } from '../lib/motion'
import { Link, useLang, useRouter } from '../lib/router'

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Index view: titles only, with the cover following the pointer */
function Index({ list }: { list: Project[] }) {
  const { t } = useLang()
  const float = useRef<HTMLDivElement>(null)
  const [hot, setHot] = useState<Project | null>(null)
  useEffect(() => {
    if (!finePointer() || reduced()) return
    const x = gsap.quickTo(float.current, 'x', { duration: 0.45, ease: 'power3' }), y = gsap.quickTo(float.current, 'y', { duration: 0.45, ease: 'power3' })
    const f = (e: PointerEvent) => { x(Math.min(e.clientX + 28, innerWidth - 380)); y(Math.min(e.clientY - 120, innerHeight - 300)) }
    addEventListener('pointermove', f, { passive: true })
    return () => removeEventListener('pointermove', f)
  }, [])
  return (
    <>
      <ul className="index" onPointerLeave={() => setHot(null)}>
        {list.map((p) => (
          <li key={p.slug}>
            <Link to="project" param={p.slug} onPointerEnter={() => setHot(p)}>
              <Icon n={p.d} /><span className="index-t">{t(p.title)}</span><span className="index-d">{t(discipline(p.d)!.name)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`index-float ${hot ? 'on' : ''}`} ref={float} aria-hidden="true">{hot && <Pic key={hot.slug} id={hot.cover} sizes="340px" alt="" />}</div>
    </>
  )
}

export default function Work() {
  const { t } = useLang()
  const { query, setQuery } = useRouter()
  const q = new URLSearchParams(query)
  const d = discipline(q.get('d') ?? '')?.id
  const index = q.get('v') === 'index'
  const list = d ? projects.filter((p) => p.d === d) : projects
  const grid = useRef<HTMLDivElement>(null), before = useRef<Flip.FlipState | null>(null), first = useRef(true)

  const go = (next: { d?: string; v?: string }) => {
    if (grid.current && !reduced()) before.current = Flip.getState(grid.current.querySelectorAll('.card'))
    const n = new URLSearchParams()
    const nd = 'd' in next ? next.d : d, nv = 'v' in next ? next.v : index ? 'index' : undefined
    if (nd) n.set('d', nd)
    if (nv) n.set('v', nv)
    setQuery(n.toString())
  }

  // The remaining visuals slide to their new place instead of jumping.
  useLayout(() => {
    const s = before.current
    before.current = null
    // Only the first view opens with shutters; after that, a filter shows its visuals at once.
    if (first.current) first.current = false
    else grid.current?.querySelectorAll<HTMLElement>('[data-rv]').forEach((e) => { e.dataset.in = '' })
    if (s && grid.current) {
      Flip.from(s, {
        targets: grid.current.querySelectorAll('.card'), duration: 0.65, ease: 'power3.inOut', scale: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.2, clearProps: 'all' }),
        onComplete: () => ScrollTrigger.refresh(),
      })
    }
  }, [d, index])

  return (
    <section className="work">
      <div className="head"><Words as="h1" text={t(ui.workTitle)} /><p>{t(ui.workText)}</p></div>
      <div className="tools-bar">
        <div className="filters" role="group" aria-label={t(ui.filter)}>
          <button type="button" className="chip-b" aria-pressed={!d} onClick={() => go({ d: undefined })}>{t(ui.all)}</button>
          {disciplines.map((x) => <button key={x.id} type="button" className="chip-b" aria-pressed={d === x.id} onClick={() => go({ d: d === x.id ? undefined : x.id })}><Icon n={x.id} />{t(x.short)}</button>)}
        </div>
        <div className="views" role="group" aria-label={t(ui.view)}>
          <button type="button" aria-pressed={!index} onClick={() => go({ v: undefined })}>{t(ui.viewSheet)}</button>
          <button type="button" aria-pressed={index} onClick={() => go({ v: 'index' })}>{t(ui.viewIndex)}</button>
        </div>
      </div>
      <p className="count" role="status">{list.length} {t(list.length > 1 ? ui.results : ui.resultsOne)}</p>
      {index ? <Index list={list} /> : (
        <div className="sheet" ref={grid}>
          {list.map((p, i) => <Card key={p.slug} p={p} as="h2" sub={false} eager={i < 3} sizes={`(max-width: 700px) 92vw, ${Math.round(Math.min(ratio(p.cover) * 24, 92))}vw`} />)}
          <i style={{ '--r': 6 } as CSSProperties} />
        </div>
      )}
      {!index && <MotionToggle />}
    </section>
  )
}
