// The prerendered page carries the build year; the browser corrects it after load,
// so figures derived from the year stay right without a rebuild.
export function useCurrentYear() {
  const year = ref(new Date().getFullYear())
  onMounted(() => { year.value = new Date().getFullYear() })
  return year
}
