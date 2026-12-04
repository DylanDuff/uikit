<script setup lang="ts">
import { computed, useAttrs, type PropType } from "vue"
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
import AnimatedNumberField from "./AnimatedNumberField.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"

/*
 * A number field with steppers: UI SDK's NumberInput in a Field. The input
 * and its step buttons share one .ui-control frame, the steppers grouped
 * after the value. `steppers` picks their layout: "inline" puts − and +
 * side by side, "stacked" stacks up/down chevrons against the right edge.
 * With `scrub`, dragging the label sideways changes the value. Values
 * that change without typing (steppers, arrows, the wheel, a scrub, code)
 * roll to their new digits with UiNumber; while the user types, the plain
 * input shows (AnimatedNumberField). The default slot is the label. Other
 * attrs (value, defaultValue, v-model:value, min, max, step, largeStep,
 * smallStep, format, locale, wheel, name, required, disabled, readOnly,
 * @value-commit…) go to
 * NumberInput; `placeholder` goes to the input.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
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

// The animated copy formats like the input: same Intl options and locale.
const attrs = useAttrs()
const format = computed(() => attrs.format as Intl.NumberFormatOptions | undefined)
const locale = computed(() => attrs.locale as string | undefined)
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <NumberInput v-bind="$attrs">
      <template v-if="$slots.default">
        <NumberInputScrubArea v-if="scrub" class="ui-number-scrub" :pixels-per-step="4">
          <FieldLabel><slot /></FieldLabel>
        </NumberInputScrubArea>
        <FieldLabel v-else><slot /></FieldLabel>
      </template>
      <NumberInputGroup
        v-slot="{ state }"
        class="ui-control ui-number-control"
        :data-variant="variant"
        :data-size="size"
        :data-steppers="steppers"
      >
        <AnimatedNumberField :value="state.value" :format="format" :locale="locale">
          <NumberInputControl class="ui-control-input" :placeholder="placeholder" />
        </AnimatedNumberField>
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
