<script setup lang="ts">
import { computed } from "vue"
import { icons, type IconName } from "./icons"

/* Decorative 16px icon (aria-hidden); label its control instead. Size with CSS. */
const props = defineProps<{ name: IconName }>()
const shape = computed(() => icons[props.name])
</script>

<template>
  <svg
    class="ui-icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="path in shape.paths" :key="path" :d="path" />
    <circle v-for="[cx, cy, r] in 'circles' in shape ? shape.circles : []" :key="`${cx}-${cy}-${r}`" :cx="cx" :cy="cy" :r="r" />
  </svg>
</template>
