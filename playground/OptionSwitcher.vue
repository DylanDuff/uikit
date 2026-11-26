<script setup lang="ts" generic="Option extends string">
import UiButton from "@uikit/components/UiButton.vue"

/* Segmented row of small buttons; the selected one is raised. */
defineProps<{ options: readonly Option[]; label: string }>()
const selected = defineModel<Option>({ required: true })
</script>

<template>
  <div class="playground-row playground-row-tight" role="group" :aria-label="label">
    <UiButton
      v-for="option in options"
      :key="option"
      size="sm"
      :variant="selected === option ? 'secondary' : 'ghost'"
      :aria-pressed="selected === option"
      @click="selected = option"
    >
      {{ option }}
    </UiButton>
  </div>
</template>
