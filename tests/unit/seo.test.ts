import { describe, expect, it } from 'vitest'
import { buildPersonJsonLd, buildRobots, buildSitemap, pageUrl, projectUrl } from '../../shared/utils/seo'

const site = 'https://example.dev/'

describe('pageUrl', () => {
  it('maps French to the root and English to /en/ without a double slash', () => {
    expect(pageUrl(site, 'fr')).toBe('https://example.dev/')
    expect(pageUrl(site, 'en')).toBe('https://example.dev/en/')
  })
})

describe('projectUrl', () => {
  it('translates the path and ends with a slash', () => {
    expect(projectUrl(site, 'fr', 'egide')).toBe('https://example.dev/projets/egide/')
    expect(projectUrl(site, 'en', 'egide')).toBe('https://example.dev/en/projects/egide/')
  })
})

describe('buildSitemap', () => {
  it('lists both home pages with hreflang alternates', () => {
    const xml = buildSitemap(site, [])
    expect(xml).toContain('<loc>https://example.dev/</loc>')
    expect(xml).toContain('<loc>https://example.dev/en/</loc>')
    expect(xml.match(/hreflang="fr"/g)).toHaveLength(2)
    expect(xml.match(/hreflang="en"/g)).toHaveLength(2)
  })

  it('adds the given projects in both languages, with a trailing slash on every URL', () => {
    const xml = buildSitemap(site, ['egide'])
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
    expect(urls).toEqual([
      'https://example.dev/',
      'https://example.dev/en/',
      'https://example.dev/projets/egide/',
      'https://example.dev/en/projects/egide/',
    ])
    for (const [, href] of xml.matchAll(/href="(.*?)"/g)) expect(href).toMatch(/\/$/)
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
    expect(data.url).toBe('https://example.dev/en/')
    expect(data.sameAs).toEqual(['https://github.com/ada'])
  })
})
