<script setup lang="ts">
import UiInkwellGroup from "@uikit/components/UiInkwellGroup.vue"
import { paletteInkwells } from "@uikit/components/inkwell.meta"
import { accentHue } from "./accent"

/*
 * The primary colour toolbar: one inkwell per palette hue (its 600 solid).
 * Picking one sets which scale the accent aliases reference (see
 * accent.ts), so every showcased component's primary colour follows it
 * live. Not persisted, like the theme switch.
 */
</script>

<template>
  <UiInkwellGroup v-model:value="accentHue" :items="paletteInkwells" class="inkwells" size="lg" aria-label="Primary colour" />
</template>
