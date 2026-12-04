<script setup lang="ts">
import type { PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { Input, InputClear, InputGroup } from "@ui-sdk/vue/input"
import type { IconName } from "./icons"
import { inputMeta, type InputSize, type InputVariant } from "./input.meta"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"

/*
 * Wraps UI SDK's Input (a native <input>) in a Field with label,
 * description and error. The input sits bare inside an InputGroup frame
 * (.ui-control), so pieces can go around it:
 *   icon       a prefix icon (any IconName), e.g. "search"
 *   clearable  a clear button, shown while there's text; it empties the
 *              value (reason "clear-press") and refocuses the input
 *   #start     anything before the text (after the icon)
 *   #end       anything after the text (after the clear button), e.g. a
 *              shortcut hint (.ui-input-affix) or a .ui-control-button
 * Pressing the group's text or icon focuses the input. The default slot is
 * the label. Other attrs (type, placeholder, value, defaultValue,
 * v-model:value, name, autocomplete, disabled, readOnly, required,
 * @value-change…) go to Input.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  variant: { type: String as PropType<InputVariant>, default: inputMeta.defaults.variant },
  size: { type: String as PropType<InputSize>, default: inputMeta.defaults.size },
  icon: { type: String as PropType<IconName>, default: undefined },
  clearable: { type: Boolean, default: false },
  /** Accessible name for the clear button. */
  clearLabel: { type: String, default: "Clear" },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <InputGroup class="ui-control ui-input" :data-variant="variant" :data-size="size">
      <UiIcon v-if="icon" :name="icon" class="ui-input-icon" />
      <slot name="start" />
      <Input v-bind="$attrs" class="ui-control-input" />
      <!-- The clear button only renders while there's text, so the tooltip wraps the button it renders. -->
      <InputClear v-if="clearable" class="ui-control-button ui-input-clear">
        <template #render="{ props: clearProps }">
          <UiTooltip :content="clearLabel" type="label">
            <button v-bind="clearProps"><UiIcon name="x" /></button>
          </UiTooltip>
        </template>
      </InputClear>
      <slot name="end" />
    </InputGroup>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
