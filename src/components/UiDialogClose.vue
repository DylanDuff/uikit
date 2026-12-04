<script setup lang="ts">
import { computed, inject, ref, type PropType } from "vue"
import type { ButtonSize, ButtonVariant } from "./button.meta"
import ButtonContent from "./ButtonContent.vue"
import { buttonHooks } from "./button"
import { dialogParts, dialogPresentationKey } from "./dialog"
import { iconLabelProps } from "./icons"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"

/*
 * A kit button that closes the enclosing UiDialog: its Dialog's or
 * Drawer's Close part, whichever it presents as. Attrs go to that part:
 * `value` becomes the close's returnValue, and an async `action` keeps the
 * dialog open while it runs (the button shows its pending arc).
 * `size` defaults to md in a dialog and lg (a 44px touch target) in a sheet.
 */
const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<ButtonVariant>, default: "secondary" },
  size: { type: String as PropType<ButtonSize>, default: undefined },
  ...iconLabelProps,
})

const presentation = inject(dialogPresentationKey, ref("dialog" as const))
const close = computed(() => dialogParts[presentation.value].Close)
const hooks = computed(() =>
  buttonHooks({ ...props, size: props.size ?? (presentation.value === "sheet" ? "lg" : "md") })
)
</script>

<template>
  <component :is="close" class="ui-button" v-bind="hooks" :data-theme="theme">
    <ButtonContent :icon="icon" :icon-start="iconStart" :icon-end="iconEnd">
      <slot />
    </ButtonContent>
  </component>
</template>
