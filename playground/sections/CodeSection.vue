<script setup lang="ts">
import UiCodeBlock from "@uikit/components/UiCodeBlock.vue"

/*
 * Code blocks: static CodeMirror highlighting across languages, with line
 * numbers, highlighted lines, wrapping and the bare (headerless) form.
 */
// The closing script tag is split so it can't end this SFC's own <script>.
const component = `<script setup lang="ts">
import { computed } from "vue"

// Props drive the label; the count is derived.
const props = defineProps<{ items: string[]; max?: number }>()
const shown = computed(() => props.items.slice(0, props.max ?? 3))
<${"/"}script>

<template>
  <UiChip v-for="item in shown" :key="item" size="sm">{{ item }}</UiChip>
</template>
`

const styles = `.ui-chip {
  --ui-chip-radius: 0.375rem;

  display: inline-flex;
  padding-inline: calc(var(--ui-space-1) * 1.5);
  /* Tint behind same-hue text. */
  background: var(--ui-badge-tint);
}
`

const config = `{
  "name": "uikit",
  "private": true,
  "version": "0.1.0",
  "scripts": { "dev": "vite", "tokens": "node scripts/generate-tokens.mjs" }
}
`

const script = `export function initialsOf(name: string, count = 2): string {
  const words = name.trim().split(/\\s+/)
  return words.slice(0, count).map((word) => word[0].toUpperCase()).join("")
}

initialsOf("Ada Lovelace") // "AL"
`

const inline = `initialsOf("Grace Hopper") // "GH"`

const install = "pnpm add @codemirror/lang-javascript @codemirror/lang-css @codemirror/lang-html @codemirror/lang-json @lezer/highlight"
</script>

<template>
  <div class="code-examples">
    <div class="code-column">
      <code class="variant-grid-heading">vue · highlighted lines</code>
      <UiCodeBlock :code="component" language="vue" filename="ChipList.vue" :highlight="[5, 6]" />
      <code class="variant-grid-heading">typescript</code>
      <UiCodeBlock :code="script" language="ts" filename="initials.ts" />
    </div>
    <div class="code-column">
      <code class="variant-grid-heading">css</code>
      <UiCodeBlock :code="styles" language="css" filename="chip.css" />
      <code class="variant-grid-heading">json · no line numbers</code>
      <UiCodeBlock :code="config" language="json" filename="package.json" :line-numbers="false" />
      <code class="variant-grid-heading">text · wrap</code>
      <UiCodeBlock :code="install" wrap :line-numbers="false" />
      <code class="variant-grid-heading">bare</code>
      <UiCodeBlock :code="inline" language="ts" bare :line-numbers="false" />
    </div>
  </div>
</template>
