import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type PointerEvent as PE, type ReactNode } from 'react'
import { Card } from '../components/Card'
import { Cover, Visual, ratio } from '../components/Pic'
import { formula } from '../blocks/exuvie'
import type { Discipline } from '../data/disciplines'
import type { Project } from '../data/types'
import { ui } from '../i18n'
import { finePointer, gsap, reduced } from '../lib/motion'
import { Link, useLang } from '../lib/router'

/** One staging per discipline: the gallery behaves like the medium it shows. */
type Stage = ComponentType<{ list: Project[] }>

/* 3D & 2D: screens that turn in space with the pointer */
function Tilt({ children }: { children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null)
  const move = (e: PE) => {
    if (!finePointer() || reduced()) return
    const b = el.current!.getBoundingClientRect()
    gsap.to(el.current, { rotateY: ((e.clientX - b.left) / b.width - 0.5) * 16, rotateX: (0.5 - (e.clientY - b.top) / b.height) * 11, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
  }
  return <div className="tilt" ref={el} onPointerMove={move} onPointerLeave={() => gsap.to(el.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'power3.out', overwrite: 'auto' })}>{children}</div>
}
const Volume: Stage = ({ list }) => <div className="s-volume">{list.map((p) => <Tilt key={p.slug}><Card p={p} as="h2" kind={false} sizes="(max-width: 760px) 92vw, 72vw" /></Tilt>)}</div>

/* AI in Art: the sentence behind every image, then the images */
const Lab: Stage = ({ list }) => {
  const { t } = useLang()
  return (
    <div className="s-lab">
      <p className="formula">{formula.map((x, i) => <span key={x.fr}>{t(x)}{i < formula.length - 1 && <b aria-hidden="true">+</b>}</span>)}</p>
      <div className="s-lab-in">{list.map((p) => <Card key={p.slug} p={p} as="h2" kind={false} sizes="(max-width: 760px) 92vw, 60vw" />)}</div>
    </div>
  )
}

/* Branding: every identity takes over the page in turn */
const Fields: Stage = ({ list }) => {
  const { t } = useLang()
  return (
    <div className="s-fields">
      {list.map((p) => (
        <article key={p.slug} className="field" data-cursor={t(ui.openDiscipline)} style={{ '--r': ratio(p.cover) } as CSSProperties}>
          <div className="field-tx"><h2><Link to="project" param={p.slug} className="stretch">{t(p.title)}</Link></h2><p>{t(p.sub)}</p></div>
          <div className="field-im"><Visual id={p.cover} sizes="(max-width: 860px) 90vw, 55vw" /></div>
        </article>
      ))}
    </div>
  )
}

/* Commercials: a dark room, two screens of the same height */
const Cinema: Stage = ({ list }) => <div className="s-cinema">{list.map((p) => <Card key={p.slug} p={p} as="h2" kind={false} sizes="(max-width: 760px) 92vw, 66vw" />)}</div>

/* Packaging: products stand on one shelf that slides sideways */
const Shelf: Stage = ({ list }) => {
  const { t } = useLang()
  const el = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; s: number; moved: boolean } | null>(null)
  const down = (e: PE) => { if (e.pointerType === 'mouse') drag.current = { x: e.clientX, s: el.current!.scrollLeft, moved: false } }
  const move = (e: PE) => {
    const g = drag.current
    if (!g) return
    if (!e.buttons) { drag.current = null; return }
    if (Math.abs(e.clientX - g.x) > 5) g.moved = true
    if (g.moved) el.current!.scrollLeft = g.s - (e.clientX - g.x)
  }
  return (
    <div className="s-shelf" ref={el} tabIndex={0} role="region" aria-label={t(ui.selected)} onPointerDown={down} onPointerMove={move} onDragStart={(e) => e.preventDefault()} onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() } drag.current = null }}>
      {list.map((p) => <Card key={p.slug} p={p} as="h2" kind={false} sizes="(max-width: 760px) 84vw, 60vw" />)}
    </div>
  )
}

/* Print: from the hand to the road, each piece larger than the one before */
const scale = ['deux-cartes', 'gala-papeterie', 'fix-li', 'induko-africa', 'assurance-belkahia', 'agro-export-affichage']
const Wall: Stage = ({ list }) => <div className="s-wall">{[...list].sort((a, b) => scale.indexOf(a.slug) - scale.indexOf(b.slug)).map((p) => <Card key={p.slug} p={p} as="h2" kind={false} sizes="(max-width: 760px) 92vw, 80vw" />)}</div>

/* Social: a real feed, every post on its own */
const Feed: Stage = ({ list }) => {
  const { t } = useLang()
  const posts = list.flatMap((p) => p.blocks.flatMap((b) => (b.k === 'media' ? b.ids.map((id) => ({ id, p })) : [])))
  return (
    <div className="s-feed">
      <div className="profiles">
        {list.map((p) => <article key={p.slug}><h2><Link to="project" param={p.slug} className="stretch">{t(p.title)}</Link></h2><p>{t(p.sub)}</p></article>)}
      </div>
      <div className="feed">
        {posts.map(({ id, p }) => <Link key={id} to="project" param={p.slug} data-cursor={t(p.title)}><Visual id={id} sizes="(max-width: 760px) 46vw, 31vw" /></Link>)}
      </div>
    </div>
  )
}

/* UI & UX: a list stays in place while the screens scroll past it */
const Screens: Stage = ({ list }) => {
  const { t } = useLang()
  const [now, setNow] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setNow(Number((e.target as HTMLElement).dataset.i)) }), { rootMargin: '-45% 0px -45% 0px' })
    box.current!.querySelectorAll('[data-i]').forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
  return (
    <div className="s-screens" ref={box}>
      <ul>{list.map((p, i) => <li key={p.slug} className={i === now ? 'on' : ''}><h2><Link to="project" param={p.slug}>{t(p.title)}</Link></h2><p>{t(p.sub)}</p></li>)}</ul>
      <div>
        {list.map((p, i) => (
          <Link key={p.slug} to="project" param={p.slug} data-i={i} className="screen" data-cursor={t(ui.openDiscipline)} aria-label={t(p.title)} style={{ '--r': ratio(p.cover) } as CSSProperties}>
            <Visual id={p.cover} sizes="(max-width: 860px) 92vw, 60vw" />
          </Link>
        ))}
      </div>
    </div>
  )
}

/* XR: walk down the corridor until the project fills the view */
const Tunnel: Stage = ({ list }) => {
  const { t } = useLang()
  const el = useRef<HTMLDivElement>(null)
  const p = list[0]!
  useEffect(() => {
    if (reduced()) return
    const q = gsap.utils.selector(el)
    const tl = gsap.timeline({ scrollTrigger: { trigger: el.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 }, defaults: { ease: 'power1.in' } })
      .fromTo(q('.door'), { scale: (i) => 1 / (1 + i * 1.15) }, { scale: (i) => 7 / (1 + i * 1.15), duration: 1 }, 0)
      .fromTo(q('.tunnel-end'), { scale: 0.16 }, { scale: 1, duration: 1 }, 0)
      .fromTo(q('.tunnel-tx'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.16, ease: 'none' }, 0.9)
    return () => { tl.scrollTrigger?.kill(); tl.kill() }
  }, [])
  return (
    <div className="s-tunnel" ref={el}>
      <article className="tunnel-in" data-cursor={t(ui.openDiscipline)}>
        <div className="tunnel-end"><Cover p={p} sizes="100vw" eager /></div>
        {[0, 1, 2, 3, 4].map((i) => <i key={i} className="door" />)}
        <div className="tunnel-tx"><h2><Link to="project" param={p.slug} className="stretch">{t(p.title)}</Link></h2><p>{t(p.sub)}</p></div>
      </article>
    </div>
  )
}

export const stages: Record<Discipline['stage'], Stage> = { stage: Volume, lab: Lab, fields: Fields, cinema: Cinema, shelf: Shelf, wall: Wall, feed: Feed, screens: Screens, tunnel: Tunnel }
