interface Named {
  id: string
  name: string
}

// Accepts a 1-based number, an exact id or name, or an id prefix.
export function findProjectIndex(query: string, items: readonly Named[]): number {
  const q = query.toLowerCase().trim()
  if (!q) return -1

  if (/^\d+$/.test(q)) {
    const index = Number(q) - 1
    return index >= 0 && index < items.length ? index : -1
  }

  const exact = items.findIndex(p => p.id === q || p.name.toLowerCase() === q)
  if (exact >= 0) return exact
  return items.findIndex(p => p.id.startsWith(q))
}
