import { useState } from 'react'
import { discipline } from '../data/disciplines'
import { skills, tools } from '../data/profile'
import type { DisciplineId } from '../data/types'
import { ui } from '../i18n'
import { Link, useLang } from '../lib/router'
import { Icon } from './Icon'
import { Words } from './Words'

type Pick = { skill: string } | { tool: string }

/** Skills and tools answer each other, and always lead back to real projects. */
export function Skills() {
  const { t } = useLang()
  const [on, setOn] = useState<Pick>({ skill: 'brand' })
  const active = skills.filter((s) => ('skill' in on ? s.id === on.skill : s.tools.includes(on.tool)))
  const lit = 'skill' in on ? active.flatMap((s) => s.tools) : [on.tool]
  const seen = [...new Set(active.flatMap((s) => s.seen))] as DisciplineId[]
  return (
    <section className="skills" aria-labelledby="skills">
      <div className="head"><Words as="h2" id="skills" text={t(ui.skills)} /><p>{t(ui.skillsText)}</p></div>
      <div className="skills-in">
        <ul className="skills-list">
          {skills.map((s) => {
            const is = active.includes(s)
            return (
              <li key={s.id} className={is ? 'on' : ''}>
                <button type="button" aria-pressed={is} onClick={() => setOn({ skill: s.id })}>{t(s.n)}</button>
                <p>{t(s.d)}</p>
              </li>
            )
          })}
        </ul>
        <div className="skills-side">
          <h3>{t(ui.toolsLabel)}</h3>
          <ul className="tools">
            {tools.map((x) => <li key={x}><button type="button" aria-pressed={lit.includes(x)} onClick={() => setOn({ tool: x })}>{x}</button></li>)}
          </ul>
          <div aria-live="polite">
            {seen.length > 0 && <h3>{t(ui.seenIn)}</h3>}
            <ul className="seen">
              {seen.map((id) => <li key={id}><Link to="discipline" param={id}><Icon n={id} />{t(discipline(id)!.name)}</Link></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
