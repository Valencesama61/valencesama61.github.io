<script setup lang="ts">
const { locale } = useI18n()

useHead({ htmlAttrs: { lang: locale } })
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <AppNav />
    <!-- Outlives page and language changes, so the terminal can observe the content from here. -->
    <div id="page">
      <NuxtPage />
    </div>
    <AppFooter />
    <FloatingTerminal />
    <ConfettiCanvas />
  </div>
</template>
