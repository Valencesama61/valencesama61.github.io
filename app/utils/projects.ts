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

// Neighbours in a circular list. None when the item is alone or unknown.
export function findNeighbours<T extends { id: string }>(id: string, items: readonly T[]): { previous?: T, next?: T } {
  const index = items.findIndex(item => item.id === id)
  if (index < 0 || items.length < 2) return {}
  return {
    previous: items[(index + items.length - 1) % items.length],
    next: items[(index + 1) % items.length],
  }
}
