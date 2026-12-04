<script setup lang="ts">
import { computed, type PropType } from "vue"
import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  type ColorFormat,
} from "@ui-sdk/vue/color-picker"
import { Popover, PopoverContent, PopoverTrigger } from "@ui-sdk/vue/popover"
import {
  colorPickerMeta,
  paletteSwatches,
  type ColorPickerSize,
  type ColorPickerVariant,
  type ColorSwatch,
} from "./color-picker.meta"
import ColorChannelField from "./ColorChannelField.vue"
import ColorPickerPanel from "./ColorPickerPanel.vue"
import type { InkwellShape } from "./inkwell.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/color-picker.css"
import "../css/components/popup.css"
import "../css/components/control.css"

/*
 * A Figma-style colour picker on UI SDK's ColorPicker. `popover` is a
 * field row (swatch, hex, opacity) whose swatch opens the panel; `inline`
 * shows the panel itself. The panel edits in HSB like Figma: an area for
 * saturation and brightness, hue and opacity sliders, an eyedropper where
 * the browser has one, Hex/RGB/HSL/HSB fields and preset inkwells (the
 * kit's hues by default). Name it with aria-label or a Field label. Other
 * attrs (name, form, required, gamut, controller, @value-commit…) go to
 * ColorPicker.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<ColorPickerVariant>, default: colorPickerMeta.defaults.variant },
  size: { type: String as PropType<ColorPickerSize>, default: colorPickerMeta.defaults.size },
  defaultValue: { type: String, default: "#000000" },
  /** How the value is written: "hex" (8 digits when translucent), or a space's CSS syntax. */
  format: { type: String as PropType<ColorFormat>, default: "hex" },
  /** Show the opacity slider and field. */
  alpha: { type: Boolean, default: true },
  /** Presets under the fields; `[]` hides them. */
  swatches: { type: Array as PropType<ColorSwatch[]>, default: () => paletteSwatches },
  /** Accessible name of the presets (not shown). */
  swatchesLabel: { type: String, default: "Kit colours" },
  /** Preset inkwell shape: square (chip radius) or round beads. */
  swatchShape: { type: String as PropType<InkwellShape>, default: "square" },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
})

const panelProps = computed(() => {
  const { variant: _variant, defaultValue: _defaultValue, value: _value, ...shared } = props
  return shared
})

// Controlled inside, so the format fields (a second picker) share the value.
const value = defineModel<string>("value", { default: undefined })
if (value.value === undefined) {
  value.value = props.defaultValue
}
</script>

<template>
  <ColorPicker
    :data-theme="theme"
    v-bind="$attrs"
    v-model:value="value"
    space="hsv"
    :format="format"
    :disabled="disabled"
    :read-only="readOnly"
    class="ui-color-picker"
    :data-variant="variant"
    :data-size="size"
  >
    <div v-if="variant === 'inline'" class="ui-popup ui-color-picker-panel" data-static :data-size="size">
      <ColorPickerPanel v-model:value="value!" v-bind="panelProps" />
    </div>
    <Popover v-else>
      <div class="ui-control ui-color-picker-trigger" :data-size="size">
        <PopoverTrigger class="ui-color-picker-trigger-button" aria-label="Open colour picker" :disabled="disabled">
          <ColorPickerSwatch class="ui-color-picker-swatch" />
        </PopoverTrigger>
        <ColorPickerInput class="ui-control-input" aria-label="Hex" />
        <span v-if="alpha" class="ui-color-picker-alpha-field">
          <ColorChannelField channel="alpha" :color="value" align="end" aria-label="Opacity" />
          <span class="ui-color-picker-unit" aria-hidden="true">%</span>
        </span>
      </div>
      <PopoverContent
        class="ui-popup ui-color-picker-panel"
        side="bottom"
        align="start"
        :side-offset="8"
        :data-size="size"
      >
        <ColorPickerPanel v-model:value="value!" v-bind="panelProps" />
      </PopoverContent>
    </Popover>
  </ColorPicker>
</template>
