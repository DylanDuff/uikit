<script setup lang="ts">
import { Radio, RadioGroup } from "@ui-sdk/vue/radio"
import { accentHue, accentHues } from "./accent"

/*
 * One inkwell per palette hue. Picking one sets which scale the accent
 * aliases reference (see accent.ts), so every showcased component's
 * primary colour follows it live. Not persisted, like the theme switch.
 * Each bead is shaded from its own scale, so it works for every hue in
 * both themes.
 */
const inkStyle = (hue: string) => ({
  "--inkwell-light": `var(--ui-${hue}-400)`,
  "--inkwell-ink": `var(--ui-${hue}-600)`,
})
</script>

<template>
  <RadioGroup v-model:value="accentHue" class="inkwells" aria-label="Primary colour">
    <Radio
      v-for="hue in accentHues"
      :key="hue"
      :value="hue"
      class="inkwell"
      :style="inkStyle(hue)"
      :aria-label="hue"
      :title="hue"
    />
  </RadioGroup>
</template>
