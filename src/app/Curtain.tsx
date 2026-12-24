import { useEffect, useRef } from 'react'
import { colour, dots, smooth } from '../components/Melt'

/**
 * Page transition: the page dissolves into its own background from the bottom up, carried by a wave of dots. The name of the
 * destination appears, then the new page comes out of the dots the same way. No flash: the background colour never changes.
 */
type Dest = { label: string }
type Api = { cover: (d: Dest) => Promise<void>; open: () => Promise<void> }
let api: Api | null = null
export const curtain: Api = {
  cover: async (d) => { await api?.cover(d) },
  open: async () => { await api?.open() },
}

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)

export function Curtain() {
  const box = useRef<HTMLDivElement>(null), sheet = useRef<HTMLCanvasElement>(null), word = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const cv = sheet.current!, c = cv.getContext('2d')!
    let ground = '', ink = ''
    /** Runs `f` from 0 to 1. The timer ends it even when the page is in the background and gets no frames. */
    const run = (ms: number, f: (t: number) => void) => new Promise<void>((done) => {
      const t0 = performance.now()
      let raf = 0
      const end = setTimeout(() => { cancelAnimationFrame(raf); f(1); done() }, ms)
      const step = (now: number) => { const t = Math.max(0, (now - t0) / ms); if (t >= 1) { clearTimeout(end); f(1); done(); return } f(t); raf = requestAnimationFrame(step) }
      raf = requestAnimationFrame(step)
    })
    /** `amount` says, for each height, how far the page is covered: dots of the ground colour close over it, others pass and vanish. */
    const paint = (amount: (y: number) => number) => {
      const w = cv.width, h = cv.height, pitch = Math.max(24, w / 44), at = (y: number) => Math.min(1, Math.max(0, amount(y)))
      c.clearRect(0, 0, w, h)
      dots(c, w, h, pitch, ground, (y) => 0.76 * smooth(at(y) * 1.5))
      dots(c, w, h, pitch, ink, (y) => 0.3 * Math.sin(Math.PI * at(y)) ** 2)
    }
    api = {
      async cover(d) {
        cv.width = innerWidth; cv.height = innerHeight; ground = colour('ground'); ink = colour('dots')
        word.current!.textContent = d.label
        word.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 380, fill: 'both' })
        box.current!.hidden = false
        await run(620, (t) => paint((y) => ease(t) * 2 - (1 - y)))
      },
      async open() {
        word.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' })
        await run(620, (t) => paint((y) => 1 - (ease(t) * 2 - (1 - y))))
        box.current!.hidden = true
      },
    }
    return () => { api = null }
  }, [])

  return (
    <div className="curtain" ref={box} hidden aria-hidden="true">
      <canvas ref={sheet} />
      <p ref={word} />
    </div>
  )
}
