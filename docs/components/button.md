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

## Tactile feel

Solid variants (primary, danger) look lit from above, rebuilt in vanilla CSS from a shadcn-style button:

- **Light:** `--ui-shadow-control` is a 1px white top highlight (20%), a soft inner white glow fading down from the top (30%, read as a subtle gradient), a 2px darker inner bottom band (8%) and two small drop shadows.
- **Rim:** the border is the fill mixed 15% toward `--ui-shade` in oklab, with `background-clip: padding-box` so the fill stops inside the border and the rim stays crisp.
- **Press:** `:active` sinks 1px (`translate: 0 1px`) and swaps to `--ui-shadow-control-pressed`. Menu triggers (`[aria-haspopup]`) don't sink.
- **Focus:** border turns `--ui-focus-ring` plus a 3px ring at 50%.
- **Invalid:** `aria-invalid="true"` gives a danger border and a 3px danger ring (20% light, 40% dark).

Secondary has no lighting: it uses the inputs' clean drop shadow (`--ui-shadow-xs`), flattened when pressed. Ghost has none. All control shadows share a five-layer shape so states animate into each other.

Every layer has separate light and dark strengths (`light-dark()`). Dark solids are vivid mid-tones on a near-black page, so in dark the highlight is stronger (white 50% / 45% glow vs 20% / 30%) and the shadows much deeper (black 60% / 50% vs 16% / 12%). Secondary in dark gets a faint white top edge, a rim light.

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-button` | Root |
| `[data-variant]`, `[data-size]` | Wrapper props |
| `[data-pending]` | Async handler running (shows `.ui-button-spinner`) |
| `[data-disabled]` | Disabled (shadow removed) |
| `[aria-invalid="true"]` | Invalid ring |
| `[data-show="idle" \| "pending"]` | Content shown only in that state |

## Local custom properties

`--ui-button-bg`, `--ui-button-bg-hover`, `--ui-button-text`, `--ui-button-border`, `--ui-button-border-hover`, `--ui-button-shadow`, `--ui-button-shadow-pressed`, `--ui-button-ring`, `--ui-button-height`, `--ui-button-padding`, `--ui-button-font-size`. Variants and sizes only reassign these, so a one-off override is:

```css
.checkout .ui-button {
  --ui-button-height: 3rem;
}
```
