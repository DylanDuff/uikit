# Colour picker

A Figma-style colour picker. `src/components/UiColorPicker.vue` wraps UI SDK's [`ColorPicker`](../../node_modules/@ui-sdk/vue/docs/components/color-picker.md); styles are in `src/css/components/color-picker.css`, metadata in `color-picker.meta.ts`.

```vue
<script setup lang="ts">
import { ref } from "vue"
import UiColorPicker from "@uikit/components/UiColorPicker.vue"

const fill = ref("#155dfc")
</script>

<template>
  <UiColorPicker v-model:value="fill" aria-label="Fill" />
  <UiColorPicker v-model:value="fill" variant="inline" aria-label="Fill" />
</template>
```

## What UI SDK provides

UI SDK (from `0.1.0-beta.17`) ships every primitive this needs, so the kit adds no behaviour of its own:

| Need | UI SDK part |
| --- | --- |
| 2D saturation/brightness area | `ColorPickerArea` + `ColorPickerAreaThumb` (`ColorPickerAreaCanvas` for OKLCH) |
| Hue and opacity sliders | `ColorPickerSlider` + `ColorPickerSliderThumb`, any `channel` |
| Hex / any CSS colour field | `ColorPickerInput` (commits on Enter or blur) |
| Per-channel number fields | `ColorPickerChannelInput` |
| Eyedropper | `ColorPickerEyeDropper` (`[data-unsupported]` where the browser has no `EyeDropper`), named by a "Pick from screen" `UiTooltip` |
| Current colour chip | `ColorPickerSwatch` |
| Presets | `ColorPickerSwatches` + `ColorPickerSwatchItem` (a listbox: one tab stop, arrow keys), each named by a `UiTooltip` with its label |
| Popover | `Popover` nested inside `ColorPicker` |
| Colour maths, gamut clamping, forms | built in (`format`, `gamut`, `name`, reset) |

**Gap:** a channel input only edits channels of its picker's own `space`. The panel's area is HSB (like Figma), so RGB and HSL fields can't sit in the same picker. `ColorPickerFields.vue` works around it with a second `ColorPicker` in the chosen format's space, bound to the same value and writing back in the outer picker's `format`. A side effect: when a colour turns grey through the fields, the fields' hue reads 0 (the area keeps its own hue).

## Anatomy

- `UiColorPicker.vue`: the root `ColorPicker` (space `hsv`). `popover` renders a field row (`.ui-control`: swatch button, hex, opacity %) whose swatch opens the panel; `inline` renders the panel as a static popup.
- `ColorPickerPanel.vue`: area, eyedropper beside the hue and opacity sliders, the fields, the presets.
- `ColorPickerFields.vue`: the format dropdown (`UiSelect`: Hex, RGB, HSL, HSB) and one `.ui-control` frame of value inputs with hairline dividers, plus opacity. Formats are `colorFieldFormats` in the meta.

The panel reuses shared layers: it's a `.ui-popup` (popup.css), the presets are `.ui-inkwell` beads (inkwell.css, `flat`, `sm`, `square` by default via `swatchShape`, sized to share the panel width edge to edge with only their ring gutter between them, filled from `--color-picker-color`, selected via `[data-selected]`), and the eyedropper is a `.ui-control-button`.

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `popover`, `inline` | `popover` |
| `size` | `sm` / `md` / `lg`: field row height, panel width 15 / 16.5 / 19rem. Panel controls run a size smaller (`panelControlSize`) | `md` |
| `v-model:value` / `defaultValue` | any CSS colour | `#000000` |
| `format` | how the value is written: `hex` (8 digits when translucent), `rgb`, `hsl`, `oklch`… | `hex` |
| `alpha` | show the opacity slider and fields | `true` |
| `swatches` | `ColorSwatch[]`: `{ value, color, label? }`; `color` must be a parseable CSS colour (not a `var()`). `[]` hides them | `paletteSwatches` |
| `swatchesLabel` | accessible name of the presets (no visible heading; the presets span the panel edge to edge) | `Kit colours` |
| `swatchShape` | preset inkwell shape: `square` (chip radius, nested inside its hit target) or `round` | `square` |
| `disabled`, `readOnly` | passed to both pickers | `false` |

Name it with `aria-label` or a Field label. Other attrs (`name`, `form`, `required`, `gamut`, `controller`, `@value-commit`) go to UI SDK's `ColorPicker`. Use `@value-commit` to save: `v-model` updates on every drag step.

`paletteSwatches` is each palette hue's 600 stop as its **light-theme hex**, since presets must be parseable colours; new hues appear automatically.

## Styling

Knobs on `.ui-color-picker` and `.ui-color-picker-panel` (a popover panel is in the top layer, outside the root, so both carry them):

| Knob | Purpose |
| --- | --- |
| `--ui-color-picker-width` | panel width (per `data-size`) |
| `--ui-color-picker-inset` | panel padding: 1.5 × `--ui-popup-inset` |
| `--ui-color-picker-slider-size` | slider track height |
| `--ui-color-picker-thumb-size` / `-thumb-stroke` | area and slider thumbs: a `--ui-handle` ring filled with the colour |
| `--ui-color-picker-checker` | checkerboard behind translucent colours (opacity slider, trigger swatch) |

UI SDK paints the gradients as `--color-area-background` and `--color-slider-background`; the hue slider uses `--color-slider-spectrum` instead (every hue at full saturation, so the track doesn't fade as the colour goes grey or dark), and exposes the colour as `--color-picker-color` on every part. State attributes on every part: `[data-disabled]`, `[data-readonly]`, `[data-out-of-gamut]`.

**Animated digits:** the channel fields (RGB / HSL / HSB) and opacity % roll to their new digits as the colour changes elsewhere (area, sliders, presets, arrow keys); typing shows the plain input. `ColorChannelField.vue` wraps each channel input. See [Number](number.md).

**Hooks:** `.ui-color-picker`, `.ui-color-picker-trigger`, `.ui-color-picker-trigger-button`, `.ui-color-picker-swatch`, `.ui-color-picker-panel`, `.ui-color-picker-area`, `.ui-color-picker-tools`, `.ui-color-picker-eye-dropper`, `.ui-color-picker-sliders`, `.ui-color-picker-slider`, `.ui-color-picker-thumb`, `.ui-color-picker-fields`, `.ui-color-picker-format`, `.ui-color-picker-values`, `.ui-color-picker-alpha-field`, `.ui-color-picker-unit`.

## Playground

Inputs page, "Colour picker" section: `popover` and `inline` columns at each size, with states default, translucent, no alpha, no presets, disabled and read only.
