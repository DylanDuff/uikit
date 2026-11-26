<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"
import { useMeasuredTokens } from "../useMeasuredTokens"

/* Raw 4px-grid steps from tokens.json, then the semantic gap/inset roles (measured live). */
const steps = Object.entries(tokens.space)
  .map(([name, value]) => ({ token: `--ui-space-${name}`, label: name, px: value.px }))
  .sort((a, b) => a.px - b.px)

const roles = ["gap-xs", "gap-sm", "gap-md", "gap-lg", "gap-xl", "inset-control", "inset-card", "inset-panel", "inset-section"]

const { elements, values } = useMeasuredTokens((style) => `${Math.round(Number.parseFloat(style.inlineSize))}px`)
</script>

<template>
  <div class="scale-columns">
    <div class="scale-list">
      <div v-for="step in steps" :key="step.token" class="scale-row">
        <code class="scale-name">{{ step.label }}</code>
        <span class="space-bar" :style="{ inlineSize: `var(${step.token})` }" />
        <code class="scale-value">{{ step.px }}px</code>
      </div>
    </div>
    <div class="scale-list">
      <div v-for="role in roles" :key="role" class="scale-row">
        <code class="scale-name">{{ role }}</code>
        <span
          ref="elements"
          class="space-bar space-bar-role"
          :data-token="role"
          :style="{ inlineSize: `var(--ui-${role})` }"
        />
        <code class="scale-value">{{ values[role] }}</code>
      </div>
    </div>
  </div>
</template>
