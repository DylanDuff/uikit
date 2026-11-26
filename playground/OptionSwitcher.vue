<script setup lang="ts" generic="Option extends string">
import UiButton from "@uikit/components/UiButton.vue"
import Icon from "./Icon.vue"
import type { IconName } from "./icons"

/*
 * Segmented row of small buttons; the selected one is raised. With
 * `icons`, each option shows only its icon (the option name becomes the
 * button's accessible label and tooltip).
 */
defineProps<{ options: readonly Option[]; label: string; icons?: Record<Option, IconName> }>()
const selected = defineModel<Option>({ required: true })
</script>

<template>
  <div class="playground-row playground-row-tight" role="group" :aria-label="label">
    <UiButton
      v-for="option in options"
      :key="option"
      size="sm"
      :class="{ 'playground-icon-button': icons }"
      :variant="selected === option ? 'secondary' : 'ghost'"
      :aria-pressed="selected === option"
      :aria-label="icons ? option : undefined"
      :title="icons ? option : undefined"
      @click="selected = option"
    >
      <Icon v-if="icons" :name="icons[option]" />
      <template v-else>{{ option }}</template>
    </UiButton>
  </div>
</template>
