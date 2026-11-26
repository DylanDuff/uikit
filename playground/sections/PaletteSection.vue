<script setup lang="ts">
import TintControls from "../TintControls.vue"

/*
 * Primitive colour scales as shade ramps. Keep in step with the colour
 * scales in src/css/tokens/primitives.css.
 */
const stops = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"]

const ramps = [
  { name: "neutral", stops: ["0", ...stops.slice(0, 10), "925", "950"] },
  { name: "accent", stops },
  { name: "blue", stops },
  { name: "red", stops },
  { name: "lime", stops },
  { name: "yellow", stops },
]
</script>

<template>
  <div class="palette">
    <TintControls />
    <div class="palette-ramp">
      <code class="palette-name">base</code>
      <div class="palette-shades">
        <div class="palette-shade" title="--ui-base">
          <span class="palette-chip" style="background: var(--ui-base)" />
          <code>base</code>
        </div>
      </div>
    </div>
    <div v-for="ramp in ramps" :key="ramp.name" class="palette-ramp">
      <code class="palette-name">{{ ramp.name }}</code>
      <div class="palette-shades">
        <div
          v-for="stop in ramp.stops"
          :key="stop"
          class="palette-shade"
          :title="`--ui-${ramp.name}-${stop}`"
        >
          <span class="palette-chip" :style="{ background: `var(--ui-${ramp.name}-${stop})` }" />
          <code>{{ stop }}</code>
        </div>
      </div>
    </div>
  </div>
</template>
