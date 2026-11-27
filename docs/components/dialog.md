# Dialog

`src/components/UiDialog.vue` is an adaptive modal: a centred dialog on wide screens and a draggable bottom sheet below `48rem` (`compactQuery` in `src/components/media.ts`, the same breakpoint as the 16px text-entry rule). The centred one is UI SDK's [`Dialog`](../../node_modules/@ui-sdk/vue/docs/components/dialog.md), the sheet its [`Drawer`](../../node_modules/@ui-sdk/vue/docs/components/drawer.md), so both trap focus, close on Escape and an outside press, return focus to the trigger, and are named by `title` and described by `description`. CSS: `src/css/components/dialog.css`. Playground: Blocks → Dialog (the header picker forces `sheet` or `dialog`).

```vue
<UiDialog title="Delete this project?" description="This can't be undone." size="sm" @open-change="onChange">
  <template #trigger>Delete Project</template>
  <template #footer>
    <UiDialogClose value="cancel">Cancel</UiDialogClose>
    <UiDialogClose variant="danger" value="delete" :action="deleteProject">Delete</UiDialogClose>
  </template>
</UiDialog>
```

| Prop | Values | Default |
| --- | --- | --- |
| `title` | the heading; names the dialog | required |
| `description` | a muted line under it; describes the dialog | |
| `presentation` | `auto` (sheet below 48rem), `dialog`, `sheet` | `auto` |
| `size` | `sm` / `md` / `lg`: the centred dialog's width (24 / 30 / 40rem) | `md` |
| `snapPoints`, `defaultSnapPoint` | sheet resting points, e.g. `[0.5, 1]` (Drawer syntax: fractions, px, rem, %, `"content"`) | content height |
| `sheetController` | a `createDrawerController()` shared with a `UiDialogOutlet` | |
| `closeButton`, `closeLabel` | the round close button in the header corner and its accessible name | `true`, `"Close"` |
| `initialFocus` | where focus starts (`"content"` to read from the top) | first control |
| `triggerVariant`, `triggerSize` | the `#trigger` button's kit variant and size | `secondary`, `md` |
| `v-model:open` | open state | `false` |

Slots: `#trigger` (the content of a kit button that opens it; leave it out and drive `v-model:open`), default (the body, which scrolls between header and footer), `#footer` (actions). Other attrs (`dismissible`, `@open-change`, `@open-change-complete`, `@dismiss-attempt`…) go to the Dialog or Drawer; both take the same ones.

## Parts

- **`UiDialogClose`**: a kit button that renders the Dialog's or Drawer's Close part, whichever is presenting (it reads the presentation UiDialog provides; parts are mapped once in `dialog.ts`). `value` becomes the close's `returnValue`; an async `action` keeps it open while it runs and shows the button's pending arc. Takes `variant` (default `secondary`), `size` (md in a dialog, lg in a sheet for a 44px target) and the button icon props.
- **`UiDialogOutlet`**: wraps the page behind a sheet; it scales to 94% and rounds its corners (`--ui-dialog-outlet-radius`) with the sheet's progress, on the compositor, following the drag. Pass the same controller to the outlet and to `UiDialog` as `sheetController`. Keep the UiDialog **beside** the outlet, never inside it (a Drawer inside its own outlet recurses), and open it with `v-model:open` from a button in the outlet. A centred dialog leaves the outlet alone.

## Sheet behaviour

All of it is UI SDK's Drawer; the kit only styles it.

- **Drivers:** on a touch screen `auto` uses the browser's own scrolling with CSS snap points (`data-driver="scroll-snap"`), so drags feel exactly native; with a mouse or pen it uses pointer dragging with springs fitted to iOS. UiDialog sets `expandOnScroll`, so pushing up on content grows the sheet to its largest snap point before the content scrolls.
- **Dismiss:** a drag past the smallest snap point, or a short fast flick, closes it (reason `swipe`); a slow short drag settles back. `dismissible: false` makes it resist and report `@dismiss-attempt`.
- **Rubber band:** past the largest snap point it stretches (under 24px) and springs back. `::after` covers the gap that would open below.
- **Scroll handoff:** the body scrolls; pulling down at its top moves the sheet. The sheet body therefore keeps `overscroll-behavior: auto` (the centred dialog's is `contain`): containing it would stop the scroll chaining the scroll-snap driver relies on.
- **Dim:** the backdrop's opacity follows `--drawer-dim`, so the page lightens as the sheet is dragged away.
- **Snap points:** with more than one, the grip is a `DrawerHandle` button ("Resize"): press to step, arrow keys, Home and End. The sheet is then full height (`100dvh − --ui-dialog-sheet-top`) so `1` reaches the top. With one, the grip is decorative.
- **Nested sheets:** one opened above pushes this one back (`scale: 1 − --drawer-stack × 0.04`).
- **Safe areas:** the sheet pads by `env(safe-area-inset-bottom)` and keeps `--ui-dialog-sheet-top` (safe-area top + 24px) clear above it; heights use the Drawer's `--visual-viewport-height`, so the on-screen keyboard shrinks it.
- **Reduced motion:** the Drawer fades instead of sliding.
- **Switching presentation while open** (rotating a tablet, resizing a window) remounts the other tree, still open. Field state local to the content resets, so keep values in the parent (the playground's form does).

The sheet's drag never touches Vue reactivity: the Drawer writes transforms and registered, non-inheriting custom properties directly, so a drag restyles only the sheet.

## Look

- **Dialog:** `--ui-surface-raised`, `--ui-shadow-overlay`, `--ui-dialog-radius` (panel), centred with a `--ui-dialog-gutter` (16px) margin to the window, at most the visible height; the body scrolls. Footer actions sit in a row at the end (write them Cancel, then the primary).
- **Sheet:** full width up to 40rem, top corners `--ui-dialog-sheet-radius` (3xl, 24px), a 40×5px grip on `--ui-border-strong`. Footer actions stack full width with the last written (the primary) on top.
- **No border:** a dialog always sits over the dim, which separates it, so its 1px border is transparent (kept for the box and radii).
- **Dim:** `--ui-dialog-scrim`, `--ui-shade` at 24%. The command palette shares `.ui-dialog-backdrop` but has no `data-presentation`, so it stays instant.
- **Nested radius:** the footer buttons sit `--ui-dialog-inset` (24px) from the corners, more than the radius, so they keep the control radius.

## Motion

- **Dialog:** fades and scales up from 96% with the `dialog` preset (`--ui-motion-dialog`), leaving on its quicker exit; the dim fades with it. `[data-closed]` holds the hidden pose with `[data-ending-style]` (the parts stay mounted for a few frames). Under reduced motion nothing transitions.
- **Sheet:** UI SDK springs (`sheetPhysics.ios`), sampled into `linear()` for settles. Leave the sheet's `translate` and the backdrop's opacity alone.

**In the playground:** focus moving into a dialog never pans the canvas (`CanvasViewport.vue` skips targets inside `[role="dialog"]`).

**Hooks:** `.ui-dialog-trigger`, `.ui-dialog-backdrop` (`[data-presentation]`), `.ui-dialog` (`[data-presentation="dialog|sheet"]`, `[data-size]`, `[data-resizable]`, plus UI SDK's `[data-open]`, `[data-starting-style]`, `[data-ending-style]`, and on a sheet `[data-dragging]`, `[data-driver]`, `[data-snap-point]`, `[data-expanded]`), `.ui-dialog-grip`, `.ui-dialog-header` (`[data-dismissible]`), `.ui-dialog-heading`, `.ui-dialog-title`, `.ui-dialog-description`, `.ui-dialog-dismiss`, `.ui-dialog-body`, `.ui-dialog-footer`, `.ui-dialog-outlet`. Knobs: `--ui-dialog-width`, `--ui-dialog-radius`, `--ui-dialog-inset`, `--ui-dialog-gutter`, `--ui-dialog-scrim`, `--ui-dialog-sheet-radius`, `--ui-dialog-sheet-top`, `--ui-dialog-outlet-radius`.
