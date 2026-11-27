import { addDays, addYears, endOfMonth, todayDate } from "@ui-sdk/core/date"
import { defineMeta } from "./meta"

const today = todayDate()

export const dateWheelMeta = defineMeta({
  name: "date-wheel",
  label: "Birthday",
  // card: the wheels on a raised surface, like an iOS sheet. plain: no frame, for sheets and popovers.
  variants: ["card", "plain"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "card", size: "md" },
  states: {
    default: { props: { defaultValue: today } },
    // February: the days it lacks show greyed, and a scroll onto one settles back.
    "end of month": { props: { defaultValue: endOfMonth(`${today.slice(0, 4)}-02-01`) } },
    "min and max": { props: { defaultValue: today, min: addDays(today, -45), max: addYears(today, 1) } },
    "en-GB": { props: { defaultValue: today, locale: "en-GB" } },
    disabled: { props: { defaultValue: today, disabled: true } },
    "read only": { props: { defaultValue: today, readOnly: true } },
    // The playground draws wheels flat (provideWheelProjection); this shows the real 3D drum.
    "real 3D": { props: { defaultValue: today, projection: "3d" } },
  },
})

export type DateWheelVariant = (typeof dateWheelMeta.variants)[number]
export type DateWheelSize = (typeof dateWheelMeta.sizes)[number]
