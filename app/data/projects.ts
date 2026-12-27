// Texts (description, alt) live in the i18n files under projects.items.<id>.
export type ProjectKind = 'school' | 'freelance' | 'openSource'

interface ProjectBase {
  id: string
  name: string
  image: { src: string, width: number, height: number }
  tags: readonly string[]
  kind?: ProjectKind
  demo?: string
  repo?: string
  // True when app/data/caseStudies.ts has an entry: the project then has its own page.
  caseStudy?: boolean
}

const items = [
  {
    id: 'egide',
    name: 'Egide',
    image: { src: '/img/egide.png', width: 1600, height: 1000 },
    tags: ['TypeScript', 'Node.js', 'Express', 'Zod'],
    kind: 'openSource',
    repo: 'https://github.com/valencesama47/Egide',
    caseStudy: true,
  },
  {
    id: 'hurryline',
    name: 'Hurryline',
    image: { src: '/img/slowtime.webp', width: 1600, height: 837 },
    tags: ['Next.js', 'Stripe'],
    kind: 'freelance',
    demo: 'https://www.hurryline.com/fr',
    caseStudy: true,
  },
  {
    id: 'ok2gether',
    name: 'Ok2gether',
    image: { src: '/img/ok2gether.webp', width: 1600, height: 837 },
    tags: ['React.js'],
    kind: 'freelance',
    demo: 'https://ok2gether.fr/',
    caseStudy: true,
  },
  {
    id: 'yowl',
    name: 'Yowl',
    image: { src: '/img/trustr.webp', width: 1280, height: 1024 },
    tags: ['Vue.js', 'Laravel', 'MySQL'],
    kind: 'school',
  },
  {
    id: 'tekbot',
    name: 'Tekbot Robotics Challenge',
    image: { src: '/img/trc.webp', width: 1600, height: 839 },
    tags: ['Laravel', 'Vue.js', 'WebSocket'],
    kind: 'school',
    demo: 'https://hub.tekbot.io/',
  },
  {
    id: 'showtime',
    name: 'ShowTime',
    image: { src: '/img/showtime.webp', width: 1087, height: 564 },
    tags: ['NestJS', 'MongoDB', 'EJS'],
    kind: 'school',
  },
] as const satisfies readonly ProjectBase[]

export type ProjectId = (typeof items)[number]['id']

export interface Project extends ProjectBase {
  id: ProjectId
}

export const projects: readonly Project[] = items

export const caseStudyIds: readonly ProjectId[] = projects.filter(p => p.caseStudy).map(p => p.id)
