import { useEffect, useRef, useState } from 'react'
import media from '../data/media.json'
import { alts } from '../data/alts'
import type { Project } from '../data/types'
import { ui } from '../i18n'
import { previews, reduced, usePreviews } from '../lib/motion'
import { useLang } from '../lib/router'

type Entry = { w: number; h: number; s: number[]; c: string }
export const img = (id: string) => (media as unknown as Record<string, Entry>)[id]!
export const src = (id: string, width: number) => { const m = img(id); return `/m/${id}-${m.s.find((s) => s >= width) ?? m.s.at(-1)}.webp` }
export const ratio = (id: string) => { const m = img(id); return m.w / m.h }

/** An original visual at its natural proportions. The browser picks the lightest file that stays sharp. */
export function Pic({ id, sizes = '100vw', eager, alt, className }: { id: string; sizes?: string; eager?: boolean; alt?: string; className?: string }) {
  const { t } = useLang()
  const m = img(id)
  return (
    <img
      className={className} src={src(id, 900)} srcSet={m.s.map((w) => `/m/${id}-${w}.webp ${w}w`).join(', ')} sizes={sizes}
      width={m.w} height={m.h} alt={alt ?? (alts[id] ? t(alts[id]) : '')}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async"
    />
  )
}

/** A project visual: the original picture, whole and in its own colours. It opens like a pair of shutters when it enters the screen. */
export function Visual({ id, sizes, eager }: { id: string; sizes?: string; eager?: boolean }) {
  return <span className="cover" data-rv="shut"><Pic id={id} sizes={sizes} eager={eager} /></span>
}

/** Cover of a project. Films play a short silent extract while they are on screen. */
export function Cover({ p, sizes, eager }: { p: Project; sizes?: string; eager?: boolean }) {
  const { t } = useLang()
  const on = usePreviews()
  const box = useRef<HTMLDivElement>(null), video = useRef<HTMLVideoElement>(null)
  const [seen, setSeen] = useState(false), [live, setLive] = useState(false)
  // This extract opens on half a second of black: it plays from the first picture.
  const from = p.film === 'hammam' ? 0.5 : 0

  useEffect(() => {
    if (!p.film || !box.current || reduced()) return
    const io = new IntersectionObserver(([e]) => setSeen(e!.isIntersecting), { threshold: 0.45 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [p.film])
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (seen && on) v.play().catch(() => setLive(false)); else v.pause()
  }, [seen, on])

  return (
    <div className="cover" data-rv="shut" ref={box}>
      <Pic id={p.cover} sizes={sizes} eager={eager} alt={alts[p.cover] ? undefined : t({ fr: `Image du film ${t(p.title)}`, en: `Frame from the film ${t(p.title)}` })} />
      {p.film && seen !== null && (
        <video
          ref={video} className={live ? 'live' : ''} src={seen || live ? `/v/${p.film}-loop.mp4${from ? `#t=${from}` : ''}` : undefined} muted loop={!from} playsInline preload="none" tabIndex={-1} aria-hidden="true"
          onPlaying={() => setLive(true)} onEnded={(e) => { e.currentTarget.currentTime = from; void e.currentTarget.play().catch(() => {}) }}
        />
      )}
    </div>
  )
}

/** Stops every moving extract at once */
export function MotionToggle({ className = '' }: { className?: string }) {
  const { t } = useLang()
  const on = usePreviews()
  return (
    <button type="button" className={`motion-toggle ${className}`} onClick={() => previews.toggle()}>
      <svg viewBox="0 0 16 16" aria-hidden="true">{on ? <path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z" /> : <path d="M3 1.500L14 8 3 14.500z" />}</svg>
      {t(on ? ui.pauseMotion : ui.playMotion)}
    </button>
  )
}
