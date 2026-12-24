import type { L } from '../data/types'

/** Data taken from the EXUVIE presentation (slides on prompt syntax and iterations). */
export const formula: L[] = [
  { fr: 'Sujet', en: 'Subject' }, { fr: 'apparence', en: 'appearance' }, { fr: 'action', en: 'action' }, { fr: 'environnement', en: 'environment' },
  { fr: 'détails symboliques', en: 'symbolic details' }, { fr: 'style', en: 'style' }, { fr: 'cadrage', en: 'framing' }, { fr: 'lumière', en: 'light' }, { fr: 'qualité', en: 'quality' },
]

/** `box`: place of each drawing on the slide, in % (left, top, width, height) */
export type Shot = { id: 'exu-8' | 'exu-9'; steps: string[]; why: L[]; negative: string; box: [number, number, number, number][] }
export const shots: { station: Shot; train: Shot } = {
  station: {
    id: 'exu-8',
    steps: ['female character in empty station at night', 'hidden platform and thick mist', 'living architecture and surreal atmosphere', 'full character consistency, sketch effect and negative prompt'],
    why: [
      { fr: 'Un sujet, un lieu, une heure. L’image est juste, mais elle pourrait venir de n’importe quel film.', en: 'A subject, a place, a time. The image is right, but it could come from any film.' },
      { fr: 'La brume cache le quai : le lieu devient incertain.', en: 'The mist hides the platform: the place becomes uncertain.' },
      { fr: 'L’architecture se met à vivre. On entre dans l’univers d’EXUVIE.', en: 'The architecture comes alive. This is where EXUVIE’s world begins.' },
      { fr: 'Le personnage se stabilise, le trait de storyboard unifie les planches, les exclusions retirent le reste.', en: 'The character stabilises, the storyboard line unifies the panels, and the exclusions remove the rest.' },
    ],
    negative: 'blurry, low detail, cartoon, modern casual station, bright daylight, bad anatomy, duplicate character, text, watermark',
    box: [[50, 36.6, 18.8, 27], [71.1, 36.6, 18.8, 27], [50, 65.7, 18.8, 27], [71.1, 65.7, 18.8, 27]],
  },
  train: {
    id: 'exu-9',
    steps: ['black train arriving at station', 'organic body and silent arrival', 'pulsing windows and sentient presence', 'surreal style, sketch effect and negative prompt'],
    why: [
      { fr: 'Un train noir entre en gare. Rien ne dit encore qu’il est vivant.', en: 'A black train pulls in. Nothing says it is alive yet.' },
      { fr: 'La carrosserie devient un corps, et le silence inquiète davantage que la vapeur.', en: 'The bodywork becomes a body, and silence worries more than steam.' },
      { fr: 'Les fenêtres palpitent : le train regarde à son tour.', en: 'The windows pulse: now the train is looking back.' },
      { fr: 'Le style est fixé, et les exclusions interdisent le train industriel ordinaire.', en: 'The style is locked, and the exclusions rule out an ordinary industrial train.' },
    ],
    negative: 'blurry train, low detail, cartoon vehicle, normal industrial train, bright daylight, bad anatomy, text, watermark',
    box: [[55, 34.4, 18.8, 27.2], [75.1, 34.4, 18.8, 27.2], [55, 63.3, 18.8, 27.2], [75.1, 63.3, 18.8, 27.2]],
  },
}
