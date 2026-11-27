# Slider

`src/components/UiSlider.vue` composes UI SDK's [`Slider`](../../node_modules/@ui-sdk/vue/docs/components/slider.md) parts (`Slider`, `SliderValue`, `SliderControl`, `SliderTrack`, `SliderIndicator`, `SliderThumb`) inside a `Field`. CSS: `src/css/components/slider.css`. Meta: `src/components/slider.meta.ts`.

```vue
<UiSlider :default-value="40">Volume</UiSlider>
<UiSlider v-model:value="price" :min="0" :max="500" :step="5"
  :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
  :thumb-labels="['Minimum price', 'Maximum price']">Price</UiSlider>
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `accent` `neutral` (fill colour) | `accent` |
| `size` | `sm` `md` `lg` | `md` |
| `value` / `defaultValue` | number, or array for a range (one thumb per value) | |
| `showValue` | show the formatted value beside the label | `true` |
| `thumbLabels` | accessible names for range thumbs, in order | `["Minimum", "Maximum"]` |

The default slot is the visible label. It names a single thumb through `Field`/`FieldLabel`, and names the group for a range. Every other attribute goes to UI SDK's `Slider`: `min`, `max`, `step`, `largeStep`, `minStepsBetweenThumbs`, `disabled`, `readOnly`, `format`, `locale`, `name`, `@value-change`, `@value-commit`, `v-model:value`. The wrapper sets `inheritAttrs: false` and binds them to `Slider`, not the `Field` root.

Only the value prop you pass is forwarded, so leaving out `value` keeps the slider uncontrolled.

## Behaviour (from UI SDK)

- Each thumb renders a visually hidden `<input type="range">`, which takes focus and works with mobile screen reader gestures.
- Keys: arrows step, Page Up/Down or Shift+arrow take a large step, Home/End jump to the ends. Thumbs never pass each other.
- Pressing the control moves the nearest thumb and starts a drag.
- `readOnly` stays focusable and submitted but ignores changes; `disabled` does neither.

**Animated digits:** the shown value rolls on keyboard steps and follows drags directly (`UiNumber` in the `SliderValue` slot, formatted with the slider's `format` / `locale`). See [Number](number.md).

## Styling hooks

Parts are targeted by UI SDK's `data-slot` inside `.ui-slider`. UI SDK sets their positions inline.

| Selector | Meaning |
| --- | --- |
| `.ui-slider-field` | `Field` wrapper (grid, min 10rem wide) |
| `.ui-slider` | Root; `[data-variant]`, `[data-size]` |
| `.ui-slider-header` | Label + value row |
| `[data-slot="slider-control"]` | Hit area, thumb height + padding |
| `[data-slot="slider-track"]` / `slider-indicator` | Rail / fill |
| `[data-slot="slider-thumb"]` | Handle; focus ring via `:has(:focus-visible)` |
| `[data-disabled]` | Disabled (on every part) |
| `[data-dragging]` | Dragging (on the slider and the dragged thumb) |

## Local custom properties

`--ui-slider-fill`, `--ui-slider-track`, `--ui-slider-thumb`, `--ui-slider-thumb-stroke` (1px hairline, default `--ui-border`), `--ui-slider-track-size`, `--ui-slider-thumb-size` (height), `--ui-slider-thumb-aspect` (width = size × aspect, default 1.4: a short pill), `--ui-slider-font-size`.

The thumb uses the same lifted handle as the switch thumb (`--ui-handle` + `--ui-shadow-control-subtle`) plus a subtle 1px stroke so it separates from a light card and scales up 10% while dragged.

## Not yet styled

Vertical orientation (`orientation="vertical"`) works behaviourally but has no styles yet.
