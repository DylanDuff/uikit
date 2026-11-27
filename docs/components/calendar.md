# Calendar

`src/components/UiCalendar.vue` wraps UI SDK's [`Calendar`](../../node_modules/@ui-sdk/vue/docs/components/calendar.md): a desktop month grid. CSS: `src/css/components/calendar.css` (the previous / next buttons reuse `.ui-button` ghost icon-only from `button.css`). Meta: `calendar.meta.ts`. For an iOS-style wheel, see [Date wheel](date-wheel.md).

```vue
<UiCalendar v-model:value="date" />
<UiCalendar mode="range" :months="2" v-model:value="stay" :min="today" />
<UiCalendar caption-layout="select" min="1920-01-01" :max="today" default-month="1990-06" />
<UiCalendar :unavailable="[{ weekday: [0, 6] }, '2026-12-25']" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `card` (raised surface with a rim), `plain` (no frame, for popovers and panels) | `card` |
| `size` | `sm` `md` `lg`: day cells are `--ui-control-height-*`, text caption-1 / body / headline | `md` |
| `months` | grids side by side (the heading names the span) | `1` |
| `fixedWeeks` | six week rows in every month, so the height never jumps | `true` |
| `captionLayout` | `heading`, or `select` for month and year selects (birthdays, far dates) | `heading` |

Other attrs go to `Calendar`: `mode` (`single`, `multiple`, `range`), `value` / `defaultValue` / `v-model:value`, `month` / `v-model:month`, `min`, `max`, `unavailable` (ISO dates, `{ from, to }`, `{ weekday }`, `{ before }`, `{ after }`, a function), `minDays` / `maxDays` (ranges), `locale`, `weekStartsOn`, `weekdayFormat`, `monthFormat`, `showOutsideDays`, `today`, `timeZone`, `disabled`, `readOnly`, `deselectable`, `controller`, and the events (`@value-change`, `@month-change`, …). Values are ISO strings with no time zone (`"2026-11-27"`); the date helpers in `@ui-sdk/core/date` do the arithmetic.

**Behaviour (from UI SDK):** each month is a `grid` with one tab stop. Arrows move by day and week, Home / End to the week's ends, Page Up / Down by month (with Shift by year), Enter / Space selects, Escape drops an unfinished range. Unavailable days stay focusable (announced, not selectable); days outside `min` / `max` can't take focus, and the nav buttons stop at their months. In range mode the pointer or focus previews the range before the second press.

**Look:**
- Day fills are rounded squares at the control radius. The card's radius is derived from them: `--ui-calendar-radius = nested radius + inset + 1px rim` (frame around content), so with the md control radius and the control inset it's 21px.
- Today: semibold with an accent dot under the number (the dot takes the ink on a selected day).
- Selected: accent fill, on-accent text. A range is one strip per week: the band (`--ui-calendar-band`, accent at 14%) sits on the `td`s and rounds at the range's ends and at each week's edges; the ends keep the solid fill. A range being picked shows a lighter band (`[data-preview]`).
- Outside days are subtle text; unavailable days are disabled text with a line through; days outside min / max are disabled text. A disabled calendar fades to 50% like other controls.
- Hover fills days with `--ui-surface-hover` (`--ui-motion-hover`), only on hover-capable pointers. Focus draws a ring around the day's fill, offset from the cell.
- `captionLayout="select"`: native `<select>`s styled as ghost controls with the kit's chevron. The heading stays in the DOM, visually hidden, so month changes are still announced. Each select is as wide as its chosen option (`field-sizing: content`, where supported). At `sm` the header can be wider than the grid, so the grids centre in the spare width. On small screens `text-entry.css` lifts their font to 16px like every select.

**Hooks:** `.ui-calendar` (`[data-variant]`, `[data-size]`, `[data-mode]`, `[data-disabled]`, `[data-readonly]`), `.ui-calendar-header`, `.ui-calendar-nav`, `.ui-calendar-heading`, `.ui-calendar-selects` / `.ui-calendar-select` / `.ui-calendar-select-input`, `.ui-calendar-months`, `.ui-calendar-grid`, `.ui-calendar-weekday`, `.ui-calendar-day` (UI SDK's day attributes, listed at the top of `calendar.css`) and `.ui-calendar-day-label` (the fill).

**Knobs:** `--ui-calendar-cell`, `--ui-calendar-font-size`, `--ui-calendar-heading-size`, `--ui-calendar-inset`, `--ui-calendar-nested-radius`, `--ui-calendar-radius`, `--ui-calendar-bg`, `--ui-calendar-rim`, `--ui-calendar-shadow`, `--ui-calendar-band`, `--ui-calendar-preview-band`.

**Playground:** Inputs page, "Calendar". States are relative to today, so the canvas always opens on the current month: single, range, two months, multiple, unavailable (weekends and one day, nothing before today), month select, disabled, read only.
