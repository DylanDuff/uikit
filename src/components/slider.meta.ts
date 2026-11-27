import { defineMeta } from "./meta"

export const sliderMeta = defineMeta({
  name: "slider",
  variants: ["accent", "neutral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "accent", size: "md" },
  states: {
    default: { props: { defaultValue: 40 } },
    range: { props: { defaultValue: [25, 75] } },
    // The value hangs under the thumb and sways as it's dragged.
    tooltip: { props: { defaultValue: 40, tooltip: true, showValue: false } },
    "tooltip range": { props: { defaultValue: [25, 75], tooltip: true, showValue: false } },
    disabled: { props: { defaultValue: 40, disabled: true } },
    "read only": { props: { defaultValue: 40, readOnly: true } },
  },
})

export type SliderVariant = (typeof sliderMeta.variants)[number]
export type SliderSize = (typeof sliderMeta.sizes)[number]
