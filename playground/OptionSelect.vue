<script setup lang="ts" generic="Option extends string">
import UiIcon from "@uikit/components/UiIcon.vue"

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
    <UiIcon class="playground-select-chevron" name="chevron-down" />
  </span>
</template>
