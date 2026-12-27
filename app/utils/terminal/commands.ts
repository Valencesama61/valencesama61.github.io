import { findProjectIndex } from '../projects'
import { isCorner } from '../terminalLayout'
import { parseCommand } from './parse'
import type { TerminalContext } from './types'

type Handler = (args: string[], ctx: TerminalContext) => void

const HELP_ENTRIES: readonly (readonly [command: string, key: string])[] = [
  ['whoami', 'whoami'],
  ['experience', 'experience'],
  ['projects', 'projects'],
  ['open egide', 'open'],
  ['skills', 'skills'],
  ['about', 'about'],
  ['contact', 'contact'],
  ['cv', 'cv'],
  ['lang en', 'lang'],
  ['move tl', 'move'],
  ['clear', 'clear'],
  ['exit', 'exit'],
]

const COFFEE = '    ( (\n     ) )\n  .______.\n  |      |]\n  \\      /\n   `----\''

function listProjects(_args: string[], ctx: TerminalContext) {
  ctx.print(ctx.t('terminal.projectsCount', { count: ctx.projects.length }), 'muted')
  ctx.projects.forEach((project, index) => {
    ctx.print([`${String(index + 1).padStart(2, '0')} `, { label: project.name, command: `open ${project.id}` }])
  })
  ctx.goto('projects')
}

function showContact(_args: string[], ctx: TerminalContext) {
  ctx.print(`${ctx.t('terminal.email').padEnd(8)}${ctx.contact.email}`)
  ctx.print(`${ctx.t('terminal.place').padEnd(8)}${ctx.contact.location}`)
  ctx.print(`${'github'.padEnd(8)}${ctx.contact.github}`)
  ctx.goto('contact')
}

const handlers: Record<string, Handler> = {
  help(_args, ctx) {
    ctx.print(ctx.t('terminal.helpTitle'), 'muted')
    for (const [command, key] of HELP_ENTRIES) {
      ctx.print([{ label: command, command }, `  ${ctx.t(`terminal.help.${key}`)}`])
    }
  },
  whoami(_args, ctx) {
    ctx.print('Valence Odounbourou')
    ctx.print(ctx.t('terminal.who'), 'muted')
    ctx.goto('top')
  },
  experience(_args, ctx) {
    ctx.print(ctx.t('terminal.experience1'))
    ctx.print(ctx.t('terminal.experience2'), 'muted')
    ctx.goto('experience')
  },
  about(_args, ctx) {
    ctx.print(ctx.t('terminal.about'))
    ctx.goto('about')
  },
  projects: listProjects,
  ls: listProjects,
  open(args, ctx) {
    const index = findProjectIndex(args.join(' '), ctx.projects)
    const project = ctx.projects[index]
    if (!project) {
      ctx.print(ctx.t('terminal.notFound'), 'muted')
      return
    }
    if (project.hasPage) {
      ctx.print(ctx.t('terminal.opening', { name: project.name }), 'muted')
      ctx.openProject(project.id)
      return
    }
    ctx.print(`${project.name}: ${project.tags.join(', ')}`)
    if (project.url) ctx.print([{ label: project.url, href: project.url }])
    ctx.goto('projects')
  },
  skills(_args, ctx) {
    for (const group of ctx.skillGroups) {
      ctx.print(`${group.label.toLowerCase()}: ${group.items.join(', ')}`)
    }
    ctx.goto('skills')
  },
  contact: showContact,
  cv(_args, ctx) {
    ctx.print(ctx.t('terminal.downloadingCv'))
    ctx.downloadCv()
  },
  lang(args, ctx) {
    const locale = args[0]?.toLowerCase()
    if (locale !== 'fr' && locale !== 'en') {
      ctx.print(ctx.t('terminal.langUsage'), 'muted')
      return
    }
    ctx.setLocale(locale)
  },
  move(args, ctx) {
    const corner = args[0]?.toLowerCase() ?? ''
    if (!isCorner(corner)) {
      ctx.print(ctx.t('terminal.moveUsage'), 'muted')
      return
    }
    ctx.move(corner)
    ctx.print(ctx.t('terminal.moved'), 'muted')
  },
  clear(_args, ctx) {
    ctx.clear()
  },
  exit(_args, ctx) {
    ctx.close()
  },
  coffee(_args, ctx) {
    ctx.print(COFFEE, 'muted')
  },
  sudo(args, ctx) {
    if (args.join(' ').toLowerCase() !== 'hire valence') {
      ctx.print(ctx.t('terminal.sudoHint'), 'muted')
      return
    }
    ctx.print(ctx.t('terminal.sudoPrompt'), 'muted')
    ctx.print(ctx.t('terminal.sudoGranted'))
    showContact([], ctx)
    ctx.celebrate()
  },
}

export function runCommand(raw: string, ctx: TerminalContext): void {
  const parsed = parseCommand(raw)
  if (!parsed) return

  ctx.print(`$ ${raw.trim()}`, 'echo')

  const handler = Object.hasOwn(handlers, parsed.name) ? handlers[parsed.name] : undefined
  if (!handler) {
    ctx.print(ctx.t('terminal.unknown', { name: parsed.name }), 'muted')
    return
  }
  handler(parsed.args, ctx)
}
