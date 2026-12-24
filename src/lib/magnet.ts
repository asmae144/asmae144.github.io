import { finePointer, reduced } from './motion'

/** These lean as a whole. */
const WHOLE = '.btn,.chip-b,.chip,.tools button,.mini,.burger,.big-link,.motion-toggle,.to-top,.bar-nav a,.lang a,.theme,.bar .brand,.foot li a,.reach:not(.big-reach) a,.seen a,.direct a,.case-k,.lb-bar button'
/** These share their borders with their neighbours: only what they contain leans. */
const CELL = '.hero-nav a,.big-reach a,.menu-d a'
/** Distance at which the pointer starts to be felt, in pixels */
const NEAR = 30

const clamp = (v: number, m: number) => Math.min(m, Math.max(-m, v))
type Item = { parts: HTMLElement[]; own: boolean; x: number; y: number; tx: number; ty: number }

/** Buttons and links lean a few pixels towards the pointer when it comes close, then go back to their place. */
export function magnet() {
  if (!finePointer() || reduced()) return () => {}
  const live = new Map<HTMLElement, Item>()
  let all: HTMLElement[] = [], read = 0, px = -1e4, py = -1e4, moved = false, raf = 0

  const aim = () => {
    const now = performance.now()
    if (now - read > 400) { read = now; all = [...document.querySelectorAll<HTMLElement>(`${WHOLE},${CELL}`)] }
    for (const el of all) {
      const b = el.getBoundingClientRect(), it = live.get(el)
      if (!b.width) continue
      // Measured from its place at rest
      const dx = px - (b.left + b.width / 2 - (it?.own ? it.x : 0)), dy = py - (b.top + b.height / 2 - (it?.own ? it.y : 0))
      const d = Math.hypot(Math.max(0, Math.abs(dx) - b.width / 2), Math.max(0, Math.abs(dy) - b.height / 2))
      if (d >= NEAR) { if (it) it.tx = it.ty = 0; continue }
      const pull = 1 - d / NEAR, own = !el.matches(CELL), next = it ?? { parts: own ? [el] : ([...el.children] as HTMLElement[]), own, x: 0, y: 0, tx: 0, ty: 0 }
      next.tx = clamp(dx * 0.2, 7) * pull; next.ty = clamp(dy * 0.28, 5) * pull
      if (!it) live.set(el, next)
    }
  }
  const step = () => {
    raf = 0
    if (moved) { moved = false; aim() }
    let busy = false
    live.forEach((it, el) => {
      it.x += (it.tx - it.x) * 0.16; it.y += (it.ty - it.y) * 0.16
      const rest = Math.abs(it.tx - it.x) + Math.abs(it.ty - it.y) < 0.06, home = rest && !it.tx && !it.ty
      for (const p of it.parts) p.style.translate = home ? '' : `${it.x.toFixed(2)}px ${it.y.toFixed(2)}px`
      if (home || !el.isConnected) live.delete(el)
      else if (!rest) busy = true
    })
    if (busy || moved) raf = requestAnimationFrame(step)
  }
  const wake = () => { moved = true; raf ||= requestAnimationFrame(step) }
  const move = (e: PointerEvent) => { if (e.pointerType === 'touch') return; px = e.clientX; py = e.clientY; wake() }
  const leave = () => { px = py = -1e4; wake() }
  addEventListener('pointermove', move, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)
  return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave) }
}
