# Menu toggle

`src/components/UiMenuToggle.vue` is a square menu button whose three lines animate into a close mark (or a back arrow) while it's expanded. The drawing is **one SVG**; its lines move with CSS transitions on their transforms or strokes. CSS: `src/css/components/menu-toggle.css`. Meta: `menu-toggle.meta.ts`. It's shown on the playground's **Icons** page.

It's UI SDK's [`Button`](../../node_modules/@ui-sdk/vue/docs/components/button.md) wearing the kit's icon-only button look (`.ui-button[data-icon-only]`, `button.css`), and it reports its state with `aria-expanded` (a disclosure), not `aria-pressed`.

```vue
<UiMenuToggle v-model:expanded="open" aria-controls="site-menu" />
<UiMenuToggle variant="arrow" size="lg" button-variant="secondary">Navigation</UiMenuToggle>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | the animation: `squeeze`, `spin`, `rotate`, `arrow`, `draw` | `squeeze` |
| `size` | `sm` `md` `lg` (button sizes: 28 / 36 / 44px square) | `md` |
| `buttonVariant` | any button variant (`primary`, `secondary`, `ghost`, `danger`) | `ghost` |
| `expanded` / `v-model:expanded` | controlled state | |
| `defaultExpanded` | starting state when uncontrolled | `false` |

The default slot is the visually hidden label ("Menu"). Keep it the same in both states: screen readers announce expanded or collapsed. Other attrs (`disabled`, `aria-controls`, `@click`…) go to `Button`; a caller's `@click` runs inside the toggle's own handler, since two listeners would reach `Button` as an array it doesn't run (as happened under `UiTooltip`).

| Variant | Opening |
| --- | --- |
| `squeeze` | two steps: the outer lines meet in the middle (the middle one hides), then turn into a close mark. Closing runs the steps in reverse |
| `spin` | the lines cross while the whole drawing turns half a turn |
| `rotate` | the outer lines swing from their left ends into a centred close mark; the middle line slides out left |
| `arrow` | the outer lines shorten and fold into an arrowhead, and the drawing turns to point back (left) |
| `draw` | the lines rub out top to bottom (`stroke-dashoffset`), then the close mark draws in; closing reverses it |

**Geometry:** lines are 16 long on the 24 grid, 5 apart (Solar's `menu` icon, `icons.ts`). Turning into a close mark they stretch by `--ui-menu-toggle-cross-scale` (1.24) along their length so the mark spans 5 to 19, like Solar's `close` (`x`). Transforms use the individual `translate` / `rotate` / `scale` properties with `transform-box: fill-box`, so each line turns about its own centre (or end, for `rotate` and `arrow`). `draw` gives every path `pathLength="1"` with a dash of 1 and a gap of 2: an offset of 1.1 hides a stroke, round caps included.

**Reduced motion:** the reset in `reset.css` makes every transition instant, so the icon swaps between the two drawings.

**Hooks:** `.ui-menu-toggle` (plus `.ui-button` with `[data-variant]`, `[data-size]`, `[data-icon-only]`; `[data-animation]`, `[aria-expanded]`), `.ui-menu-toggle-icon`, `.ui-menu-toggle-lines` (the group that turns), `.ui-menu-toggle-line[data-line="top|middle|bottom"]`, `.ui-menu-toggle-cross` (`draw` only). Knobs: `--ui-menu-toggle-duration` and `--ui-menu-toggle-ease` (one step), from the `toggle` motion preset; `spin` and `arrow` use `morph` (a spring), `--ui-menu-toggle-cross-scale`, `--ui-menu-toggle-stagger` (`draw`).

**Shared drawing:** the SVG is `MenuToggleIcon.vue`. Any button that opens a menu uses it rather than the static `menu` icon: `UiMorphMenu` holds a `UiMenuToggle`, and `UiOffCanvas`'s dialog trigger renders `MenuToggleIcon` itself and carries `.ui-menu-toggle`, `data-animation` and `aria-expanded`, so it animates the same way.
