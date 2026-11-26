<script setup lang="ts">
import { computed, ref, watchEffect } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import OptionSelect from "./OptionSelect.vue"

/*
 * Live editor for the neutral tint knobs in primitives.css. Writes them to
 * :root inline styles and prints the CSS to paste into a project.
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
  const changed =
    chroma.value !== defaults.chroma || lightness.value !== defaults.lightness || source.value !== defaults.source
  if (!changed) {
    return "/* defaults: pure grey neutrals, white base */"
  }
  const lines = Object.entries(declarations.value).map(([name, value]) => `  ${name}: ${value};`)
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
  source.value = "accent-500"
  chroma.value = defaults.chroma
  lightness.value = defaults.lightness
}
</script>

<template>
  <div class="tint-controls">
    <label class="tint-control">
      <span>Tint hue from</span>
      <OptionSelect v-model="source" :options="sources" label="Tint hue source" />
    </label>
    <label class="tint-control">
      <span>Tint strength <code>{{ chroma.toFixed(4) }}</code></span>
      <input v-model.number="chroma" type="range" min="0" max="0.03" step="0.0005" />
    </label>
    <label class="tint-control">
      <span>Base lightness <code>{{ lightness }}%</code></span>
      <input v-model.number="lightness" type="range" min="94" max="100" step="0.1" />
    </label>
    <div class="playground-row playground-row-tight">
      <UiButton variant="secondary" size="sm" @click="warmPreset">Warm ivory</UiButton>
      <UiButton variant="ghost" size="sm" @click="reset">Reset</UiButton>
    </div>
    <pre class="tint-snippet"><code>{{ snippet }}</code></pre>
  </div>
</template>
