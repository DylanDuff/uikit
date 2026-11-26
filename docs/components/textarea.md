# Textarea

`src/components/UiTextarea.vue` wraps UI SDK's [`Textarea`](../../node_modules/@ui-sdk/vue/docs/components/textarea.md), a native `<textarea>`, in a `Field`. CSS: the textarea block in `src/css/components/control.css`, shared with input and select. Meta: `textarea.meta.ts`.

```vue
<UiTextarea v-model:value="notes" placeholder="Add notes for the driver…" description="Shown to the driver only.">Delivery Notes</UiTextarea>
<UiTextarea auto-resize placeholder="Write a message…" aria-label="Message" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `outline`, `filled` (as input) | `outline` |
| `size` | `sm` `md` `lg` (caption-1 / body / headline text; min heights 72 / 88 / 112px) | `md` |
| `autoResize` | grows and shrinks with its text, up to `--ui-textarea-max-height` (240px), then scrolls; no grip | `false` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to the native textarea: `rows`, `placeholder`, `maxlength`, `value`, `defaultValue`, `v-model:value`, `name`, `disabled`, `readOnly`, `required` and `@value-change`.

**Resizing (vertical only):** the browser's handle is off (`resize: none`). In its place is the kit's grip (`.ui-textarea-grip`): the `resize-grip` icon, the native handle's two diagonals with round caps, 10px, drawn in the border colour (`--ui-border-strong` on hover).
- **Dragging:** sets the textarea's `block-size`. The pointer delta is divided by any ancestor scale, so it tracks the pointer on the zoomed canvas.
- **Limits:** never below `--ui-textarea-min-height`. The width never changes.
- **Hidden:** while disabled or read-only, and with `autoResize`, where the content sets the height.
- **Keyboard:** like the native handle, the grip isn't keyboard operable. The text area itself is, and `autoResize` covers growth while typing.

**Auto resize (from UI SDK):** uses `field-sizing: content` where supported; elsewhere it measures on change. CSS `min-block-size` and `max-block-size` bound it.

**Knobs:** `--ui-textarea-min-height` and `--ui-textarea-max-height`, plus the shared `.ui-control` knobs.
