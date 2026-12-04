<script setup lang="ts">
import type { PropType } from "vue"
import CountText from "./CountText.vue"
import IconLabel from "./IconLabel.vue"
import type { NormalizedOption } from "./options"
import UiChip from "./UiChip.vue"
import "../css/layers.css"
import "../css/components/segments.css"

/*
 * Inside a segment (segmented control item or tab): icon and label through
 * the shared IconLabel (`iconOnly` hides the label but keeps it as the
 * accessible name), then an optional badge chip.
 */
defineProps({ option: { type: Object as PropType<NormalizedOption>, required: true } })
</script>

<template>
  <IconLabel :icon="option.iconOnly ? option.icon : undefined" :icon-start="option.iconOnly ? undefined : option.icon">
    <span>{{ option.label }}</span>
  </IconLabel>
  <UiChip v-if="option.badge !== undefined" class="ui-segment-badge" variant="gray" size="sm" pill>
    <CountText :value="option.badge" />
  </UiChip>
</template>
