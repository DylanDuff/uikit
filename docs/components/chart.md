# Charts

Line, area, bar, donut, sparkline and calendar heatmap charts drawn by [Unovis](https://unovis.dev) (`@unovis/vue` + `@unovis/ts`), themed entirely from kit tokens. CSS: `src/css/components/chart.css`. Shared plumbing: `src/components/chart.ts`, `ChartFrame.vue`, `ChartXY.vue`. Playground: the **Charts** page.

| Component | Unovis | For |
| --- | --- | --- |
| `UiLineChart` | XYContainer + Line | change over time, several series |
| `UiAreaChart` | XYContainer + Area | volume over time; `stacked` for parts of a total |
| `UiBarChart` | XYContainer + GroupedBar / StackedBar | comparing categories; `stacked`, `horizontal` |
| `UiDonutChart` | SingleContainer + Donut | parts of a whole (a handful of parts) |
| `UiSparkline` | XYContainer + Area | a trend in a stat tile or table cell |
| `UiHeatmap` | SingleContainer + Heatmap | a value per day over months (a contributions graph) |

```vue
<UiLineChart
  title="Visitors"
  description="Monthly unique visitors by channel"
  :data="rows"
  x="month"
  x-label="Month"
  :series="[
    { key: 'organic', label: 'Organic' },
    { key: 'paid', label: 'Paid' },
  ]"
  :y-format="(value) => compact.format(value)"
/>

<UiBarChart :data="revenue" x="region" :series="years" stacked horizontal />

<UiDonutChart :data="devices" category="device" value="sessions" center-label="Sessions" />

<UiSparkline :data="daily" x="day" y="value" series-label="Revenue" aria-label="Revenue, last 30 days" />

<UiHeatmap title="Contributions" :data="days" date="date" value="count" value-label="Contributions" />
```

## Data

Charts take plain rows. `x` names the field for the x position:

| x values | Plotted as | Ticks |
| --- | --- | --- |
| `Date` | timestamps | about `xTicks` (6) rows' dates; short date, or `xFormat` |
| numbers | numbers | Unovis's |
| text | row index (categories) | one per row, labelled with the text |

`series` lists the plotted fields in order: `{ key, label, color? }`. Values are read with `Number(row[key] ?? 0)`.

## Props (line, area, bar)

| Prop | Values | Default |
| --- | --- | --- |
| `data`, `x`, `series` | rows, x field, series list | required |
| `title`, `description` | the header; the title also captions the screen-reader table | |
| `label` | names the chart when there's no visible title | |
| `xLabel` | the x column's heading in the screen-reader table | the `x` field name |
| `variant` | `card` (bordered panel on `--ui-surface-raised`), `plain` | `card` |
| `height` | plot height, px (width follows the container) | `240` |
| `xFormat` | `(value, index) => string` for x ticks and tooltip titles | short date / number / the text |
| `yFormat` | `(value) => string` for value ticks, tooltips and the table | `Intl.NumberFormat`, 1 decimal |
| `legend` | show the legend | on for 2+ series |
| `curve` (line, area) | `smooth` (monotone), `linear`, `step` | `smooth` |
| `stacked` (area, bar) | pile the series into totals | `false` |
| `horizontal` (bar) | bars along the y axis, first row at the top | `false` |

Slot `#actions` sits at the end of the header (filters, a range picker).

**Donut:** `data`, `category` (part name field), `value` (number field), `color` (optional field holding a CSS colour per row), `title`, `description`, `label`, `variant`, `centerLabel` (under the total, default "Total"), `height` (200), `arcWidth` (24), `format`. The centre shows the visible total; the legend shows each part's share.

**Sparkline:** `data`, `x`, `y` (one field), `seriesLabel` (tooltip name), `color` (default `var(--ui-chart-1)`), `height` (48), `curve`, `xFormat`, `yFormat`. No axes, grid, legend or side/bottom padding (the plot runs to its box's edges); it still scrubs. Its band is not translucent: it's the colour mixed opaque into `--ui-chart-surface` (at `--ui-chart-area-opacity`), which follows `--ui-sparkline-surface` when an ancestor sets it, so it can cover a card's border and look the same. To bleed over a card's sides and bottom, border included: set `--ui-sparkline-surface` to the card's surface, pull the sparkline out by the inline inset plus the border (and the border at the bottom), drop the card's bottom padding, and clip the sparkline's `svg` to the card's outer bottom corners with `clip-path: inset(0 round 0 0 r r)`. Below the line the band and the line replace the border; above it the plot is empty and the border shows. Clip the svg, not the card, so the tooltip can overflow. The playground's stat tiles (`.chart-stat`) do this. Name it with `aria-label` and say what the trend means in nearby text.

**Heatmap:** `data`, `date` (field holding a `Date` per day), `value` (number field), `valueLabel` (tooltip and table name, default "Value"), `title`, `description`, `label`, `variant`, `color` (top step, default `var(--ui-chart-1)`), `weekStart` (0 Sunday, 1 Monday), `cellSize` (12), `format`. See [Heatmap](#heatmap).

## Heatmap

A calendar grid on Unovis's `Heatmap`: one 12px rounded square (3px radius, 3px gaps) per day, days down each week column, months named over the column holding each 1st, Mon / Wed / Fri down the side whatever `weekStart` is. Every day from the first row's date to the last's is drawn; days without a row count as 0.

- **Colour is sequential**, one hue: 0 is the empty cell (`--ui-heatmap-empty`, `--ui-surface-tertiary`), then four steps splitting (0, max] evenly, `--ui-heatmap-level-1…4`: `color` mixed into the empty cell at 30 / 55 / 80 / 100%. Mixing into a theme-aware colour makes lightness run one way in both themes (light towards the ink, dark towards the bright solid), and any `color` works. The legend is a Less … More scale of the five fills (`#legend` slot on `ChartFrame`).
- **Width:** a year at 12px is about 54rem. A narrower box scrolls the grid sideways (`.ui-heatmap-scroll`, `touch-action: pan-x pan-y`), opening on the latest week. The tooltip is attached to `.ui-heatmap-frame`, outside the scroller, so it isn't clipped.
- **Touch:** sideways drags scroll; a tap pins a cell's tooltip; a tap outside dismisses it.
- **Screen readers:** the hidden table is a monthly summary (month, total, active days, busiest day), not 365 rows.
- **Weekday labels:** Unovis sizes their column from a text measurement it caches, so the component remounts the container when a webfont finishes loading (`loadingdone`; Unovis clears its cache first). `--vis-heatmap-label-font-size` is `12px`, not the rem token: Unovis converts rem against the element's font size.

## Colour

Series take the categorical slots in a fixed order, by their position in the **full** series list, so switching one off in the legend never repaints the others. Slots are never cycled: past six series, fold the rest into "Other" or split the chart.

| Token | Stop | |
| --- | --- | --- |
| `--ui-chart-1` | `accent-600` | follows the accent (blue by default) |
| `--ui-chart-2` | `rose-600` | |
| `--ui-chart-3` | `cyan-600` | |
| `--ui-chart-4` | `yellow-600` | about 2.9:1 on white: tooltips and the table carry its values |
| `--ui-chart-5` | `purple-700` | |
| `--ui-chart-6` | `lime-700` | |
| `--ui-chart-grid` | `--ui-border` | value grid |
| `--ui-chart-baseline` | `--ui-border-strong` | axis baseline, crosshair rule |
| `--ui-chart-tick` | `--ui-text-muted` | tick labels |

The order was checked with a palette validator (OKLCH lightness band, chroma floor, adjacent-pair separation under protanopia and deuteranopia, normal-vision separation) in both themes; `pnpm check:contrast` checks each slot at 3:1 on the page and on raised surfaces (slot 4 is advisory). Re-run both if you change a slot. With the accent pointed at purple, slots 1 and 5 are near each other: pass `color` on series if a product's accent collides.

Text never takes a series colour: values, labels and legends stay in text tokens; the swatch beside them carries identity.

## Marks

Shared in `chartMarks` (chart.ts) and chart.css: 2px lines, 4px rounded bar ends and donut segments, 4px crosshair dots ringed in the surface, a 2px surface gap between stacked segments and donut parts (`--ui-chart-surface`: the page, or the card's raised surface). Areas fill at `--ui-chart-area-opacity` (0.14, or 0.85 stacked) under their line. The value grid draws only at labelled ticks (`valueTicks` computes round ticks and passes them as tick values; Unovis would otherwise add an unlabelled line between each).

## Interaction

- **Line, area, sparkline:** a crosshair snaps to the nearest x and the tooltip lists every visible series there.
- **Bar, donut:** hovering a bar shows its whole group; a donut segment shows its value and share.
- **Heatmap:** hovering a day shows its date and value, with a ring in the text colour on the cell.
- **Legend:** each item is a toggle button (`aria-pressed`); a switched-off series gets a hollow swatch and subtle text.
- **Touch:** Unovis only listens to mouse events, so `useTouchScrub` replays touches as mouse events on whatever is under the finger: drag sideways along a chart to scrub, tap to pin a tooltip, tap outside the chart to dismiss it. The browser's own mouse leave/out events right after a tap are held back (they'd hide the tooltip at once). The plot is `touch-action: pan-y`, so vertical drags still scroll the page.

## Theming and motion

Unovis injects its defaults as unlayered `--vis-*` custom properties on `:root`; chart.css sets them on `.ui-chart`, which wins by inheritance whatever the layer. Unovis's dark theme (`html[data-theme="dark"]`) reassigns each knob from a `--vis-dark-*` twin on its own elements, so chart.css pins those twins to the same kit values: charts follow `color-scheme` and `light-dark()` like the rest of the kit, dark subtrees included.

Type: ticks and legends are caption-1 in the surrounding typeface (`--ui-font-family`), tabular figures. The tooltip shares UiTooltip's look: `--vis-tooltip-*` map onto the `--ui-tooltip-*` tokens (surface, border, radius, shadow, rich padding), the title is `.ui-tooltip-title`, series labels are muted, and it fades on `--ui-motion-tooltip`. See [Tooltip](tooltip.md).

Unovis animates data changes with d3 transitions in JS, which CSS can't reach: `useChartDuration` reads `--ui-motion-move-duration` from the chart element and passes it as the container's `duration`, and passes 0 under `prefers-reduced-motion`.

## Accessibility

The plot is `aria-hidden`; a visually hidden `<table>` inside the `<figure>` holds the same numbers (x column plus one column per series, formatted with the chart's formatters; for a donut: part, value, share). The title is the figure caption.

## Unovis notes

- Import components from subpaths (`@unovis/vue/components/line`) and core classes from `@unovis/ts/components/<name>`, never the root barrels.
- `VisCrosshair` declares no props and forwards attrs as they are, so kebab-case attributes (`circle-radius`) are silently ignored. `ChartXY` binds its config as one camelCase object; do the same for any other Vis component without declared props.
- Unovis converts `--vis-*` sizes it reads in script (heatmap labels) from rem against the element, not the root: give those px.
- `VisTooltip`'s `triggers` must be an object (it calls `Object.keys` on mousemove), `{}` when there are none.
- Unovis's own ticks on a timestamp axis are round numbers of milliseconds, not month starts, so date axes get row-based tick values.
- Inside the playground canvas the chart sits under a CSS scale; Unovis measures with `getBoundingClientRect` / `getScreenCTM`, which follow the transform, so tooltips and crosshairs line up at any zoom.
