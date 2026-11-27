<script setup lang="ts">
import { ref } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiNumber from "@uikit/components/UiNumber.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"

/*
 * UiNumber on its own: a few formats rolling between values. Shuffle sets
 * them all at once (programmatic updates animate like steps); the steppers
 * show the trend (digits spin up for more, down for less).
 */
const samples = [
  { label: "count", format: undefined, values: [1284, 12, 98765, 407] },
  { label: "currency", format: { style: "currency", currency: "USD" }, values: [49.5, 1299, 7.25, 314.99] },
  { label: "percent", format: { style: "percent", maximumFractionDigits: 1 }, values: [0.724, 0.05, 0.999, 0.381] },
  { label: "compact", format: { notation: "compact" }, values: [12400, 1_600_000, 980, 87_300] },
] satisfies { label: string; format?: Intl.NumberFormatOptions; values: number[] }[]

const round = ref(0)
const count = ref(8)

function shuffle() {
  round.value = (round.value + 1) % samples[0].values.length
}
</script>

<template>
  <div class="number-showcase">
    <div class="variant-grid" style="--variant-columns: 1">
      <template v-for="sample in samples" :key="sample.label">
        <code class="variant-grid-heading">{{ sample.label }}</code>
        <UiNumber class="ui-text-title-1-semibold" :value="sample.values[round]" :format="sample.format" />
      </template>
      <code class="variant-grid-heading">stepped</code>
      <div class="number-showcase-stepper">
        <UiTooltip content="Less" type="label">
          <UiButton variant="secondary" size="sm" icon="minus" @click="count--">Less</UiButton>
        </UiTooltip>
        <UiNumber class="ui-text-title-1-semibold" :value="count" />
        <UiTooltip content="More" type="label">
          <UiButton variant="secondary" size="sm" icon="plus" @click="count++">More</UiButton>
        </UiTooltip>
      </div>
    </div>
    <UiButton variant="secondary" size="sm" icon-start="refresh" @click="shuffle">Shuffle</UiButton>
  </div>
</template>
