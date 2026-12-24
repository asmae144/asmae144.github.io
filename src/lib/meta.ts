import type { L, Lang } from '../data/types'
import { discipline } from '../data/disciplines'
import { project, projects } from '../data/projects'
import { disciplines } from '../data/disciplines'
import { href, pick, ui, type Route } from '../i18n'

const NAME = 'Asmae Badaoui'
const text: Record<string, { t: L; d: L }> = {
  home: {
    t: { fr: `${NAME}, Interactive Designer à Rabat`, en: `${NAME}, Interactive Designer in Rabat` },
    d: { fr: 'Portfolio d’Asmae Badaoui : identités, films, packaging, interfaces et réalité virtuelle. 31 projets, neuf disciplines.', en: 'Portfolio of Asmae Badaoui: identities, films, packaging, interfaces and virtual reality. 31 projects, nine disciplines.' },
  },
  work: {
    t: { fr: `Tous les projets | ${NAME}`, en: `All projects | ${NAME}` },
    d: { fr: 'Trente et un projets à filtrer par discipline : branding, packaging, print, social, UI/UX, 3D, IA, spots et XR.', en: 'Thirty-one projects to filter by discipline: branding, packaging, print, social, UI/UX, 3D, AI, commercials and XR.' },
  },
  about: {
    t: { fr: `À propos | ${NAME}`, en: `About | ${NAME}` },
    d: { fr: 'Parcours, formation, compétences et façon de travailler d’Asmae Badaoui, en cinquième année à l’ENSAD Mohammedia.', en: 'Background, education, skills and working methods of Asmae Badaoui, in the final year at ENSAD Mohammedia.' },
  },
  contact: {
    t: { fr: `Contact | ${NAME}`, en: `Contact | ${NAME}` },
    d: { fr: 'Écrire à Asmae Badaoui pour un poste, un projet ou une collaboration. E-mail, WhatsApp, LinkedIn et CV à télécharger.', en: 'Write to Asmae Badaoui about a role, a project or a collaboration. Email, WhatsApp, LinkedIn and downloadable CV.' },
  },
  notfound: { t: { fr: `Page introuvable | ${NAME}`, en: `Page not found | ${NAME}` }, d: ui.nfText },
}

/** Search engines show about 160 characters: stop at a full word */
const cut = (s: string) => (s.length <= 160 ? s : `${s.slice(0, 158).replace(/\s+\S*$/, '').replace(/[,;:.\s]+$/, '')}…`)

export function metaFor(r: Route): { title: string; description: string; image: string | null } {
  if (r.name === 'project') {
    const p = project(r.param!)
    if (p) return { title: `${pick(p.title, r.lang)}, ${pick(discipline(p.d)!.name, r.lang)} | ${NAME}`, description: cut(`${pick(p.sub, r.lang)} ${pick(p.intro, r.lang)}`), image: p.cover }
  }
  if (r.name === 'discipline') {
    const d = discipline(r.param!)
    if (d) return { title: `${pick(d.name, r.lang)} | ${NAME}`, description: cut(`${pick(d.line, r.lang)} ${pick(d.text, r.lang)}`), image: null }
  }
  const m = text[r.name] ?? text.notfound!
  return { title: pick(m.t, r.lang), description: pick(m.d, r.lang), image: null }
}

/** Every address of the site, used to generate static pages and the sitemap */
export function allRoutes(): Route[] {
  return (['fr', 'en'] as Lang[]).flatMap((lang) => [
    ...(['home', 'work', 'about', 'contact'] as const).map((name) => ({ name, lang })),
    ...disciplines.map((d) => ({ name: 'discipline' as const, lang, param: d.id as string })),
    ...projects.map((p) => ({ name: 'project' as const, lang, param: p.slug })),
  ])
}
export const urlOf = (r: Route, lang: Lang = r.lang) => href(lang, r.name, r.param)
