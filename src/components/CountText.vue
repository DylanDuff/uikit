<script setup lang="ts">
import type { PropType } from "vue"
import UiNumber from "./UiNumber.vue"

/*
 * A badge's content: a number rolls to its new digits (UiNumber), any
 * other text ("New") shows as is. Used by sidebar and segment badges.
 */
defineProps({ value: { type: [String, Number] as PropType<string | number>, required: true } })
</script>

<template>
  <UiNumber v-if="typeof value === 'number'" :value="value" />
  <template v-else>{{ value }}</template>
</template>
