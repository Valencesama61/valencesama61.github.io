// Matches the CSS breakpoint that hides the terminal.
export function useIsMobile() {
  const mobile = ref(false)

  onMounted(() => {
    const query = window.matchMedia('(max-width: 719px)')
    mobile.value = query.matches
    const update = (event: MediaQueryListEvent) => { mobile.value = event.matches }
    query.addEventListener('change', update)
    onBeforeUnmount(() => query.removeEventListener('change', update))
  })

  return mobile
}
