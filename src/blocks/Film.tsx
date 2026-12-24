import { useEffect, useRef, useState } from 'react'
import { img, src } from '../components/Pic'
import type { L } from '../data/types'
import { ui } from '../i18n'
import { useLang } from '../lib/router'
import { scrollTo } from '../lib/motion'

/** Moments used in the storyboards, in seconds */
export const times: Record<string, number[]> = {
  blossom: [9.1, 16.4, 20.1, 23.7, 27.4, 34.7],
  glasses: [5, 7, 11, 13, 17.05, 19.06],
  transition: [5.3, 7.4, 11.7, 18.06, 22.3, 28.7],
  cost: [10.6, 17.7, 38.9, 67.2, 81.3, 95.4, 102.5, 109],
  trait: [6.4, 16.3, 26.3, 28.2, 42.1, 48.1],
  ensad: [7, 11.4, 21, 25.4, 32.7, 38.9, 44.1, 58.5],
  hammam: [5.5, 12, 25.4, 26.9, 29.9, 31.5],
}
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
/** Storyboard frames ask the player to jump to their moment */
export const seekFilm = (id: string, at: number) => window.dispatchEvent(new CustomEvent('film', { detail: { id, at } }))

export function Film({ id, title, poster, vertical }: { id: string; title: L; poster: string; vertical?: boolean }) {
  const { t } = useLang()
  const v = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null)
  const [s, set] = useState({ started: false, playing: false, muted: false, at: 0, len: 0, error: false })
  const up = (x: Partial<typeof s>) => set((o) => ({ ...o, ...x }))
  const m = img(poster)

  const play = () => { v.current!.play().catch(() => { /* reported by onError, or blocked until the next click */ }) }
  const toggle = () => { if (v.current!.paused) play(); else v.current!.pause() }

  useEffect(() => {
    const f = (e: Event) => {
      const d = (e as CustomEvent<{ id: string; at: number }>).detail
      if (d.id !== id) return
      scrollTo(box.current!)
      const el = v.current!, go = () => { el.currentTime = d.at; play() }
      if (el.readyState >= 1) go(); else { el.addEventListener('loadedmetadata', go, { once: true }); el.load() }
      box.current!.focus({ preventScroll: true })
    }
    addEventListener('film', f)
    return () => removeEventListener('film', f)
  }, [id])
  // Never leave sound playing behind the visitor
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e!.isIntersecting) v.current?.pause() })
    io.observe(box.current!)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`film ${vertical ? 'vertical' : ''} ${s.playing ? 'playing' : ''}`} ref={box} tabIndex={-1} style={{ aspectRatio: `${m.w}/${m.h}` }}>
      <video
        ref={v} src={`/v/${id}.mp4`} poster={src(poster, 1500)} preload="none" playsInline aria-label={t(title)} onClick={toggle}
        onPlay={() => up({ playing: true, started: true, error: false })} onPause={() => up({ playing: false })} onEnded={() => up({ playing: false })}
        onTimeUpdate={(e) => up({ at: e.currentTarget.currentTime })} onLoadedMetadata={(e) => up({ len: e.currentTarget.duration })}
        onVolumeChange={(e) => up({ muted: e.currentTarget.muted })} onError={() => up({ error: true, playing: false })}
      />
      {!s.started && !s.error && (
        <button type="button" className="film-start" onClick={play} aria-label={`${t(ui.playFilm)}, ${t(title)}`}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2A48 48 0 1 1 50 98A48 48 0 1 1 50 2Z" /><path className="tri" d="M41 32L69 50L41 68Z" /></svg>
          <span>{t(ui.playFilm)}</span>
        </button>
      )}
      {s.error && <div className="film-error" role="alert"><p>{t(ui.videoError)}</p><button type="button" className="btn" onClick={() => { up({ error: false }); v.current!.load(); play() }}>{t(ui.retry)}</button></div>}
      {s.started && !s.error && (
        <div className="film-bar">
          <button type="button" onClick={toggle} aria-label={t(s.playing ? ui.pause : ui.play)}><svg viewBox="0 0 16 16" aria-hidden="true">{s.playing ? <path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z" /> : <path d="M3 1.500L14 8 3 14.500z" />}</svg></button>
          <input type="range" min={0} max={s.len || 1} step={0.1} value={s.at} aria-label={t(ui.seek)} aria-valuetext={`${clock(s.at)} / ${clock(s.len)}`} style={{ '--p': `${(s.at / (s.len || 1)) * 100}%` } as React.CSSProperties} onChange={(e) => { v.current!.currentTime = Number(e.target.value); up({ at: Number(e.target.value) }) }} />
          <span className="film-t">{clock(s.at)} / {clock(s.len)}</span>
          <button type="button" onClick={() => { v.current!.muted = !v.current!.muted }} aria-label={t(s.muted ? ui.unmute : ui.mute)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 5.500h3L8 2v12l-4-3.500H1z" />{s.muted ? <path className="ln" d="M10.500 6l4 4M14.500 6l-4 4" /> : <path className="ln" d="M10.500 5.500a3.500 3.500 0 0 1 0 5M12.500 3.500a6.500 6.500 0 0 1 0 9" />}</svg></button>
          <button type="button" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void (box.current!.requestFullscreen?.() ?? (v.current as unknown as { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.()) }} aria-label={t(ui.fullscreen)}><svg viewBox="0 0 16 16" aria-hidden="true"><path className="ln" d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" /></svg></button>
        </div>
      )}
    </div>
  )
}
