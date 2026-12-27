<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const key = computed(() => (props.error.statusCode === 404 ? 'notFound' : 'failed'))

useHead({ htmlAttrs: { lang: locale } })
useSeoMeta({ title: () => t(`error.${key.value}`), robots: 'noindex' })
</script>

<template>
  <main class="wrap error-page">
    <!-- Plain links: a full load leaves the error state behind. -->
    <a class="logo" :href="localePath('/')">&gt; valence.odounbourou</a>
    <h1>{{ $t(`error.${key}`) }}</h1>
    <p class="lead">
      {{ $t(`error.${key}Text`) }}
    </p>
    <a class="btn main" :href="localePath('/')">{{ $t('error.home') }}</a>
  </main>
</template>
