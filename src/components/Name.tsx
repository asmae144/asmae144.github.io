import { useEffect, useRef, type CSSProperties } from 'react'
import { reduced } from '../lib/motion'

/** One word of the name, letter by letter. The number of a letter is its distance from the middle of the name: they come in that order. */
const word = (text: string, from: number) => <span>{[...text].map((c, i) => <i key={i} style={{ '--i': Math.abs(from + i - 4.9).toFixed(1) } as CSSProperties}>{c}</i>)}</span>

/**
 * The name, on one line, as wide as the page. Its small letters are one square high and stand on a line of the grid (home.css).
 * The letters rise from the middle outwards on opening; then each one gets lighter as the pointer comes close, and heavy again
 * when it leaves. Every letter keeps the width it has at rest, so the name never moves.
 */
export function Name() {
  const el = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (reduced()) return
    const h = el.current!, hero = h.closest<HTMLElement>('.hero')!, letters = [...h.querySelectorAll<HTMLElement>('i')], w = letters.map(() => 900)
    let raf = 0, before = 0, dead = false, px = -1e4, py = -1e4, spots: { x: number; y: number }[] = [], reach = 1
    const fit = () => {
      if (dead) return
      const fs = parseFloat(getComputedStyle(h).fontSize)
      letters.forEach((l) => { l.style.width = ''; l.style.fontWeight = '' })
      const wide = letters.map((l) => l.getBoundingClientRect().width / fs)
      letters.forEach((l, i) => { l.style.width = `${wide[i]!.toFixed(4)}em`; w[i] = 900 })
      reach = Math.max(130, fs * 2.5)
      measure()
    }
    const measure = () => { const b = hero.getBoundingClientRect(); spots = letters.map((l) => { const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top } }) }
    const step = (now: number) => {
      raf = 0
      const ease = 1 - Math.exp(-Math.min(0.05, (now - before) / 1000) * 10); before = now
      const b = hero.getBoundingClientRect(), x = px - b.left, y = py - b.top
      let more = false
      letters.forEach((l, i) => {
        const near = Math.max(0, 1 - Math.hypot(x - spots[i]!.x, y - spots[i]!.y) / reach), goal = 900 - 680 * near * near * (3 - 2 * near)
        const v = w[i]! + (goal - w[i]!) * ease
        if (Math.abs(goal - v) > 1) more = true
        // By steps of ten, too small to be seen: the browser prepares each weight only once.
        const shown = Math.round(v / 10) * 10
        if (shown !== Math.round(w[i]! / 10) * 10) l.style.fontWeight = String(shown)
        w[i] = v
      })
      if (more) raf = requestAnimationFrame(step)
    }
    const go = (x: number, y: number) => { px = x; py = y; if (!raf && spots.length) { measure(); before = performance.now(); raf = requestAnimationFrame(step) } }
    const move = (e: PointerEvent) => go(e.clientX, e.clientY), touch = (e: TouchEvent) => go(e.touches[0]!.clientX, e.touches[0]!.clientY), leave = () => go(-1e4, -1e4)
    void document.fonts.load("900 40px 'Unbounded Variable'").then(fit, fit)
    let width = innerWidth
    const resize = () => { if (innerWidth !== width) { width = innerWidth; fit() } else measure() }
    addEventListener('resize', resize); h.addEventListener('animationend', measure)
    hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave)
    hero.addEventListener('touchmove', touch, { passive: true }); hero.addEventListener('touchend', leave)
    return () => {
      dead = true; cancelAnimationFrame(raf); removeEventListener('resize', resize); h.removeEventListener('animationend', measure)
      hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave)
      hero.removeEventListener('touchmove', touch); hero.removeEventListener('touchend', leave)
    }
  }, [])

  return <h1 className="hero-name" ref={el} aria-label="Asmae Badaoui">{word('Asmae', 0)} {word('Badaoui', 5)}</h1>
}
