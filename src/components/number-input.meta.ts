import { defineMeta } from "./meta"

export const numberInputMeta = defineMeta({
  name: "number-input",
  label: "Quantity",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    default: { props: { defaultValue: 2, min: 0, max: 99 } },
    "at minimum": { props: { defaultValue: 0, min: 0, max: 99 } },
    empty: { props: { placeholder: "0", min: 0 } },
    "stacked steppers": { props: { defaultValue: 8, min: 0, steppers: "stacked" } },
    currency: {
      props: { defaultValue: 49.5, min: 0, step: 0.5, format: { style: "currency", currency: "USD" } },
    },
    scrub: { props: { defaultValue: 40, min: 0, max: 100, scrub: true, description: "Drag the label to change it." } },
    disabled: { props: { defaultValue: 2, disabled: true } },
    invalid: { props: { defaultValue: 0, min: 0, invalid: true, error: "Add at least one." } },
  },
})

export type NumberInputVariant = (typeof numberInputMeta.variants)[number]
export type NumberInputSize = (typeof numberInputMeta.sizes)[number]
