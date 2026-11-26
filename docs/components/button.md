# Button

`src/components/UiButton.vue` wraps UI SDK's [`Button`](../../node_modules/@ui-sdk/vue/docs/components/button.md). CSS: `src/css/components/button.css`.

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `primary` `secondary` `ghost` `danger` | `primary` |
| `size` | `sm` `md` `lg` | `md` |

Everything else goes to UI SDK's Button: `disabled`, `focusable-when-disabled`, `type`, `pending-announcement`, `@click`.

## Behaviour (from UI SDK)

- `@click` returning a Promise puts the button in a pending state: it ignores presses, sets `aria-busy`, and announces `pending-announcement` after 1s.
- `#render="{ props }"` renders a different element, e.g. `<a v-bind="props" href="…">`.
- `focusable-when-disabled` uses `aria-disabled` so the button stays in the tab order.

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-button` | Root |
| `[data-variant]`, `[data-size]` | Wrapper props |
| `[data-pending]` | Async handler running (shows `.ui-button-spinner`) |
| `[data-disabled]` | Disabled |
| `[data-show="idle" \| "pending"]` | Content shown only in that state |

## Local custom properties

`--ui-button-bg`, `--ui-button-bg-hover`, `--ui-button-text`, `--ui-button-border`, `--ui-button-height`, `--ui-button-padding`, `--ui-button-font-size`. Variants and sizes only reassign these, so a one-off override is:

```css
.checkout .ui-button {
  --ui-button-height: 3rem;
}
```
