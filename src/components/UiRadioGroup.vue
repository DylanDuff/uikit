<script setup lang="ts">
import { useId, type PropType } from "vue"
import { FieldLegend, FieldSet } from "@ui-sdk/vue/field"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/vue/radio"
import { radioMeta, type RadioSize, type RadioVariant } from "./radio.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/choice.css"

export interface RadioOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

/*
 * UI SDK's RadioGroup in a FieldSet. The default slot is the legend, which
 * names the group; each option is a label wrapping its Radio, so clicking
 * the text checks it. Other attrs (value, defaultValue, v-model:value,
 * disabled, readOnly, required, name, loop…) go to RadioGroup.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  variant: { type: String as PropType<RadioVariant>, default: radioMeta.defaults.variant },
  size: { type: String as PropType<RadioSize>, default: radioMeta.defaults.size },
  items: { type: Array as PropType<RadioOption[]>, required: true },
  invalid: { type: Boolean, default: false },
  error: { type: String, default: undefined },
})

const id = useId()
</script>

<template>
  <FieldSet class="ui-field ui-choice-field" :data-size="size" :data-invalid="invalid || undefined" :data-theme="theme">
    <FieldLegend v-if="$slots.default" :id="`${id}-legend`"><slot /></FieldLegend>
    <RadioGroup
      v-bind="$attrs"
      class="ui-radio-group"
      :aria-labelledby="$slots.default ? `${id}-legend` : undefined"
      :aria-describedby="invalid && error ? `${id}-error` : undefined"
      :aria-invalid="invalid || undefined"
    >
      <label v-for="item in items" :key="item.value" class="ui-field-row ui-choice-option">
        <Radio
          :value="item.value"
          :disabled="item.disabled"
          class="ui-radio"
          :data-variant="variant"
          :data-size="size"
          :data-invalid="invalid || undefined"
        >
          <RadioIndicator class="ui-choice-indicator" />
        </Radio>
        <span class="ui-field-text">
          <span class="ui-choice-label">{{ item.label }}</span>
          <span v-if="item.description" data-slot="field-description">{{ item.description }}</span>
        </span>
      </label>
    </RadioGroup>
    <p v-if="invalid && error" :id="`${id}-error`" data-slot="field-error">{{ error }}</p>
  </FieldSet>
</template>
