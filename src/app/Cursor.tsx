import { useEffect, useRef } from 'react'
import { finePointer, gsap, reduced } from '../lib/motion'

/** A word beside the pointer. It appears over visuals only and stays inside them, so it never covers a text. */
export function Cursor() {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!finePointer() || reduced()) return
    const c = el.current!, word = c.firstElementChild as HTMLElement
    const p = { x: 0, y: 0, tx: 0, ty: 0 }
    let on = false, pic: Element | null = null
    const inside = () => { const b = pic?.getBoundingClientRect(); return b && p.tx >= b.left && p.tx <= b.right && p.ty >= b.top && p.ty <= b.bottom ? b : null }
    const follow = () => {
      const b = inside()
      if (!b) return show(false)
      const x = Math.min(p.tx + 18, Math.min(b.right, innerWidth) - word.offsetWidth - 8), y = Math.min(p.ty + 18, Math.min(b.bottom, innerHeight) - word.offsetHeight - 8)
      p.x += (x - p.x) * 0.2; p.y = Math.min(p.y + (y - p.y) * 0.2, b.bottom - word.offsetHeight - 8)
      c.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`
    }
    const show = (yes: boolean) => {
      if (yes === on) return
      on = yes
      c.classList.toggle('on', on)
      if (on) { p.x = p.tx + 16; p.y = p.ty + 16; gsap.ticker.add(follow) } else gsap.ticker.remove(follow)
    }
    const move = (e: PointerEvent) => {
      const hit = (e.target as Element).closest?.<HTMLElement>('[data-cursor]')
      p.tx = e.clientX; p.ty = e.clientY
      pic = hit?.querySelector('.cover') ?? hit?.querySelector('img') ?? null
      const over = !!inside()
      if (over) word.textContent = hit!.dataset.cursor!
      show(over)
    }
    const out = () => show(false)
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    addEventListener('click', out)
    return () => { out(); removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', out); removeEventListener('click', out) }
  }, [])
  return <div className="cursor" ref={el} aria-hidden="true"><span /></div>
}
