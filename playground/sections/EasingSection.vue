<script setup lang="ts">
import MotionSpecimen from "../motion/MotionSpecimen.vue"
import ReducedMotionNote from "../motion/ReducedMotionNote.vue"
import { easingPreview, easings, formatMs } from "../motion/motion"

/*
 * The easing primitives from tokens.json, each as a curve graph with a dot
 * riding it plus a ball on a rail. Curves play over 1s so their shapes
 * compare; springs play over their own settle time.
 */
const items = Object.entries(easings).map(([name, easing]) => {
  const preview = easingPreview(name)
  const value = easing.kind === "spring" ? `linear(${easing.samples.length} points)` : easing.css
  const metrics = easing.spring ? `${value} · settles in ${formatMs(preview.enter.ms)}` : value
  return { name, preview, purpose: easing.purpose, metrics }
})
</script>

<template>
  <div class="motion-section">
    <p class="motion-note">Curves play over 1s so their shapes compare; springs play over their own settle time.</p>
    <ReducedMotionNote />
    <div class="motion-easing-grid">
      <MotionSpecimen
        v-for="item in items"
        :key="item.name"
        :name="item.name"
        :metrics="item.metrics"
        :purpose="item.purpose"
        :preview="item.preview"
        layout="card"
      />
    </div>
  </div>
</template>
