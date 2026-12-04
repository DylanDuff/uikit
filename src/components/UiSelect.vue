<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectItemIcon,
  SelectItemIndicator,
  SelectItemText,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/vue/select"
import { isSeparatorSegment, toSegments, type ListEntry } from "./options"
import PopupItemContent from "./PopupItemContent.vue"
import { selectMeta, type SelectSize, type SelectVariant } from "./select.meta"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/popup.css"
import "../css/components/scrollbar.css"

const parts = { icon: SelectItemIcon, text: SelectItemText, indicator: SelectItemIndicator }

/*
 * A dropdown: UI SDK's Select in a Field. The trigger looks like an input
 * (shared .ui-control styles) with a chevron; the list pops up in the top
 * layer (shared popup.css list styles) with a check on the selected item.
 * The default slot is the label.
 * Other attrs (value, defaultValue, v-model:value, placeholder, disabled,
 * readOnly, required, name, multiple…) go to Select. Items may carry an
 * `icon` (before the label) and a `shortcut` (on the right), and be split
 * into segments with separators and labelled groups.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<SelectVariant>, default: selectMeta.defaults.variant },
  size: { type: String as PropType<SelectSize>, default: selectMeta.defaults.size },
  /** Options, `{ type: "separator" }` dividers and `{ type: "group", label?, items }` segments. */
  items: { type: Array as PropType<ListEntry[]>, required: true },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
  /** Names the trigger when there's no visible label (Select itself renders no element). */
  ariaLabel: { type: String, default: undefined },
})

const segments = computed(() => toSegments(props.items))
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <Select v-bind="$attrs" :items="segments">
      <SelectTrigger
        class="ui-control ui-select-trigger"
        :aria-label="ariaLabel" :data-variant="variant" :data-size="size">
        <SelectValue class="ui-select-value" />
        <UiIcon name="chevron-down" class="ui-select-chevron" />
      </SelectTrigger>
      <SelectContent class="ui-popup ui-popup-list ui-scrollbar" :side-offset="4" :data-size="size">
        <template v-for="(segment, index) in segments" :key="index">
          <SelectSeparator v-if="isSeparatorSegment(segment)" class="ui-popup-separator" />
          <SelectGroup v-else class="ui-popup-group">
            <SelectGroupLabel v-if="segment.label" class="ui-popup-group-label">{{ segment.label }}</SelectGroupLabel>
            <SelectItem
              v-for="option in segment.items"
              :key="option.value"
              :value="option.value"
              :disabled="option.disabled"
              class="ui-popup-item"
            >
              <PopupItemContent :option="option" :parts="parts" />
            </SelectItem>
          </SelectGroup>
        </template>
      </SelectContent>
    </Select>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
