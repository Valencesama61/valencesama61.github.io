export type SeoLocale = 'fr' | 'en'

// Trailing slashes everywhere: GitHub Pages redirects to them, and these URLs must not redirect.
const HOME_PATHS: Record<SeoLocale, string> = { fr: '/', en: '/en/' }
const PROJECT_PATHS: Record<SeoLocale, string> = { fr: '/projets/', en: '/en/projects/' }

function trimSlash(url: string) {
  return url.replace(/\/+$/, '')
}

export function pageUrl(siteUrl: string, locale: SeoLocale) {
  return `${trimSlash(siteUrl)}${HOME_PATHS[locale]}`
}

export function projectPath(locale: SeoLocale, id: string) {
  return `${PROJECT_PATHS[locale]}${id}/`
}

export function projectUrl(siteUrl: string, locale: SeoLocale, id: string) {
  return `${trimSlash(siteUrl)}${projectPath(locale, id)}`
}

export function buildRobots(siteUrl: string) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${trimSlash(siteUrl)}/sitemap.xml\n`
}

// Each page lists both languages, so search engines serve the right one.
function sitemapEntries(urls: Record<SeoLocale, string>) {
  const alternates = Object.entries(urls)
    .map(([locale, url]) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${url}"/>`)
    .join('\n')
  return Object.values(urls).map(url => `  <url>\n    <loc>${url}</loc>\n${alternates}\n  </url>`)
}

export function buildSitemap(siteUrl: string, projectIds: readonly string[]) {
  const entries = [
    { fr: pageUrl(siteUrl, 'fr'), en: pageUrl(siteUrl, 'en') },
    ...projectIds.map(id => ({ fr: projectUrl(siteUrl, 'fr', id), en: projectUrl(siteUrl, 'en', id) })),
  ].flatMap(sitemapEntries).join('\n')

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
