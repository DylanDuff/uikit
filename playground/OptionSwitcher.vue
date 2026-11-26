<script setup lang="ts" generic="Option extends string">
import UiButton from "@uikit/components/UiButton.vue"
import type { IconName } from "@uikit/components/icons"

/*
 * Segmented row of small buttons; the selected one is raised. With
 * `icons`, each option is an icon-only button (the option name becomes its
 * hidden label and tooltip). `vertical` stacks the options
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
      :variant="selected === option ? 'secondary' : 'ghost'"
      :aria-pressed="selected === option"
      :icon="icons?.[option]"
      :title="icons ? option : undefined"
      @click="selected = option"
    >
      {{ option }}
    </UiButton>
  </div>
</template>
