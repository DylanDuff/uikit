<script setup lang="ts">
import type { PropType } from "vue"
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
} from "@ui-sdk/vue/calendar"
import { calendarMeta, type CalendarSize, type CalendarVariant } from "./calendar.meta"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/calendar.css"
import "../css/components/button.css"

/*
 * A month grid: UI SDK's Calendar (keyboard grid, today, min/max,
 * unavailable dates, single / multiple / range selection) with a header of
 * previous and next buttons around the month heading. `months` shows that
 * many grids side by side. `captionLayout="select"` swaps the heading for
 * month and year selects, for dates far away like birthdays (the heading
 * stays, visually hidden, so month changes are still announced).
 * Other attrs (mode, value, defaultValue, v-model:value, v-model:month, min,
 * max, unavailable, locale, weekStartsOn, weekdayFormat, disabled, readOnly,
 * @value-change…) go to Calendar.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  variant: { type: String as PropType<CalendarVariant>, default: calendarMeta.defaults.variant },
  size: { type: String as PropType<CalendarSize>, default: calendarMeta.defaults.size },
  /** How many months show side by side. */
  months: { type: Number, default: 1 },
  /** Six week rows in every month, so the calendar never changes height. */
  fixedWeeks: { type: Boolean, default: true },
  /** "heading" names the month; "select" adds month and year selects. */
  captionLayout: { type: String as PropType<"heading" | "select">, default: "heading" },
})
</script>

<template>
  <Calendar
    :data-theme="theme"
    v-bind="$attrs"
    :months="months"
    :fixed-weeks="fixedWeeks"
    class="ui-calendar"
    :data-variant="variant"
    :data-size="size"
  >
    <div class="ui-calendar-header">
      <CalendarPrevious class="ui-button ui-calendar-nav" data-variant="ghost" :data-size="size" data-icon-only>
        <UiIcon name="chevron-left" />
      </CalendarPrevious>
      <CalendarHeading :class="['ui-calendar-heading', { 'ui-visually-hidden': captionLayout === 'select' }]" />
      <div v-if="captionLayout === 'select'" class="ui-calendar-selects">
        <span v-for="(part, index) in [CalendarMonthSelect, CalendarYearSelect]" :key="index" class="ui-calendar-select">
          <component :is="part" class="ui-calendar-select-input" />
          <UiIcon name="chevron-down" />
        </span>
      </div>
      <CalendarNext class="ui-button ui-calendar-nav" data-variant="ghost" :data-size="size" data-icon-only>
        <UiIcon name="chevron-right" />
      </CalendarNext>
    </div>
    <div class="ui-calendar-months">
      <CalendarGrid v-for="offset in months" :key="offset" :offset="offset - 1" class="ui-calendar-grid">
        <CalendarWeekdays v-slot="{ index }">
          <CalendarWeekday :index="index" class="ui-calendar-weekday" />
        </CalendarWeekdays>
        <CalendarWeeks v-slot="{ cell }">
          <CalendarDay v-slot="{ state }" :value="cell.date" class="ui-calendar-day">
            <span class="ui-calendar-day-label">{{ state.label }}</span>
          </CalendarDay>
        </CalendarWeeks>
      </CalendarGrid>
    </div>
  </Calendar>
</template>
