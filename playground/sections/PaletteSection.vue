<script setup lang="ts">
import TintControls from "../TintControls.vue"

/*
 * Primitive colour scales as shade ramps. Keep in step with the colour
 * scales in src/css/tokens/primitives.css.
 */
const stops = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"]

// Pure ends (never tinted) around the tintable page white.
const baseShades = [
  { label: "white", token: "--ui-neutral-0" },
  { label: "base", token: "--ui-base" },
  { label: "black", token: "--ui-neutral-1000" },
]

const ramps = [
  { name: "neutral", stops: [...stops.slice(0, 10), "925", "950"] },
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
        <div v-for="shade in baseShades" :key="shade.label" class="palette-shade" :title="shade.token">
          <span class="palette-chip" :style="{ background: `var(${shade.token})` }" />
          <code>{{ shade.label }}</code>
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
