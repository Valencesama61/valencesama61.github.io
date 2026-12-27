import type { Corner } from '../terminalLayout'

export type { Corner }
export type Tone = 'text' | 'echo' | 'muted'
export type Locale = 'fr' | 'en'
export type SectionId = 'top' | 'experience' | 'projects' | 'skills' | 'about' | 'contact'

// A log line is made of plain strings and clickable commands.
export type LogPart = string | { label: string, command: string }

export interface TerminalProject {
  id: string
  name: string
  tags: readonly string[]
}

export interface TerminalSkillGroup {
  label: string
  items: readonly string[]
}

export interface TerminalContext {
  t: (key: string, params?: Record<string, string | number>) => string
  projects: readonly TerminalProject[]
  skillGroups: readonly TerminalSkillGroup[]
  contact: { email: string, location: string, github: string }
  print: (parts: LogPart | LogPart[], tone?: Tone) => void
  goto: (section: SectionId) => void
  openProject: (id: string) => void
  closeProject: () => void
  setLocale: (locale: Locale) => void
  downloadCv: () => void
  move: (corner: Corner) => void
  clear: () => void
  close: () => void
  celebrate: () => void
}
