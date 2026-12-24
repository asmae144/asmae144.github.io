import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Words } from '../components/Words'
import { ui } from '../i18n'
import { useLang } from '../lib/router'

/** 10 units = 1 metre. The plan is simplified; the distances come from the project presentation. */
const W = 700, H = 380
const rooms = ['20 20h150v100h-150z', '190 20h120v150h-120z', '330 20h170v90h-170z', '520 20h160v130h-160z', '20 140h150v90h-150z', '330 130h170v110h-170z', '20 250h110v110h-110z', '150 250h160v110h-160z', '190 190h120v40h-120z', '330 260h120v100h-120z', '470 260h90v100h-90z', '520 170h160v70h-160z', '580 260h100v100h-100z']
const doors = [[170, 60, 20, 30], [310, 50, 20, 30], [500, 50, 20, 30], [80, 120, 30, 20], [80, 230, 30, 20], [130, 290, 20, 30], [235, 170, 30, 20], [235, 230, 30, 20], [310, 300, 20, 30], [450, 300, 20, 30], [560, 300, 20, 30], [590, 150, 30, 20], [610, 240, 30, 20], [400, 110, 30, 20], [380, 240, 30, 20], [500, 190, 20, 30]]
const HER = { x: 415, y: 185 }
const reach = { still: 0, walk: 50, run: 200 }
type Pace = keyof typeof reach
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export function NoiseMap() {
  const { t } = useLang()
  const svg = useRef<SVGSVGElement>(null)
  const [pace, setPace] = useState<Pace>('walk')
  const [me, setMe] = useState({ x: 272, y: 300 })
  const heard = pace !== 'still' && Math.hypot(me.x - HER.x, me.y - HER.y) <= reach[pace]

  const place = (e: PointerEvent) => {
    if (e.type === 'pointermove' && !e.buttons) return
    const b = svg.current!.getBoundingClientRect()
    if (e.type === 'pointerdown') svg.current!.setPointerCapture(e.pointerId)
    setMe({ x: clamp(((e.clientX - b.left) / b.width) * W, 24, W - 24), y: clamp(((e.clientY - b.top) / b.height) * H, 24, H - 24) })
  }
  const key = (e: KeyboardEvent) => {
    const d = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[e.key]
    if (!d) return
    e.preventDefault()
    setMe((m) => ({ x: clamp(m.x + d[0]!, 24, W - 24), y: clamp(m.y + d[1]!, 24, H - 24) }))
  }
  const paces: [Pace, typeof ui.noiseStill | typeof ui.noiseWalk | typeof ui.noiseRun][] = [['still', ui.noiseStill], ['walk', ui.noiseWalk], ['run', ui.noiseRun]]

  return (
    <section className={`noise ${heard ? 'heard' : ''}`} aria-labelledby="noise">
      <div className="noise-tx">
        <Words id="noise" text={t(ui.noiseTitle)} />
        <p>{t(ui.noiseText)}</p>
        <div className="views" role="group" aria-label={t(ui.noiseTitle)}>
          {paces.map(([id, l]) => <button key={id} type="button" aria-pressed={pace === id} onClick={() => setPace(id)}>{t(l)}</button>)}
        </div>
        <p className="noise-m">{t(ui.noiseMeters)} <b>{reach[pace] / 10} m</b></p>
        <p className="noise-s" role="status">{t(heard ? ui.noiseHeard : ui.noiseSafe)}</p>
      </div>
      <div>
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} tabIndex={0} role="application" aria-label={t(ui.noiseMap)} onKeyDown={key} onPointerDown={place} onPointerMove={place}>
          <defs><pattern id="sound" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="5.500" cy="5.500" r="2" /></pattern></defs>
          <g className="rooms">{rooms.map((d) => <path key={d} d={`M${d}`} />)}{doors.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />)}</g>
          <circle className="wave" cx={me.x} cy={me.y} r={reach[pace]} />
          <g className="her" transform={`translate(${HER.x} ${HER.y})`}><path d="M-9 14C-11-6-7-16 0-16S11-6 9 14L4 9L0 15L-4 9Z" /><text y="36">{t(ui.noiseHer)}</text></g>
          <g className="me" transform={`translate(${me.x} ${me.y})`}><circle r="10" /><text y="32">{t(ui.noiseYou)}</text></g>
        </svg>
        <p className="noise-src">{t(ui.noiseSource)}</p>
      </div>
    </section>
  )
}
