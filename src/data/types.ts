export type Lang = 'fr' | 'en'
/** A bilingual string. Every visible sentence on the site is one of these. */
export type L = { fr: string; en: string }

export type DisciplineId = '3d-2d' | 'ai-art' | 'branding' | 'spots' | 'packaging' | 'print' | 'social' | 'ui-ux' | 'xr'

export type Block =
  /** One large sentence that carries the idea of the project */
  | { k: 'lead'; p: L }
  /** Titled text. `concept` marks analysis that is not backed by documented research */
  | { k: 'text'; h: L; p: L[]; concept?: boolean }
  /** Original visuals, always shown whole */
  | { k: 'media'; ids: string[]; layout: 'full' | 'duo' | 'offset' | 'rail' | 'grid' | 'tall'; cap?: L }
  | { k: 'film'; id: string; title: L; vertical?: boolean }
  /** Frames taken from the film, with their place in the story */
  | { k: 'frames'; h: L; items: { id: string; t: L }[]; vertical?: boolean }
  | { k: 'palette'; h: L; p?: L; colors: { hex: string; name: L }[] }
  | { k: 'list'; h: L; items: { t: L; d: L }[]; concept?: boolean }
  | { k: 'flow'; h: L; nodes: { t: L; d: L }[]; concept?: boolean }
  | { k: 'credits'; rows: { role: L; names: string }[]; note?: L }
  | { k: 'note'; p: L }
  /** Interactive pieces built for one project */
  | { k: 'prompt-lab' }
  | { k: 'noise-map' }

export type Project = {
  slug: string
  d: DisciplineId
  title: string | L
  sub: L
  intro: L
  cover: string
  /** id of a film in public/v (a silent `-loop` version is used for previews) */
  film?: string
  /** other projects sharing the same brand */
  brand?: 'agro' | 'gala' | 'temara' | 'rosella' | 'induko'
  facts: { l: FactKey; v: L }[]
  blocks: Block[]
}

export type FactKey = 'nature' | 'sector' | 'format' | 'role' | 'tools' | 'team' | 'date' | 'audience' | 'length'

/** Same text in both languages (names, software, figures) */
export const same = (s: string): L => ({ fr: s, en: s })
