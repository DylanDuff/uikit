import { hueColors } from "./chip.meta"
import { defineMeta } from "./meta"

export const statusDotMeta = defineMeta({
  name: "status-dot",
  label: "Online",
  // Previews show the dot alone, named by aria-label.
  labelled: false,
  variants: ["neutral", ...hueColors],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "neutral", size: "md" },
  states: {
    default: {},
    pulse: { props: { pulse: true } },
  },
})

export type StatusDotVariant = (typeof statusDotMeta.variants)[number]
export type StatusDotSize = (typeof statusDotMeta.sizes)[number]
