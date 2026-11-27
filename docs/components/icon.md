# Icon

`UiIcon` (`src/components/UiIcon.vue`) renders one icon from the kit's hand-drawn set in `src/components/icons.ts`. That file is the **only** place icon drawings live: components (checkbox tick, select chevron, input clear button, code block copy, sidebar, site header, off-canvas menu…) and the playground (toolbars, section pickers) all render through `UiIcon`, so editing a drawing there changes it everywhere.

## Drawing rules

- Source: the [Solar](https://www.figma.com/community/file/1166831539721848736) icon set by 480 Design, **Linear** style, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (attribution required; keep this note and the header in `icons.ts`). Each entry notes its Solar source icon (`solar:<name>-linear`); edits from there are ours.
- Each entry is the inner SVG markup of a 24px icon (`viewBox="0 0 24 24"`), so a Solar icon (or one edited in Figma on the same grid) can be pasted in as is. Leave out `fill="none"`, `stroke="currentColor"` and `stroke-width`: `UiIcon` sets them. Keep caps and joins as drawn.
- Stroke weight: `--ui-icon-stroke` (default `1.5`, Solar's, in 24-grid units: 1px at 16px). Components that want a heavier mark set `stroke-width` on their `.ui-icon` (the checkbox tick, the popup check).
- Duotone: give secondary parts `class="ui-icon-secondary"` (Solar's line-duotone parts styled with `--solar-secondary-opacity`); they render at `--ui-icon-secondary-opacity` (default `0.5`).
- Solar icons have ~2px padding inside the 24 grid, so an icon is drawn a little larger than the text it sits beside.

## Sizing

Icons have two size roles (`semantic.css`), both relative to the surrounding text, so a component's `sm` / `md` / `lg` sizes carry their icons along:

| Role | Value | Used for |
| --- | --- | --- |
| `--ui-icon-size-text` | `1.25em` | The default for every `.ui-icon`: icons beside a label or value (buttons, links, segments, inputs, select and combobox chevrons, popup and command items, sidebar, chips, tokens, accordion) |
| `--ui-icon-size-compact` | `1em` | Affordances squeezed into tight spots: table sort arrows, stacked number steppers, token remove buttons |

Contexts pick a role by setting `--ui-icon-size: var(--ui-icon-size-<role>)`; never a fixed rem. The exceptions are sized to something other than text: the checkbox tick (80% of the box), the textarea resize grip (its corner hit area) and the playground's Icons page (2rem tiles).

### Mapping

| Kit name | Solar source |
| --- | --- |
| `minus`, `dash` | `minus` |
| `check` | `check` |
| `chevron-down/up/left/right` | `alt-arrow-down/up/left/right` |
| `chevrons-up-down` | `chevrons-up-down` |
| `resize-grip` | none: the kit's own two diagonals, scaled to 24 |
| `slash`, `dot` | none: the kit's own breadcrumb separators (a leaning stroke, a filled dot) |
| `menu-dots` | `menu-dots` (the breadcrumb's collapsed-items button) |
| `refresh` | `restart` |
| `lock` | `lock` |
| `share` | `upload-minimalistic` (Solar's `share` is the three-node glyph) |
| `list` | `list` |
| `menu` | `hamburger-menu` (three lines; the old drawing had two) |
| `arrow-right` | `arrow-right` |
| `home`, `inbox`, `folder`, `panel-left`, `copy`, `file`, `user`, `eye`, `pipette`, `sun`, `moon` | same name |
| `chart` | `chart-2` |
| `sliders` | `tuning-2` |
| `search` | `magnifier` |
| `x` | `close` |
| `pencil` | `pen` |
| `shield` | `shield-minimalistic` |
| `key` | `key-line-duotone` (secondary ring at 50%) |
| `plus` | `add` |
| `fit` | `full-screen` |

## Usage

```vue
<UiIcon name="search" />
```

- Decorative (`aria-hidden`): label the control that holds it.
- Size: see [Sizing](#sizing); override with `--ui-icon-size` on the icon or an ancestor. Weight: `--ui-icon-stroke`.
- `IconName` is the union of the registry's keys, so a typo fails `pnpm typecheck`.

## Icons in buttons and links

`UiButton` and `UiLink` take `icon-start`, `icon-end`, or `icon` (icon-only, label kept as hidden text). The props are `iconLabelProps` in `icons.ts`, rendered by `IconLabel.vue`; reuse both for any new control that shows a label with icons.

## Adding or editing an icon

1. Add or change the entry in `icons.ts`: paste the Solar Linear icon's inner markup (from Figma or Iconify's `solar:<name>-linear`), drop `fill`, `stroke` and `stroke-width`, and note the source. A short comment saying where it is used helps.
2. Check it on the playground's **Icons** page, which lists every entry at 2x with its name; new entries appear there without any other change.
3. Don't inline `<svg>` icons in components or the playground; add them to the registry instead. (The avatar's generated placeholder image in `avatar.meta.ts` is an image, not an icon. Animated drawings are components that own their SVG: [loader](loader.md) and [menu toggle](menu-toggle.md), shown on the Icons page beside the set.)
