import type { DisciplineId, L } from './types'

export type Discipline = {
  id: DisciplineId
  name: L
  /** short label for narrow spaces */
  short: L
  line: L
  text: L
  /** how the gallery of this discipline is staged */
  stage: 'stage' | 'lab' | 'fields' | 'cinema' | 'shelf' | 'wall' | 'feed' | 'screens' | 'tunnel'
}

export const disciplines: Discipline[] = [
  {
    id: '3d-2d', name: { fr: '3D & 2D', en: '3D & 2D' }, short: { fr: '3D & 2D', en: '3D & 2D' },
    stage: 'stage',
    line: { fr: 'Du volume, du trait, et ce qui se passe entre les deux.', en: 'Volume, line, and whatever happens between them.' },
    text: {
      fr: 'Trois films courts. Un objet démonté pièce par pièce, un robot qui change de monde, un personnage de papier qui prend des couleurs. Le rendu change à chaque fois, l’intérêt pour la transition reste.',
      en: 'Three short films. An object taken apart piece by piece, a robot that changes worlds, a paper character that gains colour. The rendering differs each time; the interest in transitions stays.',
    },
  },
  {
    id: 'ai-art', name: { fr: 'IA dans l’art', en: 'AI in Art' }, short: { fr: 'IA', en: 'AI' },
    stage: 'lab',
    line: { fr: 'Le prompt comme outil de mise en scène.', en: 'The prompt as a directing tool.' },
    text: {
      fr: 'Un laboratoire. On y écrit des images, on les refuse, on précise, on recommence. Les outils génèrent ; le récit, le cadre et le choix final restent humains.',
      en: 'A laboratory. Images get written, rejected, refined, then written again. The tools generate; the story, the framing and the final choice stay human.',
    },
  },
  {
    id: 'branding', name: { fr: 'Branding', en: 'Branding' }, short: { fr: 'Branding', en: 'Branding' },
    stage: 'fields',
    line: { fr: 'Un signe, puis tout ce qu’il doit supporter.', en: 'A mark, then everything it has to carry.' },
    text: {
      fr: 'Cinq identités, de l’export agricole à la joaillerie. À chaque fois la même question : le logo tient-il encore quand il passe sur un conteneur, un sticker de 25 mm ou une façade ?',
      en: 'Five identities, from farm exports to jewellery. The same question every time: does the logo still hold on a shipping container, a 25 mm sticker or a shopfront?',
    },
  },
  {
    id: 'spots', name: { fr: 'Publicités & Spots', en: 'Commercials & Spots' }, short: { fr: 'Spots', en: 'Spots' },
    stage: 'cinema',
    line: { fr: 'Soixante secondes pour donner envie.', en: 'Sixty seconds to make someone want it.' },
    text: {
      fr: 'Deux films, deux formats. Un vertical intime tourné à la lumière bleue, un spot d’école monté comme un générique. Dans les deux, la typographie joue un rôle à l’écran.',
      en: 'Two films, two formats. An intimate vertical piece shot in blue light, and a school commercial cut like a title sequence. In both, typography is part of the cast.',
    },
  },
  {
    id: 'packaging', name: { fr: 'Packaging', en: 'Packaging' }, short: { fr: 'Packaging', en: 'Packaging' },
    stage: 'shelf',
    line: { fr: 'Ce que la main comprend avant l’œil.', en: 'What the hand understands before the eye.' },
    text: {
      fr: 'Des boîtes, des flacons, un étui de cartes, une brique en forme de grenade. Un packaging se lit en une seconde sur une étagère, puis se garde en main.',
      en: 'Boxes, bottles, a card case, a carton shaped like a pomegranate. Packaging is read in a second on a shelf, then held in the hand.',
    },
  },
  {
    id: 'print', name: { fr: 'Print & Signalétique', en: 'Print & Signage' }, short: { fr: 'Print', en: 'Print' },
    stage: 'wall',
    line: { fr: 'De la carte de visite au semi-remorque.', en: 'From business card to articulated lorry.' },
    text: {
      fr: 'Le même langage à toutes les échelles : dans la paume, sur un bureau, au bord d’une route. Ici la hiérarchie décide de tout, parce que le lecteur est souvent en mouvement.',
      en: 'One language at every scale: in a palm, on a desk, by a road. Hierarchy decides everything here, because the reader is usually moving.',
    },
  },
  {
    id: 'social', name: { fr: 'Social Media & Posts', en: 'Social Media & Posts' }, short: { fr: 'Social', en: 'Social' },
    stage: 'feed',
    line: { fr: 'Une idée par carré.', en: 'One idea per square.' },
    text: {
      fr: 'Des publications pensées pour être comprises pouce en l’air : une image forte, un jeu de mots visuel, très peu de texte.',
      en: 'Posts designed to be understood mid-scroll: one strong image, one visual pun, very little text.',
    },
  },
  {
    id: 'ui-ux', name: { fr: 'UI & UX Design', en: 'UI & UX Design' }, short: { fr: 'UI & UX', en: 'UI & UX' },
    stage: 'screens',
    line: { fr: 'Moins d’étapes entre l’envie et le geste.', en: 'Fewer steps between wanting and doing.' },
    text: {
      fr: 'Quatre interfaces : exporter, commander, s’organiser, faire fabriquer une enseigne. Chaque étude suit le parcours visible à l’écran et explique les choix qui le raccourcissent.',
      en: 'Four interfaces: exporting, ordering food, getting organised, having a sign made. Each study follows the journey visible on screen and explains the choices that shorten it.',
    },
  },
  {
    id: 'xr', name: { fr: 'XR & Réalité virtuelle', en: 'XR & Virtual Reality' }, short: { fr: 'XR', en: 'XR' },
    stage: 'tunnel',
    line: { fr: 'Un espace qui vous écoute.', en: 'A space that listens to you.' },
    text: {
      fr: 'Un seul projet, mais complet : un jeu d’horreur en réalité virtuelle situé dans un hammam, conçu en équipe pour le Meta Quest 3.',
      en: 'A single project, but a complete one: a virtual reality horror game set in a hammam, designed as a team for Meta Quest 3.',
    },
  },
]

export const discipline = (id: string) => disciplines.find((d) => d.id === id)
