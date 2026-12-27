import { caseStudyIds } from './app/data/projects'
import { projectPath } from './shared/utils/seo'

const projectRoutes = caseStudyIds.flatMap(id => [projectPath('fr', id), projectPath('en', id)])

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n', '@nuxt/eslint', '@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },
  // Nuxt skips the transition when the visitor asks for reduced motion.
  experimental: { viewTransition: true },

  fonts: {
    families: [
      { name: 'IBM Plex Sans', weights: [400, 600], styles: ['normal'] },
      { name: 'JetBrains Mono', weights: [400, 700], styles: ['normal'] },
    ],
  },

  i18n: {
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    // Same URLs as the canonical links: GitHub Pages redirects the ones without the slash.
    trailingSlash: true,
    detectBrowserLanguage: false,
    // Page paths are translated with definePageMeta.
    customRoutes: 'meta',
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Francais', file: 'fr.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
  },

  runtimeConfig: {
    public: {
      // Override with NUXT_PUBLIC_SITE_URL once the final domain is known.
      siteUrl: 'https://valencesama61.github.io',
    },
  },

  app: {
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [{ name: 'theme-color', content: '#0b0f17' }],
    },
  },

  nitro: {
    prerender: { routes: ['/', '/en', ...projectRoutes, '/sitemap.xml', '/robots.txt'] },
  },
})
