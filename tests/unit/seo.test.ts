import { describe, expect, it } from 'vitest'
import { buildPersonJsonLd, buildRobots, buildSitemap, pageUrl, yearsSince } from '../../shared/utils/seo'

const site = 'https://example.dev/'

describe('pageUrl', () => {
  it('maps French to the root and English to /en without a double slash', () => {
    expect(pageUrl(site, 'fr')).toBe('https://example.dev/')
    expect(pageUrl(site, 'en')).toBe('https://example.dev/en')
  })
})

describe('buildSitemap', () => {
  it('lists both pages with hreflang alternates', () => {
    const xml = buildSitemap(site)
    expect(xml).toContain('<loc>https://example.dev/</loc>')
    expect(xml).toContain('<loc>https://example.dev/en</loc>')
    expect(xml.match(/hreflang="fr"/g)).toHaveLength(2)
    expect(xml.match(/hreflang="en"/g)).toHaveLength(2)
  })
})

describe('buildRobots', () => {
  it('allows crawling and points to the sitemap', () => {
    expect(buildRobots(site)).toBe('User-agent: *\nAllow: /\n\nSitemap: https://example.dev/sitemap.xml\n')
  })
})

describe('buildPersonJsonLd', () => {
  it('describes the person for the requested language', () => {
    const data = buildPersonJsonLd({
      siteUrl: site,
      locale: 'en',
      name: 'Ada',
      jobTitle: 'Developer',
      description: 'desc',
      city: 'Cotonou',
      country: 'BJ',
      image: 'https://example.dev/og.png',
      sameAs: ['https://github.com/ada'],
      skills: ['NestJS'],
    })
    expect(data['@type']).toBe('Person')
    expect(data.url).toBe('https://example.dev/en')
    expect(data.sameAs).toEqual(['https://github.com/ada'])
  })
})

describe('yearsSince', () => {
  it('moves up on the first day of the year', () => {
    expect(yearsSince(2022, 2026)).toBe(4)
    expect(yearsSince(2022, 2027)).toBe(5)
  })

  it('never goes negative', () => {
    expect(yearsSince(2030, 2026)).toBe(0)
  })
})
