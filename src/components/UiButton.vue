<script setup lang="ts">
import type { PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import IconLabel from "./IconLabel.vue"
import UiLoader from "./UiLoader.vue"
import { iconLabelProps } from "./icons"
import { buttonMeta, type ButtonSize, type ButtonVariant } from "./button.meta"
import { themeProps } from "./theme"

/*
 * Thin wrapper over UI SDK's Button. Behaviour (pending, disabled, link
 * rendering, a11y) comes from UI SDK; this adds only styling hooks and
 * icons (`iconStart`, `iconEnd`, or `icon` for a square icon-only button
 * whose slot text becomes its hidden label). All other props, attrs and
 * @click fall through to Button. Variants/sizes are declared in button.meta.ts.
 */
defineProps({
  ...themeProps,
  variant: { type: String as PropType<ButtonVariant>, default: buttonMeta.defaults.variant },
  size: { type: String as PropType<ButtonSize>, default: buttonMeta.defaults.size },
  ...iconLabelProps,
})
</script>

<template>
  <Button
    :data-theme="theme"
    class="ui-button"
    :data-variant="variant"
    :data-size="size"
    :data-icon-only="icon ? '' : undefined"
    :data-icon-start="iconStart && !icon ? '' : undefined"
    :data-icon-end="iconEnd && !icon ? '' : undefined"
  >
    <template v-if="$slots.render" #render="slotProps">
      <slot name="render" v-bind="slotProps" />
    </template>
    <template #default="slotProps">
      <UiLoader class="ui-button-loader" variant="arc" label="" data-show="pending" />
      <IconLabel :icon="icon" :icon-start="iconStart" :icon-end="iconEnd">
        <slot v-bind="slotProps" />
      </IconLabel>
    </template>
  </Button>
</template>
