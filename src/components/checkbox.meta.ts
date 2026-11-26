import { defineMeta } from "./meta"

export const checkboxMeta = defineMeta({
  name: "checkbox",
  variants: ["accent", "neutral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "accent", size: "md" },
  states: {
    unchecked: {},
    checked: { props: { defaultChecked: true } },
    indeterminate: { props: { defaultChecked: "indeterminate" } },
    disabled: { props: { defaultChecked: true, disabled: true } },
    "read only": { props: { defaultChecked: true, readOnly: true } },
    invalid: { props: { invalid: true, error: "Accept to continue." } },
  },
})

export type CheckboxVariant = (typeof checkboxMeta.variants)[number]
export type CheckboxSize = (typeof checkboxMeta.sizes)[number]
