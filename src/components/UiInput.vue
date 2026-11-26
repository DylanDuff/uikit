<script setup lang="ts">
import type { PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { Input } from "@ui-sdk/vue/input"
import { inputMeta, type InputSize, type InputVariant } from "./input.meta"

/*
 * Wraps UI SDK's Input (a native <input>) in a Field with label,
 * description and error. The default slot is the label. Other attrs (type,
 * placeholder, value, defaultValue, v-model:value, name, autocomplete,
 * disabled, readOnly, required…) go to Input.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  variant: { type: String as PropType<InputVariant>, default: inputMeta.defaults.variant },
  size: { type: String as PropType<InputSize>, default: inputMeta.defaults.size },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <Input v-bind="$attrs" class="ui-control ui-input" :data-variant="variant" :data-size="size" />
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
