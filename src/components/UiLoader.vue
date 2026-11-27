<script setup lang="ts">
import type { PropType } from "vue"
import { loaderMeta, type LoaderSize, type LoaderTone, type LoaderVariant } from "./loader.meta"

/*
 * An animated loading indicator: one SVG whose own shapes animate with CSS
 * (loader.css), sized with --ui-loader-size and coloured by `tone`
 * (currentColor by default). Variants are declared in loader.meta.ts.
 *
 * It's an image named by `label` ("Loading"); pass an empty label when
 * the loader sits in something that already says it's busy (a pending
 * button, a region with aria-busy) to hide it from screen readers.
 * With reduced motion the shapes hold a still frame.
 */
const props = defineProps({
  variant: { type: String as PropType<LoaderVariant>, default: loaderMeta.defaults.variant },
  size: { type: String as PropType<LoaderSize>, default: loaderMeta.defaults.size },
  tone: { type: String as PropType<LoaderTone>, default: "current" },
  label: { type: String, default: "Loading" },
})

/** Three dots and four bars, placed across the 24 grid; spokes go round it. */
const dots = [5, 12, 19]
const bars = [6, 10, 14, 18]
const spokes = Array.from({ length: 8 }, (_, index) => index * 45)
</script>

<template>
  <svg
    class="ui-loader"
    :data-variant="variant"
    :data-size="size"
    :data-tone="tone"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    :role="props.label ? 'img' : undefined"
    :aria-label="props.label || undefined"
    :aria-hidden="props.label ? undefined : 'true'"
  >
    <template v-if="variant === 'ring'">
      <circle class="ui-loader-track" cx="12" cy="12" r="9" />
      <circle class="ui-loader-spin" cx="12" cy="12" r="9" pathLength="100" stroke-dasharray="25 100" />
    </template>
    <g v-else-if="variant === 'arc'" class="ui-loader-spin">
      <circle class="ui-loader-arc" cx="12" cy="12" r="9" pathLength="100" />
    </g>
    <template v-else-if="variant === 'spokes'">
      <path
        v-for="(angle, index) in spokes"
        :key="angle"
        class="ui-loader-spoke"
        d="M12 3V6.5"
        :transform="`rotate(${angle} 12 12)`"
        :style="{ '--ui-loader-index': index }"
      />
    </template>
    <template v-else-if="variant === 'dots'">
      <circle
        v-for="(x, index) in dots"
        :key="x"
        class="ui-loader-dot"
        :cx="x"
        cy="12"
        r="2.25"
        fill="currentColor"
        stroke="none"
        :style="{ '--ui-loader-index': index }"
      />
    </template>
    <template v-else-if="variant === 'bars'">
      <path
        v-for="(x, index) in bars"
        :key="x"
        class="ui-loader-bar"
        :d="`M${x} 6V18`"
        :style="{ '--ui-loader-index': index }"
      />
    </template>
    <template v-else-if="variant === 'pulse'">
      <circle
        v-for="index in 2"
        :key="index"
        class="ui-loader-wave"
        cx="12"
        cy="12"
        r="9"
        :style="{ '--ui-loader-index': index - 1 }"
      />
      <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </template>
  </svg>
</template>
