// Static generation for both locales; only /api/contact runs on the server.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n', '@nuxt/eslint', '@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },

  fonts: {
    families: [{ name: 'JetBrains Mono', weights: [400, 500, 700] }],
  },

  i18n: {
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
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
      meta: [{ name: 'theme-color', content: '#070b14' }],
    },
  },

  nitro: {
    prerender: { routes: ['/', '/en', '/sitemap.xml', '/robots.txt'] },
  },
})
