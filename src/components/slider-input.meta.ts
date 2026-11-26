import { defineMeta } from "./meta"

export const sliderInputMeta = defineMeta({
  name: "slider-input",
  label: "Opacity",
  variants: ["outline", "filled", "primary"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    default: { props: { defaultValue: 64 } },
    percent: { props: { defaultValue: 0.64, max: 1, step: 0.01, format: { style: "percent" } } },
    "fine step": { props: { defaultValue: 1.5, max: 4, step: 0.1, description: "Arrow keys step 0.1." } },
    disabled: { props: { defaultValue: 64, disabled: true } },
    "read only": { props: { defaultValue: 64, readOnly: true } },
    invalid: { props: { defaultValue: 0, invalid: true, error: "Can't be fully transparent." } },
  },
})

export type SliderInputVariant = (typeof sliderInputMeta.variants)[number]
export type SliderInputSize = (typeof sliderInputMeta.sizes)[number]
