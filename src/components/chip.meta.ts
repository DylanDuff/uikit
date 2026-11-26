import { defineMeta } from "./meta"

/** Hue colours shared by chips and status dots (chip.css maps each to its stops). */
export const hueColors = ["lime", "rose", "yellow", "cyan", "blue", "red"] as const
export type HueColor = (typeof hueColors)[number]

/*
 * Chip colours are variants: three neutrals (neutral: tertiary surface,
 * gray: muted surface, soft: muted surface + muted text) and the hues.
 * Sizes follow BoardUI's emphasis levels: sm caption (tags), md body
 * (statuses, deltas), lg body with more room (values).
 */
export const chipMeta = defineMeta({
  name: "chip",
  label: "Active",
  variants: ["neutral", "gray", "soft", ...hueColors],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "neutral", size: "md" },
  states: {
    default: {},
    "with dot": { props: { dot: true } },
    "with icon": { props: { icon: "check" } },
    pill: { props: { pill: true } },
    "pill with dot": { props: { pill: true, dot: true } },
  },
})

export type ChipVariant = (typeof chipMeta.variants)[number]
export type ChipSize = (typeof chipMeta.sizes)[number]
