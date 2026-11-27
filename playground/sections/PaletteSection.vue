<script setup lang="ts">
import UiTooltip from "@uikit/components/UiTooltip.vue"
import tokens from "@uikit/tokens/tokens.json"
import { accentHue } from "../accent"
import PaletteControls from "../PaletteControls.vue"

/*
 * Colour scales as shade ramps, read from the generated tokens.json, so
 * new hues or stops appear automatically. Chips use the live CSS tokens, so
 * they show the dark scales in dark mode and follow the neutral tint.
 */
const { palette } = tokens
// Accent is not its own ramp: it aliases one of these (tagged below).
const ramps = ["neutral", ...Object.keys(palette.hues)].map((name) => ({ name, stops: palette.stops }))

// Pure ends (never tinted) around the tintable page white.
const baseShades = [
  { label: "white", token: "--ui-neutral-0" },
  { label: "base", token: "--ui-base" },
  { label: "black", token: "--ui-neutral-1000" },
]
</script>

<template>
  <div class="palette">
    <PaletteControls />
    <div class="palette-ramp">
      <code class="palette-name">base</code>
      <div class="palette-shades">
        <UiTooltip v-for="shade in baseShades" :key="shade.label" :content="shade.token">
          <div class="palette-shade">
            <span class="palette-chip" :style="{ background: `var(${shade.token})` }" />
            <code>{{ shade.label }}</code>
          </div>
        </UiTooltip>
      </div>
    </div>
    <div v-for="ramp in ramps" :key="ramp.name" class="palette-ramp">
      <code class="palette-name">
        {{ ramp.name }}
        <span v-if="ramp.name === accentHue" class="palette-tag">accent</span>
      </code>
      <div class="palette-shades">
        <UiTooltip v-for="stop in ramp.stops" :key="stop" :content="`--ui-${ramp.name}-${stop}`">
          <div class="palette-shade">
            <span class="palette-chip" :style="{ background: `var(--ui-${ramp.name}-${stop})` }" />
            <code>{{ stop }}</code>
          </div>
        </UiTooltip>
      </div>
    </div>
  </div>
</template>
