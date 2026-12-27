import type { Corner } from '../terminalLayout'

export type { Corner }
export type Tone = 'text' | 'echo' | 'muted'
export type Locale = 'fr' | 'en'
export type SectionId = 'top' | 'experience' | 'projects' | 'skills' | 'about' | 'contact'

// A log line is made of plain strings, clickable commands and external links.
export type LogPart = string | { label: string, command: string } | { label: string, href: string }

export interface TerminalProject {
  id: string
  name: string
  tags: readonly string[]
  // Public demo or repository.
  url?: string
  hasPage: boolean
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
  setLocale: (locale: Locale) => void
  downloadCv: () => void
  move: (corner: Corner) => void
  clear: () => void
  close: () => void
  celebrate: () => void
}
