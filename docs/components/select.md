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
| `items` | options (strings or `{ value, label, disabled?, icon?, shortcut? }`), `{ type: "separator" }` and `{ type: "group", label?, items }`; see [popups.md](popups.md) | required |
| `variant`, `size` | as input | `outline`, `md` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label; without one, pass `aria-label` (it names the trigger, since `Select` renders no element). Other attrs go to `Select`: `value`, `defaultValue`, `v-model:value`, `placeholder`, `disabled`, `readOnly`, `required`, `name`, `multiple`, `modal`, `presentation` (`"auto"` turns it into a bottom sheet on small touch screens).

**Behaviour (from UI SDK):** a button trigger. Arrow keys, typeahead, Enter and Escape work. Disabled items are skipped. The list opens in the browser's top layer and flips away from viewport edges.

**Look:** the trigger shares `.ui-control` with the input, and its chevron rotates when open. The list uses the shared [popup layer](popups.md) (`.ui-popup .ui-popup-list`, `.ui-popup-item`): a raised card at least as wide as the trigger, with an item highlight and an accent check on the selected item.

**Note:** the list renders in the top layer at screen size, as a native dropdown does. The playground corrects its anchor width for the canvas zoom (see [popups.md](popups.md)).

**Hooks:** `.ui-select-trigger` (`[data-open]`, `[data-placeholder]`), `.ui-select-value`, `.ui-select-chevron`; list classes are in [popups.md](popups.md).
