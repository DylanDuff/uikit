<script setup lang="ts">
import type { PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
} from "@ui-sdk/vue/number-input"
import { numberInputMeta, type NumberInputSize, type NumberInputVariant } from "./number-input.meta"
import UiIcon from "./UiIcon.vue"

/*
 * A number field with steppers: UI SDK's NumberInput in a Field. The input
 * and its step buttons share one .ui-control frame, the steppers grouped
 * after the value. `steppers` picks their layout: "inline" puts − and + side
 * by side, "stacked" stacks up/down chevrons against the right edge. With `scrub`, dragging the label sideways
 * changes the value. The default slot is the label. Other attrs (value,
 * defaultValue, v-model:value, min, max, step, largeStep, smallStep, format,
 * locale, wheel, name, required, disabled, readOnly, @value-commit…) go to
 * NumberInput; `placeholder` goes to the input.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  variant: { type: String as PropType<NumberInputVariant>, default: numberInputMeta.defaults.variant },
  size: { type: String as PropType<NumberInputSize>, default: numberInputMeta.defaults.size },
  steppers: { type: String as PropType<"inline" | "stacked">, default: "inline" },
  /** Drag the label sideways to change the value. */
  scrub: { type: Boolean, default: false },
  placeholder: { type: String, default: undefined },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid">
    <NumberInput v-bind="$attrs">
      <template v-if="$slots.default">
        <NumberInputScrubArea v-if="scrub" class="ui-number-scrub" :pixels-per-step="4">
          <FieldLabel><slot /></FieldLabel>
        </NumberInputScrubArea>
        <FieldLabel v-else><slot /></FieldLabel>
      </template>
      <NumberInputGroup
        class="ui-control ui-number-control"
        :data-variant="variant"
        :data-size="size"
        :data-steppers="steppers"
      >
        <NumberInputControl class="ui-control-input" :placeholder="placeholder" />
        <span class="ui-number-steppers">
          <NumberInputDecrement class="ui-control-button" aria-label="Decrease">
            <UiIcon :name="steppers === 'stacked' ? 'chevron-down' : 'minus'" />
          </NumberInputDecrement>
          <NumberInputIncrement class="ui-control-button" aria-label="Increase">
            <UiIcon :name="steppers === 'stacked' ? 'chevron-up' : 'plus'" />
          </NumberInputIncrement>
        </span>
      </NumberInputGroup>
    </NumberInput>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
