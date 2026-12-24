import { reduced } from './motion'

/** Gives each word the number of the line it stands on, so that a title rises line by line whatever the width of the screen. */
function lines(title: HTMLElement) {
  const words = [...title.querySelectorAll<HTMLElement>('.w')], tops = words.map((w) => w.offsetTop)
  let line = 0
  words.forEach((w, i) => { if (i && tops[i]! > tops[i - 1]! + 4) line++; w.style.setProperty('--i', String(line)) })
}

/**
 * Entrances. Every [data-rv] element is marked once, when it first enters the screen: titles rise line by line,
 * visuals open like a pair of shutters (see base.css). Once marked, an element stays as it is.
 */
export function reveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-rv]:not([data-in])')
  if (reduced()) { els.forEach((e) => { e.dataset.in = '' }); return () => {} }
  const io = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return
    const e = x.target as HTMLElement
    if (e.dataset.rv === 'words') lines(e)
    e.dataset.in = ''
    io.unobserve(e)
  }), { rootMargin: '0px 0px -7% 0px' })
  els.forEach((e) => io.observe(e))
  return () => io.disconnect()
}
