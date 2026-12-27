import type { SeoLocale } from '../../shared/utils/seo'

// Accepts YYYY-MM, or YYYY when the month is unknown.
export function formatMonth(value: string, locale: SeoLocale): string {
  if (!value.includes('-')) return value
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}-01T00:00:00Z`))
}
