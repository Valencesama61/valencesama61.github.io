<script setup lang="ts">
const { locale, setLocale } = useI18n()
</script>

<template>
  <div class="lang" role="group" :aria-label="$t('nav.language')">
    <button type="button" lang="fr" :aria-pressed="locale === 'fr'" @click="setLocale('fr')">
      FR
    </button>
    <button type="button" lang="en" :aria-pressed="locale === 'en'" @click="setLocale('en')">
      EN
    </button>
  </div>
</template>
