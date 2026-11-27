# Off-canvas menu

`src/components/UiOffCanvas.vue` is a desktop off-canvas menu: a trigger button that slides a full-height panel in from an edge of the window, over a dimmed page. It wraps UI SDK's [`Dialog`](../../node_modules/@ui-sdk/vue/docs/components/dialog.md), so focus moves in and stays there, Escape and an outside press close it, and focus returns to the trigger. CSS: `src/css/components/offcanvas.css`. Playground: Layouts → Off-canvas menu (the trigger sits in a `UiSiteHeader`).

```vue
<UiSiteHeader>
  <template #brand><AcmeLogo /></template>
  <template #actions>
    <UiOffCanvas :items="links" :current="route.name" side="end" @select="go">
      <template #footer>
        <UiButton size="sm">Start Building</UiButton>
      </template>
    </UiOffCanvas>
  </template>
</UiSiteHeader>
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `NavLink[]`: `{ value, label, href?, description? }` | `[]` |
| `current` | the current link's `value`: `aria-current="page"` and an accent dot | |
| `title` | the panel's heading, its accessible name and its navigation's name | `"Menu"` |
| `side` | `start` or `end`: the edge it slides from (flips in RTL) | `end` |
| `variant` | `panel` (flush to the edge) or `floating` (a rounded card inset from the edges) | `panel` |
| `inline` | render the panel and dim in the page instead of above it (previews, frames) | `false` |
| `container` | with `inline`: the element they render into | |
| `triggerVariant`, `size` | the trigger's kit button variant and size | `ghost`, `md` |
| `toggleVariant` | the trigger's menu toggle animation (see [Menu toggle](menu-toggle.md)) | `squeeze` |
| `v-model:open` | open state | `false` |

Other attrs go to `Dialog`. The default slot replaces the trigger's content (the menu toggle's lines, which turn into a close mark while the menu is open, and "Menu"; the trigger is a `.ui-menu-toggle` with `aria-expanded`); `#footer` sits at the bottom of the panel. Choosing a link emits `select` and closes the menu; links with `href` also navigate.

**Inline:** the panel and dim are positioned absolutely in their nearest positioned ancestor, and the dialog uses `modal="trap-focus"`, so the page around stays usable. A trigger in a sticky or blurred bar would trap them in that bar (both make a containing block), so pass the frame as `container`: the component teleports both parts there. Not inline, the dialog is fully modal and fixed to the window.

**Look:**
- **Panel:** `--ui-surface-raised` with `--ui-shadow-overlay` and no visible border (it always sits over the dim; the 1px stays, transparent), `--ui-offcanvas-width` (26rem) wide, capped to the window. Header (muted title, round close button named by its "Close …" tooltip), the links, then the footer over a hairline.
- **Links:** `title-2` semibold labels with a body-size muted description, bleeding into the panel's padding for their hover area (`--ui-radius-card`). The list scrolls between header and footer when it's taller than the window.
- **Dim:** `--ui-shade` at 32% (`--ui-offcanvas-scrim`).
- **Nested radius:** the floating card sits `--ui-offcanvas-gutter` from the edges of whatever it opens in. When that container is rounded (an inline preview frame, a rounded window), set `--ui-offcanvas-outer-radius` to its inner radius and the card's corners become outer − gutter (`--ui-offcanvas-nested-radius`), so they stay concentric. Left unset, the card keeps `--ui-radius-panel`.
- **Motion:** the panel slides in from its edge with the `drawer` motion preset (500ms on the iOS-style drawer curve, out over its 350ms exit), the floating one also fades, the dim fades, and the links arrive one after another (`--ui-offcanvas-stagger`, the drawer preset's 30ms, after `--ui-offcanvas-delay`, set per item by `--ui-offcanvas-index`). Nothing moves under reduced motion. `[data-closed]` holds the hidden pose as well as `[data-ending-style]`, because the parts stay mounted for a few frames after the exit and would otherwise slide back into view. The nav clips horizontal overflow (`overflow: hidden auto`) so links sliding in from the end never flash a scrollbar; long menus still scroll vertically.

**In the playground:** focus moving into a dialog never pans the canvas (the panel is still off its edge when the close button takes focus).

**Hooks:** `.ui-offcanvas-trigger`, `.ui-offcanvas-backdrop` (`[data-inline]`), `.ui-offcanvas` (`[data-side]`, `[data-variant]`, `[data-inline]`, plus UI SDK's `[data-open]`, `[data-starting-style]`, `[data-ending-style]`), `.ui-offcanvas-header`, `.ui-offcanvas-title`, `.ui-offcanvas-close`, `.ui-offcanvas-nav`, `.ui-offcanvas-links`, `.ui-offcanvas-link` (`[aria-current]`), `.ui-offcanvas-label`, `.ui-offcanvas-description` and `.ui-offcanvas-footer`. Knobs: `--ui-offcanvas-width`, `--ui-offcanvas-gutter`, `--ui-offcanvas-outer-radius`, `--ui-offcanvas-scrim` and `--ui-offcanvas-stagger`.
