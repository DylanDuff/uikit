# Prose

`src/components/UiProse.vue` and `src/components/UiProseHeading.vue`: long-form rich text (articles, docs pages, release notes, rendered Markdown). CSS: `src/css/components/prose.css`, meta: `src/components/prose.meta.ts`.

Write ordinary HTML inside, or pass rendered Markdown with `v-html`. Every rule reads the type scale, spacing and colour roles, so prose follows light, dark and glass (and subtree themes) with no overrides of its own.

```vue
<UiProse as="article" size="md">
  <h1>Design tokens</h1>
  <p class="ui-prose-lead">How the kit names its decisions.</p>
  <UiProseHeading id="why-tokens">Why tokens</UiProseHeading>
  <p>A token is a name for a design decision…</p>
  <UiCodeBlock :code="css" language="css" />
</UiProse>

<!-- Rendered Markdown -->
<UiProse v-html="html" />
```

The bare class works without the component (`<div class="ui-prose" data-size="sm">`). The component adds the `theme` prop, the registry icons CSS can't draw (the `<details>` chevron and the task-list tick, as `--ui-prose-chevron` / `--ui-prose-check` images from `iconImage()`), and in-page link handling (below).

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm` (body 14px) `md` (headline 16px) `lg` (title-3 18px) | `md` |
| `as` | the element to render, e.g. `article` | `div` |
| `theme` | `light` `dark` `glass` | inherits |

`UiProseHeading`: `level` (1 to 6, default 2), `id` (required), `anchor` (default `true`), `anchorLabel` (default "Link to this section").

## What gets styled

Only **plain elements** (no `class`): anything with a class belongs to a component (UiCodeBlock, UiTable, UiLink…) or to the author and keeps its own look. A component that is a direct child still takes part in the vertical rhythm. Classes the layer itself reads: `.ui-prose-lead`, `.ui-prose-anchor`, and GitHub-flavoured Markdown's `.contains-task-list` / `.task-list-item` / `.sr-only` and `[data-footnotes]` / `[data-footnote-backref]`.

| Element | Look |
| --- | --- |
| `h1`…`h6` | Type styles by size (below). h1 bold, the rest semibold; h6 muted. `text-wrap: balance`; `scroll-margin-block-start: --ui-prose-anchor-offset` so jumps land with room above. |
| `p.ui-prose-lead` | The lead role (one step up), muted. |
| `a` | UiLink's accent look (shared rule in `link.css`), but inline so it wraps and takes the text's size. A UiLink at its default size inside prose takes the prose size too. |
| `strong`, `em`, `small`, `mark`, `del`, `abbr[title]`, `sub`, `sup` | Semibold in heading colour; muted small; `mark` on `--ui-warning-surface`; sub/sup without disturbing leading. |
| `code` (inline), `kbd` | Mono at 0.875em on `--ui-code-bg` with a hairline; `kbd` raised with a heavier lower edge. |
| `pre` | UiCodeBlock's frame and metrics (shared rules in `code.css`). Prefer `UiCodeBlock` when you control the markup: it adds highlighting, line numbers and copy. |
| `ul`, `ol` (nested) | 1.5em indent, subtle markers, tabular numbers; items spaced a third of the flow gap. |
| Task lists (`li > input[type=checkbox]:first-child`) | The box replaces the bullet, drawn like UiCheckbox: recessed, accent fill with the registry tick when checked. Markdown's `disabled` boxes stay full strength (they're read-only, not unavailable). |
| `blockquote` | 3px `--ui-border-strong` rule, muted; a `footer`/`cite` sits half a gap below in the small role. |
| `table` | UiTable's plain knobs, column headers and row rules (shared rules in `table.css`) in the small role; cells wrap and top-align, and a wide table scrolls sideways. Use `UiTable` for interactive tables. |
| Scrollers | Plain `pre` and `table` get the kit's slim scrollbar: `scrollbar.css` lists them beside `.ui-scrollbar`, since they can't take the class. |
| `figure`, `figcaption`, `img`, `video`, `iframe` | Media are blocks at most 100% wide with the card radius; captions muted in the small role. |
| `hr` | A hairline with two flow gaps either side. |
| `details` / `summary` | A raised card with a chevron that turns over; opens by height on the `expand` preset where `interpolate-size` is supported (snaps elsewhere). |
| `dl` | Terms semibold, definitions indented and muted. |
| `[data-footnotes]` | Rule above, small and muted; GFM's hidden heading stays hidden; back-references unadorned. |

## Type and rhythm

Each size assigns six roles a type style; elements pick a role and one rule turns it into size, leading and face-aware tracking (so `.ui-font-serif` / `.ui-font-mono` on the prose or an ancestor carries through):

| Role | Used by | sm | md | lg |
| --- | --- | --- | --- | --- |
| small | `small`, captions, tables, footnotes | body-2 | body | headline |
| base | running text, h5, h6 | body (22px leading) | headline (26px) | title-3 (30px) |
| lead | `.ui-prose-lead`, h4 | headline | title-3 | title-2 |
| h3 | h3 | title-3 | title-2 | title-1 |
| h2 | h2 | title-2 | title-1 | display-4 |
| h1 | h1 | title-1 | display-4 | display-3 |

Running text gets more leading than the UI styles (reading, not scanning). Blocks are spaced by `--ui-prose-flow` (space-4 / 5 / 6): every direct child and every child of a plain `li`, `blockquote`, `dd`, `figure` or `details` sits one gap below the last. h2/h3 open two gaps above, h4 to h6 one and a half, and whatever follows a heading sits half a gap below it.

## Knobs

Set on `.ui-prose`: `--ui-prose-measure` (max line length, `65ch`; `none` to fill the container), `--ui-prose-flow`, `--ui-prose-color`, `--ui-prose-heading`, `--ui-prose-muted`, `--ui-prose-rule`, `--ui-prose-anchor-offset` (heading scroll margin, space-6), and per role `--ui-prose-{small,base,lead,h3,h2,h1}-{size,leading,tracking}`.

## Anchors and in-page links

`UiProseHeading` renders `<h{level} id>` with a trailing `.ui-prose-anchor` (the registry `link` icon) shown on hover or focus, and always on touch screens. The anchor holds only an icon, so the heading's text, which `UiTableOfContents` lists, stays clean.

Inside `UiProse`, an in-page link (heading anchor, footnote, "see below") whose target is inside the prose scrolls only the target's own scroller, smoothly unless reduced motion is preferred, and moves focus there (`scrollToTarget` in `scroll.ts`, shared with the table of contents). A native jump would also scroll outer frames and rewrite the URL. Modified clicks (new tab, copy) stay native, and the `href` stays real.

With a table of contents, point it at the prose element: `<UiTableOfContents :content="prose.$el" />`. Give hidden headings `data-toc-skip` (the sample's footnotes heading does).

## Editors

A rich-text editor can put `.ui-prose` on its content element and add a thin editor-only layer (caret, placeholder, selection). Keep editor classes off the content nodes, or they lose prose styling.

## Playground

- Foundations page, "Prose": the full sample document (`playground/sections/SampleArticle.vue`, every element above) on a page panel; pickers set the size and the typeface (`ProseSection.vue`).
- Blocks page, "Table of contents": the same article at `sm` inside a browser frame, spied on by the TOC.
- Blocks page, "Dialog": the long-content dialog's release notes are `UiProse size="sm"`.
