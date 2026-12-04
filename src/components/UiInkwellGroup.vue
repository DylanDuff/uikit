<script setup lang="ts">
import { useId, type PropType } from "vue"
import { FieldLegend, FieldSet } from "@ui-sdk/vue/field"
import { Radio, RadioGroup } from "@ui-sdk/vue/radio"
import UiTooltip from "./UiTooltip.vue"
import { inkwellMeta, type InkwellShape, type InkwellSize, type InkwellVariant } from "./inkwell.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/inkwell.css"

export interface InkwellOption {
  value: string
  /** Any CSS colour (a token var, hex, oklch…). Defaults to `value`. */
  color?: string
  /** Accessible name, shown as its tooltip. Defaults to `value`. */
  label?: string
  disabled?: boolean
}

/*
 * Pick one colour from a row of swatches ("inkwells"): UI SDK's RadioGroup,
 * so it has one tab stop, arrow keys and form support. Each swatch is a
 * Radio whose fill comes from `--ui-inkwell-color`; inkwell.css shades it.
 * `shape` (round | square) is independent of the glossy/flat variant.
 * The default slot is the legend; without one, pass aria-label. Other
 * attrs (defaultValue, v-model:value, disabled, readOnly, name, loop,
 * @value-change…) go to RadioGroup.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  items: { type: Array as PropType<InkwellOption[]>, required: true },
  variant: { type: String as PropType<InkwellVariant>, default: inkwellMeta.defaults.variant },
  size: { type: String as PropType<InkwellSize>, default: inkwellMeta.defaults.size },
  shape: { type: String as PropType<InkwellShape>, default: "round" },
})

const id = useId()
</script>

<template>
  <FieldSet class="ui-field" :data-size="size" :data-theme="theme">
    <FieldLegend v-if="$slots.default" :id="`${id}-legend`"><slot /></FieldLegend>
    <RadioGroup
      v-bind="$attrs"
      class="ui-inkwell-group"
      :aria-labelledby="$slots.default ? `${id}-legend` : undefined"
    >
      <UiTooltip v-for="item in items" :key="item.value" :content="item.label ?? item.value" type="label">
        <Radio
          :value="item.value"
          :disabled="item.disabled"
          class="ui-inkwell"
          :data-variant="variant"
          :data-size="size"
          :data-shape="shape"
          :style="{ '--ui-inkwell-color': item.color ?? item.value }"
        />
      </UiTooltip>
    </RadioGroup>
  </FieldSet>
</template>
