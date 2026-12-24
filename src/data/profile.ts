import type { DisciplineId, L } from './types'
import { same } from './types'

/** Everything here comes from the two CVs; the LinkedIn address was given by Asmae. */
export const contact = {
  email: 'asmaeouss12@gmail.com',
  phone: '+212 6 73 03 34 48',
  whatsapp: 'https://wa.me/212673033448',
  linkedin: 'https://www.linkedin.com/in/asmae-badaoui-0b0b26256/',
  place: { fr: 'Youssoufia, Rabat, Maroc', en: 'Youssoufia, Rabat, Morocco' } as L,
  cv: { fr: '/cv/CV_Asmae_Badaoui_FR.pdf', en: '/cv/CV_Asmae_Badaoui_EN.pdf' } as L,
}

export const experience: { role: L; place: string; when: string }[] = [
  { role: same('Graphic Designer'), place: 'CDGA, Casablanca', when: '04/2026 – 09/2026' },
  { role: same('Motion Designer'), place: 'REVO Advertising, Casablanca', when: '04/2026 – 06/2026' },
  { role: same('UX/UI Designer'), place: 'Com’Par Magie, Wifak, Témara', when: '04/2025 – 05/2025' },
  { role: same('Graphic Designer'), place: 'Option Design, Océan, Rabat', when: '10/2023 – 04/2024' },
  { role: same('Graphic Designer'), place: 'Creative Media Agency Print, Témara', when: '03/2023 – 04/2023' },
  { role: { fr: 'Infographiste', en: 'Graphic Designer' }, place: 'BAYOCOM, Agdal, Rabat', when: '01/2023 – 02/2023' },
]

export const education: { what: L; place: string; when: L }[] = [
  { what: { fr: 'Diplôme de l’ENSAD (Bac +5), design graphique et interactif', en: 'ENSAD Diploma (Bac +5), graphic and interactive design' }, place: 'ENSAD, Mohammedia', when: { fr: '2024 – 2027, en cours', en: '2024 – 2027, in progress' } },
  { what: { fr: 'Formation alternée en infographie', en: 'Work-study program in graphic design' }, place: 'OFPPT, Hay Riad, Rabat', when: same('2022 – 2024') },
  { what: { fr: 'Baccalauréat Sciences expérimentales, Physique-Chimie', en: 'Baccalaureate in Experimental Sciences, Physics and Chemistry' }, place: 'Ibn Batouta, Rabat', when: same('2021 – 2022') },
]

export const languages: { n: L; l: L }[] = [
  { n: { fr: 'Arabe', en: 'Arabic' }, l: { fr: 'Langue maternelle', en: 'Native' } },
  { n: { fr: 'Français', en: 'French' }, l: { fr: 'Avancé', en: 'Advanced' } },
  { n: { fr: 'Anglais', en: 'English' }, l: { fr: 'Avancé', en: 'Advanced' } },
  { n: { fr: 'Turc', en: 'Turkish' }, l: { fr: 'Avancé', en: 'Advanced' } },
]

/** The eight skill areas of the CV, their tools, and the disciplines where you can see them at work */
export const skills: { id: string; n: L; d: L; tools: string[]; seen: DisciplineId[] }[] = [
  { id: 'ux', n: { fr: 'UX/UI design', en: 'UX/UI design' }, d: { fr: 'User research, design digital, ergonomie web, prototypage', en: 'User research, digital design, web usability, prototyping' }, tools: ['Figma', 'WordPress'], seen: ['ui-ux'] },
  { id: 'brand', n: { fr: 'Graphisme & branding', en: 'Graphic & brand design' }, d: { fr: 'Direction artistique, identité visuelle, typographie, packaging', en: 'Art direction, visual identity, typography, packaging' }, tools: ['Illustrator', 'Photoshop', 'InDesign'], seen: ['branding', 'packaging', 'print', 'social'] },
  { id: 'motion', n: { fr: 'Motion design & vidéo', en: 'Motion design & video' }, d: { fr: 'Prise de vue, montage, compositing, effets spéciaux, spots publicitaires', en: 'Camera work, editing, compositing, visual effects, commercials' }, tools: ['Premiere Pro', 'After Effects', 'Audition'], seen: ['spots', '3d-2d', 'ai-art'] },
  { id: 'game', n: { fr: 'Game design', en: 'Game design' }, d: { fr: 'Mécaniques de jeu, expériences interactives, projets ludiques', en: 'Game mechanics, interactive experiences, game-based projects' }, tools: ['Unity'], seen: ['xr'] },
  { id: 'immersive', n: { fr: 'Design immersif', en: 'Immersive design' }, d: { fr: 'UX et interaction design pour l’AR, la VR, la MR et la XR', en: 'UX and interaction design for AR, VR, MR and XR' }, tools: ['Unity'], seen: ['xr'] },
  { id: 'illu', n: { fr: 'Illustration & 3D', en: 'Illustration & 3D' }, d: { fr: 'Illustration, digital painting, dessin, storyboarding', en: 'Illustration, digital painting, drawing, storyboarding' }, tools: ['Blender'], seen: ['3d-2d', 'ai-art'] },
  { id: 'pm', n: { fr: 'Gestion de projet', en: 'Project management' }, d: { fr: 'Planification, suivi des tâches, coordination d’équipe', en: 'Planning, task tracking, team coordination' }, tools: ['Jira'], seen: [] },
  { id: 'web', n: { fr: 'Web & marketing', en: 'Web & marketing' }, d: { fr: 'Marketing digital, creative thinking', en: 'Digital marketing, creative thinking' }, tools: ['HTML', 'CSS', 'Python'], seen: ['social', 'ui-ux'] },
]
export const tools = [...new Set(skills.flatMap((s) => s.tools))]
