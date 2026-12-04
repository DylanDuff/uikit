<script setup lang="ts">
import { computed, ref, type PropType } from "vue"
import { ColorPicker, ColorPickerInput, type ColorFormat } from "@ui-sdk/vue/color-picker"
import ColorChannelField from "./ColorChannelField.vue"
import { colorFieldFormats, type ColorFieldFormatName, type ColorPickerSize } from "./color-picker.meta"
import UiSelect from "./UiSelect.vue"
import "../css/layers.css"
import "../css/components/color-picker.css"
import "../css/components/control.css"
import "../css/components/text-entry.css"

/*
 * The panel's number fields, with a format dropdown (Hex / RGB / HSL /
 * HSB) like Figma's. UI SDK's channel inputs only edit channels of their
 * picker's own space, and the panel's area is HSB, so the fields are a
 * second ColorPicker in the chosen format's space, bound to the same
 * value. It writes back in the outer picker's `format`, so the value keeps
 * one spelling whichever fields edit it. Channel values roll to their new
 * digits as the colour changes (ColorChannelField). Used by UiColorPicker
 * only.
 */
const props = defineProps({
  format: { type: String as PropType<ColorFormat>, required: true },
  size: { type: String as PropType<ColorPickerSize>, required: true },
  alpha: { type: Boolean, required: true },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
})

const value = defineModel<string>("value", { required: true })
const shown = ref<ColorFieldFormatName>("hex")
const fields = computed(() => colorFieldFormats[shown.value])
const formatItems = Object.entries(colorFieldFormats).map(([name, { label }]) => ({ value: name, label }))
</script>

<template>
  <div class="ui-color-picker-fields">
    <div class="ui-color-picker-format">
      <UiSelect
        v-model:value="shown"
        :items="formatItems"
        :size="size"
        aria-label="Colour format"
        :disabled="disabled"
      />
    </div>
    <ColorPicker
      v-model:value="value"
      :space="fields.space"
      :format="format"
      :disabled="disabled"
      :read-only="readOnly"
      class="ui-control ui-color-picker-values"
      :data-size="size"
      :aria-label="`${fields.label} values`"
    >
      <ColorPickerInput v-if="!fields.channels.length" class="ui-control-input" :aria-label="fields.label" />
      <ColorChannelField v-for="channel in fields.channels" :key="channel" :channel="channel" :color="value" />
      <span v-if="alpha" class="ui-color-picker-alpha-field">
        <ColorChannelField channel="alpha" :color="value" align="end" aria-label="Opacity" />
        <span class="ui-color-picker-unit" aria-hidden="true">%</span>
      </span>
    </ColorPicker>
  </div>
</template>
