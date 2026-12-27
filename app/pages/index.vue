<script setup lang="ts">
import { profile } from '~/data/profile'
import { skillGroups } from '~/data/skills'

const { t, locale } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl

const lang = computed<SeoLocale>(() => (locale.value === 'en' ? 'en' : 'fr'))
const url = computed(() => pageUrl(siteUrl, lang.value))
const image = `${siteUrl.replace(/\/+$/, '')}/og.png`

const jsonLd = computed(() => buildPersonJsonLd({
  siteUrl,
  locale: lang.value,
  name: profile.name,
  jobTitle: t('meta.jobTitle'),
  description: t('meta.description'),
  city: 'Cotonou',
  country: 'BJ',
  image,
  sameAs: [profile.githubUrl, profile.linkedinUrl],
  skills: skillGroups.flatMap(group => group.items),
}))

useHead(() => ({
  htmlAttrs: { lang: lang.value },
  link: [
    { rel: 'canonical', href: url.value },
    { rel: 'alternate', hreflang: 'fr', href: pageUrl(siteUrl, 'fr') },
    { rel: 'alternate', hreflang: 'en', href: pageUrl(siteUrl, 'en') },
    { rel: 'alternate', hreflang: 'x-default', href: pageUrl(siteUrl, 'fr') },
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }],
}))

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
  ogTitle: () => t('meta.title'),
  ogDescription: () => t('meta.description'),
  ogType: 'website',
  ogUrl: () => url.value,
  ogSiteName: profile.name,
  ogLocale: () => (lang.value === 'en' ? 'en_US' : 'fr_FR'),
  ogLocaleAlternate: () => (lang.value === 'en' ? 'fr_FR' : 'en_US'),
  ogImage: image,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t('meta.ogImageAlt'),
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.title'),
  twitterDescription: () => t('meta.description'),
  twitterImage: image,
})
</script>

<template>
  <main id="top">
    <HeroSection />
    <ExperienceSection />
    <ProjectsSection />
    <SkillsSection />
    <AboutSection />
    <ContactSection />
  </main>
</template>
