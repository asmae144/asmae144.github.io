import type { DisciplineId, Project } from '../types'
import { disciplines } from '../disciplines'
import { motion } from './motion'
import { brand } from './brand'
import { paper } from './paper'
import { screen } from './screen'

const all = [...motion, ...brand, ...paper, ...screen]
/** In the order of the nine disciplines */
export const projects: Project[] = disciplines.flatMap((d) => all.filter((p) => p.d === d.id))

export const project = (slug: string) => projects.find((p) => p.slug === slug)
export const inDiscipline = (d: DisciplineId) => projects.filter((p) => p.d === d)

/** Next case study, looping, so a visitor never reaches a dead end */
export const nextOf = (p: Project) => projects[(projects.indexOf(p) + 1) % projects.length]!
/** The same brand seen through other disciplines */
export const siblings = (p: Project) => (p.brand ? projects.filter((q) => q.brand === p.brand && q !== p) : [])

/** Home page selection, in reading order */
export const selected = ['escape-hammam', 'agro-export', 'exuvie', 'jamila-pop', 'whats-next-ensad', 'com-par-magie', 'life-flow', 'smart-glasses'].map((s) => project(s)!)
