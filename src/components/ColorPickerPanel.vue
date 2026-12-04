<script setup lang="ts">
import type { PropType } from "vue"
import {
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  type ColorFormat,
} from "@ui-sdk/vue/color-picker"
import { panelControlSize, type ColorPickerSize, type ColorSwatch } from "./color-picker.meta"
import ColorPickerFields from "./ColorPickerFields.vue"
import type { InkwellShape } from "./inkwell.meta"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import "../css/layers.css"
import "../css/components/color-picker.css"
import "../css/components/control.css"
import "../css/components/inkwell.css"

/*
 * The body of a Figma-style picker: the saturation/brightness area, an
 * eyedropper beside the hue and opacity sliders, the format fields and the
 * presets. Must sit inside UI SDK's ColorPicker (UiColorPicker renders it,
 * in a popover or inline); `value` is that picker's value, for the fields.
 */
defineProps({
  format: { type: String as PropType<ColorFormat>, required: true },
  size: { type: String as PropType<ColorPickerSize>, required: true },
  alpha: { type: Boolean, required: true },
  swatches: { type: Array as PropType<ColorSwatch[]>, required: true },
  swatchesLabel: { type: String, required: true },
  swatchShape: { type: String as PropType<InkwellShape>, required: true },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
})

const value = defineModel<string>("value", { required: true })
</script>

<template>
  <ColorPickerArea class="ui-color-picker-area">
    <ColorPickerAreaThumb class="ui-color-picker-thumb" />
  </ColorPickerArea>
  <div class="ui-color-picker-tools">
    <UiTooltip content="Pick from screen" type="label">
      <ColorPickerEyeDropper class="ui-control-button ui-color-picker-eye-dropper">
        <UiIcon name="pipette" />
      </ColorPickerEyeDropper>
    </UiTooltip>
    <div class="ui-color-picker-sliders">
      <ColorPickerSlider channel="hue" class="ui-color-picker-slider">
        <ColorPickerSliderThumb class="ui-color-picker-thumb" />
      </ColorPickerSlider>
      <ColorPickerSlider v-if="alpha" channel="alpha" class="ui-color-picker-slider">
        <ColorPickerSliderThumb class="ui-color-picker-thumb" />
      </ColorPickerSlider>
    </div>
  </div>
  <ColorPickerFields
    v-model:value="value"
    :format="format"
    :size="panelControlSize[size]"
    :alpha="alpha"
    :disabled="disabled"
    :read-only="readOnly"
  />
  <template v-if="swatches.length">
    <ColorPickerSwatches class="ui-inkwell-group" :aria-label="swatchesLabel">
      <UiTooltip v-for="swatch in swatches" :key="swatch.value" :content="swatch.label ?? swatch.value" type="label">
        <ColorPickerSwatchItem
          :value="swatch.color"
          class="ui-inkwell"
          data-variant="flat"
          data-size="sm"
          :data-shape="swatchShape"
        />
      </UiTooltip>
    </ColorPickerSwatches>
  </template>
</template>
