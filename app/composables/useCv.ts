import { profile } from '~/data/profile'

// The CV follows the page language.
export function useCv() {
  const { locale } = useI18n()
  return computed(() => profile.cv[locale.value === 'en' ? 'en' : 'fr'])
}
