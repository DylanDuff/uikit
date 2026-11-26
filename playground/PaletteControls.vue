<script setup lang="ts">
import { computed, ref, watchEffect } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiCodeBlock from "@uikit/components/UiCodeBlock.vue"
import UiSelect from "@uikit/components/UiSelect.vue"
import UiSlider from "@uikit/components/UiSlider.vue"
import { accentDeclarations, accentHue, accentHues, defaultAccentHue } from "./accent"

/*
 * Live editor for the Colour section, built from the kit's own controls:
 * which scale the accent aliases reference (shared with the inkwell
 * toolbar, see accent.ts) and the neutral tint knobs in primitives.css.
 * Writes them to :root inline styles and shows the CSS to paste into a
 * project (copyable).
 */
// Hue varies along a Tailwind scale, so sources name a specific stop.
const sources = ["accent-500", "yellow-300", "yellow-600", "red-400", "lime-500", "blue-500"] as const
const source = ref<(typeof sources)[number]>("accent-500")
const chroma = ref(0)
const lightness = ref(100)

// Matches the defaults in primitives.css, so the snippet only lists changes.
const defaults = { source: "accent-500", chroma: 0, lightness: 100 }

const declarations = computed(() => ({
  "--ui-tint": `var(--ui-${source.value})`,
  "--ui-tint-chroma": String(chroma.value),
  "--ui-base-lightness": `${lightness.value}%`,
}))

const snippet = computed(() => {
  const tinted =
    chroma.value !== defaults.chroma || lightness.value !== defaults.lightness || source.value !== defaults.source
  const changed = {
    ...(accentHue.value !== defaultAccentHue ? accentDeclarations(accentHue.value) : {}),
    ...(tinted ? declarations.value : {}),
  }
  const lines = Object.entries(changed).map(([name, value]) => `  ${name}: ${value};`)
  if (!lines.length) {
    return "/* defaults: blue accent, pure grey neutrals, white base */"
  }
  return `:root {\n${lines.join("\n")}\n}`
})

watchEffect(() => {
  const style = document.documentElement.style
  for (const [name, value] of Object.entries(declarations.value)) {
    style.setProperty(name, value)
  }
})

// Close to anthropic.com's warm greys (#faf9f5 page white).
function warmPreset() {
  source.value = "yellow-300"
  chroma.value = 0.0135
  lightness.value = 98.2
}

function reset() {
  accentHue.value = defaultAccentHue
  source.value = "accent-500"
  chroma.value = defaults.chroma
  lightness.value = defaults.lightness
}
</script>

<template>
  <div class="palette-controls">
    <UiSelect v-model:value="accentHue" :items="accentHues" size="sm">Accent From</UiSelect>
    <UiSelect v-model:value="source" :items="[...sources]" size="sm">Tint Hue From</UiSelect>
    <UiSlider
      v-model:value="chroma"
      :min="0"
      :max="0.03"
      :step="0.0005"
      :format="{ maximumFractionDigits: 4 }"
      size="sm"
    >
      Tint Strength
    </UiSlider>
    <UiSlider
      v-model:value="lightness"
      :min="94"
      :max="100"
      :step="0.1"
      :format="{ style: 'unit', unit: 'percent', maximumFractionDigits: 1 }"
      size="sm"
    >
      Base Lightness
    </UiSlider>
    <div class="playground-row playground-row-tight">
      <UiButton variant="secondary" size="sm" @click="warmPreset">Warm Ivory</UiButton>
      <UiButton variant="ghost" size="sm" @click="reset">Reset</UiButton>
    </div>
    <UiCodeBlock :code="snippet" language="css" filename="Colour" :line-numbers="false" class="palette-snippet" />
  </div>
</template>
