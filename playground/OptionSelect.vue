<script setup lang="ts" generic="Option extends string">
/*
 * Compact dropdown: the current option as a label with a chevron. A native
 * <select> underneath keeps keyboard and screen-reader support, and its
 * menu opens at screen size regardless of canvas zoom.
 */
defineProps<{ options: readonly Option[]; label: string }>()
const selected = defineModel<Option>({ required: true })
</script>

<template>
  <span class="playground-select">
    <select v-model="selected" :aria-label="label">
      <option v-for="option in options" :key="option" :value="option">{{ option }}</option>
    </select>
    <svg class="playground-select-chevron" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
</template>
