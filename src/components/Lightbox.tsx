import { createContext, useContext, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { alts } from '../data/alts'
import { ui } from '../i18n'
import { lockScroll } from '../lib/motion'
import { useLang } from '../lib/router'
import { Visual, img, src } from './Pic'

const Ctx = createContext<(id: string) => void>(() => {})

/** Opens an original visual full screen; a second step shows it at actual size, to be dragged like a sheet of paper. */
export function Lightbox({ ids, children }: { ids: string[]; children: ReactNode }) {
  const { t } = useLang()
  const box = useRef<HTMLDialogElement>(null), pan = useRef<HTMLDivElement>(null), from = useRef<Element | null>(null)
  const [id, setId] = useState<string | null>(null)
  const [real, setReal] = useState(false)
  const drag = useRef<{ x: number; y: number; l: number; t: number; moved: boolean } | null>(null)
  const go = (n: number) => { setReal(false); setId((c) => ids[(ids.indexOf(c!) + n + ids.length) % ids.length]!) }

  useEffect(() => {
    const d = box.current!
    if (id && !d.open) { from.current = document.activeElement; d.showModal(); lockScroll(true) }
    if (!id && d.open) d.close()
  }, [id])
  const closed = () => { setId(null); setReal(false); lockScroll(false); (from.current as HTMLElement | null)?.focus({ preventScroll: true }) }
  useEffect(() => () => lockScroll(false), [])

  const zoom = (e: { clientX: number; clientY: number }) => {
    if (drag.current?.moved) { drag.current = null; return }
    const p = pan.current!, b = p.querySelector('img')!.getBoundingClientRect()
    const fx = (e.clientX - b.left) / b.width, fy = (e.clientY - b.top) / b.height
    setReal((r) => !r)
    if (!real) requestAnimationFrame(() => { p.scrollLeft = fx * p.scrollWidth - p.clientWidth / 2; p.scrollTop = fy * p.scrollHeight - p.clientHeight / 2 })
  }
  const down = (e: PointerEvent) => { drag.current = e.pointerType === 'mouse' && real ? { x: e.clientX, y: e.clientY, l: pan.current!.scrollLeft, t: pan.current!.scrollTop, moved: false } : null }
  const move = (e: PointerEvent) => {
    const g = drag.current
    if (!g || !e.buttons) return
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 5) g.moved = true
    pan.current!.scrollLeft = g.l - (e.clientX - g.x); pan.current!.scrollTop = g.t - (e.clientY - g.y)
  }

  const m = id ? img(id) : null
  return (
    <Ctx.Provider value={setId}>
      {children}
      <dialog className="lb" ref={box} data-lenis-prevent aria-label={id && alts[id] ? t(alts[id]) : ''} onClose={closed} onKeyDown={(e) => { if (ids.length > 1 && !real) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) } }}>
        {id && m && (
          <>
            <div className={`lb-pan ${real ? 'real' : ''}`} ref={pan} onPointerDown={down} onPointerMove={move} onDragStart={(e) => e.preventDefault()}>
              <img key={id} src={src(id, 9999)} srcSet={real ? undefined : m.s.map((w) => `/m/${id}-${w}.webp ${w}w`).join(', ')} sizes="96vw" width={m.w} height={m.h} alt={alts[id] ? t(alts[id]) : ''} onClick={zoom} style={real ? { width: Math.max(m.s.at(-1)!, 1400) } : undefined} />
            </div>
            <div className="lb-bar">
              {ids.length > 1 && <><button type="button" onClick={() => go(-1)}>{t(ui.prev)}</button><button type="button" onClick={() => go(1)}>{t(ui.nextImg)}</button></>}
              <button type="button" onClick={() => { const r = pan.current!.getBoundingClientRect(); drag.current = null; zoom({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }) }}>{t(real ? ui.zoomOut : ui.zoomIn)}</button>
              <button type="button" onClick={() => setId(null)}>{t(ui.close)}</button>
            </div>
          </>
        )}
      </dialog>
    </Ctx.Provider>
  )
}

/** A visual inside a case study, shown whole. Opens full screen. */
export function Zoomable({ id, sizes, eager }: { id: string; sizes?: string; eager?: boolean }) {
  const { t } = useLang()
  const open = useContext(Ctx)
  return (
    <button type="button" className="zoomable" data-cursor={t(ui.zoom)} onClick={() => open(id)}>
      <Visual id={id} sizes={sizes} eager={eager} /><span className="sr">{t(ui.zoom)}</span>
    </button>
  )
}
