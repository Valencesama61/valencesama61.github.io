import { profile } from '~/data/profile'

interface PageSeo {
  title: () => string
  description: () => string
  // Canonical URL of the page in each language.
  urls: Record<SeoLocale, string>
}

export function usePageSeo({ title, description, urls }: PageSeo) {
  const { t, locale } = useI18n()
  const image = `${useRuntimeConfig().public.siteUrl.replace(/\/+$/, '')}/og.png`

  useHead(() => ({
    link: [
      { rel: 'canonical', href: urls[locale.value] },
      { rel: 'alternate', hreflang: 'fr', href: urls.fr },
      { rel: 'alternate', hreflang: 'en', href: urls.en },
      { rel: 'alternate', hreflang: 'x-default', href: urls.fr },
    ],
  }))

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: () => urls[locale.value],
    ogSiteName: profile.name,
    ogLocale: () => (locale.value === 'en' ? 'en_US' : 'fr_FR'),
    ogLocaleAlternate: () => (locale.value === 'en' ? 'fr_FR' : 'en_US'),
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('meta.ogImageAlt'),
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })

  return { image }
}
