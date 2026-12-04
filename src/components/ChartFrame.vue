<script setup lang="ts">
import { ref, type PropType } from "vue"
import { useChartDuration, useTouchScrub, type ChartKey } from "./chart"
import "../css/layers.css"
import "../css/components/chart.css"

export interface ChartTable {
  columns: string[]
  rows: string[][]
}

/*
 * The frame every chart renders in (chart.css): an optional header (title,
 * description, an #actions slot for filters), the legend, the plot, and a
 * visually hidden table of the same numbers for screen readers. The
 * legend's items are buttons that switch a series off and on (`toggle`);
 * the chart keeps each series' colour, so the rest never repaint. The
 * #legend slot replaces the list (a heatmap's scale). The
 * plot gets touch scrubbing and the Unovis transition length, passed to
 * the default slot as `duration`.
 */
defineProps({
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  /** plain: sits in its container; card: a bordered, rounded panel. */
  variant: { type: String as PropType<"plain" | "card">, default: "card" },
  /** Legend items; values (e.g. donut shares) show after the names. */
  keys: { type: Array as PropType<(ChartKey & { value?: string })[]>, default: () => [] },
  hidden: { type: Array as PropType<string[]>, default: () => [] },
  legend: { type: Boolean, default: true },
  table: { type: Object as PropType<ChartTable>, required: true },
  /** Names the chart when there is no visible title. */
  label: { type: String, default: undefined },
})

defineEmits<{ toggle: [key: string] }>()

const plot = ref<HTMLElement>()
const duration = useChartDuration(plot)
useTouchScrub(plot)
</script>

<template>
  <figure class="ui-chart" :data-variant="variant" :aria-label="title ? undefined : label">
    <figcaption v-if="title || description || $slots.actions" class="ui-chart-header">
      <div class="ui-chart-heading">
        <span v-if="title" class="ui-chart-title">{{ title }}</span>
        <span v-if="description" class="ui-chart-description">{{ description }}</span>
      </div>
      <div v-if="$slots.actions" class="ui-chart-actions"><slot name="actions" /></div>
    </figcaption>
    <div ref="plot" class="ui-chart-plot" aria-hidden="true">
      <slot :duration="duration" />
    </div>
    <slot name="legend">
      <ul v-if="legend && keys.length" class="ui-chart-legend">
        <li v-for="item in keys" :key="item.key">
          <button
            type="button"
            class="ui-chart-legend-item"
            :aria-pressed="!hidden.includes(item.key)"
            @click="$emit('toggle', item.key)"
          >
            <span class="ui-chart-swatch" :style="{ '--ui-chart-swatch': item.color }" />
            <span class="ui-chart-legend-label">{{ item.label }}</span>
            <span v-if="item.value" class="ui-chart-legend-value">{{ item.value }}</span>
          </button>
        </li>
      </ul>
    </slot>
    <table class="ui-visually-hidden">
      <caption v-if="title">{{ title }}</caption>
      <thead>
        <tr><th v-for="column in table.columns" :key="column" scope="col">{{ column }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in table.rows" :key="index">
          <td v-for="(cell, column) in row" :key="column">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </figure>
</template>
