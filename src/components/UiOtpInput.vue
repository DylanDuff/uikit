<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/vue/otp-input"
import { otpInputMeta, type OtpInputSize, type OtpInputVariant } from "./otp-input.meta"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/otp.css"

/*
 * A one-time code: UI SDK's OTPInput (one native input with
 * autocomplete="one-time-code", so paste, autofill and undo work) shown as
 * one square slot per character, in a Field. Slots are split into groups
 * of `groupSize` with a dash between (0 = one group). The default slot is
 * the label. Other attrs (value, defaultValue, v-model:value, pattern,
 * inputMode, name, required, disabled, readOnly, @value-commit…) go to
 * OTPInput.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<OtpInputVariant>, default: otpInputMeta.defaults.variant },
  size: { type: String as PropType<OtpInputSize>, default: otpInputMeta.defaults.size },
  /** Number of characters (slots). */
  length: { type: Number, default: 6 },
  /** Slots per group; groups are separated by a dash. 0 keeps one group. */
  groupSize: { type: Number, default: 3 },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

const groups = computed(() => {
  const indexes = Array.from({ length: props.length }, (_, index) => index)
  const size = props.groupSize > 0 ? props.groupSize : props.length
  return Array.from({ length: Math.ceil(props.length / size) }, (_, group) =>
    indexes.slice(group * size, group * size + size)
  )
})
</script>

<template>
  <Field class="ui-field ui-otp-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <OTPInput v-bind="$attrs" :max-length="length" class="ui-otp">
      <template v-for="(group, groupIndex) in groups" :key="groupIndex">
        <OTPInputSeparator v-if="groupIndex > 0" class="ui-otp-separator">
          <UiIcon name="dash" />
        </OTPInputSeparator>
        <OTPInputGroup class="ui-otp-group">
          <OTPInputSlot
            v-for="index in group"
            :key="index"
            :index="index"
            class="ui-control ui-otp-slot"
            :data-variant="variant"
            :data-size="size"
          />
        </OTPInputGroup>
      </template>
    </OTPInput>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
