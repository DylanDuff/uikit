# Breadcrumb

`src/components/UiBreadcrumb.vue`: where the page sits in the site, as a trail of links ending in the current page. CSS: `src/css/components/breadcrumb.css`, meta: `src/components/breadcrumb.meta.ts`, data and collapse rule: `src/components/breadcrumb.ts`. Parts: `BreadcrumbCrumb.vue` (one crumb + truncation tooltip), `BreadcrumbOverflow.vue` (the ellipsis menu).

UI SDK has no breadcrumb and a list of links needs no behaviour, so the trail is a `<nav aria-label="Breadcrumb">` around an `<ol>`. The collapsed crumbs open in UI SDK's `Menu` (`@ui-sdk/vue/menu`), whose items render as `<a>`s so Enter follows them like a click.

```vue
<UiBreadcrumb
  variant="slash"
  :max-items="4"
  :items="[
    { label: 'Home', href: '/', icon: 'home', iconOnly: true },
    { label: 'Workspace', href: '/w' },
    { label: 'Projects', href: '/w/projects' },
    { label: 'Website', href: '/w/projects/website' },
    { label: 'Settings' },
  ]"
  @navigate="(item, event) => { event.preventDefault(); router.push(item.href) }"
/>
```

## Items

`BreadcrumbItem` (`breadcrumb.ts`): `{ label, href?, icon?, iconOnly? }`. The **last item is the current page** and gets `aria-current="page"` (body text colour, no hover). A crumb with `href` is a muted [UiLink](link.md); without one it's plain muted text (a level with no page of its own, or the current page). `icon` shows before the label; `iconOnly` shows just the icon, keeping the label as hidden text and in a tooltip (e.g. a home icon).

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `BreadcrumbItem[]` | required |
| `variant` | separator: `chevron` `slash` `arrow` `dot` | `chevron` |
| `size` | `sm` (caption-1) `md` (body) `lg` (headline) | `md` |
| `label` | the landmark's name | `"Breadcrumb"` |
| `max-items` | collapse once the trail has more crumbs than this; `0` never | `0` |
| `items-before` / `items-after` | crumbs kept either side of the ellipsis (after includes the current page) | `1` / `2` |
| `presentation` | `auto` (compact below 48rem, `compactQuery`), `trail`, `compact` | `auto` |
| `compact` | the compact layout: `collapse` or `back` | `collapse` |
| `overflow-label` | the ellipsis button's hidden name and tooltip | `"Show hidden pages"` |
| `theme` | shared theme prop | none |

Event: `navigate(item, event)` on every link click (trail, menu and back link), for client-side routing; call `event.preventDefault()` to stop the browser following the `href`.

Slot: `#separator` replaces the variant's icon between every pair of crumbs (it sits in an `aria-hidden` `<li>`).

## Collapsing

`toSegments(items, { max, before, after })` splits the trail into shown crumbs and one overflow run. It only collapses when that hides **at least two** crumbs: an ellipsis standing in for one crumb saves nothing. The ellipsis is a small ghost button (`.ui-breadcrumb-overflow`, `[data-open]` while its menu shows) with the `menu-dots` icon; its menu is the shared popup list (`.ui-popup .ui-popup-list`, items through `PopupItemContent`), so it looks and moves like every other kit menu.

## Small screens

`presentation="auto"` switches layouts below 48rem; `trail` and `compact` pin one (the playground previews use `compact`).

- **collapse** (default): first crumb, ellipsis, current page, on one line (`flex-wrap: nowrap`). The current page is the one crumb allowed to shrink, so it truncates before anything wraps.
- **back**: a single back link to the parent page (`chevron-left` + parent label), the common phone pattern. Falls back to `collapse` when the parent has no `href`.

Wide trails otherwise wrap (`[data-presentation="trail"]`).

## Truncation

Each crumb's label stops at `--ui-breadcrumb-item-max` (14em) with an ellipsis. `useTruncated` (`truncation.ts`, a ResizeObserver plus a watch on the label) reports when the ellipsis is actually showing, and only then is the crumb wrapped in a [UiTooltip](tooltip.md) with the full label (`type="label"`: the tooltip repeats the accessible name, so it labels rather than describes). Icon-only crumbs always get the tooltip.

## Separators

Separators come from the icon registry (`separatorIcons` in `breadcrumb.ts`): `chevron-right`, `slash` and `dot` (kit drawings, no Solar equivalent) and `arrow-right`. They use `--ui-text-subtle`, decorative and out of the accessibility tree. Chevrons and arrows sit at the compact icon size (1em); the slash and dot at the text size so they read at the same weight. Directional separators and the back chevron mirror in right-to-left text (`:dir(rtl)`).

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-breadcrumb` | Root `<nav>`: `[data-variant]`, `[data-size]`, `[data-presentation="trail\|compact\|back"]` |
| `.ui-breadcrumb-list`, `.ui-breadcrumb-item` | The `<ol>` and each crumb's `<li>` |
| `.ui-breadcrumb-link` | A crumb (`.ui-link` or plain `<span>`), `[aria-current="page"]` |
| `.ui-breadcrumb-text` | The label that truncates |
| `.ui-breadcrumb-separator` | The `<li>` between crumbs |
| `.ui-breadcrumb-overflow`, `.ui-breadcrumb-menu` | Ellipsis button and its menu |

## Local custom properties

`--ui-breadcrumb-font-size`, `--ui-breadcrumb-line-height`, `--ui-breadcrumb-gap`, `--ui-breadcrumb-text`, `--ui-breadcrumb-current`, `--ui-breadcrumb-separator-color`, `--ui-breadcrumb-separator-size`, `--ui-breadcrumb-item-max`, `--ui-breadcrumb-overflow-radius`. Sizes and variants only reassign these.
