<script setup lang="ts">
import { computed, ref, type PropType } from "vue"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/vue/combobox"
import { Field, FieldDescription, FieldError } from "@ui-sdk/vue/field"
import { comboboxMeta, type ComboboxSize, type ComboboxVariant } from "./combobox.meta"
import { normalizeOptions, type ListOption, type NormalizedOption } from "./options"
import UiIcon from "./UiIcon.vue"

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
  variant: { type: String as PropType<ComboboxVariant>, default: comboboxMeta.defaults.variant },
  size: { type: String as PropType<ComboboxSize>, default: comboboxMeta.defaults.size },
  items: { type: Array as PropType<ListOption[]>, required: true },
  placeholder: { type: String, default: undefined },
  /** Shown when nothing matches the typed text. */
  emptyText: { type: String, default: "No results" },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

const options = computed(() => normalizeOptions(props.items))

// Anchor the list to the whole frame (input + chevron), not just the input.
const frame = ref<HTMLElement>()
</script>

<template>
  <Field class="ui-field ui-control-field" :data-size="size" :invalid="invalid">
    <Combobox auto-highlight v-bind="$attrs" :items="options">
      <!-- ComboboxLabel (not FieldLabel) names the input; the Field still wires description and error. -->
      <ComboboxLabel v-if="$slots.default" class="ui-field-label"><slot /></ComboboxLabel>
      <div ref="frame" class="ui-control ui-combobox-control" :data-variant="variant" :data-size="size">
        <ComboboxInput class="ui-combobox-input" :placeholder="placeholder" />
        <ComboboxTrigger class="ui-combobox-trigger" aria-label="Show options">
          <UiIcon name="chevron-down" />
        </ComboboxTrigger>
      </div>
      <ComboboxContent class="ui-popup ui-popup-list" :anchor="frame" :side-offset="4" :data-size="size">
        <ComboboxEmpty class="ui-popup-empty">{{ emptyText }}</ComboboxEmpty>
        <!-- Render from the list's state so it follows the filtered collection. -->
        <ComboboxList v-slot="{ state }">
          <ComboboxItem
            v-for="option in state.items as NormalizedOption[]"
            :key="option.value"
            :value="option.value"
            :label="option.label"
            :disabled="option.disabled"
            class="ui-popup-item"
          >
            <ComboboxItemIcon v-if="option.icon" class="ui-popup-item-icon"><UiIcon :name="option.icon" /></ComboboxItemIcon>
            <ComboboxItemText class="ui-popup-item-text">{{ option.label }}</ComboboxItemText>
            <kbd v-if="option.shortcut" class="ui-popup-item-shortcut">{{ option.shortcut }}</kbd>
            <ComboboxItemIndicator class="ui-popup-item-indicator">
              <UiIcon name="check" />
            </ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
