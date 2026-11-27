<script setup lang="ts">
import MotionSpecimen from "../motion/MotionSpecimen.vue"
import ReducedMotionNote from "../motion/ReducedMotionNote.vue"
import { formatMs, presetPreview, presets } from "../motion/motion"

/*
 * Motion presets, listed like type styles: each one's easing, enter and
 * exit durations and stagger, played at its real timing. Presets with an
 * exit play in, hold, then play back out with the exit duration.
 */
const items = Object.entries(presets).map(([name, preset]) => {
  const timing = [
    preset.loop ? `${formatMs(preset.enter.ms)} loop` : formatMs(preset.enter.ms),
    preset.exit && `exit ${formatMs(preset.exit.ms)}`,
    preset.stagger && `stagger ${formatMs(preset.stagger.ms)}`,
  ].filter(Boolean)
  return { name, preview: presetPreview(name), purpose: preset.purpose, metrics: [preset.easing, ...timing].join(" · ") }
})
</script>

<template>
  <div class="motion-section">
    <ReducedMotionNote />
    <div class="motion-preset-list">
      <MotionSpecimen
        v-for="item in items"
        :key="item.name"
        :name="item.name"
        :metrics="item.metrics"
        :purpose="item.purpose"
        :preview="item.preview"
        layout="row"
      />
    </div>
  </div>
</template>
