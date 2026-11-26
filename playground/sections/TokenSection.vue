<script setup lang="ts">
import PlaygroundSection from "../PlaygroundSection.vue"

const colourTokens = [
  "surface",
  "surface-muted",
  "surface-raised",
  "surface-hover",
  "surface-active",
  "text",
  "text-muted",
  "text-subtle",
  "border",
  "border-strong",
  "accent",
  "accent-hover",
  "focus-ring",
  "danger",
  "success",
  "warning",
]
</script>

<template>
  <PlaygroundSection title="Semantic colours">
    <ul class="playground-swatches">
      <li v-for="token in colourTokens" :key="token" class="playground-swatch">
        <span class="playground-swatch-chip" :style="{ background: `var(--ui-${token})` }" />
        <code>--ui-{{ token }}</code>
      </li>
    </ul>
  </PlaygroundSection>
</template>
