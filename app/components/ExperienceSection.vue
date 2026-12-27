<script setup lang="ts">
const cards = ['wallet', 'subWallet', 'microcredit', 'bulkPayout'] as const
</script>

<template>
  <section id="experience" class="block">
    <div class="wrap">
      <p class="label avoid">
        {{ $t('experience.label') }}
      </p>
      <h2 class="avoid">
        {{ $t('experience.title') }}
      </h2>
      <div class="ex-grid">
        <div>
          <div class="role avoid">
            <span>{{ $t('experience.role') }}</span>
            <span class="badge">{{ $t('experience.badge') }}</span>
          </div>
          <p class="lead avoid">
            {{ $t('experience.intro') }}
          </p>
          <div class="cards avoid">
            <div v-for="card in cards" :key="card" class="fin-card">
              <FinIcon :name="card" />
              <h3>{{ $t(`experience.cards.${card}.title`) }}</h3>
              <p>{{ $t(`experience.cards.${card}.text`) }}</p>
            </div>
          </div>
          <p class="more avoid">
            {{ $t('experience.more') }}
          </p>
          <div class="demands avoid">
            <b>{{ $t('experience.demandsTitle') }}</b>
            <ul>
              <li>{{ $t('experience.demand1') }}</li>
              <li>{{ $t('experience.demand2') }}</li>
              <li>{{ $t('experience.demand3') }}</li>
            </ul>
          </div>
        </div>
        <div class="diagram avoid">
          <FlowDiagram />
        </div>
      </div>
    </div>
  </section>
</template>
