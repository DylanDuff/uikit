<script setup lang="ts">
import tokens from "@uikit/tokens/tokens.json"
import { useMeasuredTokens } from "../useMeasuredTokens"

/*
 * Type roles (rendered with their .ui-type-* class, measured live so the
 * labels always match the CSS) and the raw modular scale from tokens.json.
 */
const roles = [
  "display",
  "heading-1",
  "heading-2",
  "heading-3",
  "title",
  "body",
  "body-sm",
  "label",
  "caption",
  "code",
] as const

const steps = Object.entries(tokens.typography.steps)

const px = (value: string) => `${Math.round(Number.parseFloat(value))}`
const { elements, values } = useMeasuredTokens((style) => {
  const tracking = Number.parseFloat(style.letterSpacing) / Number.parseFloat(style.fontSize) || 0
  return `${px(style.fontSize)}/${px(style.lineHeight)} · ${style.fontWeight} · ${tracking.toFixed(3)}em`
})
</script>

<template>
  <div class="type-specimen">
    <div class="type-roles">
      <div v-for="role in roles" :key="role" class="type-role">
        <code class="type-meta">{{ role }}</code>
        <span ref="elements" :class="`ui-type-${role}`" :data-token="role">The quick brown fox</span>
        <code class="type-meta">{{ values[role] }}</code>
      </div>
    </div>

    <table class="type-scale">
      <thead>
        <tr>
          <th>step</th>
          <th>size</th>
          <th>line</th>
          <th>tracking</th>
          <th />
        </tr>
      </thead>
      <tbody>
        <tr v-for="[name, step] in steps" :key="name">
          <td><code>{{ name }}</code></td>
          <td>{{ step.size.px }}px</td>
          <td>{{ step.lineHeight.px }}px</td>
          <td>{{ step.tracking }}</td>
          <td
            :style="{
              fontSize: `var(--ui-text-${name})`,
              lineHeight: `var(--ui-leading-${name})`,
              letterSpacing: `var(--ui-tracking-${name})`,
            }"
          >
            Aa
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
