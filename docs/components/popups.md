# Popups (shared layer)

Popover panels, the select menu and the combobox list float above the page and are designed and changed **together**, so they share one stylesheet (`src/css/components/popup.css`) and one set of semantic tokens. Change either, and every popup changes.

| Token (`semantic.css`) | Default |
| --- | --- |
| `--ui-popup-bg` | `--ui-surface-raised` |
| `--ui-popup-border` | `--ui-border` |
| `--ui-popup-radius` | `--ui-radius-card` |
| `--ui-popup-shadow` | `--ui-shadow-lg` |
| `--ui-popup-inset` | `--ui-space-1` (list padding) |
| `--ui-popup-item-highlight` | `--ui-surface-hover` |
| `--ui-popup-item-radius` | `--ui-radius-chip` (middle items) |

| Class | Used for |
| --- | --- |
| `.ui-popup` | Any popup content: surface, and fade + scale from `--transform-origin` on `[data-starting-style]` / `[data-ending-style]`; `[data-size]` sets the text size |
| `.ui-popup-list` | Option lists (select, combobox): at least `--anchor-width`, capped by `--available-height`, scrolls |
| `.ui-popup-item` | An option: `[data-highlighted]`, `[data-selected]`, `[data-disabled]`; matched search text (`mark`) is semibold. The first and last items' outer corners nest inside the popup's curve: popup radius − inset − 1px border (7px by default); middle items keep `--ui-popup-item-radius` |
| `.ui-popup-item-indicator` | The selected check (accent) |
| `.ui-popup-empty` | "No results" / loading row (hidden unless `[data-empty]` / `[data-loading]`) |
| `.ui-popup-separator`, `.ui-popup-group-label` | Dividers and group headings |
| `.ui-popup-panel`, `.ui-popup-title`, `.ui-popup-description`, `.ui-popup-actions` | Free-form panels (popover) |
| `[data-static]` | Render a popup inline and always open (playground specimens) |

UI SDK renders popup content in the browser's top layer, so it is never clipped by its container.

## Components on the layer

- **Select** (`UiSelect`): see [select.md](select.md).
- **Combobox** (`UiCombobox`): a searchable dropdown. A bare `ComboboxInput` and a chevron `ComboboxTrigger` sit inside one `.ui-control` frame, so it matches the input and select. The frame picks up focus, open, invalid and disabled states from its children through `:has()`. The list is anchored to the whole frame (`anchor`), so it matches the field's width, and it renders from `ComboboxList`'s `state.items`, so it follows the filtered collection. `autoHighlight` is on by default, so typing then Enter picks the first match. It's labelled by `ComboboxLabel` (not `FieldLabel`); the `Field` still wires description and error. Props: `items`, `placeholder`, `emptyText`, `variant`, `size`, `description`, `invalid`, `error`; other attrs go to `Combobox`.
- **Popover** (`UiPopover`): a non-modal dialog anchored to its trigger, which is styled as a kit button (`triggerVariant`, `size`). The default slot is the trigger content. `title` names the dialog, `description` adds context, and the `content` slot holds anything else, such as `PopoverClose` parts styled as buttons inside `.ui-popup-actions`.

## Playground

The Components page has a **Popups** section: each column has a live component (opens the real top-layer popup) above static specimens rendered with the same classes (`[data-static]`), so all popups sit side by side and zoom with the canvas.

On the canvas, UI SDK measures `--anchor-width` from the trigger's zoomed on-screen size while the popup itself renders at screen size. `playground.css` divides by `--canvas-scale` so lists keep their natural width at any zoom; outside the canvas this doesn't apply.
