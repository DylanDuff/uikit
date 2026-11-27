# Segmented control and tabs (segments)

Two components on one core. Both are a row of items with an indicator that UI SDK measures onto the selected item and slides between items. The look lives once in `src/css/components/segments.css`; change it there and both follow. Both also share one meta, `segments.meta.ts` (variants, sizes, preview states), and one playground section, "Segmented control & tabs". Its behaviour picker swaps the component in the grid, and tabs mode adds a working example with panels.

| | `UiSegmentedControl` | `UiTabs` |
| --- | --- | --- |
| UI SDK | [`SegmentedControl`](../../node_modules/@ui-sdk/vue/docs/components/segmented-control.md) | [`Tabs`](../../node_modules/@ui-sdk/vue/docs/components/tabs.md) |
| Semantics | a radio group: picks a value, one tab stop | tabs: select a panel |
| Layout | equal-width items (`inline-grid`, `1fr` columns) | natural-width items (`inline-flex`) |
| Default variant | `pill` | `underline` |
| Label | default slot (FieldLabel), or `aria-label` | `aria-label` (goes to the list) |

```vue
<UiSegmentedControl v-model:value="view" :items="['List', 'Grid', 'Board']">View</UiSegmentedControl>
<UiSegmentedControl
  default-value="light"
  aria-label="Theme"
  :items="[{ value: 'light', label: 'Light', icon: 'sun' }, { value: 'dark', label: 'Dark', icon: 'moon' }]"
/>

<UiTabs v-model:value="section" aria-label="Settings" :items="[{ value: 'account', label: 'Account' }, { value: 'security', label: 'Security' }]">
  <template #account>Manage your profile.</template>
  <template #security>Passwords and keys.</template>
</UiTabs>
```

**Shared props:**
- `items`: list options (`ListOption` from `options.ts`), either strings or `{ value, label, icon?, iconOnly?, badge?, disabled? }`. Items render through `SegmentContent.vue` (shared by both):
  - `icon` shows before the label, through the same `IconLabel.vue` as buttons and links. Icons are `aria-hidden` (as UI SDK's `TabsTabIcon` would make them), so they stay out of the accessible name.
  - `iconOnly: true` (with `icon`) shows only the icon in a square item (`[data-icon-only]`); the label stays as visually hidden text and shows in a `UiTooltip` that names the item (`type="label"`), so it needs no `aria-label`.
  - `badge` (a number or short text) adds a small gray pill `UiChip` after the label (`.ui-segment-badge`); it is part of the accessible name ("Inbox 12").
- `variant`:
  - `pill`: a muted track, with the selection lifted on `--ui-surface-selected` by a gentle `--ui-shadow-resting`. No button highlights.
  - `capsule`: the pill look with fully rounded ends (`--ui-segments-radius: var(--ui-radius-pill)`); items and indicator follow through the nested radius formula.
  - `underline`: a 1px rule under the row and a 2px bar, in text colour, under the selection.
  - `underline-primary`: the same, with the bar in accent.
- `size`: `sm` `md` `lg`, on `--ui-control-height-*` with caption-1 / body / headline text.

`UiSegmentedControl` also takes `description`. Other attrs go to its UI SDK root: `defaultValue`, `v-model:value`, `disabled`, `readOnly`, `required`, `name`, `loop`, `orientation`, and `@value-change` (plus `activation` on Tabs). `UiTabs` renders a panel for each item that has a slot named after its value; with no such slots it's a bare tab bar.

**Animated digits:** numeric badges roll when the count changes. See [Number](number.md).

**Behaviour (from UI SDK):**
- **Segmented control:** works like a radio group. Arrow keys move and check, there's one tab stop, it submits with a form under `name`, and a disabled item is skipped.
- **Tabs:** arrow keys select (automatic activation) or only move focus (`activation="manual"`). A disabled tab stays focusable but can't be selected.
- **Indicator:** it measures again on resize. It doesn't animate its first placement (`[data-activation-direction="none"]`), and the slide is off under reduced motion.

**Structure:** `.ui-segments` (the track or list, with `[data-variant]` and `[data-size]`), `.ui-segment` (an item, selected via `[data-checked]` on segmented items or `[data-selected]` on tabs), and `.ui-segment-indicator`. Each component maps its UI SDK indicator variables (`--segmented-control-indicator-*` or `--active-tab-*`) onto `--ui-segment-indicator-{left,top,width,height}`, so the shared rules read one set. `.ui-segmented-control`, `.ui-tabs-list`, `.ui-tabs` and `.ui-tabs-panel` hold what differs.

**Knobs** (on `.ui-segments`, reassigned by variants and sizes):
- size and spacing: `--ui-segments-height`, `--ui-segments-font-size`, `--ui-segments-inset` (track padding), `--ui-segments-gap`, `--ui-segments-padding` (item inline padding), `--ui-segments-radius`
- track: `--ui-segments-bg`, `--ui-segments-shadow`, `--ui-segments-rule`
- text: `--ui-segments-text`, `--ui-segments-text-hover`, `--ui-segments-text-selected`
- indicator: `--ui-segments-indicator-bg`, `--ui-segments-indicator-rim`, `--ui-segments-indicator-shadow`

**Token:** `--ui-surface-selected` (semantic) is a segment lifted off a muted track. It's base white in light and `neutral-200` in dark, because there raised and muted are the same stop. Text on it is in the contrast check.
