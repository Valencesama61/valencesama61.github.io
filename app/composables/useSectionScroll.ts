import type { SectionId } from '~/utils/terminal/types'

export function useSectionScroll() {
  const reduced = useReducedMotion()
  const localePath = useLocalePath()

  function goTo(section: SectionId) {
    const node = document.getElementById(section)
    // Section ids only exist on the home page: from elsewhere, the router does the scrolling.
    if (!node) {
      void navigateTo(section === 'top' ? localePath('/') : `${localePath('/')}#${section}`)
      return
    }
    node.scrollIntoView({
      behavior: reduced.value ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return { goTo }
}
