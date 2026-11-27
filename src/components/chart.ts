import { computed, onBeforeUnmount, onMounted, ref, type ExtractPropTypes, type PropType, type Ref } from "vue"
import { CurveType } from "@unovis/ts/types/curve"

/*
 * Shared chart plumbing for the Unovis-powered charts (UiLineChart,
 * UiAreaChart, UiBarChart, UiDonutChart, UiSparkline). The wrappers keep
 * Unovis's config surface out of sight: they take rows of data plus a
 * list of series and derive accessors, colours, tooltips and legend items
 * from it here. Theming lives in chart.css (Unovis's --vis-* knobs mapped
 * onto kit tokens), never in these accessors.
 */

/** One plotted value per row: a line, an area band, a bar in each group. */
export interface ChartSeries<Datum = Record<string, unknown>> {
  /** Row field holding this series' number. */
  key: keyof Datum & string
  label: string
  /** Any CSS colour. Defaults to the series' slot, `var(--ui-chart-<n>)`. */
  color?: string
}

/** A legend / tooltip row: a colour swatch, a name and (in tooltips) a value. */
export interface ChartKey {
  key: string
  label: string
  color: string
}

export type ChartCurve = "smooth" | "linear" | "step"
export type ChartNumberFormat = (value: number) => string
export type ChartLabelFormat = (value: unknown, index: number) => string
export type ChartRow = Record<string, unknown>

/** How many categorical slots chart.css defines (--ui-chart-1 … -6). */
export const chartSlots = 6

/**
 * The colour for the series at `index` in the full (unfiltered) series
 * list, so hiding a series never repaints the others. Slots run in a fixed
 * order and are not cycled past the last one: fold extra series into
 * "Other" instead (see docs/components/chart.md).
 */
export const chartColor = (index: number) => `var(--ui-chart-${Math.min(index, chartSlots - 1) + 1})`

export const chartKeys = (series: ChartSeries<any>[]): ChartKey[] =>
  series.map((entry, index) => ({ key: entry.key, label: entry.label, color: entry.color ?? chartColor(index) }))

export const curveTypes: Record<ChartCurve, CurveType> = {
  smooth: CurveType.MonotoneX,
  linear: CurveType.Linear,
  step: CurveType.StepAfter,
}

/** Mark specs shared by every chart (px; Unovis takes numbers). */
export const chartMarks = {
  lineWidth: 2,
  /** Rounded data ends on bars and donut segments. */
  cornerRadius: 4,
  /** Crosshair dots on lines and areas. */
  pointRadius: 4,
}

const defaultNumber = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 })
export const formatNumber: ChartNumberFormat = (value) => defaultNumber.format(value)

/**
 * Unovis positions XY marks on a numeric x. Dates become timestamps;
 * strings (categories like "Mon") become the row index, labelled back by
 * `xLabel`.
 */
export function xAccessor(key: string) {
  return (row: ChartRow, index: number) => {
    const value = row[key]
    return value instanceof Date ? value.getTime() : typeof value === "number" ? value : index
  }
}

/** What a chart's x column holds; categories plot at their row index. */
export function xKind(rows: ChartRow[], key: string): "date" | "number" | "category" {
  const value = rows[0]?.[key]
  return value instanceof Date ? "date" : typeof value === "number" ? "number" : "category"
}

const shortDate = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" })

/**
 * Display text for an x position (an axis tick, or the x of a tooltip's
 * row): dates and numbers through `format` (or a short date / number),
 * categories as their row's text.
 */
export function xFormatter(rows: () => ChartRow[], key: string, format?: ChartLabelFormat) {
  return (x: number) => {
    const data = rows()
    const kind = xKind(data, key)
    if (kind === "category") {
      const value = data[Math.round(x)]?.[key]
      return value == null ? "" : format ? format(value, Math.round(x)) : String(value)
    }
    const value = kind === "date" ? new Date(x) : x
    return format ? format(value, -1) : kind === "date" ? shortDate.format(value as Date) : formatNumber(x)
  }
}

/** A round step (1, 2, 2.5 or 5 × 10ⁿ) splitting `span` into about `count` parts. */
function niceStep(span: number, count: number) {
  const raw = span / Math.max(count, 1)
  const power = 10 ** Math.floor(Math.log10(raw))
  const fraction = raw / power
  return (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10) * power
}

/**
 * Value-axis ticks inside the values' extent. Passed to Unovis as tick
 * values so the grid draws only at labelled ticks (by default it adds an
 * unlabelled line between each pair, which is noise).
 */
export function valueTicks(values: number[], count: number) {
  const finite = values.filter(Number.isFinite)
  const min = Math.min(...finite)
  const max = Math.max(...finite)
  if (!finite.length || min === max) {
    return undefined
  }
  const step = niceStep(max - min, count)
  const ticks: number[] = []
  for (let tick = Math.ceil(min / step) * step; tick <= max + step * 1e-9; tick += step) {
    ticks.push(Math.round(tick / step) * step)
  }
  return ticks
}

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }
const escape = (text: string) => text.replace(/[&<>"']/g, (character) => escapes[character])

/**
 * Tooltip markup (Unovis tooltips take HTML strings), titled with UiTooltip's
 * .ui-tooltip-title. Text stays in text colours; only the swatch carries the
 * series colour.
 */
export function tooltipHtml(title: string, rows: (ChartKey & { value: string })[]) {
  const items = rows
    .map(
      (row) =>
        `<div class="ui-chart-tooltip-row"><span class="ui-chart-swatch" style="--ui-chart-swatch:${escape(row.color)}"></span>` +
        `<span class="ui-chart-tooltip-label">${escape(row.label)}</span>` +
        `<span class="ui-chart-tooltip-value">${escape(row.value)}</span></div>`
    )
    .join("")
  return `<div class="ui-chart-tooltip-body"><div class="ui-tooltip-title">${escape(title)}</div>${items}</div>`
}

/**
 * Transition length for Unovis's own (d3) animations, read from the
 * kit's move preset on the chart element, and 0 under reduced motion.
 * CSS transitions (tooltips, hover) use the presets directly in chart.css.
 */
export function useChartDuration(element: Ref<HTMLElement | undefined>) {
  const duration = ref(0)
  let query: MediaQueryList | undefined
  const read = () => {
    if (!element.value || query?.matches) {
      duration.value = 0
      return
    }
    const value = getComputedStyle(element.value).getPropertyValue("--ui-motion-move-duration").trim()
    duration.value = value.endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000 || 0
  }
  onMounted(() => {
    query = matchMedia("(prefers-reduced-motion: reduce)")
    query.addEventListener("change", read)
    read()
  })
  onBeforeUnmount(() => query?.removeEventListener("change", read))
  return duration
}

/**
 * Touch scrubbing. Unovis's crosshair and tooltips follow mouse events
 * only, and a tap gives at most one. Under a finger, this replays the
 * touch as mousemoves on whatever is under it (bars, segments, the plot),
 * so dragging along a chart scrubs it and a tap pins the tooltip. The
 * browser's own mouse leave/out events that follow a tap would hide it at
 * once, so those are held back for a moment; a tap outside the chart
 * hides it instead. Vertical drags still scroll the page (`touch-action:
 * pan-y` on the plot, chart.css).
 */
export function useTouchScrub(element: Ref<HTMLElement | undefined>) {
  /** How long after a touch the browser's compatibility mouse events can arrive. */
  const compatWindow = 1000
  let target: Element | null = null
  let touchedAt = -Infinity
  const mouse = (type: string, event: PointerEvent, relatedTarget: Element | null = null) =>
    new MouseEvent(type, { bubbles: type !== "mouseleave", clientX: event.clientX, clientY: event.clientY, relatedTarget })
  const move = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      return
    }
    touchedAt = performance.now()
    const under = document.elementFromPoint(event.clientX, event.clientY)
    if (!under || !element.value?.contains(under)) {
      return
    }
    if (target && target !== under) {
      leave(target, under, event)
    }
    target = under
    under.dispatchEvent(mouse("mousemove", event))
  }
  /** mouseleave on `from` and each ancestor `to` isn't inside, as the browser would (tooltip triggers listen on groups). */
  const leave = (from: Element, to: Element | null, event: PointerEvent) => {
    for (let node: Element | null = from; node && !node.contains(to); node = node.parentElement) {
      node.dispatchEvent(mouse("mouseleave", event, to))
      if (node === element.value) {
        break
      }
    }
  }
  const holdLeave = (event: MouseEvent) => {
    if (event.isTrusted && target && performance.now() - touchedAt < compatWindow) {
      event.stopPropagation()
    }
  }
  const outside = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || !target || element.value?.contains(event.target as Node)) {
      return
    }
    leave(target, null, event)
    element.value?.querySelector("svg")?.dispatchEvent(mouse("mouseout", event))
    target = null
  }
  const listeners = [
    ["pointerdown", move],
    ["pointermove", move],
    ["mouseleave", holdLeave],
    ["mouseout", holdLeave],
  ] as const
  onMounted(() => {
    for (const [type, listener] of listeners) {
      element.value?.addEventListener(type, listener as EventListener, true)
    }
    document.addEventListener("pointerdown", outside)
  })
  onBeforeUnmount(() => {
    for (const [type, listener] of listeners) {
      element.value?.removeEventListener(type, listener as EventListener, true)
    }
    document.removeEventListener("pointerdown", outside)
  })
}

/** Series the legend has switched off, by key; colours stay with the full list. */
export function useHiddenKeys() {
  const hidden = ref<string[]>([])
  const toggle = (key: string) => {
    hidden.value = hidden.value.includes(key) ? hidden.value.filter((entry) => entry !== key) : [...hidden.value, key]
  }
  return { hidden, toggle }
}

export const visibleKeys = (keys: Ref<ChartKey[]>, hidden: Ref<string[]>) =>
  computed(() => keys.value.filter((entry) => !hidden.value.includes(entry.key)))

/** Props every series chart (line, area, bar) shares. */
export const seriesChartProps = {
  data: { type: Array as PropType<ChartRow[]>, required: true as const },
  /** Row field for the x position: dates, numbers or category text. */
  x: { type: String, required: true as const },
  /** Names the x column in the screen-reader table. */
  xLabel: { type: String, default: undefined },
  series: { type: Array as PropType<ChartSeries<any>[]>, required: true as const },
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  /** Names the chart when there is no visible title. */
  label: { type: String, default: undefined },
  variant: { type: String as PropType<"plain" | "card">, default: "card" },
  height: { type: Number, default: 240 },
  xFormat: { type: Function as PropType<ChartLabelFormat>, default: undefined },
  yFormat: { type: Function as PropType<ChartNumberFormat>, default: formatNumber },
  /** Defaults to on for two or more series; one series is named by the title. */
  legend: { type: Boolean, default: undefined },
}

type SeriesChartProps = ExtractPropTypes<typeof seriesChartProps>

/** Legend keys, hidden series and the screen-reader table for a series chart. */
export function useSeriesChart(props: Readonly<SeriesChartProps>) {
  const keys = computed(() => chartKeys(props.series))
  const { hidden, toggle } = useHiddenKeys()
  const visible = visibleKeys(keys, hidden)
  const showLegend = computed(() => props.legend ?? props.series.length > 1)
  const table = computed(() => {
    const formatX = xFormatter(() => props.data, props.x, props.xFormat)
    const x = xAccessor(props.x)
    return {
      columns: [props.xLabel ?? props.x, ...props.series.map((entry) => entry.label)],
      rows: props.data.map((row, index) => [
        formatX(x(row, index)),
        ...props.series.map((entry) => props.yFormat(Number(row[entry.key] ?? 0))),
      ]),
    }
  })
  return { keys, hidden, toggle, visible, showLegend, table }
}

const curveProp = { type: String as PropType<ChartCurve>, default: "smooth" as const }
const stackedProp = { type: Boolean, default: false }

/* Each chart's props (SFC defineProps takes them by name; it can't spread). */
export const lineChartProps = { ...seriesChartProps, curve: curveProp }
/** `stacked` piles the series into a total. */
export const areaChartProps = { ...seriesChartProps, curve: curveProp, stacked: stackedProp }
/** `stacked` splits one bar per x; `horizontal` lays bars along the y axis. */
export const barChartProps = { ...seriesChartProps, stacked: stackedProp, horizontal: { type: Boolean, default: false } }
