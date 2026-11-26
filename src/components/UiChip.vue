<script setup lang="ts">
import { computed, type PropType } from "vue"
import { chipMeta, type ChipSize, type ChipVariant } from "./chip.meta"
import type { IconName } from "./icons"
import type { StatusDotVariant } from "./status-dot.meta"
import UiIcon from "./UiIcon.vue"
import UiStatusDot from "./UiStatusDot.vue"

/*
 * A coloured label chip, as BoardUI's: a tint with same-hue text, for
 * statuses, deltas, values and tags. `variant` is the colour (neutral,
 * gray, soft, or a hue); `size` is the emphasis (sm caption for tags, md
 * for statuses and deltas, lg for values). `dot` leads with a status dot in
 * the chip's colour; `icon` leads with an icon. The default slot is the
 * text. Static: it's a label, not a control.
 */
const props = defineProps({
  variant: { type: String as PropType<ChipVariant>, default: chipMeta.defaults.variant },
  size: { type: String as PropType<ChipSize>, default: chipMeta.defaults.size },
  dot: { type: Boolean, default: false },
  icon: { type: String as PropType<IconName>, default: undefined },
})

/** The neutral chips (gray, soft) take the neutral dot. */
const dotVariant = computed(
  () => (["gray", "soft"].includes(props.variant) ? "neutral" : props.variant) as StatusDotVariant
)
</script>

<template>
  <span class="ui-chip" :data-variant="variant" :data-size="size">
    <UiStatusDot v-if="dot" :variant="dotVariant" size="sm" />
    <UiIcon v-else-if="icon" :name="icon" />
    <slot />
  </span>
</template>
