import { defineMeta } from "./meta"

export const progressMeta = defineMeta({
  name: "progress",
  label: "Storage",
  variants: ["accent", "neutral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "accent", size: "md" },
  states: {
    default: { props: { value: 40 } },
    indeterminate: { props: { value: null } },
    complete: { props: { value: 100 } },
    meter: {
      props: { meter: true, value: 7.2, max: 10, format: (value: number) => `${value} of 10 GB`, warning: 8, critical: 9.5 },
    },
    "meter warning": {
      props: {
        meter: true,
        value: 19,
        max: 20,
        format: (value: number) => `${value} of 20`,
        warning: 18,
        critical: 20,
        description: "Add seats before inviting more teammates.",
      },
    },
    "meter critical": { props: { meter: true, value: 96, format: { style: "percent" }, warning: 80, critical: 95 } },
  },
})

export type ProgressVariant = (typeof progressMeta.variants)[number]
export type ProgressSize = (typeof progressMeta.sizes)[number]
