import { defineMeta } from "./meta"

/*
 * One meta for the segmented control and the tab bar: they share the
 * segments core (segments.css), so they share variants, sizes and preview
 * states. Each component sets its own default variant (segmented: pill,
 * tabs: underline).
 */
const views = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "board", label: "Board" },
]

export const segmentsMeta = defineMeta({
  name: "segments",
  label: "View",
  labelled: false,
  variants: ["pill", "underline", "underline-primary"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "pill", size: "md" },
  states: {
    default: { props: { items: views, defaultValue: "list" } },
    icons: {
      props: {
        items: [
          { value: "light", label: "Light", icon: "sun" },
          { value: "dark", label: "Dark", icon: "moon" },
        ],
        defaultValue: "light",
      },
    },
    "disabled item": {
      props: { items: [...views.slice(0, 2), { ...views[2], disabled: true }], defaultValue: "grid" },
    },
  },
})

export type SegmentVariant = (typeof segmentsMeta.variants)[number]
export type SegmentSize = (typeof segmentsMeta.sizes)[number]
