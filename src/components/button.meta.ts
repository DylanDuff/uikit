import { defineMeta } from "./meta"

export const buttonMeta = defineMeta({
  name: "button",
  variants: ["primary", "secondary", "ghost", "danger"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "primary", size: "md" },
})

export type ButtonVariant = (typeof buttonMeta.variants)[number]
export type ButtonSize = (typeof buttonMeta.sizes)[number]
