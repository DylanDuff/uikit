# Select (dropdown)

`src/components/UiSelect.vue` composes UI SDK's [`Select`](../../node_modules/@ui-sdk/vue/docs/components/select.md) in a `Field`: a `SelectTrigger` (styled like an input, with `SelectValue` + a chevron) and a `SelectContent` list of `SelectItem`s with a check indicator. CSS: `control.css`. Meta: `select.meta.ts`.

```vue
<UiSelect
  v-model:value="role"
  placeholder="Choose a role"
  :items="[{ value: 'viewer', label: 'Viewer' }, { value: 'editor', label: 'Editor' }, 'Admin']"
>Role</UiSelect>
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | strings, or `{ value, label, disabled? }` | required |
| `variant`, `size` | as input | `outline`, `md` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to `Select`: `value`, `defaultValue`, `v-model:value`, `placeholder`, `disabled`, `readOnly`, `required`, `name`, `multiple`, `modal`, `presentation` (`"auto"` turns it into a bottom sheet on small touch screens).

**Behaviour (from UI SDK):** a button trigger. Arrow keys, typeahead, Enter and Escape work. Disabled items are skipped. The list opens in the browser's top layer and flips away from viewport edges.

**Look:** the trigger shares `.ui-control` with the input, and its chevron rotates when open. The list is a raised card (`--ui-radius-card`, `--ui-shadow-lg`) at least as wide as the trigger (`--anchor-width`) and capped by `--available-height`. It fades and scales from `--transform-origin`. Items highlight with `--ui-surface-hover`, and the selected one shows an accent check.

**Note:** because the list renders in the top layer, it isn't scaled by the playground canvas zoom. It shows at screen size, as a native dropdown would.

**Hooks:** `.ui-select-trigger` (`[data-open]`, `[data-placeholder]`), `.ui-select-value`, `.ui-select-chevron`, `.ui-select-content` (`[data-starting-style]`, `[data-ending-style]`, `[data-side]`), `.ui-select-item` (`[data-highlighted]`, `[data-selected]`, `[data-disabled]`), `.ui-select-item-indicator`.
