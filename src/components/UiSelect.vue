<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIcon,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/vue/select"
import { normalizeOptions, type ListOption } from "./options"
import { selectMeta, type SelectSize, type SelectVariant } from "./select.meta"
import UiIcon from "./UiIcon.vue"

/*
 * A dropdown: UI SDK's Select in a Field. The trigger looks like an input
 * (shared .ui-control styles) with a chevron; the list pops up in the top
 * layer (shared popup.css list styles) with a check on the selected item.
 * The default slot is the label.
 * Other attrs (value, defaultValue, v-model:value, placeholder, disabled,
 * readOnly, required, name, multiple…) go to Select. Items may carry an
 * `icon` (before the label) and a `shortcut` (on the right).
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  variant: { type: String as PropType<SelectVariant>, default: selectMeta.defaults.variant },
  size: { type: String as PropType<SelectSize>, default: selectMeta.defaults.size },
  items: { type: Array as PropType<ListOption[]>, required: true },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

const options = computed(() => normalizeOptions(props.items))
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <Select v-bind="$attrs" :items="options">
      <SelectTrigger class="ui-control ui-select-trigger" :data-variant="variant" :data-size="size">
        <SelectValue class="ui-select-value" />
        <UiIcon name="chevron-down" class="ui-select-chevron" />
      </SelectTrigger>
      <SelectContent class="ui-popup ui-popup-list" :side-offset="4" :data-size="size">
        <SelectItem
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
          class="ui-popup-item"
        >
          <SelectItemIcon v-if="option.icon" class="ui-popup-item-icon"><UiIcon :name="option.icon" /></SelectItemIcon>
          <SelectItemText class="ui-popup-item-text">{{ option.label }}</SelectItemText>
          <kbd v-if="option.shortcut" class="ui-popup-item-shortcut">{{ option.shortcut }}</kbd>
          <SelectItemIndicator class="ui-popup-item-indicator">
            <UiIcon name="check" />
          </SelectItemIndicator>
        </SelectItem>
      </SelectContent>
    </Select>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
