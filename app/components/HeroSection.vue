<script setup lang="ts">
const localePath = useLocalePath()
const { open } = useTerminalState()
const cv = useCv()
</script>

<template>
  <div class="wrap">
    <section class="hero">
      <div class="avoid">
        <p class="kick">
          $ whoami
        </p>
        <h1>
          Valence<br><span class="nowrap">Odounbourou<span class="cursor" aria-hidden="true" /></span>
        </h1>
        <p class="intro">
          {{ $t('hero.intro') }}
        </p>
        <div class="cta">
          <!-- Same aria-current reset as the section links in AppNav. -->
          <NuxtLink class="btn main" :to="`${localePath('/')}#projects`" :aria-current="undefined">
            {{ $t('hero.seeProjects') }}
          </NuxtLink>
          <a class="btn" :href="cv.path" :download="cv.fileName">{{ $t('hero.downloadCv') }}</a>
          <button class="btn only-desktop" type="button" aria-controls="terminal" @click="open">
            {{ $t('hero.openTerminal') }}
          </button>
        </div>
      </div>
      <div class="frame">
        <div class="bar">
          <i /><i /><i /><span>~/valence</span>
        </div>
        <div class="photo">
          <img src="/img/profile.webp" width="810" height="1080" :alt="$t('hero.photoAlt')" fetchpriority="high">
        </div>
      </div>
    </section>
  </div>
</template>
