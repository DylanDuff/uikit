<script setup lang="ts">
import { computed, useId, type PropType } from "vue"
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

/*
 * Dot matrix: a 3 × 3 grid of dots on the 24 grid.
 *   matrix  a diagonal wave from the top left to the bottom right with a
 *           fading trail, over and over (after BoardUI's agent thinking)
 *   spiral  the outside ring clockwise from the top left, then the centre,
 *           then a rest
 * Both give each dot its step in the sequence (dots on one step light
 * together). sweep has no steps: a hard-edged diagonal bar of light,
 * masked over the dots, glides corner to corner and back.
 */
const grid = [0, 1, 2].flatMap((row) => [0, 1, 2].map((column) => ({ column, row, x: 6 + column * 6, y: 6 + row * 6 })))
const matrixSteps: Record<string, (column: number, row: number) => number> = {
  matrix: (column, row) => column + row,
  spiral: (column, row) => [[0, 1, 2], [7, 8, 3], [6, 5, 4]][row][column],
}
const steppedDots = computed(() => {
  const step = matrixSteps[props.variant]
  return step ? grid.map((dot) => ({ ...dot, step: step(dot.column, dot.row) })) : []
})
const maskId = useId()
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
    <template v-else-if="steppedDots.length">
      <circle
        v-for="dot in steppedDots"
        :key="`${dot.x} ${dot.y}`"
        class="ui-loader-cell"
        :cx="dot.x"
        :cy="dot.y"
        r="2.25"
        fill="currentColor"
        stroke="none"
        :style="{ '--ui-loader-index': dot.step }"
      />
    </template>
    <template v-else-if="variant === 'sweep'">
      <mask :id="maskId">
        <!-- Turned to lie along the anti-diagonal; it moves across it, top left to bottom right. -->
        <g transform="rotate(-45 12 12)">
          <rect class="ui-loader-band" x="-6" y="9" width="36" height="6" fill="white" stroke="none" />
        </g>
      </mask>
      <g v-for="layer in ['dim', 'lit']" :key="layer" :class="`ui-loader-grid-${layer}`" :mask="layer === 'lit' ? `url(#${maskId})` : undefined">
        <circle v-for="dot in grid" :key="`${dot.x} ${dot.y}`" :cx="dot.x" :cy="dot.y" r="2.25" fill="currentColor" stroke="none" />
      </g>
    </template>
  </svg>
</template>
