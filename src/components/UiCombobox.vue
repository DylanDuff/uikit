<script setup lang="ts">
import { computed, ref, type PropType } from "vue"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from "@ui-sdk/vue/combobox"
import { Field, FieldDescription, FieldError } from "@ui-sdk/vue/field"
import { comboboxMeta, type ComboboxSize, type ComboboxVariant } from "./combobox.meta"
import { isSeparatorSegment, toSegments, type ListEntry, type ListSegment } from "./options"
import PopupItemContent from "./PopupItemContent.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/popup.css"
import "../css/components/scrollbar.css"

/*
 * A searchable dropdown: UI SDK's Combobox in a Field. A bare input and a
 * chevron button sit inside one .ui-control frame (so it matches the input
 * and select); typing filters the list, which uses the shared popup layer.
 * The default slot is the label. Typing highlights the first match, so Enter
 * picks it (autoHighlight, overridable). Other attrs (value, defaultValue,
 * v-model:value, disabled, readOnly, required, name, filter, multiple…) go
 * to Combobox.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<ComboboxVariant>, default: comboboxMeta.defaults.variant },
  size: { type: String as PropType<ComboboxSize>, default: comboboxMeta.defaults.size },
  /** Options, `{ type: "separator" }` dividers and `{ type: "group", label?, items }` segments. */
  items: { type: Array as PropType<ListEntry[]>, required: true },
  placeholder: { type: String, default: undefined },
  /** Shown when nothing matches the typed text. */
  emptyText: { type: String, default: "No results" },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

const segments = computed(() => toSegments(props.items))
const parts = { icon: ComboboxItemIcon, text: ComboboxItemText, indicator: ComboboxItemIndicator }

// Anchor the list to the whole frame (input + chevron), not just the input.
const frame = ref<HTMLElement>()
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid" :data-theme="theme">
    <Combobox auto-highlight v-bind="$attrs" :items="segments">
      <!-- ComboboxLabel (not FieldLabel) names the input; the Field still wires description and error. -->
      <ComboboxLabel v-if="$slots.default" class="ui-field-label"><slot /></ComboboxLabel>
      <div ref="frame" class="ui-control ui-combobox-control" :data-variant="variant" :data-size="size">
        <ComboboxInput class="ui-control-input" :placeholder="placeholder" />
        <ComboboxTrigger class="ui-control-button ui-combobox-trigger" aria-label="Show options">
          <UiIcon name="chevron-down" />
        </ComboboxTrigger>
      </div>
      <ComboboxContent class="ui-popup ui-popup-list ui-scrollbar" :anchor="frame" :side-offset="4" :data-size="size">
        <ComboboxEmpty class="ui-popup-empty">{{ emptyText }}</ComboboxEmpty>
        <!-- Render from the list's state so it follows the filtered collection. -->
        <ComboboxList v-slot="{ state }">
          <template v-for="(segment, index) in state.items as ListSegment[]" :key="index">
            <ComboboxSeparator v-if="isSeparatorSegment(segment)" class="ui-popup-separator" />
            <ComboboxGroup v-else class="ui-popup-group">
              <ComboboxGroupLabel v-if="segment.label" class="ui-popup-group-label">{{ segment.label }}</ComboboxGroupLabel>
              <ComboboxItem
                v-for="option in segment.items"
                :key="option.value"
                :value="option.value"
                :label="option.label"
                :disabled="option.disabled"
                class="ui-popup-item"
              >
                <PopupItemContent :option="option" :parts="parts" />
              </ComboboxItem>
            </ComboboxGroup>
          </template>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
