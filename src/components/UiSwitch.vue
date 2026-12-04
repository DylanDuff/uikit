<script setup lang="ts">
import type { PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { Switch, SwitchThumb } from "@ui-sdk/vue/switch"
import { switchMeta, type SwitchSize, type SwitchVariant } from "./switch.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/switch.css"

/*
 * Wraps UI SDK's Switch in a Field. The default slot is the label (it names
 * the switch); `description` and `error` are connected to it by the Field.
 * Other attrs (checked, defaultChecked, disabled, readOnly, required, name,
 * value, @checked-change, v-model:checked…) go to Switch, not the Field.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  variant: { type: String as PropType<SwitchVariant>, default: switchMeta.defaults.variant },
  size: { type: String as PropType<SwitchSize>, default: switchMeta.defaults.size },
  /** Supporting text under the label. */
  description: { type: String, default: undefined },
  /** Show the field as invalid (e.g. from a form library or server). */
  invalid: { type: Boolean, default: undefined },
  /** Message shown while invalid. Without one, the browser's message shows. */
  error: { type: String, default: undefined },
})
</script>

<template>
  <Field class="ui-field ui-switch-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <div class="ui-field-row ui-switch-row">
      <div v-if="$slots.default || description" class="ui-field-text">
        <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
        <FieldDescription v-if="description">{{ description }}</FieldDescription>
      </div>
      <Switch v-bind="$attrs" class="ui-switch" :data-variant="variant" :data-size="size">
        <SwitchThumb />
      </Switch>
    </div>
    <!-- Shows while the field is invalid: `error` if given, else the browser's message. -->
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
