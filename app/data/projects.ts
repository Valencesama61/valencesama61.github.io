// Texts (description, alt) live in the i18n files under projects.items.<id>.
export interface Project {
  id: string
  name: string
  image: string
  tags: readonly string[]
  demo?: string
  repo?: string
}

export const projects: readonly Project[] = [
  {
    id: 'trustr',
    name: 'TrustR',
    image: '/img/trustr.webp',
    tags: ['Vue.js', 'Laravel', 'MySQL'],
  },
  {
    id: 'egide',
    name: 'Egide',
    image: '/img/egide.png',
    tags: ['TypeScript', 'Node.js', 'Express', 'Zod'],
    repo: 'https://github.com/valencesama47/Egide',
  },
  {
    id: 'trc',
    name: 'TRC',
    image: '/img/trc.webp',
    tags: ['Laravel', 'Vue.js'],
    demo: 'https://hub.tekbot.io/',
  },
  {
    id: 'showtime',
    name: 'ShowTime',
    image: '/img/showtime.webp',
    tags: ['Nest.js', 'MongoDB', 'EJS'],
  },
  {
    id: 'ok2gether',
    name: 'Ok2gether',
    image: '/img/ok2gether.webp',
    tags: ['React.js'],
    demo: 'https://ok2gether.fr/',
  },
  {
    id: 'slowtime',
    name: 'Slowtime',
    image: '/img/slowtime.webp',
    tags: ['Next.js'],
    demo: 'https://www.hurryline.com/fr',
  },
]
