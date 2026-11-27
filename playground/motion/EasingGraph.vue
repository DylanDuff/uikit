<script setup lang="ts">
import { computed } from "vue"
import type { MotionPreview, ReplayPhase } from "./motion"
import { usePhaseStyle } from "./phase"

/*
 * An easing's curve (time across, progress up) with a dot that rides it:
 * the dot's x moves linearly with time and its y with the easing itself,
 * so it traces the curve exactly as the token plays.
 */
const props = withDefaults(
  defineProps<{ preview: MotionPreview; phase: ReplayPhase; instant: boolean; width?: number; height?: number }>(),
  { width: 176, height: 128 }
)

const pad = 16
const plot = computed(() => ({ width: props.width - pad * 2, height: props.height - pad * 2 }))
const toPoint = ([time, progress]: readonly [number, number]) =>
  `${(pad + time * plot.value.width).toFixed(1)},${(props.height - pad - progress * plot.value.height).toFixed(1)}`
const curve = computed(() => props.preview.samples.map(toPoint).join(" "))
const baseline = computed(() => [toPoint([0, 0]), toPoint([1, 1])].join(" "))
const frame = computed(() => ({ x: pad, y: pad, width: plot.value.width, height: plot.value.height }))

const phaseStyle = usePhaseStyle(
  () => props.preview,
  () => props.phase
)
const style = computed(() => ({
  ...phaseStyle.value.style,
  inlineSize: `${props.width}px`,
  blockSize: `${props.height}px`,
  "--motion-travel-x": `${plot.value.width}px`,
  "--motion-travel-y": `${-plot.value.height}px`,
  "--motion-origin-x": `${pad}px`,
  "--motion-origin-y": `${props.height - pad}px`,
}))
</script>

<template>
  <div
    class="motion-graph"
    :style="style"
    :data-at="phaseStyle.at"
    :data-instant="instant ? '' : undefined"
    :data-loop="preview.loop ? '' : undefined"
    aria-hidden="true"
  >
    <svg :viewBox="`0 0 ${width} ${height}`" :width="width" :height="height">
      <rect class="motion-graph-frame" v-bind="frame" />
      <polyline class="motion-graph-baseline" :points="baseline" />
      <polyline class="motion-graph-curve" :points="curve" />
    </svg>
    <span class="motion-x">
      <span class="motion-y motion-dot" />
    </span>
  </div>
</template>
