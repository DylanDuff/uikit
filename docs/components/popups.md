# Popups (shared layer)

Popover panels, the select menu and the combobox list float above the page and are designed and changed **together**, so they share one stylesheet (`src/css/components/popup.css`) and one set of semantic tokens. Change either, and every popup changes.

| Token (`semantic.css`) | Default |
| --- | --- |
| `--ui-popup-bg` | `--ui-surface-raised` |
| `--ui-popup-border` | `--ui-border` |
| `--ui-popup-radius` | `--ui-radius-card` |
| `--ui-popup-shadow` | `--ui-shadow-popover`: a short soft drop + crisp contact shadow, kept light so popups don't muddy the page (stronger in dark) |
| `--ui-popup-inset` | `--ui-space-1` (list padding) |
| `--ui-popup-item-highlight` | `--ui-surface-hover` |
| `--ui-popup-item-radius` | `--ui-radius-chip` (middle items) |

| Class | Used for |
| --- | --- |
| `.ui-popup` | Any popup content: surface, and fade + scale from `--transform-origin` on `[data-starting-style]` / `[data-ending-style]`; `[data-size]` sets the text size |
| `.ui-popup-list` | Option lists (select, combobox): at least `--anchor-width`, capped by `--available-height`, scrolls |
| `.ui-popup-item` | An option: `[data-highlighted]`, `[data-selected]`, `[data-disabled]`; matched search text (`mark`) is semibold. The first and last items' outer corners nest inside the popup's curve: popup radius − inset − 1px border (7px by default); middle items keep `--ui-popup-item-radius` |
| `.ui-popup-item-icon` | Leading icon (a UI SDK `*ItemIcon` part wrapping `UiIcon`); muted, `--ui-text` when highlighted. In a list where any item has one, items without an icon are indented so labels line up |
| `.ui-popup-item-text` | The label; takes the free space and truncates |
| `.ui-popup-item-shortcut` | Trailing keyboard shortcut (`<kbd>`), caption-size and subtle. Once a list has a selection, unselected items reserve the check's width so shortcuts stay in one column |
| `.ui-popup-item-indicator` | The selected check (accent), last in the item |
| `.ui-popup-empty` | "No results" / loading row (hidden unless `[data-empty]` / `[data-loading]`) |
| `.ui-popup-group` | A segment of items, with an optional `.ui-popup-group-label` heading |
| `.ui-popup-separator` | A divider between segments (full width, past the list inset) |
| `.ui-popup-panel`, `.ui-popup-title`, `.ui-popup-description`, `.ui-popup-actions` | Free-form panels (popover) |
| `[data-static]` | Render a popup inline and always open (playground specimens) |

UI SDK renders popup content in the browser's top layer, so it is never clipped by its container.

## Item content

List options (`ListOption` in `src/components/options.ts`) take an optional `icon` (a `UiIcon` name, shown before the label) and `shortcut` (text such as `⌘K`, shown on the right):

```ts
const roles = [
  { value: "viewer", label: "Viewer", icon: "eye", shortcut: "⌘1" },
  { value: "owner", label: "Owner", icon: "key", disabled: true },
]
```

Item order: icon, label, shortcut, check. Every list renders items through `PopupItemContent.vue`, which takes the list's own UI SDK parts (`SelectItemIcon` / `ComboboxItemIcon` / `ListboxItemIcon`, the text part, the indicator), so all lists share one item layout.

## Segments

`items` (`ListEntry[]`) can mix options with dividers and labelled groups:

```ts
const roles = [
  { value: "viewer", label: "Viewer", icon: "eye" },
  { value: "editor", label: "Editor", icon: "pencil" },
  { type: "separator" },
  { type: "group", label: "Restricted", items: [{ value: "owner", label: "Owner", disabled: true }] },
]
```

`toSegments()` turns runs of loose options into unlabelled groups, so templates render only groups and separators. Segments are also valid UI SDK `ListData`, so the combobox filters within groups: empty groups disappear, and so does their divider. Corner nesting only applies to items that actually touch the popup's edge: the first item of the first segment with no heading above it, and the last item of the last segment.

## Components on the layer

- **Select** (`UiSelect`): see [select.md](select.md).
- **Combobox** (`UiCombobox`): a searchable dropdown. A bare `ComboboxInput` (`.ui-control-input`) and a chevron `ComboboxTrigger` (`.ui-control-button`) sit inside one `.ui-control` frame, so it matches the input and select. The frame picks up focus, open, invalid and disabled states from its children through `:has()`. The list is anchored to the whole frame (`anchor`), so it matches the field's width, and it renders from `ComboboxList`'s `state.items`, so it follows the filtered collection. `autoHighlight` is on by default, so typing then Enter picks the first match. It's labelled by `ComboboxLabel` (not `FieldLabel`); the `Field` still wires description and error. Props: `items`, `placeholder`, `emptyText`, `variant`, `size`, `description`, `invalid`, `error`; other attrs go to `Combobox`.
- **Popover** (`UiPopover`): a non-modal dialog anchored to its trigger, which is styled as a kit button (`triggerVariant`, `size`). The default slot is the trigger content. `title` names the dialog, `description` adds context, and the `content` slot holds anything else, such as `PopoverClose` parts styled as buttons inside `.ui-popup-actions`.

## Playground

The Components page has a **Popups** section of working, always-open previews, one per popup type. Real popups live in the browser's top layer, which can't sit inline on the canvas or zoom with it, so each preview pairs its trigger (shown in its open state) with inline content styled by the same popup classes (`[data-static]`):

- **Select menu:** an inline UI SDK `Listbox` (arrow keys, highlight, selection); choosing an item updates the trigger.
- **Combobox:** a real input in the combobox frame over an inline `Listbox`; typing filters (case-insensitive contains, match marked) and choosing fills the input; "No results" when nothing matches.
- **Popover:** the panel with working action buttons.

The live components (with real top-layer popups) are in the Select and Combobox variant sections. On the canvas those popups are scaled by the zoom around `--transform-origin` (the point where the popup meets its trigger), so they stay proportional to their trigger. `--anchor-width` is divided by `--canvas-scale` because UI SDK measures it from the zoomed trigger. Outside the canvas none of this applies.

## Also on this layer

The [token input](token-input.md)'s suggestions (`TriggerMenu`) and the [command list and palette](command.md) (`Command`) render the same `.ui-popup-item` rows through `PopupItemContent`. Options can carry a `description` (muted, after the label) and `keywords` (extra search matches). A list anchored to a caret sets `--ui-popup-min-width`, since popup lists otherwise match their anchor's width.
