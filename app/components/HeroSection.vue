<script setup lang="ts">
const { t } = useI18n()
const { open } = useTerminalState()
const cv = useCv()

const phrases = computed(() => [1, 2, 3, 4].map(n => t(`hero.typed${n}`)))

const frame = useTemplateRef<HTMLElement>('frame')

onMounted(() => {
  const node = frame.value
  if (!node) return
  // Hidden only once script runs, so the photo never stays invisible without JavaScript.
  node.classList.add('reveal')
  const observer = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      node.classList.add('in')
      observer.disconnect()
    }
  }, { threshold: 0.15 })
  observer.observe(node)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <div class="wrap">
    <section class="hero">
      <div class="avoid">
        <p class="kick">
          $ whoami
        </p>
        <h1>
          <span class="accent">Valence</span><br>Odounbourou<span class="cursor" aria-hidden="true" />
        </h1>
        <p class="sr-only">
          {{ $t('hero.sr') }}
        </p>
        <TypedText :phrases="phrases" />
        <div class="cta">
          <a class="btn main" href="#projects">{{ $t('hero.seeProjects') }}</a>
          <a class="btn" :href="cv.path" :download="cv.fileName">{{ $t('hero.downloadCv') }}</a>
          <button class="btn only-desktop" type="button" aria-controls="terminal" @click="open">
            {{ $t('hero.openTerminal') }}
          </button>
        </div>
      </div>
      <div ref="frame" class="frame">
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
