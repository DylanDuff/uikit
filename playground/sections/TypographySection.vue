<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"

/*
 * Every type style × weight, rendered with its generated
 * .ui-text-{style}-{weight} class. Metrics and purposes come from
 * tokens.json (generated with the CSS, so they can't drift).
 */
const styles = Object.entries(tokens.typography.styles)
const weights = Object.entries(tokens.typography.weights)
</script>

<template>
  <div class="type-styles">
    <div v-for="[name, style] in styles" :key="name" class="type-style">
      <div class="type-style-info">
        <code class="type-style-name">{{ name }}</code>
        <span class="type-style-metrics">
          {{ style.size.px }}/{{ style.lineHeight.px }}px · {{ style.tracking }}
        </span>
        <span class="type-style-purpose">{{ style.purpose }}</span>
      </div>
      <div v-for="[weight, value] in weights" :key="weight" class="type-sample">
        <span :class="`ui-text-${name}-${weight}`">Quick fox</span>
        <code class="type-sample-label">{{ weight }} · {{ value }}</code>
      </div>
    </div>
  </div>
</template>
