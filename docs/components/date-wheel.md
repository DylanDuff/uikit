# Date wheel

`src/components/UiDateWheel.vue`: an iOS-style date picker, three drums (month, day, year) that scroll and turn like a cylinder behind one centre band. Each drum is `WheelColumn.vue`, a UI SDK [`Listbox`](../../node_modules/@ui-sdk/vue/docs/components/listbox.md) made to pick by scrolling with [`bindScrollPicker`](../../node_modules/@ui-sdk/vue/docs/core.md#wheels-you-scroll-to-pick-from). CSS: `src/css/components/wheel.css`. Meta: `date-wheel.meta.ts`. For a desktop month grid, see [Calendar](calendar.md).

```vue
<UiDateWheel v-model:value="birthday" :max="today" name="birthday">Birthday</UiDateWheel>
<UiDateWheel default-value="2026-11-27" locale="en-GB" variant="plain" aria-label="Date" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `value` / `defaultValue` / `v-model:value` | ISO date (`"2026-11-27"`), like Calendar | today |
| `min`, `max` | ISO dates; the year drum runs between them | Jan 1st 100 years ago, Dec 31st 100 years ahead |
| `locale` | month names, digits and the drums' order (`datePattern`: en-US month/day/year, en-GB day/month/year) | the browser's |
| `variant` | `card` (raised surface with a rim, like an iOS sheet), `plain` | `card` |
| `size` | `sm` `md` `lg`: rows are `--ui-control-height-*`, text body / title-3 / title-2 | `md` |
| `disabled`, `readOnly`, `name`, `description` | as on other fields; `name` adds a hidden input | |

The default slot is the legend (a `FieldSet`); without one, pass `aria-label`. Emits `update:value` and `value-change` with the new ISO date.

**Behaviour:**
- Each drum is a listbox with one tab stop: Up / Down, Home / End, Page Up / Down and typing a name move it; a click picks an option. Scrolling (wheel, trackpad), a mouse drag or a touch flick moves it natively with momentum, and mandatory scroll snap settles it; the option at the centre is the value as it passes.
- Days the month lacks (Feb 29 to 31) and dates outside `min` / `max` show greyed. A scroll that stops on one settles on the nearest real date (bindScrollPicker's own behaviour for disabled options), as iOS bounces back.
- Changing the month or year clamps the day to that month (Jan 31 → Feb 28) and the whole date to `min` / `max`; the day drum glides to the clamped day.
- Under reduced motion the picker jumps instead of gliding (UI SDK). Nothing else animates; the drum's turn follows the scroll.
- Touch: the drums are `touch-action: pan-y`, overscroll is contained, and the scrollbars are hidden. No text entry, so no iOS focus zoom.

**How the cylinder is drawn (wheel.css):** bindScrollPicker writes `--picker-offset` (distance from the centre in options, fractional while moving) on every option each frame. An option `o` rows off centre turns `θ = o × step` (`--ui-wheel-step`, 20°) about an axis `R` behind the band, `R = row / step in radians` so neighbours touch. Its label slides from the flat place (`o × row`) to `R sin θ`, back by `R (1 − cos θ)`, and turns `−θ` (CSS `sin()` / `cos()`). The turn goes on `.ui-wheel-label`, never the option: the picker measures the options' boxes, and a moved box throws its centring off. Two projections, picked by the `projection` prop (`"3d" | "flat"`, `wheel.ts`, on `UiDateWheel` and `WheelColumn`, written as `.ui-wheel[data-projection]`):

- **`3d` (default):** each option holds a perspective (origin on the list's centre line, `4R` in front of the band) and the label turns with `rotateX` / `translateZ`. The real thing, but every option and label becomes its own GPU layer (about 3,000 on the playground's Inputs page), which slows every frame of a page that moves around the wheel, not just the wheel.
- **`flat`:** the same drum as its 2D projection from `4R`: the row sits back `R (1 − cos θ)`, so it shrinks by `s = 4 / (5 − cos θ)`, lands at `R sin θ × s` and squashes to `cos θ × s` tall (`--ui-wheel-shrink`). No extra layers, and it looks the same. Use it where wheels sit on a moving or busy surface.

Unset, a wheel follows the nearest `provideWheelProjection(...)` up its component tree, else `3d`; the playground provides `flat` in `App.vue`. Opacity falls with `|θ|` (gone before edge-on) and sits on the label with the transform, since splitting them across option and label doubles the layers. A mask fades the list's ends.

`WheelColumn.vue` also centres the selected option on mount (`offsetTop`, unaffected by transforms; the list is `position: relative` for it): the picker only scrolls when the list selects something itself.

**Look:** the band is `color-mix(text 7%)` so it reads on any surface in both themes, at the control radius; the card's radius is `band radius + inset + 1px rim`. Drums share the width, month widest and day narrowest, each at least as wide as its longest label. Disabled fades to 50%; read only keeps the look but stops scrolling.

**Hooks:** `.ui-date-wheel` (`[data-variant]`, `[data-size]`, `[data-disabled]`, `[data-readonly]`; `::before` is the band), `.ui-wheel` (one drum, `[data-projection="3d|flat"]`), `.ui-wheel-list` (`[data-column="month|day|year"]`, Listbox attributes), `.ui-wheel-item` (`[data-selected]`, `[data-disabled]`, `[data-highlighted]`), `.ui-wheel-label`.

**Knobs:** drums: `--ui-wheel-row`, `--ui-wheel-rows` (visible rows, 5), `--ui-wheel-step` (degrees per row), `--ui-wheel-depth` (derived radius). Date wheel: `--ui-date-wheel-row`, `--ui-date-wheel-font-size`, `--ui-date-wheel-inset`, `--ui-date-wheel-nested-radius`, `--ui-date-wheel-radius`, `--ui-date-wheel-bg`, `--ui-date-wheel-rim`, `--ui-date-wheel-shadow`, `--ui-date-wheel-band`.

**Reuse:** a time picker is the same recipe: `WheelColumn`s for hours, minutes and AM/PM inside a frame with the band.

**Playground:** Inputs page, "Date wheel": default (today), end of month (February, with 29 to 31 greyed), min and max, en-GB (day first), disabled, read only, real 3D (the canvas draws wheels flat; this state shows the default drum). Every variant grid is a `.canvas-scroll`, so the mouse wheel turns a drum instead of panning.
