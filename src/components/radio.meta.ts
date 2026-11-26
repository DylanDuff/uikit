import { defineMeta } from "./meta"

const options = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly", description: "Two months free" },
]

export const radioMeta = defineMeta({
  name: "radio",
  variants: ["accent", "neutral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "accent", size: "md" },
  states: {
    default: { props: { items: options, defaultValue: "monthly" } },
    "none selected": { props: { items: options } },
    disabled: { props: { items: options, defaultValue: "monthly", disabled: true } },
    "read only": { props: { items: options, defaultValue: "yearly", readOnly: true } },
    invalid: { props: { items: options, invalid: true, error: "Choose a billing period." } },
  },
})

export type RadioVariant = (typeof radioMeta.variants)[number]
export type RadioSize = (typeof radioMeta.sizes)[number]
