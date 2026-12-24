import { useState, type CSSProperties } from 'react'
import { Zoomable } from '../components/Lightbox'
import { Pic, img, ratio } from '../components/Pic'
import { Words } from '../components/Words'
import type { Block, Project } from '../data/types'
import { ui } from '../i18n'
import { useLang } from '../lib/router'
import { Film, clock, seekFilm, times } from './Film'
import { NoiseMap } from './NoiseMap'
import { PromptLab } from './PromptLab'

type Of<K extends Block['k']> = Extract<Block, { k: K }>

const Concept = ({ on }: { on?: boolean }) => { const { t } = useLang(); return on ? <span className="tag">{t(ui.concept)}</span> : null }

const sizes: Record<Of<'media'>['layout'], string> = {
  full: '92vw', duo: '(max-width: 760px) 92vw, 46vw', offset: '(max-width: 760px) 92vw, 54vw', rail: '(max-width: 760px) 86vw, 68vw', grid: '(max-width: 760px) 92vw, 31vw', tall: '(max-width: 760px) 92vw, 56vw',
}
export function Media({ b, eager }: { b: Of<'media'>; eager?: boolean }) {
  const { t } = useLang()
  // A full-width visual never grows beyond its own pixels or the height of the screen.
  const one = b.ids.length === 1 ? { '--r': ratio(b.ids[0]!), '--w': `${img(b.ids[0]!).w}px` } as CSSProperties : undefined
  return (
    <figure className={`b-media ${b.layout}`} style={one}>
      <div className="b-media-in" {...(b.layout === 'rail' ? { tabIndex: 0, role: 'group' } : {})}>
        {b.ids.map((id) => <div key={id} style={{ '--r': ratio(id) } as CSSProperties}><Zoomable id={id} sizes={sizes[b.layout]} eager={eager} /></div>)}
      </div>
      {b.cap && <figcaption>{t(b.cap)}</figcaption>}
    </figure>
  )
}

function Frames({ b, film }: { b: Of<'frames'>; film?: string }) {
  const { t } = useLang()
  return (
    <section className={`b-frames ${b.vertical ? 'vertical' : ''}`} data-n={b.items.length}>
      <Words text={t(b.h)} />
      <ol>
        {b.items.map((f) => {
          const at = film ? times[film]?.[Number(f.id.split('-s')[1]) - 1] : undefined
          const pic = <Pic id={f.id} sizes={b.vertical ? '(max-width: 760px) 44vw, 15vw' : '(max-width: 760px) 92vw, 30vw'} alt="" />
          return (
            <li key={f.id}>
              {film && at !== undefined ? <button type="button" onClick={() => seekFilm(film, at)} data-cursor={t(ui.play)}>{pic}<span className="frame-t"><span className="sr">{t(ui.play)} </span>{clock(at)}</span></button> : pic}
              <p>{t(f.t)}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Palette({ b }: { b: Of<'palette'> }) {
  const { t } = useLang()
  const [done, setDone] = useState('')
  const copy = async (hex: string) => { try { await navigator.clipboard.writeText(hex); setDone(hex); setTimeout(() => setDone(''), 1500) } catch { /* the value stays readable on screen */ } }
  return (
    <section className="b-palette">
      <Words text={t(b.h)} />{b.p && <p>{t(b.p)}</p>}
      <ul>
        {b.colors.map((c) => (
          <li key={c.hex}><button type="button" onClick={() => copy(c.hex)} style={{ background: c.hex }}><span>{t(c.name)}</span><span role="status">{done === c.hex ? '✓ ' : ''}{c.hex.toUpperCase()}</span></button></li>
        ))}
      </ul>
    </section>
  )
}

export function BlockView({ b, p, eager }: { b: Block; p: Project; eager?: boolean }) {
  const { t } = useLang()
  switch (b.k) {
    case 'lead': return <p className="b-lead">{t(b.p)}</p>
    case 'text': return <section className="b-text"><Words text={t(b.h)}><Concept on={b.concept} /></Words><div>{b.p.map((x) => <p key={x.fr}>{t(x)}</p>)}</div></section>
    case 'media': return <Media b={b} eager={eager} />
    case 'film': return <div className="b-film"><Film id={b.id} title={b.title} poster={p.cover} vertical={b.vertical} /></div>
    case 'frames': return <Frames b={b} film={p.film} />
    case 'palette': return <Palette b={b} />
    case 'list': return <section className="b-list" data-n={b.items.length}><Words text={t(b.h)}><Concept on={b.concept} /></Words><dl>{b.items.map((i) => <div key={i.t.fr}><dt>{t(i.t)}</dt><dd>{t(i.d)}</dd></div>)}</dl></section>
    case 'flow': return <section className="b-flow"><Words text={t(b.h)}><Concept on={b.concept} /></Words><ol>{b.nodes.map((n) => <li key={n.t.fr}><h3>{t(n.t)}</h3><p>{t(n.d)}</p></li>)}</ol></section>
    case 'credits': return <section className="b-credits"><Words text={t(ui.credits)} /><div><dl>{b.rows.map((r) => <div key={r.role.fr}><dt>{t(r.role)}</dt><dd>{r.names}</dd></div>)}</dl>{b.note && <p>{t(b.note)}</p>}</div></section>
    case 'note': return <aside className="b-note"><p>{t(b.p)}</p></aside>
    case 'prompt-lab': return <PromptLab />
    case 'noise-map': return <NoiseMap />
  }
}
