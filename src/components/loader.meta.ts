import { defineMeta } from "./meta"

/*
 * Loader looks (each one SVG whose own shapes animate), sizes and the
 * colours previews can show. `tone` picks the colour: currentColor by
 * default so a loader takes the colour of the text or button it sits in.
 */
export const loaderMeta = defineMeta({
  name: "loader",
  label: "Loading",
  labelled: false,
  variants: ["ring", "arc", "spokes", "dots", "bars", "pulse", "matrix", "sweep", "spiral"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "ring", size: "md" },
  states: {
    current: {},
    accent: { props: { tone: "accent" } },
    muted: { props: { tone: "muted" } },
  },
})

export type LoaderVariant = (typeof loaderMeta.variants)[number]
export type LoaderSize = (typeof loaderMeta.sizes)[number]
export const loaderTones = ["current", "accent", "muted"] as const
export type LoaderTone = (typeof loaderTones)[number]
