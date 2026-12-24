import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useSyncExternalStore } from 'react'

const browser = typeof window !== 'undefined'
if (browser) gsap.registerPlugin(ScrollTrigger, Flip)
export { Flip, gsap, ScrollTrigger }

export const reduced = () => browser && matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => browser && matchMedia('(hover: hover) and (pointer: fine)').matches

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null
export function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return
    const l = (lenis = new Lenis({ lerp: 0.12 }))
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null }
  }, [])
}
export function scrollTo(target: number | HTMLElement, immediate = false) {
  if (lenis) lenis.scrollTo(target, { immediate, force: true, offset: typeof target === 'number' ? 0 : -90 })
  else if (typeof target === 'number') window.scrollTo(0, target)
  else target.scrollIntoView({ block: 'start' })
}
/** Overlays freeze the page behind them */
export function lockScroll(on: boolean) {
  if (on) lenis?.stop(); else lenis?.start()
  document.documentElement.classList.toggle('locked', on)
}

/* ---------- Moving previews: one switch for the whole site ---------- */
let playing = true
const subs = new Set<() => void>()
export const previews = {
  toggle() { playing = !playing; subs.forEach((f) => f()) },
  get on() { return playing },
}
export const usePreviews = () =>
  useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => playing, () => true)
