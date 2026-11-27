# Scrollbar

`src/css/components/scrollbar.css`. One look for every scroller in the kit: slim, hidden until its scroller is hovered or holds focus, wider and darker under the pointer.

## Usage

Add `.ui-scrollbar` to the element that scrolls (the one with `overflow: auto`). Nothing else: no wrapper, no script.

```html
<div class="my-list ui-scrollbar">…</div>
```

`[data-scrollbar-visible]` keeps the thumb shown at rest. Devices without hover (`(hover: none)`) always show it.

Kit scrollers that carry it: popup lists (select, combobox, breadcrumb menu, token input suggestions), command list, token input editor, textarea, dialog and sheet body, sidebar body, app shell content, off-canvas nav, browser frame page, table, code block, table of contents, carousel track (fallback, see below), heatmap. In the playground: the sample site page, the table of contents demo page and the Scrollbars section.

## Tokens (`semantic.css`)

| Token | Default | Role |
| --- | --- | --- |
| `--ui-scrollbar-size` | `--ui-space-3` (12px) | the gutter the scrollbar reserves |
| `--ui-scrollbar-thumb-size` | `--ui-space-1` (4px) | thumb thickness at rest, centred in the gutter |
| `--ui-scrollbar-thumb-size-hover` | `--ui-space-2` (8px) | thumb thickness under the pointer or while dragged |
| `--ui-scrollbar-thumb` | `--ui-border-hover` | thumb colour while shown |
| `--ui-scrollbar-thumb-hover` | `--ui-text-muted` (glass: 45% tint of neutral-950) | thumb colour under the pointer |
| `--ui-scrollbar-transition` | `--ui-scrollbar-thumb-current var(--ui-motion-hover)` | the fade, for scrollers with transitions of their own |

The thumb colours are in `pnpm check:contrast` as advisory non-text pairs (they only show on hover).

## How it works

- **Chromium and Safari** draw it with `::-webkit-scrollbar`: a transparent track, and a pill thumb whose transparent border insets it inside the gutter (`background-clip: padding-box`). On `:hover` / `:active` the border shrinks, so the thumb widens.
- **Firefox** has no scrollbar pseudo-elements. Inside `@supports not selector(::-webkit-scrollbar)` it gets `scrollbar-width: thin` and `scrollbar-color` in the same colours, fading the same way; hover growth is whatever the platform does (macOS overlay scrollbars grow natively). The standard properties are never set for Chromium, because either one switches its pseudo-elements off.
- **The fade.** Scrollbar pseudo-elements don't run transitions. The scroller instead transitions `--ui-scrollbar-thumb-current`, registered with `@property` as a `<color>` so it interpolates, and the thumb inherits it. Hover is matched on the scroller itself, never an ancestor, and its direct children pin the property (`:where(.ui-scrollbar) > *`), so a fade restyles the scroller and one level below it rather than its whole subtree. This matters on the playground canvas, where panning slides scrollers under a resting pointer.
- **The growth doesn't animate.** Pseudo-element transitions are ignored too, and the scroller can't tell when the pointer is over its own scrollbar, so the width switches in one frame (as does the hover colour). Animating it would take a script tracking the pointer against each scroller's gutter.
- **Reduced motion:** the global reset in `reset.css` collapses the fade.

## Scrollers with their own transitions

`.ui-scrollbar` sets `transition`, so a component that also sets `transition` on the same element must add the fade to its list:

```css
.ui-popup {
  transition:
    opacity var(--ui-motion-popover),
    scale var(--ui-motion-popover),
    var(--ui-scrollbar-transition);
}
```

`.ui-popup` and `.ui-control` (textareas) already do.

## Hidden scrollbars

Where a scrollbar is noise (date wheel drums, a carousel with generated markers, the playground's bottom toolbar on phones), keep `scrollbar-width: none`: a standard property wins over the pseudo-elements in every engine. The carousel track carries `.ui-scrollbar` for browsers without `::scroll-marker` and hides it when markers exist.

## Gutter

The webkit scrollbar is classic, not overlay: it reserves `--ui-scrollbar-size` of width (or height) when the content overflows, even while the thumb is hidden, so content never shifts on hover. Pad scroller content with that in mind.

**Playground:** Foundations page, "Scrollbars": vertical, horizontal and two-axis scrollers on a pinned theme (light, dark, glass), with "always shown" to see the thumbs at rest.
