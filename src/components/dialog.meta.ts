import { defineMeta } from "./meta"

/*
 * UiDialog: sizes set the centred dialog's width (a sheet always spans the
 * screen). Presentations: `auto` is a centred dialog on wide screens and a
 * bottom sheet below 48rem (`compactQuery`); `dialog` and `sheet` force one.
 */
export const dialogMeta = defineMeta({
  name: "dialog",
  variants: ["default"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "default", size: "md" },
  states: { default: {} },
})

export const dialogPresentations = ["auto", "dialog", "sheet"] as const

export type DialogSize = (typeof dialogMeta.sizes)[number]
export type DialogPresentationSetting = (typeof dialogPresentations)[number]
