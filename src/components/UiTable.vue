<script setup lang="ts" generic="Row extends Record<string, unknown>">
import { computed, useId, type PropType } from "vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/table.css"
import "../css/components/scrollbar.css"

export interface TableColumn {
  /** The row field this column shows, and its cell slot: `#cell-<key>`. */
  key: string
  label: string
  /** Numbers and amounts align end; actions usually too. */
  align?: "start" | "center" | "end"
  /** Any CSS width, e.g. "40%" or "3rem". */
  width?: string
  /** Visually hide the header (still read by screen readers), e.g. for a checkbox or actions column. */
  hideLabel?: boolean
  /** The header becomes a sort button. */
  sortable?: boolean
  /** What to sort by, when the field's value isn't it (e.g. minutes for "12 min ago"). */
  sortValue?: (row: never) => unknown
}

export interface TableSort {
  key: string
  direction: "ascending" | "descending"
}

/*
 * A data table: a native <table> styled by table.css, for rows of
 * components (avatars, chips, status dots, meters, checkboxes, buttons).
 * - `columns` define the header and which row field each cell shows; a
 *   `#cell-<key>` slot ({ row, value, index }) renders that cell instead,
 *   and `#head-<key>` a header.
 * - Sortable columns make their header a button (aria-sort on the th):
 *   ascending → descending → unsorted. The state is `v-model:sort`
 *   ({ key, direction } or null); numbers compare numerically, text by
 *   locale with numeric parts.
 * - `title` heads the table in a header bar (it names the table), with a
 *   `#toolbar` slot at its end for filters and actions. Without a visible
 *   title, name the table with aria-label.
 * - `selected` (row keys) gives those rows [data-selected].
 */
const props = defineProps({
  ...themeProps,
  columns: { type: Array as PropType<TableColumn[]>, required: true },
  rows: { type: Array as PropType<Row[]>, required: true },
  rowKey: { type: String, default: "id" },
  title: { type: String, default: undefined },
  /** plain: rules between rows; card: a bordered, rounded panel with a tinted header row. */
  variant: { type: String as PropType<"plain" | "card">, default: "card" },
  density: { type: String as PropType<"compact" | "default" | "comfortable">, default: "comfortable" },
  striped: { type: Boolean, default: false },
  selected: { type: Array as PropType<unknown[]>, default: () => [] },
  /** Shown in place of rows when there are none (e.g. everything filtered out). */
  emptyText: { type: String, default: "No results" },
})

const sort = defineModel<TableSort | null>("sort", { default: null })

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })
function compare(a: unknown, b: unknown) {
  if (typeof a === "number" && typeof b === "number") {
    return a - b
  }
  return collator.compare(String(a ?? ""), String(b ?? ""))
}

const sortedRows = computed(() => {
  const current = sort.value
  const column = current && props.columns.find((candidate) => candidate.key === current.key)
  if (!current || !column) {
    return props.rows
  }
  const valueOf = (row: Row) => (column.sortValue ? (column.sortValue as (row: Row) => unknown)(row) : row[column.key])
  const direction = current.direction === "ascending" ? 1 : -1
  return [...props.rows].sort((a, b) => compare(valueOf(a), valueOf(b)) * direction)
})

function toggleSort(key: string) {
  const current = sort.value
  if (current?.key !== key) {
    sort.value = { key, direction: "ascending" }
  } else if (current.direction === "ascending") {
    sort.value = { key, direction: "descending" }
  } else {
    sort.value = null
  }
}

const ariaSort = (key: string) => (sort.value?.key === key ? sort.value.direction : undefined)
const sortIcon = (key: string) =>
  sort.value?.key !== key ? "chevrons-up-down" : sort.value.direction === "ascending" ? "chevron-up" : "chevron-down"

const titleId = useId()
</script>

<template>
  <div class="ui-table-wrap" :data-variant="variant" :data-density="density" :data-theme="theme">
    <div v-if="title || $slots.toolbar" class="ui-table-header">
      <span v-if="title" :id="titleId" class="ui-table-title">{{ title }}</span>
      <div v-if="$slots.toolbar" class="ui-table-toolbar"><slot name="toolbar" /></div>
    </div>
    <div class="ui-table-scroll ui-scrollbar">
      <table
        class="ui-table"
        :data-striped="striped || undefined"
        :aria-labelledby="title ? titleId : undefined"
      >
        <colgroup>
          <col v-for="column in columns" :key="column.key" :style="column.width ? { width: column.width } : undefined" />
        </colgroup>
        <thead>
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              scope="col"
              :data-align="column.align"
              :aria-sort="column.sortable ? ariaSort(column.key) : undefined"
              :class="{ 'ui-table-hidden-label': column.hideLabel && !$slots[`head-${column.key}`] }"
            >
              <slot :name="`head-${column.key}`" :column="column">
                <button
                  v-if="column.sortable"
                  type="button"
                  class="ui-table-sort"
                  :data-sorted="sort?.key === column.key || undefined"
                  @click="toggleSort(column.key)"
                >
                  {{ column.label }}<UiIcon :name="sortIcon(column.key)" />
                </button>
                <template v-else>{{ column.label }}</template>
              </slot>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, index) in sortedRows"
            :key="String(row[rowKey] ?? index)"
            :data-selected="selected.includes(row[rowKey]) || undefined"
          >
            <td v-for="column in columns" :key="column.key" :data-align="column.align">
              <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]" :index="index">
                {{ row[column.key] }}
              </slot>
            </td>
          </tr>
          <tr v-if="!sortedRows.length" class="ui-table-empty">
            <td :colspan="columns.length">{{ emptyText }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
