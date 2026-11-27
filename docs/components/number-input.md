# Number input

`src/components/UiNumberInput.vue` wraps UI SDK's [`NumberInput`](../../node_modules/@ui-sdk/vue/docs/components/number-input.md) in a `Field`. CSS: the number-input block in `src/css/components/control.css`. Meta: `number-input.meta.ts`.

```vue
<UiNumberInput v-model:value="quantity" :min="0" :max="99">Quantity</UiNumberInput>
<UiNumberInput :default-value="49.5" :step="0.5" :format="{ style: 'currency', currency: 'USD' }">Price</UiNumberInput>
<UiNumberInput steppers="stacked" scrub :default-value="40">Opacity</UiNumberInput>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `outline` `filled` (as input) | `outline` |
| `size` | `sm` `md` `lg` (as input) | `md` |
| `steppers` | `inline`: − + side by side after the value; `stacked`: up/down chevrons flush against the right edge, divided from the value by a rim | `inline` |
| `scrub` | drag the label sideways to change the value (4px per step) | `false` |
| `placeholder` | shown on the input while empty | |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to `NumberInput`: `value`, `defaultValue`, `v-model:value`, `min`, `max`, `step`, `largeStep`, `smallStep`, `format` (`Intl.NumberFormat` options), `locale`, `wheel`, `name`, `required`, `disabled`, `readOnly`, and `@value-commit`.

**Behaviour (from UI SDK):** a text input (not `type="number"`) that parses and formats with `Intl.NumberFormat`. Arrow keys step by `step`; Shift (or Page Up/Down) by `largeStep`; Alt/Option by `smallStep`; Home/End jump to `min`/`max`. Typed values clamp to the bounds on commit (blur or Enter). A stepper at its bound gets `[data-disabled]`. The steppers aren't tab stops; the input is the single one.

**Animated digits:** values that change without typing (steppers, arrows, the wheel, a scrub, code) roll to their new digits; typing shows the plain input. See [Animated number fields](number.md#animated-number-fields-inputs).

**Look:** the input and steppers share one `.ui-control` frame, so it matches input, select and combobox and takes focus, invalid and disabled states from its children through `:has()`. The value is tabular-nums. Steppers are `.ui-control-button`s (muted icon, surface-hover on hover); disabled ones use the disabled text colour.

**Hooks:** `.ui-number-control[data-steppers="inline|stacked"]` (the frame), `.ui-number-field` (input + animated copy), `.ui-number-steppers` (the − + / chevron pair; DOM order is decrease then increase, `stacked` reverses it visually), `.ui-control-input`, `.ui-control-button[data-disabled]`, `.ui-number-scrub` (the label's scrub area).
