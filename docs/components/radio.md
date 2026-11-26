# Radio group

`src/components/UiRadioGroup.vue` renders UI SDK's [`RadioGroup`](../../node_modules/@ui-sdk/vue/docs/components/radio.md) in a `FieldSet`, one `Radio` + `RadioIndicator` per option. CSS: `choice.css` (shared with checkbox). Meta: `radio.meta.ts`.

```vue
<UiRadioGroup
  v-model:value="period"
  name="period"
  :items="[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', description: 'Two months free' }]"
>Billing period</UiRadioGroup>
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `{ value, label, description?, disabled? }[]` | required |
| `variant`, `size` | as checkbox | `accent`, `md` |
| `invalid`, `error` | group invalid state + message (wired with `aria-invalid` / `aria-describedby`) | |

The default slot is the `FieldLegend`, which names the group (`aria-labelledby`). Each option is a `<label>` wrapping its radio, so clicking the text checks it. Other attrs go to `RadioGroup`: `value`, `defaultValue`, `v-model:value`, `disabled`, `readOnly`, `required`, `name`, `loop`. Arrow keys move between options.

**Look:** the same box as the checkbox, but round. Checked shows a white dot at 40% of the box. **Hooks:** `.ui-radio-group`, `.ui-choice-option`, `.ui-radio` (same states as checkbox, plus `[data-invalid]`), `.ui-choice-label`.
