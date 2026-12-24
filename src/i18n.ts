import type { FactKey, L, Lang } from './data/types'

/** French typography: no line break before ; : ? ! » % or after « */
const nbsp = (s: string) => s.replace(/ ([;:?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
export const pick = (v: L | string, lang: Lang) => (typeof v === 'string' ? v : lang === 'fr' ? nbsp(v.fr) : v.en)

/* ---------- Routes ---------- */
export type RouteName = 'home' | 'work' | 'project' | 'discipline' | 'about' | 'contact' | 'notfound'
export type Route = { name: RouteName; lang: Lang; param?: string }

const seg = {
  fr: { work: 'projets', discipline: 'disciplines', about: 'a-propos', contact: 'contact' },
  en: { work: 'work', discipline: 'disciplines', about: 'about', contact: 'contact' },
} as const

export function href(lang: Lang, name: RouteName, param?: string): string {
  const base = lang === 'fr' ? '' : '/en'
  const s = seg[lang]
  switch (name) {
    case 'home': return base || '/'
    case 'project': return `${base}/${s.work}/${param}`
    case 'discipline': return `${base}/${s.discipline}/${param}`
    case 'notfound': return `${base}/404`
    default: return `${base}/${s[name]}`
  }
}

export function match(pathname: string): Route {
  const parts = pathname.split('/').filter(Boolean)
  const lang: Lang = parts[0] === 'en' ? 'en' : 'fr'
  if (lang === 'en') parts.shift()
  const s = seg[lang]
  const [a, b, c] = parts
  if (!a) return { name: 'home', lang }
  if (c) return { name: 'notfound', lang }
  if (a === s.work) return b ? { name: 'project', lang, param: b } : { name: 'work', lang }
  if (a === s.discipline && b) return { name: 'discipline', lang, param: b }
  if (a === s.about && !b) return { name: 'about', lang }
  if (a === s.contact && !b) return { name: 'contact', lang }
  return { name: 'notfound', lang }
}

/* ---------- Interface strings ---------- */
export const ui = {
  skip: { fr: 'Aller au contenu', en: 'Skip to content' },
  role: { fr: 'Interactive Designer', en: 'Interactive Designer' },
  work: { fr: 'Projets', en: 'Work' },
  about: { fr: 'À propos', en: 'About' },
  contact: { fr: 'Contact', en: 'Contact' },
  home: { fr: 'Accueil', en: 'Home' },
  menu: { fr: 'Menu', en: 'Menu' },
  close: { fr: 'Fermer', en: 'Close' },
  mainNav: { fr: 'Navigation principale', en: 'Main navigation' },
  disciplines: { fr: 'Disciplines', en: 'Disciplines' },
  language: { fr: 'Langue', en: 'Language' },
  light: { fr: 'Thème clair', en: 'Light theme' },
  toLight: { fr: 'Passer au thème clair', en: 'Switch to the light theme' },
  toDark: { fr: 'Passer au thème sombre', en: 'Switch to the dark theme' },

  heroFar: { fr: 'De loin, une image.', en: 'From afar, an image.' },
  heroNear: { fr: 'De près, une interaction.', en: 'Up close, an interaction.' },
  heroText: {
    fr: 'Designer graphique et interactive à Rabat, je crée des identités, des films, des interfaces et des mondes en réalité virtuelle.',
    en: 'A graphic and interactive designer based in Rabat, I create identities, films, interfaces and virtual reality worlds.',
  },
  heroCta: { fr: 'Voir les projets', en: 'See the work' },
  heroPick: { fr: 'Choisir une discipline', en: 'Pick a discipline' },

  manifesto: {
    fr: 'Quand deux images se superposent, une troisième apparaît. C’est elle que je cherche, entre l’encre et l’écran, l’essai et la forme, le regard et le geste.',
    en: 'When two images overlap, a third one appears. That is the one I look for, between ink and screen, experiment and form, the eye and the hand.',
  },
  selected: { fr: 'Projets choisis', en: 'Selected work' },
  selectedText: { fr: 'Huit projets pour commencer, du casque VR à la brique de jus.', en: 'Eight projects to start with, from a VR headset to a juice carton.' },
  allProjects: { fr: 'Tous les projets', en: 'All projects' },
  nineTitle: { fr: 'Neuf disciplines', en: 'Nine disciplines' },
  nineText: { fr: 'Neuf façons de poser la même question : que montrer, et que retirer ?', en: 'Nine ways of asking the same question: what to show, and what to leave out?' },
  openDiscipline: { fr: 'Ouvrir', en: 'Open' },
  projectsN: { fr: 'projets', en: 'projects' },
  project1: { fr: 'projet', en: 'project' },

  aboutTitle: { fr: 'Je suis Asmae.', en: 'I’m Asmae.' },
  aboutLead: {
    fr: 'Je termine ma cinquième année de design graphique et interactif à l’ENSAD Mohammedia. J’ai commencé par l’infographie et l’impression, je continue avec des interfaces, du motion et des casques VR.',
    en: 'I’m in my fifth and final year of graphic and interactive design at ENSAD Mohammedia. I started out in print and graphic production; now I work on interfaces, motion and VR headsets.',
  },
  aboutMore: {
    fr: 'Ce qui m’intéresse, c’est le moment où quelqu’un comprend sans qu’on lui explique : un logo reconnu de loin, un bouton trouvé sans chercher, un bruit de pas qui fait s’arrêter un joueur.',
    en: 'What interests me is the moment someone understands without being told: a logo recognised from a distance, a button found without looking, a footstep that makes a player freeze.',
  },
  aboutCta: { fr: 'Mon parcours', en: 'My background' },
  philosophy: { fr: 'Ma façon de travailler', en: 'How I work' },
  philo: [
    { t: { fr: 'Chercher l’idée avant le style', en: 'Find the idea before the style' }, d: { fr: 'Si le concept ne tient pas en une phrase, aucune texture ne le sauvera.', en: 'If the concept doesn’t fit in one sentence, no texture will save it.' } },
    { t: { fr: 'Tester à la bonne échelle', en: 'Test at the right scale' }, d: { fr: 'Un logo sur un camion, un écran dans une main, un menu dans un casque. Le support a toujours un avis.', en: 'A logo on a lorry, a screen in a hand, a menu in a headset. The medium always has an opinion.' } },
    { t: { fr: 'Retirer jusqu’à ce que ça parle', en: 'Remove until it speaks' }, d: { fr: 'Deux couleurs, une forme, un mot. J’ajoute seulement si quelque chose manque vraiment.', en: 'Two colours, one shape, one word. I only add when something is truly missing.' } },
  ],
  experience: { fr: 'Expériences', en: 'Experience' },
  education: { fr: 'Formation', en: 'Education' },
  languages: { fr: 'Langues', en: 'Languages' },
  qualities: { fr: 'Qualités', en: 'Qualities' },
  qualitiesText: { fr: 'Leadership, esprit d’équipe, capacité d’adaptation, créativité', en: 'Leadership, teamwork, adaptability, creativity' },
  skills: { fr: 'Compétences & outils', en: 'Skills & tools' },
  skillsText: { fr: 'Choisissez une compétence pour voir les outils qui la servent, ou un outil pour voir où je l’emploie.', en: 'Pick a skill to see the tools behind it, or a tool to see where I use it.' },
  toolsLabel: { fr: 'Outils', en: 'Tools' },
  seenIn: { fr: 'À voir dans', en: 'See it in' },
  cv: { fr: 'Télécharger le CV', en: 'Download CV' },
  cvFr: { fr: 'CV en français (PDF)', en: 'CV in French (PDF)' },
  cvEn: { fr: 'CV en anglais (PDF)', en: 'CV in English (PDF)' },

  contactTitle: { fr: 'On superpose nos idées ?', en: 'Shall we overlap ideas?' },
  contactText: { fr: 'Un poste, un projet, une collaboration : dites-moi de quoi il s’agit, le message s’écrit presque seul.', en: 'A role, a project, a collaboration: tell me what it’s about and the message almost writes itself.' },
  iWant: { fr: 'Je vous écris pour', en: 'I’m writing about' },
  aboutWhat: { fr: 'en lien avec', en: 'related to' },
  reasons: [
    { id: 'job', t: { fr: 'un poste ou un stage', en: 'a job or internship' } },
    { id: 'project', t: { fr: 'un projet', en: 'a project' } },
    { id: 'collab', t: { fr: 'une collaboration', en: 'a collaboration' } },
    { id: 'hello', t: { fr: 'le plaisir d’échanger', en: 'a friendly chat' } },
  ],
  mailHello: { fr: 'Bonjour Asmae,', en: 'Hello Asmae,' },
  mailBody: { fr: 'Je vous écris pour', en: 'I’m writing about' },
  openMail: { fr: 'Ouvrir dans ma messagerie', en: 'Open in my email app' },
  copy: { fr: 'Copier l’adresse', en: 'Copy address' },
  copied: { fr: 'Adresse copiée', en: 'Address copied' },
  copyFail: { fr: 'Copie impossible, sélectionnez l’adresse', en: 'Couldn’t copy, please select the address' },
  whatsapp: { fr: 'Téléphone et WhatsApp', en: 'Phone and WhatsApp' },
  newTab: { fr: 'nouvel onglet', en: 'new tab' },
  writeMe: { fr: 'Écrire un message', en: 'Write a message' },
  email: { fr: 'E-mail', en: 'Email' },
  place: { fr: 'Lieu', en: 'Location' },

  workTitle: { fr: 'Tous les projets', en: 'All projects' },
  workText: { fr: 'Trente et un projets, montrés entiers et jamais recadrés.', en: 'Thirty-one projects, shown whole and never cropped.' },
  filter: { fr: 'Filtrer par discipline', en: 'Filter by discipline' },
  all: { fr: 'Tout', en: 'All' },
  view: { fr: 'Affichage', en: 'View' },
  viewSheet: { fr: 'Planche', en: 'Sheet' },
  viewIndex: { fr: 'Index', en: 'Index' },
  resultsOne: { fr: 'projet affiché', en: 'project shown' },
  results: { fr: 'projets affichés', en: 'projects shown' },

  next: { fr: 'Projet suivant', en: 'Next project' },
  nextDiscipline: { fr: 'Discipline suivante', en: 'Next discipline' },
  sameBrand: { fr: 'La même marque, ailleurs', en: 'Same brand, elsewhere' },
  concept: { fr: 'Analyse conceptuelle', en: 'Conceptual analysis' },
  credits: { fr: 'Crédits', en: 'Credits' },
  zoom: { fr: 'Agrandir', en: 'Enlarge' },
  zoomIn: { fr: 'Taille réelle', en: 'Actual size' },
  zoomOut: { fr: 'Ajuster à l’écran', en: 'Fit to screen' },
  prev: { fr: 'Image précédente', en: 'Previous image' },
  nextImg: { fr: 'Image suivante', en: 'Next image' },
  play: { fr: 'Lire', en: 'Play' },
  pause: { fr: 'Pause', en: 'Pause' },
  playFilm: { fr: 'Lire le film', en: 'Play the film' },
  mute: { fr: 'Couper le son', en: 'Mute' },
  unmute: { fr: 'Activer le son', en: 'Unmute' },
  fullscreen: { fr: 'Plein écran', en: 'Full screen' },
  seek: { fr: 'Position dans le film', en: 'Position in the film' },
  videoError: { fr: 'Le film ne se charge pas. Vérifiez votre connexion, puis réessayez.', en: 'The film didn’t load. Check your connection, then try again.' },
  retry: { fr: 'Réessayer', en: 'Try again' },
  pauseMotion: { fr: 'Mettre les aperçus en pause', en: 'Pause previews' },
  playMotion: { fr: 'Relancer les aperçus', en: 'Resume previews' },

  nfTitle: { fr: 'Page mal calée', en: 'Page out of register' },
  nfText: { fr: 'Cette adresse ne correspond à aucune page. Les projets, eux, sont bien là.', en: 'This address doesn’t match any page. The projects are still right here.' },

  rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
  marks: { fr: 'Les marques citées appartiennent à leurs propriétaires.', en: 'Brands mentioned belong to their owners.' },
  top: { fr: 'Haut de page', en: 'Back to top' },

  /* Prompt laboratory (EXUVIE) */
  labTitle: { fr: 'Le laboratoire de prompts', en: 'The prompt laboratory' },
  labText: { fr: 'Deux plans du film, quatre versions chacun. Avancez pour voir ce que chaque ajout corrige.', en: 'Two shots from the film, four versions each. Step through to see what each addition fixes.' },
  labFormula: { fr: 'Syntaxe', en: 'Syntax' },
  labNegative: { fr: 'Exclusions', en: 'Exclusions' },
  labShot: { fr: 'Plan', en: 'Shot' },
  labStation: { fr: 'La gare', en: 'The station' },
  labTrain: { fr: 'Le train vivant', en: 'The living train' },
  labVersion: { fr: 'Version', en: 'Version' },
  labClosing: { fr: 'Le prompt devient un outil de conception, et non une simple commande technique.', en: 'The prompt becomes a design tool rather than a mere technical command.' },

  /* Noise map (Escape Hammam) */
  noiseTitle: { fr: 'Elle vous entend', en: 'She can hear you' },
  noiseText: { fr: 'Choisissez une allure et déplacez-vous sur le plan. Le cercle montre jusqu’où porte votre bruit.', en: 'Pick a pace and move around the plan. The circle shows how far your noise travels.' },
  noiseStill: { fr: 'Immobile', en: 'Still' },
  noiseWalk: { fr: 'Marcher', en: 'Walk' },
  noiseRun: { fr: 'Courir', en: 'Run' },
  noiseSafe: { fr: 'Elle ne vous entend pas.', en: 'She can’t hear you.' },
  noiseHeard: { fr: 'Elle vous a entendu. Elle arrive.', en: 'She heard you. She’s coming.' },
  noiseMeters: { fr: 'Portée du bruit', en: 'Noise range' },
  noiseYou: { fr: 'Vous', en: 'You' },
  noiseHer: { fr: 'Elle', en: 'Her' },
  noiseMap: { fr: 'Plan simplifié du hammam. Déplacez le joueur avec les flèches du clavier ou en faisant glisser.', en: 'Simplified plan of the hammam. Move the player with the arrow keys or by dragging.' },
  noiseSource: { fr: 'Distances reprises de la présentation du projet : 5 m en marchant, 20 m en courant. Plan simplifié pour ce site.', en: 'Distances taken from the project presentation: 5 m walking, 20 m running. Plan simplified for this site.' },
} as const

export const factLabels: Record<FactKey, L> = {
  nature: { fr: 'Nature', en: 'Type' },
  sector: { fr: 'Secteur', en: 'Sector' },
  format: { fr: 'Format', en: 'Format' },
  role: { fr: 'Rôle', en: 'Role' },
  tools: { fr: 'Outils', en: 'Tools' },
  team: { fr: 'Équipe', en: 'Team' },
  date: { fr: 'Date', en: 'Date' },
  audience: { fr: 'Public visé', en: 'Intended audience' },
  length: { fr: 'Durée', en: 'Length' },
}
