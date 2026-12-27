<script setup lang="ts">
import { experiences } from '~/data/experience'

const { locale } = useI18n()

const entries = computed(() => experiences.map(({ text, ...entry }) => ({ ...entry, ...text[locale.value] })))

const track = useTemplateRef<HTMLElement>('track')
const edges = ref({ atStart: true, atEnd: false })
// Cards cut by the edge of the track step back, so the readable ones stand out.
const receded = ref(new Set<string>())

const detail = useTemplateRef<HTMLElement>('detail')
const isOpen = ref(false)
// Kept when the panel closes, so its text stays in place while it folds.
const currentId = ref(experiences[0]!.id)

const isShown = (id: string) => isOpen.value && currentId.value === id
const cardOf = (id: string) => track.value?.querySelector<HTMLElement>(`[data-id="${id}"]`)

async function toggle(id: string) {
  if (isShown(id)) {
    isOpen.value = false
    return
  }
  currentId.value = id
  isOpen.value = true
  await nextTick()
  // Moves the track alone: a second scrollIntoView would cancel the scroll of the page to the panel.
  if (receded.value.has(id)) track.value?.scrollTo({ left: cardOf(id)?.offsetLeft })
  detail.value?.scrollIntoView({ block: 'nearest' })
}

function close() {
  isOpen.value = false
  cardOf(currentId.value)?.querySelector('button')?.focus({ preventScroll: true })
}

function updateEdges() {
  if (track.value) edges.value = scrollEdges(track.value)
}

function move(direction: 1 | -1) {
  const card = track.value?.querySelector('li')
  if (!track.value || !card) return
  const gap = Number.parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0
  track.value.scrollBy({ left: direction * (card.offsetWidth + gap) })
}

onMounted(() => {
  if (!track.value) return
  // The terminal narrows the track without resizing the window.
  const observer = new ResizeObserver(updateEdges)
  observer.observe(track.value)

  const visibility = new IntersectionObserver((changes) => {
    const next = new Set(receded.value)
    for (const { target, intersectionRatio } of changes) {
      const id = (target as HTMLElement).dataset.id!
      if (intersectionRatio < 0.9) next.add(id)
      else next.delete(id)
    }
    receded.value = next
  }, { root: track.value, threshold: 0.9 })
  for (const card of track.value.querySelectorAll('.xp-card')) visibility.observe(card)

  onBeforeUnmount(() => {
    observer.disconnect()
    visibility.disconnect()
  })
})
</script>

<template>
  <section id="experience" class="block">
    <div class="wrap">
      <div v-reveal class="xp-head avoid">
        <h2 id="experience-title">
          {{ $t('experience.title') }}
        </h2>
        <!-- aria-disabled rather than disabled: the button keeps the focus once the edge is reached. -->
        <div class="xp-nav">
          <button type="button" :aria-label="$t('experience.previous')" :aria-disabled="edges.atStart" @click="move(-1)">
            ←
          </button>
          <button type="button" :aria-label="$t('experience.next')" :aria-disabled="edges.atEnd" @click="move(1)">
            →
          </button>
        </div>
      </div>
      <div v-reveal="1" class="xp-bleed avoid">
        <div ref="track" class="xp-track" role="region" aria-labelledby="experience-title" tabindex="0" @scroll.passive="updateEdges">
          <ol role="list">
            <li v-for="entry in entries" :key="entry.id" class="xp-card" :class="{ receded: receded.has(entry.id), selected: isShown(entry.id) }" :data-id="entry.id">
              <p class="when">
                <time :datetime="entry.start">{{ formatMonth(entry.start, locale) }}</time>
                -
                <time v-if="entry.end" :datetime="entry.end">{{ formatMonth(entry.end, locale) }}</time>
                <template v-else>
                  {{ $t('experience.present') }}
                </template>
              </p>
              <h3>{{ entry.company }}</h3>
              <p class="xp-role">
                {{ entry.role }}
              </p>
              <p class="xp-summary">
                {{ entry.summary }}
              </p>
              <ul v-if="entry.results" class="xp-results" :aria-label="$t('experience.results')">
                <li v-for="item in entry.results" :key="item">
                  {{ item }}
                </li>
              </ul>
              <div v-if="entry.stack" class="tags">
                <span v-for="tag in entry.stack" :key="tag" class="tag">{{ tag }}</span>
              </div>
              <button class="xp-toggle" type="button" aria-controls="xp-detail" :aria-expanded="isShown(entry.id)" @click="toggle(entry.id)">
                {{ $t(isShown(entry.id) ? 'experience.hide' : 'experience.details') }}<span class="sr-only"> : {{ entry.company }}</span>
              </button>
            </li>
          </ol>
        </div>
      </div>
      <div id="xp-detail" class="xp-detail avoid" :class="{ open: isOpen }" @keydown.esc="close">
        <div ref="detail">
          <article v-for="entry in entries" :key="entry.id" class="xp-panel" :hidden="entry.id !== currentId">
            <header>
              <h3>{{ entry.company }}</h3>
              <p v-if="entry.about">
                {{ entry.about }}
              </p>
              <p v-if="entry.location">
                {{ entry.location }}
              </p>
              <button class="btn" type="button" @click="close">
                {{ $t('experience.close') }}
              </button>
            </header>
            <ul>
              <li v-for="item in entry.contributions" :key="item">
                {{ item }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
