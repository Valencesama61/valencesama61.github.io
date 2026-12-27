// The prerendered page carries the build year, shared through the payload so hydration matches.
// The browser corrects it after load, so the footer stays right without a rebuild.
export function useCurrentYear() {
  const year = useState('current-year', () => new Date().getFullYear())
  onMounted(() => { year.value = new Date().getFullYear() })
  return year
}
