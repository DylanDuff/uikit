# Toast

Stacked notifications in the style of Sonner, with no toast library: the queue, timers, swiping, measurements, announcements and keyboard focus are UI SDK's headless [`Toast`](../../node_modules/@ui-sdk/vue/docs/components/toast.md) (already a kit dependency), and the kit adds the look and the content.

- `src/components/toast.ts`: the API (`toast`, `createToaster`, `customToast`, `ToastData`, the type icons).
- `src/components/UiToaster.vue`: the region that shows them (a thin wrapper over `ToastRegion`).
- `src/css/components/toast.css`: the stack, motion and surfaces.
- Playground: Blocks → Toasts. Buttons send each kind to the section's own toaster; pickers set side, align, close button, rich colours and an always-expanded stack.

## Usage

Render one toaster near the app root, then call `toast()` from anywhere (components, stores, plain modules):

```vue
<!-- App.vue -->
<UiToaster />
```

```ts
import { toast } from "@uikit/components/toast"

toast("Event created", { description: "Friday, June 12 at 10:00 AM" })
toast.success("Changes saved")
toast.info / toast.warning / toast.error(message, options)

const id = toast.loading("Uploading… 0%")
toast.update(id, { title: "Uploaded", type: "success" })   // false once it's gone
toast.dismiss(id)                                         // or toast.dismiss() for all

toast.promise(save, {
  loading: "Saving…",
  success: "Saved",                                         // or options, or (value) => …
  error: { title: "Couldn't save", action: { label: "Retry", onAction: retry } },
})

toast("File deleted", {
  action: { label: "Undo", onAction: () => restore() },     // a returned Promise shows the button pending
  cancel: { label: "Dismiss", onCancel: () => {} },
  duration: Infinity,                                       // default 5000ms
  dismissible: false,                                       // no swipe, Escape or close button
  id: "upload",                                             // reuse: updates the toast with this id
  onDismiss: ({ reason }) => {},                            // timeout, swipe, escape-key, close-press, …
})
```

Every call returns the toast's id. Options are UI SDK's (`ToastOptions`); its doc covers each one.

**Custom content:** `customToast(Component, props, options?, toaster?)` renders your component in place of the icon, title, description and buttons, and still stacks, times out, swipes and announces like any other. It receives the toast as a `toast` prop. Give `options` a `title` (and `description`): they're announced and name the toast, visually hidden. Inside, use UI SDK's `ToastAction` / `ToastClose` parts styled as buttons (`class="ui-button"`, `buttonHooks()` and `ButtonContent`, like UiDialogClose) so buttons dismiss, go pending and are reachable with the shortcut; label them from the `toast` prop's `action` / `cancel`. See `playground/toast/MessageToast.vue`.

**Icons:** each type has one from the kit's set (`toastIcons`: success `check-circle`, info `info-circle`, warning `danger-triangle`, error `danger-circle`), loading shows `UiLoader` (arc), and a toast that was loading and turns success, warning or error (`toast.promise`, `toast.update`) keeps that loader, which closes into the result's mark in the toast's icon colour instead of swapping to the type's icon; default toasts have none. `data: { icon: "star" }` picks another, `data: { icon: false }` hides it.

**Separate queues:** `createToaster()` makes another queue with the same API; pass it to its own `<UiToaster :toaster="…">` (the playground section does this so its toasts don't mix with anything else).

## UiToaster

| Prop | Values | Default |
| --- | --- | --- |
| `toaster` | a queue from `createToaster()` | the shared `toast` |
| `side` | `bottom`, `top` | `bottom` |
| `align` | `start`, `center`, `end` (follow the writing direction) | `end` |
| `maxVisible` | how many show at once; the rest wait with their timers stopped | `3` |
| `expanded` | always fanned out; otherwise on hover and focus | `false` |
| `shortcut` | key that moves focus to the newest toast and back, e.g. `"alt+t"`; `null` turns it off | UI SDK's `F6` |
| `closeButton` | a round close button on each dismissible toast's top start corner | `false` |
| `richColors` | success, info, warning and error toasts take their status surface and colour | `false` |

Other attributes fall through to the region (e.g. `aria-label`, default "Notifications").

## Behaviour (all UI SDK's)

- **Timers** pause while the pointer or focus is in the stack, while the tab is hidden and while the window is inactive; queued toasts start theirs when they show.
- **Swipe** with mouse, pen or touch toward the toaster's side, or toward the edge it's aligned to (not when centred). Past 40px, or a flick faster than 0.3px/ms, dismisses; anything shorter springs back. The wrong way resists (logarithmic). UI SDK writes the offset straight to `--toast-swipe-x/-y` on the element (no Vue reactivity per frame). A mouse drag that starts on text would select it, so toasts are `user-select: none` and swipe from anywhere.
- **Announcements**: one shared polite live region (assertive for errors), so the visible stack is never read twice. Loading toasts stay until updated.
- **Keyboard**: the shortcut focuses the newest toast; Tab moves through toasts and their buttons and returns past the last; Escape dismisses the focused toast. It works over modal dialogs too.
- **Top layer**: the region is a `popover="manual"`, so it's above dialogs and escapes transformed ancestors (it shows at the viewport's edge even inside the playground canvas).

## Styling

The region sets `--toast-front-height`, `--toast-stack-height`, `--toast-count` and `--keyboard-inset`; each toast `--toast-index` (0 newest), `--toast-offset`, `--toast-height`, `--toast-swipe-x/-y` and the attributes `data-type`, `data-front`, `data-expanded`, `data-swiping`, `data-swipe-direction`, `data-starting-style`, `data-ending-style`.

- **Collapsed:** toasts are absolutely positioned on the region's edge. Each behind the front one is clipped to the front's height, peeks out by `--ui-toast-peek` per step and shrinks by `--ui-toast-scale-step` toward the far edge (so the peek stays exact); its content fades out. The region is as tall as the front toast plus the peeks, so hovering a peek expands.
- **Expanded:** each moves by its `--toast-offset` plus `--ui-toast-gap` per step, at full size; the region grows to cover the gaps, so crossing one doesn't collapse the stack.
- **One translate:** `--ui-toast-y` (stack position) + `--toast-swipe-*` (finger) + `--ui-toast-out-*` (a swipe's exit, ±100% in `data-swipe-direction`).
- **Motion:** the `toast` preset (`--ui-motion-toast`: 400ms `spring`, exit 200ms) times translate, scale, opacity and height, so restacking, fanning out, height changes on update and a released swipe all spring. The newest slides in from its edge; a toast arriving from the queue fades in behind; a timed-out front toast drops halfway back toward its edge while fading; swiped toasts carry on the way they were flung. Dragging turns transitions off. Reduced motion: the global reset makes every change instant.
- **Placement:** `--ui-toast-offset` (24px) from the edges plus `env(safe-area-inset-*)`, and the on-screen keyboard's `--keyboard-inset` on the bottom side. Under 37.5rem it spans the width between 16px gutters whatever `align`.

| Knob (on `.ui-toaster`) | Default |
| --- | --- |
| `--ui-toast-width` | 22rem |
| `--ui-toast-offset` | `--ui-space-6` (`--ui-space-4` on phones) |
| `--ui-toast-gap` | `--ui-gap-md` |
| `--ui-toast-peek` | `--ui-space-3` |
| `--ui-toast-scale-step` | 0.05 |

| Knob (on `.ui-toast`) | Default |
| --- | --- |
| `--ui-toast-bg` / `-border` / `-shadow` | the popup layer's (`--ui-popup-*`) |
| `--ui-toast-text` / `-text-muted` | `--ui-text` / `--ui-text-muted` |
| `--ui-toast-icon-color` | per type: `--ui-success`, `--ui-info`, `--ui-warning`, `--ui-danger-text` |
| `--ui-toast-radius` | `--ui-radius-card` |
| `--ui-toast-inset` | `--ui-space-4` |

Rich colours map each status type onto `--ui-toast-rich-surface` / `--ui-toast-rich-text` (the status surface and its text colour, pairs in the contrast check), with a rim mixed from the two. `--ui-info` / `--ui-info-surface` (blue 800 / 100) were added for info toasts.

Action and cancel buttons are UI SDK's `ToastAction` / `ToastClose` styled as `.ui-button`s (`buttonHooks` + `ButtonContent`, `primary` / `secondary`, `sm`); a pending action shows the button's arc loader. The close button is a 20px circle straddling the top start corner.
