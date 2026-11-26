import { defineMeta } from "./meta"

export const switchMeta = defineMeta({
  name: "switch",
  variants: ["accent", "neutral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "accent", size: "md" },
  states: {
    off: {},
    on: { props: { defaultChecked: true } },
    disabled: { props: { defaultChecked: true, disabled: true } },
    "read only": { props: { defaultChecked: true, readOnly: true } },
    invalid: { props: { invalid: true, error: "Turn this on to continue." } },
  },
})

export type SwitchVariant = (typeof switchMeta.variants)[number]
export type SwitchSize = (typeof switchMeta.sizes)[number]
