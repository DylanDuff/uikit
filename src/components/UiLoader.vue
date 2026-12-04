<script setup lang="ts">
import { computed, useId, type PropType } from "vue"
import {
  loaderLabels,
  loaderMeta,
  resolvingLoaders,
  type LoaderSize,
  type LoaderState,
  type LoaderTone,
  type LoaderVariant,
} from "./loader.meta"
import "../css/layers.css"
import "../css/components/loader.css"

/*
 * An animated loading indicator: one SVG whose own shapes animate with CSS
 * (loader.css), sized with --ui-loader-size and coloured by `tone`
 * (currentColor by default). Variants are declared in loader.meta.ts.
 *
 * It's an image named by `label` (by default its state's name: "Loading",
 * "Done", "Warning", "Failed"); pass an empty label when the loader sits
 * in something that already says it's busy (a pending button, a region
 * with aria-busy) to hide it from screen readers.
 *
 * `state` ends a spinner (ring, arc, spokes): change it from loading to
 * success, warning or error and the spinner closes into a ring and draws
 * the state's mark (loader.css). Every mark is always in the SVG, hidden,
 * so the change can transition. With reduced motion the shapes hold a
 * still frame and a result shows at once.
 */
const props = defineProps({
  variant: { type: String as PropType<LoaderVariant>, default: loaderMeta.defaults.variant },
  size: { type: String as PropType<LoaderSize>, default: loaderMeta.defaults.size },
  tone: { type: String as PropType<LoaderTone>, default: "current" },
  state: { type: String as PropType<LoaderState>, default: "loading" },
  /** Defaults to the state's name; empty hides the loader from screen readers. */
  label: { type: String, default: undefined },
})

const name = computed(() => props.label ?? loaderLabels[props.state])
const resolves = computed(() => resolvingLoaders.includes(props.variant))

/*
 * The marks a spinner can end on, drawn as the kit's icons are (Solar
 * Linear, icons.ts): resolved, the loader is check-circle, danger-circle
 * or close-circle. Strokes draw in order (--ui-loader-index); the
 * warning's dot is a filled circle that pops in.
 */
const marks: { state: LoaderState; strokes: string[]; dot?: { cx: number; cy: number } }[] = [
  { state: "success", strokes: ["M8.5 12.5L10.5 14.5L15.5 9.5"] }, // solar:check-circle-linear
  { state: "warning", strokes: ["M12 7V13"], dot: { cx: 12, cy: 16 } }, // solar:danger-circle-linear
  { state: "error", strokes: ["M14.5 9.5L9.5 14.5", "M9.5 9.5L14.5 14.5"] }, // solar:close-circle-linear
]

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
    :data-state="resolves ? state : undefined"
    :role="name ? 'img' : undefined"
    :aria-label="name || undefined"
    :aria-hidden="name ? undefined : 'true'"
  >
    <template v-if="variant === 'ring'">
      <circle class="ui-loader-track" cx="12" cy="12" r="10" />
      <circle class="ui-loader-spin" cx="12" cy="12" r="10" pathLength="100" stroke-dasharray="25 100" />
    </template>
    <g v-else-if="variant === 'arc'" class="ui-loader-spin">
      <circle class="ui-loader-arc" cx="12" cy="12" r="10" pathLength="100" />
    </g>
    <template v-else-if="variant === 'spokes'">
      <path
        v-for="(angle, index) in spokes"
        :key="angle"
        class="ui-loader-spoke"
        d="M12 3V6.5"
        :style="{ '--ui-loader-index': index, rotate: `${angle}deg` }"
      />
    </template>
    <template v-if="resolves">
      <!-- Arc and spokes can't close their own ring: this one draws round as they fade or gather. -->
      <circle v-if="variant !== 'ring'" class="ui-loader-result-ring" cx="12" cy="12" r="10" pathLength="1" />
      <g v-for="mark in marks" :key="mark.state" class="ui-loader-mark" :data-mark="mark.state" stroke-linejoin="round">
        <path
          v-for="(d, index) in mark.strokes"
          :key="d"
          class="ui-loader-mark-stroke"
          :d="d"
          pathLength="1"
          :style="{ '--ui-loader-index': index }"
        />
        <circle v-if="mark.dot" class="ui-loader-mark-dot" :cx="mark.dot.cx" :cy="mark.dot.cy" r="1" fill="currentColor" stroke="none" />
      </g>
    </template>
    <template v-if="variant === 'dots'">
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
