# Tooltip

`UiTooltip` (`src/components/UiTooltip.vue`) is the kit's only tooltip. It wraps UI SDK's Tooltip (`@ui-sdk/vue/tooltip`) and makes its default slot the trigger, so there's no wrapper element: the child gets the trigger's attributes, listeners and ref merged on (`AsChild`, `src/components/AsChild.ts`). Native `title` attributes aren't used anywhere in the kit or the playground; the Unovis chart tooltips keep Unovis's positioning but share the look through the `--ui-tooltip-*` tokens.

```vue
<UiTooltip content="Duplicate" shortcut="mod+d" type="label">
  <UiButton variant="ghost" icon="copy">Duplicate</UiButton>
</UiTooltip>

<UiTooltip side="right">
  <UiButton variant="secondary" icon-start="lock">Make private</UiButton>
  <template #content>
    <span class="ui-tooltip-title">Make private</span>
    <p class="ui-tooltip-description">Only you and people you invite can open it.</p>
  </template>
</UiTooltip>
```

## Props

| Prop | Does | Default |
| --- | --- | --- |
| `content` | Plain text; changes animate (see [Content changes](#content-changes)). The `#content` slot replaces it with rich content (stacked, roomier, `[data-rich]`) | |
| `shortcut` | `"mod+s"` style keys: shown for the platform (`⌘S`, `Ctrl+S`) and set as the trigger's `aria-keyshortcuts`. It doesn't bind the keys | |
| `side` | `top`, `right`, `bottom`, `left`. Flips when there's no room and shifts along the trigger to stay on screen (8px from the window edge) | `top` |
| `align` | `start`, `center`, `end` along that side | `center` |
| `sideOffset` | Gap to the trigger in px | 6, or 8 with `arrow` |
| `arrow` | Shows a pointer at the trigger's centre (UI SDK's TooltipArrow) | `false` |
| `touch` | What a finger does: `long-press` (hold 500ms to show; it hides 1.5s after release, and that press doesn't click), `tap` (UI SDK's `toggleable`: every press toggles it, with any input, for info buttons whose only job is the tip) or `none` | `long-press` |
| `disabled` | Drops the tooltip entirely (the child renders on its own, so it isn't named or described by hidden text). Toggling it remounts the child | `false` |

Other attrs go to UI SDK's `Tooltip`: `delay` (600ms), `closeDelay` (0), `type`, `closeOnPress` (true), `v-model:open`, `@open-change`, `@open-change-complete`.

## Behaviour (from UI SDK)

- Opens on hover after `delay`, and at once on keyboard focus. Once one tooltip is open (or was a moment ago), the next opens at once with `[data-instant]`, so moving along a toolbar reads as one tooltip following the pointer. Only one is open at a time.
- Escape closes it and leaves focus on the trigger, without closing a dialog or menu around it. Pressing the trigger closes it (`:close-on-press="false"` keeps it, like the code block's copy button turning into "Copied").
- The content is in the page from the start, hidden, and names or describes the trigger: it **names** a trigger with no name of its own and **describes** any other. An icon-only `UiButton` keeps its label as visually hidden text, so it already has a name: pass `type="label"` when the tooltip says the same thing, or screen readers hear it twice.
- A natively disabled button gets no focus or pointer events. To explain why an action is unavailable, use `focusable-when-disabled` (aria-disabled) on the button and turn the tooltip off with `disabled` once it works (the playground's "explains disabled" row).
- It renders in place and shows in the top layer, so no ancestor clips it.

## Content changes

When `content` changes while the tooltip is open, the old text slides up and out as the new one slides in from below, and the bubble's width springs to fit the new text (UI SDK keeps it placed on the trigger as it resizes, so a centred tooltip grows from its middle). This is `TooltipLabel.vue`, which `UiTooltip` renders for plain `content`; it's timed by the `swap` motion preset. Pair it with `:close-on-press="false"` so the tooltip stays open for the change:

```vue
<UiTooltip :content="copied ? 'Copied' : 'Copy code'" :close-on-press="false" type="label">
  <button class="ui-code-copy" @click="copy"><UiIcon :name="copied ? 'check' : 'copy'" /></button>
</UiTooltip>
```

- The width is measured rather than transitioned from `auto` (Safari can't): the leaving text drops out of the flow (absolute, `aria-hidden`), the new natural width is read with its fraction (`getComputedStyle`; `offsetWidth` rounds, and a text pinned a fraction too narrow wraps), then the label is pinned at the old width for a frame and transitions to the new one. Each text is held at its exact width and centred meanwhile (`flex-shrink: 0`, `justify-content: unsafe center`), so neither rewraps and any clipping is even on both sides. The pins clear when the width transition ends.
- Whichever side is wider leads (`[data-swapping="grow|shrink"]`): growing, the box opens first and the new text is delayed by half the exit duration; shrinking, the old text leaves first (on the quicker `swap` exit duration) and the box closes after that same delay. So text is never cut by a moving edge.
- UI SDK keeps the bubble placed through the resize (it re-measures every frame while the popup's size changes); the drift from the trigger's centre stays within 2px.
- A change while the tooltip is closed, or with reduced motion, swaps the text at once.
- Rich `#content` doesn't animate; it's free-form markup.
- Classes: `.ui-tooltip-label` (the clipped box whose width animates, `[data-swapping]` while it does), `.ui-tooltip-label-text` (each text), and Vue's `.ui-tooltip-swap-*` transition classes.

## Trigger child

The child must render its element from the start. A component child works (the ref resolves to its first element, even when its root is a fragment, like UI SDK's Radio with its hidden input), but one that renders nothing until later, like `InputClear`, is never seen. Use that part's `#render` slot and wrap the element it renders instead:

```vue
<InputClear class="ui-control-button ui-input-clear">
  <template #render="{ props }">
    <UiTooltip content="Clear" type="label">
      <button v-bind="props"><UiIcon name="x" /></button>
    </UiTooltip>
  </template>
</InputClear>
```

Listeners the child already has run alongside the trigger's. For a component child, AsChild joins them into one function rather than Vue's usual array, because UI SDK's Button reads `onClick` as a single action (an array silently broke every tooltipped `UiButton`). `pnpm smoke` clicks the playground toolbar to guard this.

A tooltip in a list sits beside its trigger as a hidden sibling, so CSS that relies on adjacency between triggers (`a + a`) should use `~` (see `.ui-avatar-stack`).

## Look

`src/css/components/tooltip.css`, tokens in `semantic.css`:

| Token | Default |
| --- | --- |
| `--ui-tooltip-bg` | `--ui-popup-bg` |
| `--ui-tooltip-border` | `--ui-popup-border` |
| `--ui-tooltip-text` / `--ui-tooltip-muted` | `--ui-text` / `--ui-text-muted` (both in the contrast check) |
| `--ui-tooltip-radius` | `--ui-radius-control` |
| `--ui-tooltip-shadow` | `--ui-popup-shadow` |
| `--ui-tooltip-padding` | `space-1 space-2` |
| `--ui-tooltip-rich-padding` | `space-2 space-3` (rich content and chart tooltips) |

| Class | Used for |
| --- | --- |
| `.ui-tooltip` | The bubble: caption-1 medium, `max-content` up to 18rem (16rem rich). `[data-side]`, `[data-instant]`, `[data-rich]`, `[data-static]` (inline specimen) |
| `.ui-tooltip-arrow` | A 0.5rem square turned 45°, bordered on its outer edges, centred on the bubble's edge per `[data-side]` |
| `.ui-tooltip-shortcut` | The keys (muted, tabular, hidden from screen readers by UI SDK) |
| `.ui-tooltip-title` / `.ui-tooltip-description` | Rich content: a medium heading and muted body. The chart tooltips use `.ui-tooltip-title` too |

Glass: the bubble applies `--ui-backdrop` like the popups, and the tokens are redeclared on every `[data-theme]` boundary, so a glass subtree gets a frosted tooltip (the chart tooltips too).

Motion: fade + `scale: 0.96` from `--transform-origin` on the `tooltip` preset (`--ui-motion-tooltip`), exits on `--ui-motion-tooltip-exit-duration`; `[data-instant]` skips it, and reduced motion drops the scale.

`[data-long-press]` (set on long-press triggers) turns off the iOS callout.

## Charts

`chart.css` maps Unovis's `--vis-tooltip-*` knobs onto the `--ui-tooltip-*` tokens and `chart.ts` titles each tooltip with `.ui-tooltip-title`, so chart tooltips look like a rich `UiTooltip`: medium title, muted series labels, medium tabular values. Unovis still owns their positioning and touch pinning.

## Playground

The canvas zooms live tooltips inside `.canvas-world` like the other popups (`transform: scale(var(--canvas-scale))`, and `.canvas-world .ui-tooltip` reads the zoom rule in `CanvasViewport.vue`); the floating toolbars' tooltips stay screen-size. The Tooltip section on the Blocks page shows static specimens (sides with arrows, shortcut, rich) and live rows: a toolbar for grouping and shortcuts, arrow and rich triggers, a "Copy link" button whose tooltip swaps to "Link copied to clipboard" (content changes), a `touch="tap"` info button and an aria-disabled Publish button that explains itself.

## Where it's used

Icon-only buttons and controls: playground zoom controls (with their shortcuts), theme switcher, page-list toggle, motion replay and number steppers; the sidebar's collapse toggle and rail items (on the right, only while collapsed); icon-only segmented control items and tabs; inkwells and colour picker presets; the colour picker's eyedropper; the code block's copy button; the input's clear button; the off-canvas close button; avatar-stack avatars and the "+N" overflow; palette swatches.
