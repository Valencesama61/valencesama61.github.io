export interface ParsedCommand {
  name: string
  args: string[]
}

export function parseCommand(raw: string): ParsedCommand | null {
  const [name, ...args] = raw.trim().split(/\s+/)
  if (!name) return null
  return { name: name.toLowerCase(), args }
}

// Names offered by Tab completion, in display order.
export const COMMAND_NAMES = [
  'help', 'whoami', 'experience', 'projects', 'ls', 'open', 'skills', 'about', 'contact',
  'cv', 'lang', 'move', 'clear', 'exit', 'coffee', 'sudo hire valence',
] as const

// Candidates for the text typed so far. Arguments are completed for open and lang only.
export function completeCommand(input: string, projectIds: readonly string[]): string[] {
  const value = input.toLowerCase()

  let pool: readonly string[] = COMMAND_NAMES
  if (/^open\s/.test(value)) pool = projectIds.map(id => `open ${id}`)
  else if (/^lang\s/.test(value)) pool = ['lang fr', 'lang en']

  return pool.filter(candidate => candidate.startsWith(value))
}

// Commands that expect an argument keep the cursor after a trailing space.
export function needsArgument(command: string): boolean {
  return ['open', 'move', 'lang'].includes(command)
}
