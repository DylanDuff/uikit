<script setup lang="ts">
const colourTokens = [
  "surface",
  "surface-raised",
  "surface-muted",
  "surface-tertiary",
  "surface-hover",
  "surface-active",
  "surface-disabled",
  "text",
  "text-muted",
  "text-subtle",
  "text-placeholder",
  "text-disabled",
  "text-on-accent",
  "text-on-danger",
  "border",
  "border-strong",
  "border-hover",
  "accent",
  "accent-hover",
  "focus-ring",
  "danger",
  "danger-hover",
  "danger-text",
  "danger-surface",
  "success",
  "success-surface",
  "warning",
  "warning-surface",
]
</script>

<template>
  <ul class="playground-swatches">
    <li v-for="token in colourTokens" :key="token" class="playground-swatch">
      <span class="playground-swatch-chip" :style="{ background: `var(--ui-${token})` }" />
      <code>--ui-{{ token }}</code>
    </li>
  </ul>
</template>
