# Checkbox

`src/components/UiCheckbox.vue` wraps UI SDK's [`Checkbox`](../../node_modules/@ui-sdk/vue/docs/components/checkbox.md) + `CheckboxIndicator` in a `Field`. CSS: `src/css/components/choice.css` (shared with radio) and `field.css`. Meta: `checkbox.meta.ts`.

```vue
<UiCheckbox v-model:checked="terms" required description="You can unsubscribe any time.">Email me updates</UiCheckbox>
<UiCheckbox default-checked="indeterminate">Select all</UiCheckbox>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `accent` `neutral` (checked fill) | `accent` |
| `size` | `sm` `md` `lg` (14 / 16 / 20px box) | `md` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label: it names the checkbox, and clicking it toggles. Other attrs go to `Checkbox`: `checked`, `defaultChecked` (`true`, `false` or `"indeterminate"`), `v-model:checked`, `disabled`, `readOnly`, `required`, `name`, `value`.

**Look:** unchecked is a slightly recessed box on the raised surface. Checked or indeterminate is a flat fill with a rim one shade darker and a white tick or dash (`UiIcon` `check` / `dash`, stroke 2.25), which pops in. The box centres on the label's first line (`--ui-choice-line`).

**Hooks:** `.ui-checkbox` with `[data-checked]`, `[data-unchecked]`, `[data-indeterminate]`, `[data-disabled]`, `[data-readonly]`; `.ui-choice-indicator`. Knobs: `--ui-choice-size`, `--ui-choice-on`, `--ui-choice-mark`, `--ui-choice-rim`, `--ui-choice-bg`, `--ui-choice-ring`, `--ui-choice-line`.
