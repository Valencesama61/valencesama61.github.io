export interface SkillSource {
  name: string
  skills: readonly string[]
}

// Splits a group between skills used in a listed job or project, with their names, and the others.
export function groupByUse(items: readonly string[], sources: readonly SkillSource[]) {
  const entries = items.map(name => ({ name, usedIn: sources.filter(s => s.skills.includes(name)).map(s => s.name) }))
  return {
    used: entries.filter(entry => entry.usedIn.length > 0),
    others: entries.filter(entry => entry.usedIn.length === 0).map(entry => entry.name),
  }
}
