<script setup lang="ts">
import { computed } from "vue"
import { staggerCount, type MotionPreview, type ReplayPhase } from "./motion"
import { usePhaseStyle } from "./phase"

/*
 * The classic preview: a ball travelling a rail with the easing. Staggered
 * presets show several rails, each delayed by one stagger step.
 */
const props = withDefaults(defineProps<{ preview: MotionPreview; phase: ReplayPhase; instant: boolean; width?: number }>(), {
  width: 176,
})

const rails = computed(() => (props.preview.stagger ? staggerCount : 1))
const phaseStyle = usePhaseStyle(
  () => props.preview,
  () => props.phase
)
const style = computed(() => ({
  ...phaseStyle.value.style,
  inlineSize: `${props.width}px`,
  "--motion-travel-x": `calc(${props.width}px - var(--motion-ball-size))`,
  "--motion-stagger": props.preview.stagger?.css ?? "0ms",
}))
</script>

<template>
  <div
    class="motion-track"
    :style="style"
    :data-at="phaseStyle.at"
    :data-instant="instant ? '' : undefined"
    :data-loop="preview.loop ? '' : undefined"
    aria-hidden="true"
  >
    <span v-for="index in rails" :key="index" class="motion-rail" :style="{ '--motion-index': index - 1 }">
      <span class="motion-x motion-ball" />
    </span>
  </div>
</template>
