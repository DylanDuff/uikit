# Slider input

`src/components/UiSliderInput.vue`: a number field that is also a slider. It's UI SDK's [`NumberInput`](../../node_modules/@ui-sdk/vue/docs/components/number-input.md) in a `Field`, with the label inside the frame and a fill showing the value between `min` and `max`. CSS: `src/css/components/slider-input.css` (frame from `control.css`). Meta: `slider-input.meta.ts`.

```vue
<UiSliderInput v-model:value="opacity">Opacity</UiSliderInput>
<UiSliderInput :default-value="0.64" :max="1" :step="0.01" :format="{ style: 'percent' }" variant="primary">
  Opacity
</UiSliderInput>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `outline`, `filled` (as input; neutral fill); `primary` (outline frame, accent-500 fill, white text and a button-style rim over the fill) | `outline` |
| `size` | `sm` `md` `lg` (as input) | `md` |
| `value` / `v-model:value`, `defaultValue` | number or `null` | `null` |
| `min`, `max`, `step` | the fill's range; drags snap to `step` | `0`, `100`, `1` |
| `disabled`, `readOnly` | no drag either | `false` |
| `placeholder`, `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to `NumberInput` (`largeStep`, `smallStep`, `format`, `locale`, `wheel`, `name`, `required`, `@value-change`). `@value-commit` fires when typing is committed, a step key is released, or a drag ends (`reason: "scrub"`).

**Behaviour:**
- **Drag:** press anywhere in the frame and move more than 3px. The value jumps to the pointer's position along the frame (absolute, like a slider), clamped and snapped through the NumberInput controller (`setValue(…, { reason: "scrub" })`). Pointer capture keeps the drag going past the frame. `touch-action: pan-y`, so vertical page scroll still works on touch.
- **Click:** a press without a drag focuses the input and selects the value to type over. While the input has focus, presses on the input itself select text as usual.
- **Keyboard and typing:** NumberInput's. Arrows step, Shift/Page Up/Down use `largeStep`, Alt uses `smallStep`, Home/End go to the bounds. Typed values parse with `format` and clamp on commit.

**How the fill works:** `.ui-slider-input-fill` covers the whole frame, border included, on top of the text. It's clipped to the value with `clip-path: inset()` driven by `--ui-slider-input-ratio`, set inline. It holds an `aria-hidden` copy of the label and of the input's shown text, laid out exactly like the real ones. Over the fill the text is `--ui-slider-input-fill-text`; past it you see the real text, so glyphs split cleanly at the edge. The fill's own 1px border is the rim over the filled part. A blend mode can't do this: `difference` turns white text amber over a blue fill. The copied value mirrors `input.value` on input, on value change and on commit, since commit can reformat without changing the value. While typing, the real input sits above the fill so the caret and selection show, and the copy hides. Focus and invalid rims run the full width.

**Animated digits:** keyboard steps roll the value to its new digits (here and in the fill's copy); drags follow the pointer without animating, and typing shows the plain input. The value element `.ui-slider-input-value` is now the animated number field wrapping the input. See [Number](number.md).

**Hooks:** `.ui-slider-input` (`[data-dragging]`, `[data-variant]`, `[data-size]`, `[data-readonly]`), `.ui-slider-input-fill`, `.ui-slider-input-label`, `.ui-slider-input-value`. Knobs: `--ui-slider-input-fill`, `--ui-slider-input-fill-active` (while dragging), `--ui-slider-input-fill-text` (unset: text keeps its colours), `--ui-slider-input-fill-rim` on the fill (unset: the frame's rim).
