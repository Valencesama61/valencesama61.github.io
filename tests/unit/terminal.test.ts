import { beforeEach, describe, expect, it, vi } from 'vitest'
import { runCommand } from '../../app/utils/terminal/commands'
import { completeCommand, needsArgument, parseCommand } from '../../app/utils/terminal/parse'
import type { LogPart, TerminalContext, Tone } from '../../app/utils/terminal/types'

describe('parseCommand', () => {
  it('splits name and arguments and lowercases the name', () => {
    expect(parseCommand('  OPEN   trustr ')).toEqual({ name: 'open', args: ['trustr'] })
  })

  it('returns null for blank input', () => {
    expect(parseCommand('   ')).toBeNull()
  })
})

describe('completeCommand', () => {
  const ids = ['trustr', 'rotten-movies', 'lintra']

  it('completes command names', () => {
    expect(completeCommand('pro', ids)).toEqual(['projects'])
    expect(completeCommand('c', ids)).toEqual(['contact', 'cv', 'clear', 'coffee'])
  })

  it('completes project ids after open', () => {
    expect(completeCommand('open r', ids)).toEqual(['open rotten-movies'])
  })

  it('completes languages after lang', () => {
    expect(completeCommand('lang e', ids)).toEqual(['lang en'])
  })

  it('flags commands that expect an argument', () => {
    expect(needsArgument('open')).toBe(true)
    expect(needsArgument('help')).toBe(false)
  })
})

describe('runCommand', () => {
  const printed: { text: string, tone?: Tone }[] = []
  let ctx: TerminalContext

  function flatten(parts: LogPart | LogPart[]): string {
    return [parts].flat().map(part => (typeof part === 'string' ? part : part.label)).join('')
  }

  beforeEach(() => {
    printed.length = 0
    ctx = {
      t: (key, params) => (params ? `${key}:${JSON.stringify(params)}` : key),
      projects: [
        { id: 'trustr', name: 'TrustR', tags: ['Vue.js'], hasPage: true },
        { id: 'lintra', name: 'Lintra', tags: ['Nest.js', 'EJS'], url: 'https://lintra.dev/', hasPage: false },
        { id: 'offline', name: 'Offline', tags: ['PHP'], hasPage: false },
      ],
      skillGroups: [{ label: 'Backend', items: ['Laravel', 'Nest.js'] }],
      contact: { email: 'a@b.c', location: 'Cotonou', github: 'github.com/x' },
      print: (parts, tone) => printed.push({ text: flatten(parts), tone }),
      goto: vi.fn(),
      openProject: vi.fn(),
      setLocale: vi.fn(),
      downloadCv: vi.fn(),
      move: vi.fn(),
      clear: vi.fn(),
      close: vi.fn(),
      celebrate: vi.fn(),
    }
  })

  it('ignores blank input without echoing it', () => {
    runCommand('   ', ctx)
    expect(printed).toEqual([])
  })

  it('echoes the command before running it', () => {
    runCommand('about', ctx)
    expect(printed[0]).toEqual({ text: '$ about', tone: 'echo' })
    expect(ctx.goto).toHaveBeenCalledWith('about')
  })

  it('lists projects as clickable open commands and scrolls to them', () => {
    runCommand('projects', ctx)
    expect(printed.map(line => line.text)).toContain('01 TrustR')
    expect(ctx.goto).toHaveBeenCalledWith('projects')
  })

  it('opens the page of a project by name or number', () => {
    runCommand('open TrustR', ctx)
    runCommand('open 1', ctx)
    expect(ctx.openProject).toHaveBeenCalledTimes(2)
    expect(ctx.openProject).toHaveBeenCalledWith('trustr')
    expect(ctx.goto).not.toHaveBeenCalled()
  })

  it('shows a project without a page in the projects section, with its link', () => {
    runCommand('open lintra', ctx)
    expect(ctx.openProject).not.toHaveBeenCalled()
    expect(ctx.goto).toHaveBeenCalledWith('projects')
    expect(printed.slice(1).map(line => line.text)).toEqual(['Lintra: Nest.js, EJS', 'https://lintra.dev/'])
  })

  it('prints no link for a project that has none', () => {
    runCommand('open offline', ctx)
    expect(printed.slice(1).map(line => line.text)).toEqual(['Offline: PHP'])
    expect(ctx.goto).toHaveBeenCalledWith('projects')
  })

  it('reports an unknown project', () => {
    runCommand('open nope', ctx)
    expect(ctx.openProject).not.toHaveBeenCalled()
    expect(ctx.goto).not.toHaveBeenCalled()
    expect(printed.at(-1)?.text).toBe('terminal.notFound')
  })

  it('switches language only for fr and en', () => {
    runCommand('lang en', ctx)
    runCommand('lang de', ctx)
    expect(ctx.setLocale).toHaveBeenCalledTimes(1)
    expect(ctx.setLocale).toHaveBeenCalledWith('en')
    expect(printed.at(-1)?.text).toBe('terminal.langUsage')
  })

  it('moves the window to a valid corner only', () => {
    runCommand('move br', ctx)
    runCommand('move middle', ctx)
    expect(ctx.move).toHaveBeenCalledTimes(1)
    expect(ctx.move).toHaveBeenCalledWith('br')
  })

  it('triggers the CV download', () => {
    runCommand('cv', ctx)
    expect(ctx.downloadCv).toHaveBeenCalled()
  })

  it('celebrates only on the exact sudo phrase', () => {
    runCommand('sudo rm -rf', ctx)
    expect(ctx.celebrate).not.toHaveBeenCalled()
    runCommand('sudo hire valence', ctx)
    expect(ctx.celebrate).toHaveBeenCalled()
    expect(ctx.goto).toHaveBeenCalledWith('contact')
  })

  it('does not run inherited object properties as commands', () => {
    runCommand('constructor', ctx)
    runCommand('toString', ctx)
    expect(printed.filter(line => line.tone === 'muted').map(line => line.text)).toEqual([
      'terminal.unknown:{"name":"constructor"}',
      'terminal.unknown:{"name":"tostring"}',
    ])
  })
})
