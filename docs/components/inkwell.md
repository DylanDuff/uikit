# Inkwell

Pick one colour from a row of swatches. `UiInkwellGroup` wraps UI SDK's `RadioGroup` (one tab stop, arrow keys, `name` for forms); each swatch is a `Radio` styled by `src/css/components/inkwell.css`.

```vue
<script setup lang="ts">
import { ref } from "vue"
import UiInkwellGroup from "@uikit/components/UiInkwellGroup.vue"
import { paletteInkwells } from "@uikit/components/inkwell.meta"

const accent = ref("blue")
</script>

<template>
  <UiInkwellGroup v-model:value="accent" :items="paletteInkwells">Accent</UiInkwellGroup>
</template>
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `InkwellOption[]`: `{ value, color?, label?, disabled? }`. `color` is any CSS colour and defaults to `value`, so plain colour strings work; `label` (accessible name, shown in a `UiTooltip`) defaults to `value` | required |
| `variant` | `glossy` (lit bead), `flat` | `glossy` |
| `shape` | `round`, `square` (chip radius `--ui-radius-chip`); independent of `variant`, so both work glossy or flat | `round` |
| `size` | `sm` / `md` / `lg`: bead 16 / 20 / 24px in a 24 / 28 / 32px target | `md` |

The default slot is the legend; without one, pass `aria-label`. Other attrs (`v-model:value`, `defaultValue`, `disabled`, `readOnly`, `name`, `loop`, `@value-change`) go to `RadioGroup`.

`paletteInkwells` (from `inkwell.meta.ts`) is one item per palette hue, filled with its 600 solid; new hues appear automatically.

## Styling

The only input is `--ui-inkwell-color`. Everything else is derived from it, so any colour works in both themes:

| Knob | Value |
| --- | --- |
| `--ui-inkwell-size` / `--ui-inkwell-target` | bead / hit-target size (per `data-size`) |
| `--ui-inkwell-light` / `--ui-inkwell-deep` | colour mixed 22% toward `--ui-white` / 6% toward `--ui-shade` |
| `--ui-inkwell-fill` | glossy (after macOS window buttons): a mostly solid body, slightly deeper at the top, with a soft `light` glow pooled at the bottom. Flat: the colour |
| `--ui-inkwell-rim` | glossy: inset rim light tinted with the colour, brightest along the top edge (55% white), then the bottom (42%), each a thin 1px-blurred line. Flat: a 1px rim 15% toward `--ui-shade` (the solid-control rule) |
| `--ui-inkwell-lift` | small drop shadow (none for flat) |

States: `[data-checked]` draws a 2px ring in the swatch's own colour; `[data-disabled]` dims to 40%; hover scales the bead 1.1 (not when disabled or read only).

The bead is the swatch's `::before`. To give another element the same look (e.g. UI SDK's `ColorPickerSwatch` or `ColorPickerSwatchItem`, which expose their colour as `--color-picker-color`), add `class="ui-inkwell"` and set `--ui-inkwell-color: var(--color-picker-color)`. The colour picker's presets do this; a preset's selected state is `[data-selected]`, styled like `[data-checked]` ([colour picker](color-picker.md)).
