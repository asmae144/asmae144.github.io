import { useEffect, useRef } from 'react'
import { previews, reduced, usePreviews } from '../lib/motion'
import { useLang } from '../lib/router'
import { onTheme } from '../lib/theme'
import { colour, smooth } from './Melt'

type Box = { l: number; t: number; r: number; b: number }
/**
 * One square: its place in screen pixels, with the lines on its left and at its top; its two neighbours on those sides; its
 * distance to the arch, from 0 to 1; whether it is calm, behind large letters or in the bar; how much light it takes; its tint at
 * rest; its turn among those that come and go; its own share of chance; the light it aims at, the light it has; what is drawn; how far its lines have come.
 */
type Square = { cell: [number, number, number, number]; west?: Square; north?: Square; far: number; calm: boolean; open: number; tint: number; turn: number; dice: number; aim: number; lit: number; v: number; there: number }

/** Opacity of the lines. Then how much light: the squares, from the faintest to the fullest; what the pointer adds, and the crest of the wave */
const LINE = 0.35, FAINT = 0.08, FULL = 0.22, LIGHT = 0.36, CREST = 0.45
/** Seconds the wave of the opening takes from the arch to the farthest corner, and until its last light is out */
const SWEEP = 1.25, END = SWEEP + 2

/** A number from 0 to 1, always the same for the same square: the composition does not change from one visit to the next. */
const chance = (i: number, j: number, k: number) => {
  let h = Math.imul(i + 71, 374761393) ^ Math.imul(j + 37, 668265263) ^ Math.imul(k + 417, 1103515245)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}
const gap = (a: Box, b: Box) => Math.hypot(Math.max(a.l - b.r, b.l - a.r, 0), Math.max(a.t - b.b, b.t - a.b, 0))

/**
 * The ground of the opening: a regular grid and a mosaic of filled squares, from the menu down to the disciplines. It is dense at
 * the sides, light near the arch, pale behind large letters, and leaves the small texts alone. On opening the squares leave the
 * arch in a wave that runs to the edges; then a few of them come and go slowly, and the pointer leaves a trail of lit squares
 * that go out one after the other.
 */
export function Squares() {
  const el = useRef<HTMLCanvasElement>(null), wake = useRef(() => {}), opened = useRef(false), on = usePreviews(), { lang } = useLang()

  useEffect(() => {
    const cv = el.current!, c = cv.getContext('2d'), sheet = document.createElement('canvas'), g = sheet.getContext('2d'), hero = cv.closest<HTMLElement>('.hero')!, still = reduced()
    if (!c || !g) return
    const one = (s: string) => hero.querySelector<HTMLElement>(s)!, every = (s: string, root: ParentNode = hero) => [...root.querySelectorAll<HTMLElement>(s)]
    let low = colour('tile'), high = colour('lit'), grid = colour('grid')
    let squares: Square[] = [], spots = new Map<number, Square>(), xs: number[] = [], ys: number[] = [], side = 80, thin = 1
    let raf = 0, timer = 0, before = 0, clock = 0, seen = false, x = 0, y = 0, x0 = 0, y0 = 0, moved = false, here = false
    // The wave starts when the arch is almost in place. It plays once: a change of language does not bring it back.
    const rise = Number(one('.hero-arch').getAnimations()[0]?.currentTime ?? 1e4)
    let wave = still || opened.current ? END : Math.min(0, rise / 1000 - 0.5)

    /** Place of an element in the opening, whatever its entrance is doing */
    const place = (e: HTMLElement): Box => {
      let l = 0, t = 0
      for (let n: HTMLElement | null = e; n && n !== hero; n = n.offsetParent as HTMLElement | null) { l += n.offsetLeft; t += n.offsetTop }
      return { l, t, r: l + e.offsetWidth, b: t + e.offsetHeight }
    }
    /** Place of each line of a text */
    const lines = (e: HTMLElement): Box[] => {
      const p = place(e), b = e.getBoundingClientRect(), range = document.createRange()
      range.selectNodeContents(e)
      return [...range.getClientRects()].map((q) => ({ l: p.l + q.left - b.left, t: p.t + q.top - b.top, r: p.l + q.right - b.left, b: p.t + q.bottom - b.top }))
    }

    const plan = () => {
      const o = hero.getBoundingClientRect(), W = hero.clientWidth, H = hero.clientHeight
      const name = one('.hero-name'), size = parseFloat(getComputedStyle(name).fontSize), base = name.getBoundingClientRect().top - o.top + size * 0.875
      const arch = one('.hero-arch').getBoundingClientRect(), L = arch.left - o.left, R = (arch.width - 1) / 2, cx = L + R, cy = one('.hero-arch').offsetTop + R, feet = one('.hero-art').getBoundingClientRect().bottom - o.top, bar = place(one('.hero-nav')).t
      side = (2 * R) / +getComputedStyle(hero).getPropertyValue('--n')
      if (!(side > 8)) return
      // The columns start from the feet of the arch, the rows from the line the name stands on. Further down they meet the feet, the bar and its cells.
      xs = []; ys = []
      for (let k = -Math.ceil(L / side - 0.01); xs.length < 2 || xs.at(-1)! < W - 0.5; k++) xs.push(L + k * side)
      for (let k = -Math.ceil(base / side); base + k * side < feet - side * 0.1; k++) ys.push(base + k * side)
      ys.push(feet)
      for (const v of [bar, ...every('.hero-nav a').map((a) => place(a).t), H]) {
        const from = ys.at(-1)!, rows = (v - from) / side, m = Math.max(1, Math.round(rows))
        if (v - from < 4) continue
        // Whole rows when that hardly changes their height; otherwise the last one is cut.
        if (Math.abs(rows - m) < 0.03 * m) for (let k = 1; k <= m; k++) ys.push(from + ((v - from) * k) / m)
        else { for (let k = 1; k < rows; k++) ys.push(from + k * side); ys.push(v) }
      }

      // What the ground gives way to: the large letters, then the small texts, the button, what the menu and the bar hold
      const letters = every('i', name).map((l) => { const b = place(l), h = /[ABd]/.test(l.textContent!) ? 0.77 : l.textContent === 'i' ? 0.85 : 0.594; return { l: b.l, r: b.r, t: base - size * h, b: base + size * 0.018 } })
      for (const s of every('.hero-line span, .hero-role')) letters.push(...lines(s))
      const words = [place(one('.hero-side .btn')), ...every('.hero-side p:not(.hero-role)').flatMap(lines), ...every('.hero-nav span').map((s) => { const b = place(s); return { ...b, t: b.t - 29 } })]
      for (const s of every('.bar > .brand .mark, .bar-nav a, .bar > .lang a, .bar > .theme, .bar > .burger', document)) { const b = s.getBoundingClientRect(), p = s.matches('.bar-nav a') ? 16 : 0; if (b.width) words.push({ l: b.left + p, t: b.top + p * 0.75, r: b.right - p, b: b.bottom - p * 0.75 }) }
      const free = (q: Box, list: Box[]) => Math.min(...list.map((b) => gap(q, b)))
      /** Distance from a point to the outline of the arch, negative inside */
      const away = (px: number, py: number) => { const dx = Math.abs(px - cx) - R; return py < cy ? Math.hypot(px - cx, py - cy) - R : py > feet ? Math.hypot(Math.max(dx, 0), py - feet) : dx }

      const d = Math.min(devicePixelRatio || 1, 2), step = side / 6
      thin = Math.max(1, Math.round(d))
      cv.width = sheet.width = Math.ceil(W * d); cv.height = sheet.height = Math.ceil(H * d); cv.style.width = `${cv.width / d}px`; cv.style.height = `${cv.height / d}px`
      g.fillStyle = grid
      // The lines, on a sheet of their own, in short lengths: they fade behind the words. Where two of them cross, one takes the place of the other.
      const rule = (q: Box) => {
        const l = Math.round(q.l * d), t = Math.round(q.t * d), w = Math.round(q.r * d) - l || thin, h = Math.round(q.b * d) - t || thin
        g.globalAlpha = LINE * (0.36 + 0.64 * Math.min(smooth(free(q, words) / (side * 0.5)), smooth(free(q, letters) / (side * 0.4) + 0.2)))
        g.clearRect(l, t, w, h); g.fillRect(l, t, w, h)
      }
      for (const v of xs) if (v > 1 && v < W - 1) for (let a = 0; a < H; a += step) rule({ l: v, r: v, t: a, b: Math.min(a + step, H) })
      for (const v of ys) if (v > 1 && v < H - 1) for (let a = 0; a < W; a += step) rule({ l: a, r: Math.min(a + step, W), t: v, b: v })

      // The squares, except those that the arch hides
      squares = []; spots = new Map()
      const all: { q: Square; i: number; j: number; e: number; p: number; v: number; left: boolean; band: number }[] = []
      let D = 1
      for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
        const b = { l: Math.max(xs[i]!, 0), t: Math.max(ys[j]!, 0), r: Math.min(xs[i + 1]!, W), b: Math.min(ys[j + 1]!, H) }, w = b.r - b.l, h = b.b - b.t, mx = b.l + w / 2, my = b.t + h / 2
        if (w < 1 || h < 1 || [b.l, b.r].every((px) => [b.t, b.b].every((py) => py <= feet + 1 && away(px, py) < 2))) continue
        const l = Math.round(b.l * d), t = Math.round(b.t * d), low = my > bar, calm = low || free(b, letters) < 1, near = free(b, words) < 4
        const q: Square = { cell: [l, t, Math.round(b.r * d) - l, Math.round(b.b * d) - t], west: spots.get((i - 1) * 100 + j), north: spots.get(i * 100 + j - 1), far: Math.max(0, away(mx, my)), calm, open: near ? 0.4 : calm ? 0.55 : 1, tint: 0, turn: -1, dice: chance(i, j, 6), aim: 0, lit: 0, v: 0, there: 0 }
        D = Math.max(D, q.far); squares.push(q); spots.set(i * 100 + j, q)
        // How much of it is in sight; then 1 at the sides of the screen, 0 around its middle
        let sight = 0
        for (let k = 0; k < 16; k++) if (away(b.l + (((k % 4) + 0.5) * w) / 4, b.t + (((k >> 2) + 0.5) * h) / 4) > 0) sight += 1 / 16
        const e = smooth((Math.abs(mx - W / 2) / W - 0.12) / 0.3), p = low ? 0.3 : calm ? 0.42 : 0.24 + 0.56 * e
        if (!near && sight > 0.55 && sight * w * h > 0.28 * side * side) all.push({ q, i, j, e, p, v: chance(i, j, 1) ** (1 / p ** 1.3), left: mx < W / 2, band: low ? 4 : my > feet ? 3 : my < base ? 0 : my < (base + feet) / 2 ? 1 : 2 })
      }
      for (const q of squares) q.far /= D

      // Drawn by lot, sooner at the sides, in the same share on the left and on the right and at every height: never three in a row, nor four in a block
      const full = new Set<number>()
      for (const left of [true, false]) for (const band of [0, 1, 2, 3, 4]) {
        const part = all.filter((s) => s.left === left && s.band === band).sort((a, b) => b.v - a.v)
        if (band === 4 && part.length < 5) continue   // on one line the bar stays plain: a lone square would look like a choice
        let fixed = Math.round(part.reduce((s, q) => s + q.p, 0)), moving = Math.round(part.length * 0.13)
        for (const { q, i, j, e } of part) {
          const has = (a: number, b: number) => full.has((i + a) * 100 + j + b), run = (a: number, b: number) => { let k = 0; while (has(a * (k + 1), b * (k + 1))) k++; return k }
          if (run(-1, 0) + run(1, 0) > 1 || run(0, -1) + run(0, 1) > 1 || [-1, 1].some((a) => [-1, 1].some((b) => has(a, 0) && has(0, b) && has(a, b)))) continue
          const r = chance(i, j, 2)
          if (fixed > 0) { fixed--; q.tint = FAINT + (FULL - FAINT) * (q.calm ? 0.15 * r : e * (0.5 + 0.5 * r) + (1 - e) * (0.08 + 0.3 * r)) } else if (moving > 0) { moving--; q.turn = chance(i, j, 3) } else break
          full.add(i * 100 + j)
        }
      }
      paint()
    }

    /** From 0 to 1, back to 0, then a rest: one turn of a square that comes and goes takes 18 to 30 seconds. Without movement it is there or not. */
    const breath = (q: Square) => { if (q.turn < 0) return 0; const p = (clock / (18 + 12 * q.dice) + q.turn) % 1, v = smooth(p / 0.26) * smooth((0.7 - p) / 0.26); return still ? Math.round(v) : v }
    const paint = () => {
      // At rest a square is a shade away from the page; a square that lights up turns to bordeaux.
      const wash = (ink: string, v: number, l: number, t: number, w: number, h: number) => { if (v > 0.002) { c.fillStyle = ink; c.globalAlpha = Math.min(1, v); c.fillRect(l, t, w, h) } }
      const fill = (v: number, l: number, t: number, w: number, h: number) => { wash(low, v / FULL, l, t, w, h); wash(high, (v - FULL) / (LIGHT - FULL), l, t, w, h) }
      c.clearRect(0, 0, cv.width, cv.height)
      for (const q of squares) {
        q.v = q.tint + breath(q) * (FAINT + (q.calm ? 0.02 : 0.09) * q.dice)
        // The wave brings the lines and the tint of a square, with a light that goes out behind it.
        if (wave < END) {
          const t = wave - q.far * SWEEP - q.dice * 0.12, there = smooth(t / 0.35)
          q.there = there
          if (t <= 0) q.v = 0; else { q.v = q.v * there + Math.min(1, t / 0.09) * Math.exp(-Math.max(0, t - 0.09) * 3) * CREST * q.open * (0.4 + 0.6 * q.dice) }
        }
        q.v = Math.min(1, q.v + q.lit * LIGHT * q.open)
      }
      // A line between two squares takes the tint of the fuller one: both keep all their sides.
      for (const { cell: [l, t, w, h], west, north, v } of squares) { fill(Math.max(v, west?.v ?? 0), l, t, thin, h); fill(Math.max(v, north?.v ?? 0), l + thin, t, w - thin, thin); fill(v, l + thin, t + thin, w - thin, h - thin) }
      // The lines come over the squares, which would hide them.
      if (wave >= END) { c.globalAlpha = 1; c.drawImage(sheet, 0, 0) } else for (const q of squares) if (q.there) { c.globalAlpha = q.there; c.drawImage(sheet, ...q.cell, ...q.cell) }
    }
    const at = (list: number[], v: number) => { let k = 0; while (k < list.length - 1 && list[k + 1]! <= v) k++; return k }
    /** The pointer went from (x0, y0) to (x, y): every square on that way lights up, and some of their neighbours a little. */
    const trail = () => {
      const m = Math.max(1, Math.ceil(Math.hypot(x - x0, y - y0) / (side / 3)))
      for (let k = 1; k <= m; k++) {
        const i = at(xs, x0 + ((x - x0) * k) / m), j = at(ys, y0 + ((y - y0) * k) / m)
        for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const q = spots.get((i + a) * 100 + j + b); if (q) q.aim = Math.max(q.aim, a || b ? 0.42 * Math.max(0, chance(i + a, j + b, 5) - 0.35) : 1) }
      }
      x0 = x; y0 = y; moved = false
    }
    const tick = (now: number) => {
      raf = 0
      const dt = Math.min(0.1, (now - before) / 1000); before = now
      if (previews.on) clock += dt
      if (wave < END) wave += dt
      if (moved) trail()
      const held = here ? spots.get(at(xs, x) * 100 + at(ys, y)) : undefined
      let busy = wave < END
      for (const q of squares) if (q.aim || q.lit) {
        // Each one goes out at its own pace, the one under the pointer stays lit.
        q.aim *= Math.exp(-dt * (0.75 + 0.75 * q.dice))
        if (q === held) q.aim = Math.max(q.aim, 0.7)
        q.lit += (q.aim - q.lit) * (1 - Math.exp(-dt * (q.aim > q.lit ? 16 : 6)))
        if (q.aim < 0.003 && q.lit < 0.003) q.aim = q.lit = 0; else if (q !== held || Math.abs(q.aim - q.lit) > 0.002) busy = true
      }
      paint(); next(busy)
    }
    /** Every frame while something is lit; otherwise about twelve times a second, which is enough for what moves so slowly */
    const next = (busy: boolean) => {
      clearTimeout(timer)
      if (!seen || raf) return
      if (busy) raf = requestAnimationFrame(tick)
      else if (previews.on) timer = window.setTimeout(() => { raf ||= requestAnimationFrame(tick) }, 80)
    }
    const stir = () => { if (!raf) { before = performance.now(); next(true) } }
    const go = (px: number, py: number, fresh = false) => {
      const b = hero.getBoundingClientRect()
      x = px - b.left; y = py - b.top
      if (y < 0 || y > b.height) { here = false; return }
      if (fresh || !here) { x0 = x; y0 = y }
      here = moved = true; stir()
    }
    const leave = () => { if (here) { here = false; stir() } }
    // The whole window is listened to: the trail runs on behind the menu.
    const move = (e: PointerEvent) => { if (e.pointerType !== 'touch') go(e.clientX, e.clientY) }
    const touch = (e: TouchEvent) => go(e.touches[0]!.clientX, e.touches[0]!.clientY, e.type === 'touchstart')

    const ro = new ResizeObserver(plan), root = document.documentElement
    // The arch as well: with reduced motion its new measures come one frame after those of the opening.
    ro.observe(hero); ro.observe(one('.hero-arch')); void document.fonts.ready.then(plan)
    const off = onTheme(() => { low = colour('tile'); high = colour('lit'); grid = colour('grid'); plan() })
    if (still) return () => { off(); ro.disconnect() }
    wake.current = () => { before = performance.now(); next(wave < END) }
    const io = new IntersectionObserver(([e]) => { seen = e!.isIntersecting; if (seen) wake.current(); else { clearTimeout(timer); cancelAnimationFrame(raf); raf = 0 } })
    io.observe(hero); opened.current = true
    addEventListener('pointermove', move, { passive: true }); root.addEventListener('pointerleave', leave)
    hero.addEventListener('touchstart', touch, { passive: true }); hero.addEventListener('touchmove', touch, { passive: true }); hero.addEventListener('touchend', leave); hero.addEventListener('touchcancel', leave)
    return () => {
      off(); ro.disconnect(); io.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf); wake.current = () => {}
      removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave)
      hero.removeEventListener('touchstart', touch); hero.removeEventListener('touchmove', touch); hero.removeEventListener('touchend', leave); hero.removeEventListener('touchcancel', leave)
    }
  }, [lang])
  useEffect(() => wake.current(), [on])

  return <canvas className="hero-squares" ref={el} aria-hidden="true" />
}
