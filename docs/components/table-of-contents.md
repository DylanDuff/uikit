# Table of contents

`src/components/UiTableOfContents.vue`: "On this page" navigation with scroll spy. CSS: `src/css/components/toc.css`, meta: `src/components/table-of-contents.meta.ts`, behaviour: `src/behaviours/table-of-contents.ts` (the kit's first primitive of its own: UI SDK has no table of contents).

## Usage

Read the entries from an article's headings:

```vue
<script setup lang="ts">
import { ref } from "vue"
import UiTableOfContents from "@uikit/components/UiTableOfContents.vue"

const article = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="docs-page">
    <article ref="article">…<h2>Install</h2>…<h3>With pnpm</h3>…</article>
    <aside><UiTableOfContents :content="article" /></aside>
  </div>
</template>
```

Or pass the entries yourself (ids must match elements on the page):

```vue
<UiTableOfContents
  :items="[
    { id: 'install', label: 'Install', items: [{ id: 'pnpm', label: 'With pnpm' }] },
    { id: 'usage', label: 'Usage' },
  ]"
  v-model:value="current"
/>
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `TocItem[]`: `{ id, label, items? }`, nested | read from `content` |
| `content` | element or selector holding the headings | none |
| `headings` | selector for the headings inside `content` | `"h2, h3"` |
| `container` | the element that scrolls the headings | the first heading's nearest scrolling ancestor, else the document |
| `line` | where a heading becomes current, as a fraction of the container's height (0 top, 1 bottom) | `0.2` |
| `title` | the nav's visible label; `""` hides it (the nav is then named "Table of contents") | `"On this page"` |
| `variant` | `rail` `highlight` | `rail` |
| `size` | `sm` (caption-1) `md` (body) | `md` |
| `theme` | `light` `dark` `glass` | inherited |

Other attrs go to the `<nav>`: `v-model:value` / `defaultValue` (the current heading's id) and `@value-change` (`(id, details)`, `details.reason` is `"scroll"` or `"press"`).

### Reading headings

`itemsFromHeadings(content, selector)` (`table-of-contents.ts`) nests each heading under the nearest earlier heading of a higher level (`aria-level` wins over the tag). Headings without an id get one from their text (`slugify`, made unique in the document). `data-toc-label="…"` on a heading replaces its text in the list; `data-toc-skip` leaves it out. A MutationObserver re-reads `content` when it changes.

## Behaviour

- **Scroll spy.** The current entry is the last heading whose top has crossed the activation line. An IntersectionObserver rooted at the container (inset to the band above the line) wakes the spy when a heading crosses it; positions are then read from bounding rects, so it works inside the playground's zoomed frames. Reaching the end of the container makes the last heading current, since short closing sections can never reach the line.
- **Container, not the window.** Pass `container` when the content scrolls in an element (a docs pane, the playground's browser frame). Left out, the nearest scrolling ancestor of the first heading is used.
- **Pressing a link** scrolls the container (not the window) to the heading, honouring its `scroll-margin-top`, smoothly or instantly under `prefers-reduced-motion: reduce`. The link becomes current at once and the spy holds it until the scroll ends (`scrollend`, 1.2s fallback), so the indicator moves once rather than stepping through every heading on the way. If the scroll stops at the end short of the heading, the pressed entry stays current until the reader scrolls away. The URL hash is left alone.
- **Focus** moves to the heading (given `tabindex="-1"` if it had none) with `preventScroll`, as following an in-page link does, so the next Tab continues from there.
- **Keyboard:** entries are native `<a href="#id">` links in nested `<ol>`s, so Tab, Enter and the browser's link handling work as usual.
- **ARIA:** a `<nav>` labelled by its title; the current link has `aria-current="location"`. The indicator is `aria-hidden`.
- **Long lists:** the nav scrolls itself once it's taller than `--ui-toc-max-height`, keeping the current link in view.

## Look

- **rail:** a hairline (`--ui-border`) down the list; the current entry is marked by a 2px accent bar sliding along it and taking the entry's height.
- **highlight:** no rail; a `--ui-surface-selected` pill (control radius) slides behind the current entry's whole box.
- Entries are muted text, body text on hover and when current (colour only: weight changes would reflow the list). Nested levels indent by `--ui-toc-indent` per depth; the indicator stays on the rail.
- The indicator moves with the `move` motion preset (translate, height and width). Its first placement lands without sliding (`[data-placing]`).
- The nav is `position: sticky` at `--ui-toc-top`. Sticky offsets are measured inside the scroller's padding, so a page with top padding usually wants `--ui-toc-top: 0`. Give its parent the column's full height (e.g. `align-self: stretch` in a grid) so it has room to stick.

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-toc` (`[data-slot="toc"]`) | The `<nav>` |
| `[data-variant]`, `[data-size]` | Wrapper props |
| `.ui-toc-title` | The visible label |
| `.ui-toc-body` | Positions the indicator (the links' offset parent) |
| `.ui-toc-list` | One level (`<ol>`), `--ui-toc-depth` 1, 2, … |
| `.ui-toc-link` (`[data-slot="toc-link"]`) | An entry; `[data-active]` / `[aria-current="location"]` when current |
| `.ui-toc-indicator` (`[data-slot="toc-indicator"]`) | The sliding marker; `[data-hidden]` with no current entry, `[data-placing]` while it lands |

The primitive writes the current link's box onto the indicator as `--toc-indicator-top`, `--toc-indicator-left`, `--toc-indicator-width` and `--toc-indicator-height` (px, relative to `.ui-toc-body`).

## Local custom properties

`--ui-toc-top`, `--ui-toc-max-height`, `--ui-toc-font-size`, `--ui-toc-line-height`, `--ui-toc-gap`, `--ui-toc-link-padding-block`, `--ui-toc-link-padding-inline`, `--ui-toc-indent`, `--ui-toc-rail`, `--ui-toc-rail-width`, `--ui-toc-indicator-bg`, `--ui-toc-indicator-width`, `--ui-toc-indicator-radius`, `--ui-toc-text`, `--ui-toc-text-hover`, `--ui-toc-text-active`, `--ui-toc-link-radius`. Variants and sizes only reassign these.

## The primitive

`tableOfContents` (`src/behaviours/table-of-contents.ts`, `definePrimitive`) has three slots, turned into parts by `createParts` in `src/components/table-of-contents.ts` (`TocRoot` nav, `TocLink` a, `TocIndicator` span); `TocList.vue` renders one level of links recursively. Options: `container`, `line`, `value` / `defaultValue` / `onValueChange` (controlled through `createChange`). Its api (`start`, `refresh`, `attachIndicator`, `scrollTo`) is internal to the parts. Links re-run the heading lookup as they bind and unbind, so changing `items` re-observes.

## Playground

Blocks page, "Table of contents": a docs article scrolling inside a `UiBrowserFrame` with the nav in a sticky side column (`TableOfContentsSection.vue`). Pickers set the variant and size.
