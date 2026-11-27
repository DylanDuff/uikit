# Input

`src/components/UiInput.vue` wraps UI SDK's [`Input`](../../node_modules/@ui-sdk/vue/docs/components/input.md), a native `<input>`, in a `Field`. CSS: `src/css/components/control.css` (shared with the select trigger) and `field.css`. Meta: `input.meta.ts`.

```vue
<UiInput v-model:value="email" type="email" placeholder="you@example.com" description="We'll never share it.">Email</UiInput>
<UiInput :invalid="!valid" error="Enter a full email address.">Email</UiInput>

<!-- Pieces: build a search field, a URL field, a units field… -->
<UiInput v-model:value="query" icon="search" clearable clear-label="Clear search" type="search" placeholder="Search…" aria-label="Search">
  <template #end><kbd class="ui-input-affix">⌘K</kbd></template>
</UiInput>
<UiInput placeholder="example">
  Website
  <template #start><span class="ui-input-affix">https://</span></template>
</UiInput>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `outline` (raised surface + rim), `filled` (muted surface, no rim) | `outline` |
| `size` | `sm` `md` `lg`: `--ui-control-height-*` (28 / 36 / 44px) and caption-1 / body / headline text | `md` |
| `icon` | prefix icon: any `IconName` from `icons.ts` (e.g. `search`), muted | |
| `clearable` | a clear button (`x`) that shows while there's text | `false` |
| `clearLabel` | the clear button's tooltip, which names it | `"Clear"` |
| `description`, `invalid`, `error` | as on every field | |

Slots: default (the label), `#start` (after the icon, before the text) and `#end` (after the clear button). Put text affixes in `.ui-input-affix` (muted, no wrap) and extra icon buttons in `.ui-control-button`.

The default slot is the label. Other attrs go to the native input: `type`, `placeholder`, `value`, `defaultValue`, `v-model:value`, `name`, `autocomplete`, `disabled`, `readOnly`, `required`.

**Structure:** the frame is UI SDK's `InputGroup` (`.ui-control.ui-input`); the native input sits bare inside it (`.ui-control-input`), the same composite pattern as combobox and number input. The frame takes focus, invalid and disabled states from the input through `:has()`. Pressing the frame's text or icon focuses the input. The clear button is UI SDK's `InputClear`: it renders only while there's text, empties the value (`@value-change` reason `clear-press`, v-model updates) and refocuses the input. An icon button at either edge of any `.ui-control` gets a 4px inset (`--ui-space-1`) instead of the text inset.

**Look (`.ui-control`):** the raised surface with a light `--ui-border` rim and a clean soft drop shadow (`--ui-shadow-resting`, stronger in dark). There's no inner shadow. The rim darkens to `--ui-border-strong` on hover. The filled variant sits flush, with no shadow. Focus gives an accent rim plus a 3px soft ring, matching buttons. Invalid gives a danger rim and ring. Read-only uses the muted surface; disabled is 50% opacity. **Knobs:** `--ui-control-bg`, `--ui-control-rim`, `--ui-control-rim-hover`, `--ui-control-shadow`, `--ui-control-ring`, `--ui-control-height`, `--ui-control-font-size`.
