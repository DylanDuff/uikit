<script setup lang="ts">
import type { PropType } from "vue"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/vue/checkbox"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { checkboxMeta, type CheckboxSize, type CheckboxVariant } from "./checkbox.meta"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/choice.css"

/*
 * Wraps UI SDK's Checkbox in a Field. The default slot is the label (it
 * names the checkbox and toggles it); `description` and `error` are
 * connected by the Field. Other attrs (checked, defaultChecked including
 * "indeterminate", v-model:checked, disabled, readOnly, required, name,
 * value…) go to Checkbox.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  variant: { type: String as PropType<CheckboxVariant>, default: checkboxMeta.defaults.variant },
  size: { type: String as PropType<CheckboxSize>, default: checkboxMeta.defaults.size },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})
</script>

<template>
  <Field class="ui-field ui-choice-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <div class="ui-field-row">
      <Checkbox v-bind="$attrs" class="ui-checkbox" :data-variant="variant" :data-size="size">
        <CheckboxIndicator v-slot="{ state }" class="ui-choice-indicator">
          <UiIcon :name="state.indeterminate ? 'dash' : 'check'" />
        </CheckboxIndicator>
      </Checkbox>
      <div v-if="$slots.default || description" class="ui-field-text">
        <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
        <FieldDescription v-if="description">{{ description }}</FieldDescription>
      </div>
    </div>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
