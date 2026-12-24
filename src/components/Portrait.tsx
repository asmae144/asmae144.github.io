import { useEffect, useRef, useState } from 'react'
import { alts } from '../data/alts'
import light from '../data/portrait.json'
import type { DisciplineId } from '../data/types'
import { ui } from '../i18n'
import { reduced, usePreviews } from '../lib/motion'
import { useLang } from '../lib/router'
import { Icon } from './Icon'
import { colour, smooth } from './Melt'

/** The original photo, whole and in its own colours */
export const photo = { src: '/hero/photo.webp', width: 864, height: 1067 }
/** The same photo without its grey backdrop, in the same frame (scripts/cutout.mjs) */
const cut = { src: '/hero/cut.webp', width: 864, height: 1067 }

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(a, b), Math.max(a, v))

/**
 * The photo of the opening, cut out and set in an ivory arch. On hover the arch turns to dark burgundy, then the photo turns into a portrait
 * of round dots, whose size follows the lights and shadows of the face; a thin circle follows the pointer with a little inertia
 * and shows the photo itself, exactly in register with the dots.
 * The dots near the circle swing when it moves, then come back to their place. Holding the button, or resting a finger,
 * enlarges the circle. Without a pointer on the photo, the photo is all there is.
 * The page feels the pointer come: from far to near, the inner lines of the arch come closer to the photo, the second sentence
 * takes the weight of the first, and the badge turns faster.
 */
export function Portrait() {
  const { t } = useLang()
  const box = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null), sheet = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = box.current!, lens = ring.current!, whole = el.querySelector('img')!, pic = lens.firstElementChild as HTMLImageElement, still = reduced(), hero = el.closest<HTMLElement>('.hero')!
    const s = { x: 0, y: 0, tx: 0, ty: 0, r: 0, speed: 0, rush: 0, on: false, held: false }
    let raf = 0, before = 0, timer = 0, sx = 0, sy = 0, tap = false

    /* The dots: place, radius, distance to that place, speed */
    const cv = sheet.current!, c = cv.getContext('2d'), ink = colour('ivory')
    /** Where the photo stands in the arch: it is larger than the arch, which cuts it at the sides */
    const at0 = { x: 0, y: 0, w: 1, h: 1 }
    let n = 0, pitch = 4, scale = 1, home = new Float32Array(), size = new Float32Array(), off = new Float32Array(), pace = new Float32Array()
    const sign = (i: number, j: number) => parseInt(light.r[clamp(j, 0, light.h - 1) * light.w + clamp(i, 0, light.w - 1)]!, 36) / 35
    /** Size of the dot that stands at (u, v) of the photo, 0 to 1 */
    const at = (u: number, v: number) => {
      const x = u * light.w - 0.5, y = v * light.h - 0.5, i = Math.floor(x), j = Math.floor(y), p = x - i, q = y - j
      return (sign(i, j) * (1 - p) + sign(i + 1, j) * p) * (1 - q) + (sign(i, j + 1) * (1 - p) + sign(i + 1, j + 1) * p) * q
    }
    /** Plants the dots on a screen turned 45 degrees, for the size the photo has now */
    const plant = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !c) return
      const q = getComputedStyle(whole)
      at0.x = parseFloat(q.left); at0.y = parseFloat(q.top); at0.w = parseFloat(q.width); at0.h = parseFloat(q.height)
      // Drawn at twice the definition of an ordinary screen, so that the finest dots stay even; never more than 3.5 million pixels
      const dpr = devicePixelRatio || 1
      scale = Math.min(dpr < 2 ? dpr * 2 : dpr, 3, Math.sqrt(3.5e6 / (w * h))); cv.width = Math.round(w * scale); cv.height = Math.round(h * scale)
      // The step is a whole, even number of screen pixels: every dot is drawn the same way.
      const dx = (Math.round((clamp(at0.w / 125, 3.6, 7) * Math.SQRT2 * scale) / 2) * 2) / scale, dy = dx / 2, spots: number[] = [], sizes: number[] = []
      pitch = dx * Math.SQRT1_2
      for (let j = 0, y = dy / 2; y < h; j++, y += dy) for (let x = dx * (j % 2 ? 0.75 : 0.25); x < w; x += dx) { const r = at((x - at0.x) / at0.w, (y - at0.y) / at0.h) * 0.6 * pitch; if (r > pitch * 0.05) { spots.push(x, y); sizes.push(r) } }
      n = sizes.length; home = new Float32Array(spots); size = new Float32Array(sizes); off = new Float32Array(n * 2); pace = new Float32Array(n * 2)
      print()
    }
    /** Pushes the dots around the circle when it moves; springs bring them back. Returns true while one of them swings. */
    const swing = (dt: number, mx: number, my: number) => {
      const reach = Math.max(26, s.r * 0.85), run = Math.hypot(mx, my) || 1
      let moving = false
      for (let k = 0; k < n * 2; k += 2) {
        const dx = home[k]! - s.x, dy = home[k + 1]! - s.y, ox = off[k]!, oy = off[k + 1]!, d = Math.hypot(dx, dy) || 1
        let gx = 0, gy = 0
        if (s.r > 1 && d < s.r + reach) { const q = 1 - Math.max(0, d - s.r) / reach, f = s.rush * q * q; gx = f * (dx / d + (0.6 * mx) / run); gy = f * (dy / d + (0.6 * my) / run) }
        const vx = pace[k]! + ((gx - ox) * 190 - pace[k]! * 13) * dt, vy = pace[k + 1]! + ((gy - oy) * 190 - pace[k + 1]! * 13) * dt
        if (Math.abs(vx) + Math.abs(vy) < 0.6 && Math.abs(gx) + Math.abs(gy) + Math.abs(ox) + Math.abs(oy) < 0.06) { off[k] = off[k + 1] = pace[k] = pace[k + 1] = 0; continue }
        pace[k] = vx; pace[k + 1] = vy; off[k] = ox + vx * dt; off[k + 1] = oy + vy * dt
        moving = true
      }
      return moving
    }
    /** Draws the dots. They stop just before the circle, so that its outline stays clear on the face. */
    const print = () => {
      if (!c) return
      c.setTransform(scale, 0, 0, scale, 0, 0); c.clearRect(0, 0, el.clientWidth + 1, el.clientHeight + 1)
      c.fillStyle = ink; c.beginPath()
      for (let i = 0, k = 0; i < n; i++, k += 2) {
        const x = home[k]! + off[k]!, y = home[k + 1]! + off[k + 1]!
        let r = size[i]!
        if (s.r > 1) { const d = Math.hypot(x - s.x, y - s.y) - s.r; if (d < 5 + pitch * 2) r *= smooth((d - 5) / (pitch * 1.6)) }
        if (r > 0.15) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.2832) }
      }
      c.fill()
    }

    const step = (now: number) => {
      raf = 0
      const dt = Math.min(0.03, (now - before) / 1000), b = el.getBoundingClientRect(), goal = s.on ? clamp(b.width * 0.17, 54, 96) * (s.held ? 1.6 : 1) : 0
      before = now
      // A soft spring for the size, a little inertia for the place
      if (still) s.r = goal
      else { s.speed += ((goal - s.r) * 150 - s.speed * 18) * dt; s.r = Math.max(0, s.r + s.speed * dt) }
      // The circle stays whole inside the arch: straight sides below, half a circle above
      const R = b.width / 2, rim = s.r + 7, y0 = clamp(s.ty - b.top, 0, b.height - rim), x0 = clamp(s.tx - b.left, rim, b.width - rim)
      const far = y0 < R ? Math.hypot(x0 - R, y0 - R) : 0, k = far > R - rim ? Math.max(0, R - rim) / far : 1
      const x = R + (x0 - R) * k, y = y0 < R ? R + (y0 - R) * k : y0, e = still ? 1 : 1 - Math.exp(-dt * 9)
      const mx = (x - s.x) * e, my = (y - s.y) * e
      s.x += mx; s.y += my
      // How fast the circle goes decides how far the dots swing: at most a pitch and a half
      s.rush += (Math.min(1.5, (Math.hypot(mx, my) / dt || 0) / 420) * pitch - s.rush) * 0.25
      const swinging = !still && swing(dt, mx, my)
      print()
      const seen = s.r > 1
      lens.style.visibility = seen ? 'visible' : 'hidden'
      if (seen) {
        // The picture inside moves by exactly the opposite of the circle: it never leaves its place on the photo.
        // Both pictures sit on the same grid of screen pixels; the circle joins it too as it comes to rest.
        const D = devicePixelRatio || 1, grid = (v: number, o: number) => Math.round((v + o) * D) / D - o, slow = Math.hypot(mx, my) < 0.25
        const left = slow ? grid(s.x - s.r, b.left) : s.x - s.r, top = slow ? grid(s.y - s.r, b.top) : s.y - s.r
        const px = grid(at0.x, b.left), py = grid(at0.y, b.top)
        lens.style.width = lens.style.height = `${(s.r * 2).toFixed(1)}px`
        lens.style.transform = `translate(${left}px,${top}px)`
        pic.style.width = `${grid(at0.x + at0.w, b.left) - px}px`; pic.style.height = `${grid(at0.y + at0.h, b.top) - py}px`
        pic.style.transform = `translate(${px - left}px,${py - top}px)`
      }
      if (swinging || Math.abs(goal - s.r) + Math.abs(s.speed) > 0.2 || (seen && Math.abs(x - s.x) + Math.abs(y - s.y) > 0.1)) raf = requestAnimationFrame(step)
    }
    const wake = () => { if (!raf) { before = performance.now(); raf = requestAnimationFrame(step) } }

    /* How near the pointer is, with a little inertia. The weights go by steps, too small to be seen. */
    const [first, second] = hero.querySelectorAll<HTMLElement>('.hero-line span'), arch = hero.querySelector<HTMLElement>('.hero-arch')!
    let near = 0, goalNear = 0, rafNear = 0, last = 0, pace0 = 1, step0 = 0
    const approach = (now: number) => {
      rafNear = 0
      near += (goalNear - near) * (1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 7)); last = now
      if (Math.abs(goalNear - near) < 0.004) near = goalNear
      arch.style.setProperty('--near', near.toFixed(3))
      const rate = 1 + Math.round(near * 8) / 4, weight = Math.round(near * 30) * 20
      if (weight !== step0) { step0 = weight; first!.style.fontWeight = String(900 - weight); second!.style.fontWeight = String(300 + weight) }
      if (rate !== pace0) { pace0 = rate; hero.querySelector('.hero-turn')?.getAnimations().forEach((a) => a.updatePlaybackRate(rate)) }
      if (near !== goalNear) rafNear = requestAnimationFrame(approach)
    }
    const come = (v: number) => { goalNear = v; if (!still && !rafNear && near !== v) { last = performance.now(); rafNear = requestAnimationFrame(approach) } }
    const feel = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const b = el.getBoundingClientRect()
      come(smooth(1 - Math.hypot(Math.max(b.left - e.clientX, 0, e.clientX - b.right), Math.max(b.top - e.clientY, 0, e.clientY - b.bottom)) / (b.width * 1.15)))
    }
    const far = (e: PointerEvent) => { if (e.pointerType !== 'touch') come(0) }

    const aim = (x: number, y: number) => {
      s.tx = x; s.ty = y
      if (!s.on && s.r < 2) { const b = el.getBoundingClientRect(); s.x = x - b.left; s.y = y - b.top }
      s.on = true; if (c) hero.dataset.on = ''; wake()
    }
    const away = () => { s.on = s.held = false; delete hero.dataset.on; wake() }
    const move = (e: PointerEvent) => { if (e.pointerType !== 'touch') aim(e.clientX, e.clientY) }
    const leave = (e: PointerEvent) => { if (e.pointerType !== 'touch') away() }
    const down = (e: PointerEvent) => { if (e.pointerType !== 'touch' && e.button === 0) { s.held = true; aim(e.clientX, e.clientY) } }
    const up = () => { if (s.held) { s.held = false; wake() } }
    // Pressing and pulling moves the circle; it neither selects the page nor drags the picture.
    const keep = (e: Event) => e.preventDefault()
    // Touch: a finger that slides sideways leads the circle; a finger that rests enlarges it and moves it freely; a tap shows the
    // dots for a moment. A swipe up or down only scrolls the page.
    const tStart = (e: TouchEvent) => { if (e.touches.length > 1) return; const f = e.touches[0]!; sx = f.clientX; sy = f.clientY; tap = true; clearTimeout(timer); timer = window.setTimeout(() => { s.held = true; aim(sx, sy); come(1) }, 130) }
    const tMove = (e: TouchEvent) => {
      const f = e.touches[0]!, dx = Math.abs(f.clientX - sx), dy = Math.abs(f.clientY - sy)
      if (s.held) { if (e.cancelable) e.preventDefault() } else if (Math.hypot(dx, dy) > 9) { tap = false; clearTimeout(timer) }
      if (s.on || (dx > 9 && dx > dy)) { aim(f.clientX, f.clientY); come(1) }
    }
    const leaves = () => { away(); come(0) }
    const tEnd = () => { clearTimeout(timer); if (s.on) leaves(); else if (tap) { aim(sx, sy); come(1); timer = window.setTimeout(leaves, 1300) } }
    const tCancel = () => { clearTimeout(timer); leaves() }
    const noMenu = (e: Event) => { if (s.held) e.preventDefault() }

    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); el.addEventListener('pointerdown', down)
    el.addEventListener('mousedown', keep); el.addEventListener('dragstart', keep); el.addEventListener('contextmenu', noMenu)
    el.addEventListener('touchstart', tStart, { passive: true }); el.addEventListener('touchmove', tMove, { passive: false })
    el.addEventListener('touchend', tEnd); el.addEventListener('touchcancel', tCancel)
    for (const k of ['pointerup', 'blur']) addEventListener(k, up)
    hero.addEventListener('pointermove', feel); hero.addEventListener('pointerleave', far)
    const ro = new ResizeObserver(plant)
    ro.observe(el)
    return () => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(rafNear); clearTimeout(timer); hero.removeEventListener('pointermove', feel); hero.removeEventListener('pointerleave', far); for (const k of ['pointerup', 'blur']) removeEventListener(k, up) }
  }, [])

  return (
    <div className="hero-art">
      <div className="hero-arch"><i /><i /></div>
      <div className="hero-photo" ref={box}>
        <img {...cut} alt={t(alts.portrait!)} fetchPriority="high" decoding="async" />
        <canvas className="hero-dots" ref={sheet} aria-hidden="true" />
        <div className="hero-ring" ref={ring} aria-hidden="true"><img {...cut} alt="" /></div>
      </div>
      <Badge />
    </div>
  )
}

/**
 * The pointer of a screen, printed: round dots on a grid turned 45 degrees, smaller along its outline.
 * Dots of the same size share one path, where each dot is a round line of no length.
 */
const pointer = (() => {
  const shape = [[0, 0], [0, 16.5], [4.1, 12.9], [6.7, 19], [9.6, 17.7], [7, 11.8], [12.2, 11.8]] as const, zoom = 2.9, pitch = 4.2, sizes = new Map<number, string>()
  /** Distance to the outline, positive inside */
  const depth = (x: number, y: number) => {
    let d = Infinity, inside = false
    shape.forEach(([bx, by], i) => {
      const [ax, ay] = shape[(i || shape.length) - 1]!, k = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1)
      d = Math.min(d, Math.hypot(x - ax - k * (bx - ax), y - ay - k * (by - ay)))
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
    })
    return inside ? d : -d
  }
  for (let j = -11; j <= 11; j++) for (let i = -6; i <= 6; i++) {
    const x = (i + (j & 1) / 2) * pitch * Math.SQRT2, y = j * pitch * Math.SQRT1_2, r = Math.round(clamp((depth(x / zoom + 5.2, y / zoom + 9.2) + 0.75) / 1.9, 0, 1) * 5) / 2
    if (r) sizes.set(r, `${sizes.get(r) ?? ''}M${(66 + x).toFixed(1)} ${(66 + y).toFixed(1)}h0`)
  }
  return [...sizes]
})()

/**
 * A round badge that turns slowly on the edge of the arch. It repeats the role written next to it, so screen readers skip it.
 * It stops with the previews. While a discipline of the bar is pointed at, its icon takes the place of the pointer.
 */
function Badge() {
  const { t } = useLang()
  const on = usePreviews(), el = useRef<HTMLDivElement>(null)
  const [pick, setPick] = useState<{ id: DisciplineId; on: boolean }>({ id: 'ui-ux', on: false })
  useEffect(() => {
    const bar = el.current!.closest('.hero')!.querySelector('.hero-nav')!
    const show = (e: Event) => { const id = (e.target as Element).closest<HTMLElement>('[data-d]')?.dataset.d as DisciplineId | undefined; if (id && (e as PointerEvent).pointerType !== 'touch') setPick({ id, on: true }) }
    const hide = () => setPick((p) => (p.on ? { ...p, on: false } : p))
    const list = [['pointerover', show], ['focusin', show], ['pointerleave', hide], ['focusout', hide]] as const
    for (const [k, f] of list) bar.addEventListener(k, f)
    return () => { for (const [k, f] of list) bar.removeEventListener(k, f) }
  }, [])
  return (
    <div className="hero-badge" ref={el} aria-hidden="true" data-still={on ? undefined : ''} data-pick={pick.on ? '' : undefined}>
      <svg className="hero-turn" viewBox="0 0 132 132">
        <path id="hero-way" fill="none" d="M18 66a48 48 0 0 1 96 0a48 48 0 0 1-96 0" />
        {['25%', '75%'].map((o) => <text key={o} textAnchor="middle"><textPath href="#hero-way" startOffset={o}>{t(ui.role)}</textPath></text>)}
        <circle cx="13.500" cy="66" r="2.200" /><circle cx="118.500" cy="66" r="2.200" />
      </svg>
      <svg className="hero-pointer" viewBox="0 0 132 132">{pointer.map(([size, d]) => <path key={size} d={d} strokeWidth={size * 2} />)}</svg>
      <Icon n={pick.id} />
    </div>
  )
}
