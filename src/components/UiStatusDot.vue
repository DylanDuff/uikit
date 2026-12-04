<script setup lang="ts">
import type { PropType } from "vue"
import { statusDotMeta, type StatusDotSize, type StatusDotVariant } from "./status-dot.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/chip.css"

/*
 * A status dot: a solid dot (the hue's 500) in a soft halo (its 100), as
 * BoardUI's StatusDot. `variant` is the colour. Decorative by default
 * (aria-hidden) for use beside text that already says the status, like a
 * chip or a select option; pass aria-label to make it an image with that
 * name. `pulse` adds a slow breathing halo for live states (off under
 * reduced motion).
 */
defineProps({
  ...themeProps,
  variant: { type: String as PropType<StatusDotVariant>, default: statusDotMeta.defaults.variant },
  size: { type: String as PropType<StatusDotSize>, default: statusDotMeta.defaults.size },
  pulse: { type: Boolean, default: false },
})
</script>

<template>
  <span
    :data-theme="theme"
    class="ui-status-dot"
    :data-variant="variant"
    :data-size="size"
    :data-pulse="pulse || undefined"
    :role="$attrs['aria-label'] ? 'img' : undefined"
    :aria-hidden="$attrs['aria-label'] ? undefined : 'true'"
  />
</template>
