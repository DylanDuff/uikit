<script setup lang="ts">
import { ref, watchEffect } from "vue"
import { Radio, RadioGroup } from "@ui-sdk/vue/radio"
import tokens from "@uikit/tokens/tokens.json"

/*
 * One inkwell per palette hue (from the generated tokens.json, so new hues
 * appear automatically). Picking one re-points every --ui-accent-{stop}
 * alias at that hue on :root, so every showcased component's primary
 * colour (accent solids, focus ring, accent tints) follows it live.
 * Blue matches primitives.css, so choosing it removes the overrides.
 * Not persisted, like the theme switch.
 */
const { palette } = tokens
const hues = Object.keys(palette.hues)
const defaultHue = "blue"
const hue = ref(defaultHue)

watchEffect(() => {
  const style = document.documentElement.style
  for (const stop of palette.stops) {
    const name = `--ui-accent-${stop}`
    if (hue.value === defaultHue) {
      style.removeProperty(name)
    } else {
      style.setProperty(name, `var(--ui-${hue.value}-${stop})`)
    }
  }
})
</script>

<template>
  <RadioGroup v-model:value="hue" class="inkwells" aria-label="Primary colour">
    <Radio
      v-for="name in hues"
      :key="name"
      :value="name"
      class="inkwell"
      :style="{ '--inkwell-ink': `var(--ui-${name}-600)` }"
      :aria-label="name"
      :title="name"
    />
  </RadioGroup>
</template>
