<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"
import { useSectionControl } from "../canvas/sectionState"

/*
 * Every type style in the weight and typeface chosen in the section header
 * dropdowns: the generated .ui-text-{style}-{weight} class plus a
 * .ui-font-{font} override. Metrics and purposes come from tokens.json
 * (generated with the CSS, so they can't drift).
 */
const styles = Object.entries(tokens.typography.styles)
const weight = useSectionControl("weight", "regular")
const font = useSectionControl("font", "sans")
const weightValue = (name: string) => tokens.typography.weights[name as keyof typeof tokens.typography.weights]

// Effective tracking for the chosen face: style tracking × scale + offset.
const tracking = (styleTracking: string) => {
  const { scale, offset } = tokens.typography.fonts[font.value as keyof typeof tokens.typography.fonts].tracking
  return `${Number((Number.parseFloat(styleTracking) * scale + offset).toFixed(3))}em`
}
</script>

<template>
  <div class="type-styles">
    <div v-for="[name, style] in styles" :key="name" class="type-style">
      <div class="type-style-info">
        <code class="type-style-name">{{ name }}</code>
        <span class="type-style-metrics">
          {{ style.size.px }}/{{ style.lineHeight.px }}px · {{ tracking(style.tracking) }} · {{ weightValue(weight) }}
        </span>
        <span class="type-style-purpose">{{ style.purpose }}</span>
      </div>
      <span :class="[`ui-text-${name}-${weight}`, `ui-font-${font}`]">The quick brown fox jumps</span>
    </div>
  </div>
</template>
