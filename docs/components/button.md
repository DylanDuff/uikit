# Button

`src/components/UiButton.vue` wraps UI SDK's [`Button`](../../node_modules/@ui-sdk/vue/docs/components/button.md). CSS: `src/css/components/button.css`.

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `primary` `secondary` `ghost` `danger` | `primary` |
| `size` | `sm` `md` `lg` | `md` |
| `icon-start`, `icon-end` | an icon name (`src/components/icons.ts`) | none |
| `icon` | an icon name: a square icon-only button | none |

Everything else goes to UI SDK's Button: `disabled`, `focusable-when-disabled`, `type`, `pending-announcement`, `@click`.

## Icons

Icons render through `IconLabel.vue`, shared with [UiLink](link.md); the props come from `iconLabelProps` in `icons.ts`.

```vue
<UiButton icon-start="plus">New Project</UiButton>
<UiButton icon-end="arrow-right">Continue</UiButton>
<UiButton variant="ghost" icon="x">Close</UiButton>
```

With `icon`, the button is a square (`inline-size` = its height, no padding, `[data-icon-only]`) and the slot text becomes a visually hidden label (`.ui-visually-hidden`), so it always has an accessible name. While pending, the spinner replaces the icon.

**Optical alignment:** an icon reads lighter than a word and Solar's grid has built-in padding, so with `icon-start` / `icon-end` (`[data-icon-start]` / `[data-icon-end]`) the icon side's padding drops to 75% and the gap to `--ui-gap-xs`. Icons use the `--ui-icon-size-text` role (`1.25em`, so they follow the size's font), centred on the label's line box, which lines up with the cap height at these sizes. Icon-only buttons centre the icon in the square. Icon-only works with every variant and size; the playground's Button section previews it, and icons before/after, from its state picker.

## Behaviour (from UI SDK)

- `@click` returning a Promise puts the button in a pending state: it ignores presses, sets `aria-busy`, and announces `pending-announcement` after 1s.
- `feedback` (kit prop): when that Promise settles, the pending arc closes into a check (resolved) or a cross (rejected) and holds it for `loaderResultHold` (1.5s, `loader.meta.ts`) before the label returns. `UiButton` wraps `@click` for this (it sets `inheritAttrs: false` and forwards every other attr), so the button stays pending through the result and the handler's value or rejection passes through to UI SDK (`state.error` still works). On solid variants (primary, danger) the mark keeps the text colour; on secondary and ghost it takes the status colour. Previews: the `pending to success` and `pending to error` states.
- `#render="{ props }"` renders a different element, e.g. `<a v-bind="props" href="…">`.
- `focusable-when-disabled` uses `aria-disabled` so the button stays in the tab order.

## Tactile feel

Solid variants (primary, danger) look lit from above, rebuilt in vanilla CSS from a shadcn-style button:

- **Light:** `--ui-shadow-control` is a 1px white top highlight (20%), a soft inner white glow fading down from the top (30%, read as a subtle gradient), a 2px darker inner bottom band (8%) and two small drop shadows.
- **Rim:** the border is the fill mixed 15% toward `--ui-shade` in oklab, with `background-clip: padding-box` so the fill stops inside the border and the rim stays crisp.
- **Press:** `:active` sinks 1px (`translate: 0 1px`) and swaps to `--ui-shadow-control-pressed`. Menu triggers (`[aria-haspopup]`) don't sink.
- **Focus:** border turns `--ui-focus-ring` plus a 3px ring at 50%.
- **Invalid:** `aria-invalid="true"` gives a danger border and a 3px danger ring (20% light, 40% dark).

Secondary has no lighting: it uses the inputs' clean drop shadow (`--ui-shadow-resting`), flattened when pressed. Ghost has none. All control shadows share a five-layer shape so states animate into each other.

Every layer has separate light and dark strengths (`light-dark()`). Dark solids are vivid mid-tones on a near-black page, so in dark the highlight is stronger (white 50% / 45% glow vs 20% / 30%) and the shadows much deeper (black 60% / 50% vs 16% / 12%). Secondary in dark gets a faint white top edge, a rim light.

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-button` | Root |
| `[data-variant]`, `[data-size]` | Wrapper props |
| `[data-icon-only]` | Square icon-only button (`icon` prop) |
| `[data-icon-start]`, `[data-icon-end]` | Icon before / after the label (trimmed padding on that side) |
| `[data-pending]` | Async handler running (shows `.ui-button-loader`: a `UiLoader`, arc variant, at the icon size in the text colour, hidden from screen readers since the button is busy) |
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
