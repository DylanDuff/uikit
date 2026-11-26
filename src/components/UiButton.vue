<script setup lang="ts">
import type { PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import { buttonMeta, type ButtonSize, type ButtonVariant } from "./button.meta"

/*
 * Thin wrapper over UI SDK's Button. Behaviour (pending, disabled, link
 * rendering, a11y) comes from UI SDK; this adds only styling hooks.
 * All other props, attrs and @click fall through to Button.
 * Variants/sizes are declared in button.meta.ts.
 */
defineProps({
  variant: { type: String as PropType<ButtonVariant>, default: buttonMeta.defaults.variant },
  size: { type: String as PropType<ButtonSize>, default: buttonMeta.defaults.size },
})
</script>

<template>
  <Button class="ui-button" :data-variant="variant" :data-size="size">
    <template v-if="$slots.render" #render="slotProps">
      <slot name="render" v-bind="slotProps" />
    </template>
    <template #default="slotProps">
      <span class="ui-button-spinner" data-show="pending" aria-hidden="true" />
      <slot v-bind="slotProps" />
    </template>
  </Button>
</template>
