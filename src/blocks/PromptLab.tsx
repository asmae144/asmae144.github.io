import { useState } from 'react'
import { Pic } from '../components/Pic'
import { Words } from '../components/Words'
import { ui } from '../i18n'
import { useLang } from '../lib/router'
import { formula, shots } from './exuvie'

/** Step through the four versions of a prompt and see which drawing each one belongs to. */
export function PromptLab() {
  const { t } = useLang()
  const [shot, setShot] = useState<'station' | 'train'>('station')
  const [v, setV] = useState(0)
  const s = shots[shot], [x, y, w, h] = s.box[v]!
  return (
    <section className="plab" aria-labelledby="plab">
      <div className="plab-head"><Words id="plab" text={t(ui.labTitle)} /><p>{t(ui.labText)}</p></div>
      <div className="plab-in">
        <div className="plab-view">
          <Pic id={s.id} sizes="(max-width: 860px) 92vw, 60vw" />
          <i style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />
        </div>
        <div className="plab-ctl">
          <div className="views" role="group" aria-label={t(ui.labShot)}>
            <button type="button" aria-pressed={shot === 'station'} onClick={() => { setShot('station'); setV(0) }}>{t(ui.labStation)}</button>
            <button type="button" aria-pressed={shot === 'train'} onClick={() => { setShot('train'); setV(0) }}>{t(ui.labTrain)}</button>
          </div>
          <div className="plab-v" role="group" aria-label={t(ui.labVersion)}>
            {s.steps.map((_, i) => <button key={i} type="button" aria-pressed={i === v} aria-label={`${t(ui.labVersion)} ${i + 1}`} className={i <= v ? 'on' : ''} onClick={() => setV(i)}>V{i + 1}</button>)}
          </div>
          <p className="plab-prompt" lang="en">
            {s.steps.map((x2, i) => <span key={x2} className={i < v ? 'was' : i === v ? 'is' : 'no'} aria-hidden={i > v}>{i ? ' + ' : ''}{x2}</span>)}
          </p>
          <p className="plab-why" aria-live="polite">{t(s.why[v]!)}</p>
          <p className={`plab-neg ${v === 3 ? 'on' : ''}`} aria-hidden={v < 3}><b>{t(ui.labNegative)}</b> <span lang="en">{s.negative}</span></p>
        </div>
      </div>
      <p className="formula"><span className="sr">{t(ui.labFormula)}</span>{formula.map((f, i) => <span key={f.fr}>{t(f)}{i < formula.length - 1 && <b aria-hidden="true">+</b>}</span>)}</p>
      <p className="plab-end">{t(ui.labClosing)}</p>
    </section>
  )
}
