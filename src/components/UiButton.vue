<script setup lang="ts">
import type { PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import ButtonContent from "./ButtonContent.vue"
import { buttonHooks } from "./button"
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
const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<ButtonVariant>, default: buttonMeta.defaults.variant },
  size: { type: String as PropType<ButtonSize>, default: buttonMeta.defaults.size },
  ...iconLabelProps,
})
</script>

<template>
  <Button class="ui-button" v-bind="buttonHooks(props)" :data-theme="theme">
    <template v-if="$slots.render" #render="slotProps">
      <slot name="render" v-bind="slotProps" />
    </template>
    <template #default="slotProps">
      <ButtonContent :icon="icon" :icon-start="iconStart" :icon-end="iconEnd">
        <slot v-bind="slotProps" />
      </ButtonContent>
    </template>
  </Button>
</template>
