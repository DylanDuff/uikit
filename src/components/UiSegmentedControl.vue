<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/vue/field"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/vue/segmented-control"
import { normalizeOptions, type ListOption } from "./options"
import { segmentsMeta, type SegmentSize, type SegmentVariant } from "./segments.meta"
import SegmentContent from "./SegmentContent.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/segments.css"

/*
 * Pick one of a few options: UI SDK's SegmentedControl, styled by the
 * shared segments core (segments.css) with equal-width items. Works like a
 * radio group (one value, one tab stop, arrow keys). `items` takes list
 * options: strings or { value, label, icon?, iconOnly?, badge?, disabled? }. The default slot
 * is the visible label; without one, pass aria-label. Other attrs
 * (defaultValue, v-model:value, disabled, readOnly, required, name, loop,
 * orientation, @value-change…) go to SegmentedControl.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<ListOption[]>, required: true },
  variant: { type: String as PropType<SegmentVariant>, default: segmentsMeta.defaults.variant },
  size: { type: String as PropType<SegmentSize>, default: segmentsMeta.defaults.size },
  description: { type: String, default: undefined },
})

const options = computed(() => normalizeOptions(props.items))
</script>

<template>
  <Field class="ui-field" :data-size="size" :data-theme="theme">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <SegmentedControl
      v-bind="$attrs"
      class="ui-segments ui-segmented-control"
      :data-variant="variant"
      :data-size="size"
    >
      <SegmentedControlIndicator class="ui-segment-indicator" />
      <UiTooltip
        v-for="option in options"
        :key="option.value"
        :content="option.label"
        :disabled="!(option.iconOnly && option.icon)"
        type="label"
      >
        <SegmentedControlItem
          :value="option.value"
          :disabled="option.disabled"
          class="ui-segment"
          :data-icon-only="option.iconOnly && option.icon ? '' : undefined"
        >
          <SegmentContent :option="option" />
        </SegmentedControlItem>
      </UiTooltip>
    </SegmentedControl>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
  </Field>
</template>
