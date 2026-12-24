import { useEffect, useRef, type CSSProperties } from 'react'
import { Card } from '../components/Card'
import { Composer } from '../components/Composer'
import { Icon } from '../components/Icon'
import { Melt } from '../components/Melt'
import { Name } from '../components/Name'
import { MotionToggle } from '../components/Pic'
import { Portrait, photo } from '../components/Portrait'
import { Skills } from '../components/Skills'
import { Squares } from '../components/Squares'
import { Words } from '../components/Words'
import { alts } from '../data/alts'
import { disciplines } from '../data/disciplines'
import { contact } from '../data/profile'
import { inDiscipline, selected } from '../data/projects'
import { ui } from '../i18n'
import { gsap, reduced } from '../lib/motion'
import { Link, useLang } from '../lib/router'

function Hero() {
  const { t } = useLang()
  return (
    <section className="hero">
      <Squares />
      <Name />
      <Portrait />
      {/* Each sentence turns at its comma */}
      <p className="hero-line"><span>{t(ui.heroFar).replace(', ', ',\n')}</span> <span>{t(ui.heroNear).replace(', ', ',\n')}</span></p>
      <div className="hero-side">
        <p className="hero-role">{t(ui.role)}</p>
        <p>{t(ui.heroText)}</p>
        <Link to="work" className="btn">{t(ui.heroCta)}<Icon n="go" /></Link>
      </div>
      <nav className="hero-nav" aria-label={t(ui.heroPick)}>
        {disciplines.map((d, i) => <Link key={d.id} to="discipline" param={d.id} data-d={d.id} style={{ '--i': i } as CSSProperties}><Icon n={d.id} /><span>{t(d.short)}</span></Link>)}
      </nav>
    </section>
  )
}

/** One sentence printed twice, once in outline. Scrolling lays one exactly over the other. */
function Manifesto() {
  const { t } = useLang()
  const el = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (reduced()) return
    const [a, b] = el.current!.children
    const tl = gsap.timeline({ scrollTrigger: { trigger: el.current, start: 'top 95%', end: 'center 70%', scrub: 0.6 }, defaults: { ease: 'none' } })
      .fromTo(a!, { x: '-2.4vw', y: '1vh' }, { x: 0, y: 0 }, 0).fromTo(b!, { x: '2.4vw', y: '-1vh' }, { x: 0, y: 0 }, 0)
    return () => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set([a!, b!], { clearProps: 'all' }) }
  }, [])
  return (
    <section className="mani">
      <p ref={el}><span className="mani-a">{t(ui.manifesto)}</span><span className="mani-b" aria-hidden="true">{t(ui.manifesto)}</span></p>
    </section>
  )
}

const wide = ['92vw', '56vw', '42vw', '30vw', '60vw', '38vw', '52vw', '74vw']
function Selected() {
  const { t } = useLang()
  return (
    <section className="sel" aria-labelledby="sel">
      <div className="head">
        <Words as="h2" id="sel" text={t(ui.selected)} />
        <div><p>{t(ui.selectedText)}</p><MotionToggle /></div>
      </div>
      <div className="sel-grid">
        {selected.map((p, i) => <Card key={p.slug} p={p} sizes={`(max-width: 760px) 92vw, ${wide[i]}`} />)}
      </div>
      <Link to="work" className="big-link"><span>{t(ui.allProjects)}</span><Icon n="go" /></Link>
    </section>
  )
}

/** Nine panels. Each one opens on hover and leads to its discipline. */
function Nine() {
  const { t } = useLang()
  return (
    <section className="nine" aria-labelledby="nine">
      <div className="head"><Words as="h2" id="nine" text={t(ui.nineTitle)} /><p>{t(ui.nineText)}</p></div>
      <div className="fan">
        {disciplines.map((d) => {
          const n = inDiscipline(d.id).length
          return (
            <Link key={d.id} to="discipline" param={d.id}>
              <Icon n={d.id} />
              <span className="fan-name">{t(d.name)}</span>
              <span className="fan-more"><span>{t(d.line)}</span><span>{n} {t(n > 1 ? ui.projectsN : ui.project1)}</span></span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function Photo() {
  const { t } = useLang()
  return <div className="photo"><div className="cover" data-rv="shut"><img {...photo} alt={t(alts.portrait!)} loading="lazy" decoding="async" /></div></div>
}

export default function Home() {
  const { t } = useLang()
  return (
    <>
      <Hero />
      <Manifesto />
      <Selected />
      <Melt way="in" />
      <Nine />
      <Melt way="out" />
      <section className="teaser" aria-labelledby="teaser">
        <Photo />
        <div>
          <Words as="h2" id="teaser" text={t(ui.aboutTitle)} />
          <p className="big">{t(ui.aboutLead)}</p>
          <p>{t(ui.aboutMore)}</p>
          <p className="btns"><Link to="about" className="btn">{t(ui.aboutCta)}</Link><a className="btn line" href={t(contact.cv)} download><Icon n="down" />{t(ui.cv)}</a></p>
        </div>
      </section>
      <Skills />
      <Melt way="in" />
      <Composer />
    </>
  )
}
