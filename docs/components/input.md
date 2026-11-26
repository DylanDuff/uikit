# Input

`src/components/UiInput.vue` wraps UI SDK's [`Input`](../../node_modules/@ui-sdk/vue/docs/components/input.md), a native `<input>`, in a `Field`. CSS: `src/css/components/control.css` (shared with the select trigger) and `field.css`. Meta: `input.meta.ts`.

```vue
<UiInput v-model:value="email" type="email" placeholder="you@example.com" description="We'll never share it.">Email</UiInput>
<UiInput :invalid="!valid" error="Enter a full email address.">Email</UiInput>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `outline` (raised surface + rim), `filled` (muted surface, no rim) | `outline` |
| `size` | `sm` `md` `lg`: `--ui-control-height-*` (28 / 36 / 44px) and caption-1 / body / headline text | `md` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to the native input: `type`, `placeholder`, `value`, `defaultValue`, `v-model:value`, `name`, `autocomplete`, `disabled`, `readOnly`, `required`.

**Look (`.ui-control`):** the raised surface with a light `--ui-border` rim and a clean soft drop shadow (`--ui-shadow-xs`, stronger in dark). There's no inner shadow. The rim darkens to `--ui-border-strong` on hover. The filled variant sits flush, with no shadow. Focus gives an accent rim plus a 3px soft ring, matching buttons. Invalid gives a danger rim and ring. Read-only uses the muted surface; disabled is 50% opacity. **Knobs:** `--ui-control-bg`, `--ui-control-rim`, `--ui-control-rim-hover`, `--ui-control-shadow`, `--ui-control-ring`, `--ui-control-height`, `--ui-control-font-size`.
