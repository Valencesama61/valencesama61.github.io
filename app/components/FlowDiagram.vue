<script setup lang="ts">
// Static schema, no real figures: one wallet feeds sub-wallets that pay many beneficiaries.
const subWalletX = [80, 260, 440] as const
const beneficiaryOffsets = [-45, -15, 15, 45] as const

const beneficiaries = subWalletX.flatMap((x, group) =>
  beneficiaryOffsets.map((offset, index) => ({
    from: x,
    to: x + offset,
    delay: (group * 0.3 + index * 0.3).toFixed(1),
  })),
)
</script>

<template>
  <svg viewBox="0 0 520 370" role="img" :aria-label="$t('experience.diagram.alt')">
    <path class="flow" d="M260 78 C260 130 80 130 80 190" />
    <path class="flow" d="M260 78 V190" />
    <path class="flow" d="M260 78 C260 130 440 130 440 190" />
    <path v-for="b in beneficiaries" :key="`l-${b.from}-${b.to}`" class="flow thin" :d="`M${b.from} 240 L${b.to} 312`" />

    <rect class="node" x="160" y="22" width="200" height="56" rx="10" />
    <text x="260" y="55">{{ $t('experience.diagram.main') }}</text>

    <template v-for="x in subWalletX" :key="x">
      <rect class="node" :x="x - 70" y="190" width="140" height="50" rx="10" />
      <text :x="x" y="220">{{ $t('experience.diagram.sub') }}</text>
    </template>

    <circle v-for="b in beneficiaries" :key="`d-${b.from}-${b.to}`" class="dot" :cx="b.to" cy="318" r="6" :style="{ animationDelay: `${b.delay}s` }" />
    <text x="260" y="356">{{ $t('experience.diagram.bulk') }}</text>
  </svg>
</template>
