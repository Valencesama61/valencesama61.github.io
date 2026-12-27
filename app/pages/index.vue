<script setup lang="ts">
import { profile } from '~/data/profile'
import { skillGroups } from '~/data/skills'

const { t, locale } = useI18n()
const { isOpen } = useTerminalState()
const siteUrl = useRuntimeConfig().public.siteUrl

const { image } = usePageSeo({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
  urls: { fr: pageUrl(siteUrl, 'fr'), en: pageUrl(siteUrl, 'en') },
})

const jsonLd = computed(() => buildPersonJsonLd({
  siteUrl,
  locale: locale.value,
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
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }],
}))
</script>

<template>
  <main id="top">
    <HeroSection />
    <ExperienceSection />
    <ProjectsSection />
    <SkillsSection />
    <!-- The open terminal covers the right column. -->
    <div class="pair" :class="{ stacked: isOpen }">
      <AboutSection />
      <ContactSection />
    </div>
  </main>
</template>
