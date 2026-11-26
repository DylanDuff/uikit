<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"
import TintControls from "../TintControls.vue"

/*
 * Colour scales as shade ramps, read from the generated tokens.json, so
 * new hues or stops appear automatically. Chips use the live CSS tokens, so
 * they show the dark scales in dark mode and follow the neutral tint.
 */
const { palette } = tokens
const ramps = ["neutral", "accent", ...Object.keys(palette.hues)].map((name) => ({ name, stops: palette.stops }))

// Pure ends (never tinted) around the tintable page white.
const baseShades = [
  { label: "white", token: "--ui-neutral-0" },
  { label: "base", token: "--ui-base" },
  { label: "black", token: "--ui-neutral-1000" },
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
        <div v-for="stop in ramp.stops" :key="stop" class="palette-shade" :title="`--ui-${ramp.name}-${stop}`">
          <span class="palette-chip" :style="{ background: `var(--ui-${ramp.name}-${stop})` }" />
          <code>{{ stop }}</code>
        </div>
      </div>
    </div>
  </div>
</template>
