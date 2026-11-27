# Morph menu

`src/components/UiMorphMenu.vue` is a floating pill that morphs into the menu's panel. On its own the pill is a single round menu toggle; `#start` can add more round buttons before it (a dock). Press the toggle and the pill gives a quick press, then springs out to the panel's size with a slight overshoot; the dock blurs away and the links rise in one after another from the docked edge. Closing collapses it back to a squeezed pill that springs to rest. CSS: `src/css/components/morph-menu.css`. Playground: Blocks → Morph menu, laid out like the popup previews: one stage per docked edge, each a single-toggle pill (pickers: theme, toggle animation).

```vue
<div class="page-dock">
  <UiMorphMenu :items="links" :current="route.name" theme="dark" numbered @select="go" />
</div>

<!-- A dock: a Home button before the toggle. -->
<UiMorphMenu :items="links" @select="go">
  <template #start>
    <UiButton variant="ghost" size="lg" icon="home">Home</UiButton>
  </template>
</UiMorphMenu>
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `NavLink[]`: `{ value, label, href? }` | `[]` |
| `current` | the current link's `value`: `aria-current="page"` and a highlighted row | |
| `title` | the toggle's label, the panel's title row and the navigation's name | `"Menu"` |
| `side` | `bottom` (docked at the bottom, grows up) or `top` (grows down) | `bottom` |
| `theme` | `light`, `dark` or `glass`: pins the menu to a theme whatever the page's (the kit-wide `theme` prop) | |
| `numbered` | counts the links (1, 2, 3…) before their labels | `false` |
| `toggleVariant` | the `UiMenuToggle` animation | `squeeze` |
| `v-model:open` | open state | `false` |

`#start` holds more round buttons before the toggle (use `UiButton` `size="lg"`, usually `ghost` and `icon`); they fade out while the menu is open. Choosing a link emits `select` and closes the menu; links with `href` also navigate.

**Placement:** the component only takes the pill's space and is positioned by you (for example in a `position: sticky` strip of zero height at the bottom of the page). The surface is anchored to its `side` edge and centred, so the panel overflows the component's box upward (or downward) and never moves the page.

**Behaviour:** it's UI SDK's [`Collapsible`](../../node_modules/@ui-sdk/vue/docs/components/collapsible.md) with a [`UiMenuToggle`](menu-toggle.md) as its disclosure button (`aria-expanded`, `aria-controls` the panel). The panel stays mounted (`keep-mounted`) so it can animate out. Focus stays on the toggle when the menu opens and Tab moves into the links (they follow it in the DOM). Escape closes and returns focus to the toggle; a press outside closes without moving focus. The dock is `inert` while open.

**Geometry:** the component measures the dock and the panel (`ResizeObserver`) and sets `--ui-morph-menu-dock-width/-height` and `--ui-morph-menu-panel-width/-height` on its root; CSS transitions the surface's size between them. The panel is `--ui-morph-menu-panel-max-width` (16.75rem) wide, capped to the window.

**Look:** the popup surface (`--ui-popup-bg`, a 1px `--ui-popup-border` ring and `--ui-shadow-popover`), so it matches the kit's other floating layers; `theme="dark"` gives the near-black pill. Rows are `--ui-control-height-lg` (44px) with `body` medium labels; hover and the current row take `--ui-surface-hover`. The panel's row beside the toggle shows `title`.

**Nested radius:** the pill is round: `--ui-morph-menu-radius` = half the item size + the dock inset (26px). The toggle and the dock's buttons are concentric with it (`--ui-morph-menu-dock-radius`, radius − dock inset, so 44px circles), and the panel's rows too (`--ui-morph-menu-nested-radius`, radius − panel inset). The surface keeps its radius while it grows.

## Motion

The motion follows the reference's feel (measured from it, not copied):

| Step | Opening | Closing |
| --- | --- | --- |
| 1. Press (`[data-morph="press"]`, `--ui-ease-in-out`) | squeeze `--ui-morph-menu-press` (6px) shorter over `--ui-morph-menu-press-open` (50ms) | snap to a squeezed pill over `--ui-morph-menu-press-close` (80ms) |
| 2. Spring (the `morph` motion preset) | to the panel's size over `--ui-morph-menu-open` (300ms) | to the pill's size over `--ui-morph-menu-close` (its 420ms exit) |
| Dock | fades, scales to 0.8 and blurs 8px over `--ui-duration-fast` | back over `--ui-duration-normal` after a `--ui-duration-fast` delay |
| Rows | rise `--ui-morph-menu-rise` (24px) and unblur 4px over `--ui-duration-normal`, starting 80ms in, nearest the docked edge first, `--ui-morph-menu-stagger` (15ms) apart | drop out together over 100ms |

The component starts the press on every toggle and releases it after the surface's current transition duration, read from computed style, so all timings live in CSS. Interrupting (toggling mid-spring) retargets the transitions from wherever the surface is. The rows' order comes from `--ui-morph-menu-order`, set per row (the title row is 0). The toggle sits in the end corner and rides the growing edge, its lines turning into a close mark at the same time.

**Reduced motion:** the reset makes every transition instant and this file removes the delays, so the menu simply appears and disappears.

**Spring easing:** the `morph` preset uses `--ui-ease-spring` (`motion.css`, generated), a CSS `linear()` curve tracing a damped spring with bounce 0.14 (about 0.5% overshoot) that has come to rest by 100%, so a transition's duration is its time to rest. Retune it in `motion` in `scripts/tokens.config.mjs` and run `pnpm tokens` (see [Motion](../tokens.md#motion)).

**Hooks:** `.ui-morph-menu` (`[data-side]`, `[data-theme]`), `.ui-morph-menu-surface` (UI SDK's `[data-open]` / `[data-closed]`, plus `[data-morph="press"]`), `.ui-morph-menu-dock`, `.ui-morph-menu-toggle-space`, `.ui-morph-menu-toggle`, `.ui-morph-menu-panel` (`[data-starting-style]`, `[data-ending-style]`), `.ui-morph-menu-links`, `.ui-morph-menu-item`, `.ui-morph-menu-link` (`[aria-current]`), `.ui-morph-menu-number` and `.ui-morph-menu-title`. Knobs: `--ui-morph-menu-item-size`, `-dock-inset`, `-panel-inset`, `-panel-max-width`, `-radius`, `-bg`, `-ring`, `-shadow`, `-press`, `-press-open`, `-press-close`, `-open`, `-close`, `-stagger` and `-rise`.
