<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"
import { useSectionState } from "../canvas/sectionState"

/*
 * Every type style in the weight chosen in the section header dropdown,
 * rendered with its generated .ui-text-{style}-{weight} class. Metrics and
 * purposes come from tokens.json (generated with the CSS, so they can't
 * drift).
 */
const styles = Object.entries(tokens.typography.styles)
const weight = useSectionState()
const weightValue = (name: string) => tokens.typography.weights[name as keyof typeof tokens.typography.weights]
</script>

<template>
  <div class="type-styles">
    <div v-for="[name, style] in styles" :key="name" class="type-style">
      <div class="type-style-info">
        <code class="type-style-name">{{ name }}</code>
        <span class="type-style-metrics">
          {{ style.size.px }}/{{ style.lineHeight.px }}px · {{ style.tracking }} · {{ weightValue(weight) }}
        </span>
        <span class="type-style-purpose">{{ style.purpose }}</span>
      </div>
      <span :class="`ui-text-${name}-${weight}`">The quick brown fox jumps</span>
    </div>
  </div>
</template>
