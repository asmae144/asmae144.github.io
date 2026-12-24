import { useEffect, useRef } from 'react'
import { Icon } from '../components/Icon'
import { Melt } from '../components/Melt'
import { MotionToggle } from '../components/Pic'
import { Words } from '../components/Words'
import { discipline, disciplines } from '../data/disciplines'
import { inDiscipline } from '../data/projects'
import { ui } from '../i18n'
import { finePointer, gsap, reduced } from '../lib/motion'
import { Link, useLang, useRouter } from '../lib/router'
import { stages } from './stages'

export default function Discipline() {
  const { t } = useLang()
  const { route } = useRouter()
  // Stays stable while the page leaves
  const d = useRef(discipline(route.param!)!).current
  const list = inDiscipline(d.id)
  const next = disciplines[(disciplines.indexOf(d) + 1) % disciplines.length]!
  const Stage = stages[d.stage]
  const head = useRef<HTMLElement>(null)

  // The large icon follows the pointer from a distance.
  useEffect(() => {
    if (reduced() || !finePointer()) return
    const el = head.current!, icon = el.querySelector('.head-icon')
    const x = gsap.quickTo(icon, 'x', { duration: 1, ease: 'power3' }), y = gsap.quickTo(icon, 'y', { duration: 1, ease: 'power3' })
    const f = (e: PointerEvent) => { x((e.clientX / innerWidth - 0.5) * -28); y((e.clientY / innerHeight - 0.5) * -20) }
    el.addEventListener('pointermove', f)
    return () => { el.removeEventListener('pointermove', f); gsap.killTweensOf(icon) }
  }, [])

  return (
    <div className="disc" data-stage={d.stage}>
      <header className="disc-head" ref={head}>
        <Icon n={d.id} className="head-icon" />
        <Words as="h1" text={t(d.name)} />
        <p className="disc-line">{t(d.line)}</p>
        <p className="disc-text">{t(d.text)}</p>
      </header>
      <Melt way="out" />
      <Stage list={list} />
      {list.some((p) => p.film) && <div className="disc-motion"><MotionToggle /></div>}
      <Melt way="in" />
      <Link to="discipline" param={next.id} className="next-d">
        <span className="next-k">{t(ui.nextDiscipline)}</span><span className="next-t">{t(next.name)}</span><Icon n={next.id} />
      </Link>
    </div>
  )
}
