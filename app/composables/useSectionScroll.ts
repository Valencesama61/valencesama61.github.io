import type { SectionId } from '~/utils/terminal/types'

export function useSectionScroll() {
  const reduced = useReducedMotion()

  function goTo(section: SectionId) {
    document.getElementById(section)?.scrollIntoView({
      behavior: reduced.value ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return { goTo }
}
