<script setup lang="ts" generic="Option extends string">
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import type { IconName } from "@uikit/components/icons"

/*
 * Segmented row of small buttons; the selected one is raised. With
 * `icons`, each option shows only its icon (the option name becomes the
 * button's accessible label and tooltip). `vertical` stacks the options
 * as a full-width list (page list).
 */
defineProps<{ options: readonly Option[]; label: string; icons?: Record<Option, IconName>; vertical?: boolean }>()
const selected = defineModel<Option>({ required: true })
</script>

<template>
  <div
    class="playground-row playground-row-tight"
    :class="{ 'playground-row-vertical': vertical }"
    role="group"
    :aria-label="label"
  >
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
      <UiIcon v-if="icons" :name="icons[option]" />
      <template v-else>{{ option }}</template>
    </UiButton>
  </div>
</template>
