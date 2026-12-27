export type SeoLocale = 'fr' | 'en'

const PATHS: Record<SeoLocale, string> = { fr: '/', en: '/en' }

function trimSlash(url: string) {
  return url.replace(/\/+$/, '')
}

export function pageUrl(siteUrl: string, locale: SeoLocale) {
  return `${trimSlash(siteUrl)}${PATHS[locale]}`
}

export function buildRobots(siteUrl: string) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${trimSlash(siteUrl)}/sitemap.xml\n`
}

// Each page lists both languages, so search engines serve the right one.
export function buildSitemap(siteUrl: string) {
  const alternates = (Object.keys(PATHS) as SeoLocale[])
    .map(locale => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${pageUrl(siteUrl, locale)}"/>`)
    .join('\n')
  const entries = (Object.keys(PATHS) as SeoLocale[])
    .map(locale => `  <url>\n    <loc>${pageUrl(siteUrl, locale)}</loc>\n${alternates}\n  </url>`)
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`
}

export interface PersonInput {
  siteUrl: string
  locale: SeoLocale
  name: string
  jobTitle: string
  description: string
  city: string
  country: string
  image: string
  sameAs: readonly string[]
  skills: readonly string[]
}

export function buildPersonJsonLd(input: PersonInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': input.name,
    'jobTitle': input.jobTitle,
    'description': input.description,
    'url': pageUrl(input.siteUrl, input.locale),
    'image': input.image,
    'address': { '@type': 'PostalAddress', 'addressLocality': input.city, 'addressCountry': input.country },
    'sameAs': input.sameAs,
    'knowsAbout': input.skills,
  }
}

// Whole years of practice, counted by calendar year so the figure moves on 1 January.
export function yearsSince(startYear: number, currentYear: number) {
  return Math.max(0, currentYear - startYear)
}
