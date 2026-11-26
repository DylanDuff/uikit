<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"
import { useMeasuredTokens } from "../useMeasuredTokens"

/* Raw radius steps from tokens.json, then the semantic roles (measured live). */
const steps = Object.entries(tokens.radius).map(([name, value]) => ({
  label: name,
  value: name === "full" ? "pill" : `${value.px}px`,
}))

const roles = ["chip", "control", "card", "panel", "pill"]

const { elements, values } = useMeasuredTokens((style) => {
  const radius = Number.parseFloat(style.borderTopLeftRadius)
  return radius > 1000 ? "pill" : `${Math.round(radius)}px`
})
</script>

<template>
  <div class="radius-groups">
    <div class="radius-grid">
      <div v-for="step in steps" :key="step.label" class="radius-item">
        <span class="radius-tile" :style="{ borderRadius: `var(--ui-radius-${step.label})` }" />
        <code class="scale-name">{{ step.label }}</code>
        <code class="scale-value">{{ step.value }}</code>
      </div>
    </div>
    <div class="radius-grid">
      <div v-for="role in roles" :key="role" class="radius-item">
        <span
          ref="elements"
          class="radius-tile"
          :data-token="role"
          :style="{ borderRadius: `var(--ui-radius-${role})` }"
        />
        <code class="scale-name">{{ role }}</code>
        <code class="scale-value">{{ values[role] }}</code>
      </div>
    </div>
  </div>
</template>
