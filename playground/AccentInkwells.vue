<script setup lang="ts">
import { Radio, RadioGroup } from "@ui-sdk/vue/radio"
import { accentHue, accentHues } from "./accent"

/*
 * One inkwell per palette hue. Picking one sets which scale the accent
 * aliases reference (see accent.ts), so every showcased component's
 * primary colour follows it live. Not persisted, like the theme switch.
 */
</script>

<template>
  <RadioGroup v-model:value="accentHue" class="inkwells" aria-label="Primary colour">
    <Radio
      v-for="hue in accentHues"
      :key="hue"
      :value="hue"
      class="inkwell"
      :style="{ '--inkwell-ink': `var(--ui-${hue}-600)` }"
      :aria-label="hue"
      :title="hue"
    />
  </RadioGroup>
</template>
