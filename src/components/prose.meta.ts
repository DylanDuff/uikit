import { defineMeta } from "./meta"

/*
 * Prose: long-form rich text. Sizes set the running text (sm body 14px,
 * md headline 16px, lg title-3 18px) and move every heading with it.
 * One look, so one variant. Its preview is a whole document, so the
 * playground shows it in its own section (ProseSection) rather than a
 * variant grid.
 */
export const proseMeta = defineMeta({
  name: "prose",
  variants: ["default"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "default", size: "md" },
  states: {
    default: {},
  },
})

export type ProseSize = (typeof proseMeta.sizes)[number]
