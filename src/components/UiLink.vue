<script setup lang="ts">
import type { PropType } from "vue"
import IconLabel from "./IconLabel.vue"
import { iconLabelProps } from "./icons"
import { linkMeta, type LinkSize, type LinkVariant } from "./link.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/link.css"

/*
 * Inline text link: a plain <a> (UI SDK has no link component and an
 * anchor needs no behaviour). Icons work as on UiButton (`iconStart`,
 * `iconEnd`, `icon`). `disabled` sets aria-disabled and drops the href,
 * so it stays readable but goes nowhere. `href`, `target` and other attrs
 * fall through. Variants/sizes are declared in link.meta.ts.
 */
const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<LinkVariant>, default: linkMeta.defaults.variant },
  size: { type: String as PropType<LinkSize>, default: linkMeta.defaults.size },
  href: String,
  disabled: Boolean,
  ...iconLabelProps,
})
</script>

<template>
  <a
    :data-theme="theme"
    class="ui-link"
    :href="props.disabled ? undefined : href"
    :role="disabled ? 'link' : undefined"
    :aria-disabled="disabled || undefined"
    :data-variant="variant"
    :data-size="size"
    :data-icon-only="icon ? '' : undefined"
  >
    <IconLabel :icon="icon" :icon-start="iconStart" :icon-end="iconEnd"><slot /></IconLabel>
  </a>
</template>
