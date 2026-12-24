import { useEffect, useRef } from 'react'
import { reduced } from '../lib/motion'
import { onTheme } from '../lib/theme'

/** A colour of base.css, as it is in the current theme */
export const colour = (name: 'ground' | 'dots' | 'tile' | 'lit' | 'grid' | 'ivory') => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()
const clamp = (v: number) => Math.min(1, Math.max(0, v))
export const smooth = (t: number) => { const x = clamp(t); return x * x * (3 - 2 * x) }

/** Rows of round dots on a screen turned 45 degrees. `radius` is a share of the pitch: at 0.5 the dots touch, from 0.71 they cover everything. */
export function dots(c: CanvasRenderingContext2D, w: number, h: number, pitch: number, fill: string, radius: (y: number) => number) {
  const dx = pitch * Math.SQRT2, dy = pitch * Math.SQRT1_2
  c.fillStyle = fill
  for (let j = 0, y = 0; y <= h + dy; j++, y = j * dy) {
    const r = pitch * radius(y / h)
    if (r < 0.35) continue
    c.beginPath()
    for (let x = j % 2 ? dx / 2 : 0; x <= w + dx / 2; x += dx) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.2832) }
    c.fill()
  }
}

/**
 * Passage between two sections, drawn in the empty margin that separates them: a wave of dots that grows while the visitor
 * scrolls, travels up, then dissolves. 'in' stands before a section, 'out' after it.
 */
export function Melt({ way }: { way: 'in' | 'out' }) {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const cv = el.current!.firstElementChild as HTMLCanvasElement, c = cv.getContext('2d')!
    let ink = colour('dots')
    let seen = false, raf = 0, last = -1
    const draw = () => {
      raf = 0
      const w = cv.offsetWidth, h = cv.offsetHeight, d = Math.min(devicePixelRatio || 1, 2)
      // 0 when the passage enters at the bottom of the screen, 1 when it leaves at the top
      const p = reduced() ? 0.5 : clamp(1 - (cv.getBoundingClientRect().top + h) / (innerHeight + h))
      if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); last = -1 }
      if (Math.abs(p - last) < 0.002) return
      last = p
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h)
      const size = 0.44 * Math.sin(Math.PI * p) ** 0.7, at = 0.95 - 0.9 * p
      dots(c, w, h, w < 700 ? 11 : 15, ink, (y) => size * Math.exp(-(((y - at) / 0.3) ** 2)) * smooth(y / 0.12) * smooth((1 - y) / 0.12))
    }
    const ask = () => { if (seen && !raf) raf = requestAnimationFrame(draw) }
    const io = new IntersectionObserver(([e]) => { seen = e!.isIntersecting; ask() })
    io.observe(cv)
    const off = onTheme(() => { ink = colour('dots'); last = -1; if (seen) draw() })
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask)
    return () => { off(); io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', ask); removeEventListener('resize', ask) }
  }, [])
  return <div className={`melt melt-${way}`} ref={el} aria-hidden="true"><canvas /></div>
}
