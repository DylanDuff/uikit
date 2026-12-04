<script setup lang="ts">
import type { PropType } from "vue"
import IconLabel from "./IconLabel.vue"
import UiLoader from "./UiLoader.vue"
import { iconLabelProps } from "./icons"
import type { LoaderState } from "./loader.meta"
import "../css/layers.css"
import "../css/components/button.css"

/*
 * Inside a `.ui-button`: the pending arc (shown while an async action
 * runs, via [data-show]) and the label with its icons. Used by UiButton
 * and by UI SDK parts styled as buttons (UiDialogClose). `loaderState`
 * lets the arc end on a result (UiButton's `feedback`).
 */
defineProps({
  ...iconLabelProps,
  loaderState: { type: String as PropType<LoaderState>, default: "loading" },
})
</script>

<template>
  <UiLoader class="ui-button-loader" variant="arc" :state="loaderState" label="" data-show="pending" />
  <IconLabel :icon="icon" :icon-start="iconStart" :icon-end="iconEnd">
    <slot />
  </IconLabel>
</template>
