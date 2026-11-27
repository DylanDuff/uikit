<script setup lang="ts">
import IconLabel from "./IconLabel.vue"
import UiLoader from "./UiLoader.vue"
import { iconLabelProps } from "./icons"

/*
 * Inside a `.ui-button`: the pending arc (shown while an async action
 * runs, via [data-show]) and the label with its icons. Used by UiButton
 * and by UI SDK parts styled as buttons (UiDialogClose).
 */
defineProps(iconLabelProps)
</script>

<template>
  <UiLoader class="ui-button-loader" variant="arc" label="" data-show="pending" />
  <IconLabel :icon="icon" :icon-start="iconStart" :icon-end="iconEnd">
    <slot />
  </IconLabel>
</template>
