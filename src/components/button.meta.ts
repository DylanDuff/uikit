import { defineMeta, pendingForever } from "./meta"

export const buttonMeta = defineMeta({
  name: "button",
  variants: ["primary", "secondary", "ghost", "danger"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "primary", size: "md" },
  states: {
    default: {},
    pending: { props: { onClick: pendingForever }, press: true },
    disabled: { props: { disabled: true } },
    "focusable disabled": { props: { disabled: true, focusableWhenDisabled: true } },
    invalid: { props: { "aria-invalid": "true" } },
    link: { asLink: true },
  },
})

export type ButtonVariant = (typeof buttonMeta.variants)[number]
export type ButtonSize = (typeof buttonMeta.sizes)[number]
