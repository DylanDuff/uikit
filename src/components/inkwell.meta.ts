import { defineMeta } from "./meta"
import tokens from "../tokens/tokens.json"

/** One inkwell per palette hue, filled with its 600 solid. */
export const paletteInkwells = Object.keys(tokens.palette.hues).map((hue) => ({ value: hue, color: `var(--ui-${hue}-600)` }))

export const inkwellMeta = defineMeta({
  name: "inkwell",
  label: "Colour",
  // Previews show the swatches alone; the group is named by aria-label.
  labelled: false,
  variants: ["glossy", "flat"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "glossy", size: "md" },
  states: {
    default: { props: { items: paletteInkwells, defaultValue: "blue" } },
    square: { props: { items: paletteInkwells, defaultValue: "blue", shape: "square" } },
    "none selected": { props: { items: paletteInkwells } },
    "disabled item": { props: { items: paletteInkwells.map((hue, index) => ({ ...hue, disabled: index === 2 })), defaultValue: "blue" } },
    disabled: { props: { items: paletteInkwells, defaultValue: "blue", disabled: true } },
  },
})

export type InkwellVariant = (typeof inkwellMeta.variants)[number]
export type InkwellSize = (typeof inkwellMeta.sizes)[number]

/** Swatch outline, independent of variant: a round bead or a chip-radius square. */
export const inkwellShapes = ["round", "square"] as const
export type InkwellShape = (typeof inkwellShapes)[number]
