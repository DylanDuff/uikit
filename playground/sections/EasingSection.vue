<script setup lang="ts">
import MotionSpecimen from "../motion/MotionSpecimen.vue"
import ReducedMotionNote from "../motion/ReducedMotionNote.vue"
import { easingPreview, easings } from "../motion/motion"

/*
 * The easing primitives from tokens.json, each as a curve graph with a dot
 * riding it plus a ball on a rail, each over 1s so their shapes compare.
 */
const items = Object.entries(easings).map(([name, easing]) => {
  const metrics = easing.spring ? `spring, bounce ${easing.spring.bounce} · linear(${easing.samples.length} points)` : easing.css
  return { name, preview: easingPreview(name), purpose: easing.purpose, metrics }
})
</script>

<template>
  <div class="motion-section">
    <p class="motion-note">Each curve plays over 1s so their shapes compare. Springs come to rest at 100%, so they take any duration.</p>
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
