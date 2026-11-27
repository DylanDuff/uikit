import { addDays, startOfMonth, todayDate } from "@ui-sdk/core/date"
import { defineMeta } from "./meta"

/*
 * Preview dates are relative to today, so the canvas always opens on the
 * current month with today marked.
 */
const today = todayDate()

export const calendarMeta = defineMeta({
  name: "calendar",
  label: "Date",
  // A calendar names itself by its month heading; no visible label slot.
  labelled: false,
  // card: a raised surface with a rim. plain: no frame, for popovers and panels.
  variants: ["card", "plain"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "card", size: "md" },
  states: {
    single: { props: { defaultValue: addDays(today, 3) } },
    range: { props: { mode: "range", defaultValue: [addDays(today, -2), addDays(today, 4)] } },
    "two months": { props: { mode: "range", months: 2, defaultValue: [addDays(today, 6), addDays(today, 30)] } },
    multiple: { props: { mode: "multiple", defaultValue: [addDays(today, -6), addDays(today, 1), addDays(today, 9)] } },
    unavailable: {
      props: { min: today, unavailable: [{ weekday: [0, 6] }, addDays(today, 2)], defaultValue: null },
    },
    "month select": { props: { captionLayout: "select", defaultValue: startOfMonth(today) } },
    disabled: { props: { disabled: true, defaultValue: addDays(today, 3) } },
    "read only": { props: { readOnly: true, defaultValue: addDays(today, 3) } },
  },
})

export type CalendarVariant = (typeof calendarMeta.variants)[number]
export type CalendarSize = (typeof calendarMeta.sizes)[number]
