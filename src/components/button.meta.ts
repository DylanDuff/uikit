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
    "icon start": { props: { iconStart: "plus" } },
    "icon end": { props: { iconEnd: "arrow-right" } },
    // Square, icon only; the label becomes the hidden accessible name.
    "icon only": { props: { icon: "plus" } },
  },
})

export type ButtonVariant = (typeof buttonMeta.variants)[number]
export type ButtonSize = (typeof buttonMeta.sizes)[number]
