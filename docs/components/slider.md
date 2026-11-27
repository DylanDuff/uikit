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
| `tooltip` | hang each thumb's value in a tooltip bubble below it, always shown, that sways as the thumb moves (see [Value tooltip](#value-tooltip)); usually paired with `:show-value="false"` | `false` |
| `thumbLabels` | accessible names for range thumbs, in order | `["Minimum", "Maximum"]` |

The default slot is the visible label. It names a single thumb through `Field`/`FieldLabel`, and names the group for a range. Every other attribute goes to UI SDK's `Slider`: `min`, `max`, `step`, `largeStep`, `minStepsBetweenThumbs`, `disabled`, `readOnly`, `format`, `locale`, `name`, `@value-change`, `@value-commit`, `v-model:value`. The wrapper sets `inheritAttrs: false` and binds them to `Slider`, not the `Field` root.

Only the value prop you pass is forwarded, so leaving out `value` keeps the slider uncontrolled.

## Behaviour (from UI SDK)

- Each thumb renders a visually hidden `<input type="range">`, which takes focus and works with mobile screen reader gestures.
- Keys: arrows step, Page Up/Down or Shift+arrow take a large step, Home/End jump to the ends. Thumbs never pass each other.
- Pressing the control moves the nearest thumb and starts a drag.
- `readOnly` stays focusable and submitted but ignores changes; `disabled` does neither.

**Animated digits:** the shown value rolls on keyboard steps and drags (`UiNumber` in the `SliderValue` slot, formatted with the slider's `format` / `locale`). See [Number](number.md).

## Value tooltip

`tooltip` puts a static `UiTooltip` bubble (`.ui-tooltip.ui-slider-tooltip`, arrow up, [tooltip.css](tooltip.md)) inside each thumb, so it travels with it; the value is a rolling `UiNumber` in the slider's `format` / `locale`. It's `aria-hidden`: the thumb's range input already announces the value. The slider reserves room below it (`padding-block-end`), and the bubble cancels the thumb's 10% press scale (`--ui-slider-thumb-scale`).

**Sway** (`src/components/sway.ts`, `useSway`): value changes and presses kick one rAF loop that samples each thumb's `offsetLeft` (layout px, so canvas zoom doesn't matter) and writes an inline `rotate` to its bubble: 12° per px/ms of velocity, capped at 16°, eased towards that target by 0.3 per frame, with `transform-origin` at the arrow's tip so it hangs like a sign. Moving right, it swings its foot left. After 4 still frames (released, or paused mid-drag) the inline `rotate` and `transition: none` are removed and the CSS transition, the `sway` motion preset (`spring-bouncy`, 700ms), swings it back upright. Keyboard steps give a small kick; touch drags work the same. No Vue state changes per frame. Reduced motion: no sway, no transition.

Playground: Inputs → Slider, states `tooltip` and `tooltip range`.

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
| `[data-tooltip]` | On `.ui-slider` with `tooltip`; `.ui-slider-tooltip` is each bubble |

## Local custom properties

`--ui-slider-fill`, `--ui-slider-track`, `--ui-slider-thumb`, `--ui-slider-thumb-stroke` (1px hairline, default `--ui-border`), `--ui-slider-track-size`, `--ui-slider-thumb-size` (height), `--ui-slider-thumb-aspect` (width = size × aspect, default 1.4: a short pill), `--ui-slider-font-size`, `--ui-slider-tooltip-gap` (thumb to bubble, `space-2`), `--ui-slider-thumb-scale` (set while dragging).

The thumb uses the same lifted handle as the switch thumb (`--ui-handle` + `--ui-shadow-control-subtle`) plus a subtle 1px stroke so it separates from a light card and scales up 10% while dragged.

## Not yet styled

Vertical orientation (`orientation="vertical"`) works behaviourally but has no styles yet.
