// Shared so the terminal can open a project that the page then displays.
export function useProjectSelection() {
  const selectedId = useState<string | null>('selected-project', () => null)

  return {
    selectedId,
    select: (id: string) => { selectedId.value = id },
    clear: () => { selectedId.value = null },
  }
}
