import { defineMeta } from "./meta"

/*
 * Table of contents: variants draw the current-entry indicator.
 * - rail: a hairline down the list, the current entry marked by an
 *   accent bar sliding along it.
 * - highlight: no rail; a muted pill slides behind the current entry.
 * Its preview needs an article to spy on, so the playground shows it in
 * its own section (TableOfContentsSection) rather than a variant grid.
 */
export const tableOfContentsMeta = defineMeta({
  name: "toc",
  label: "On this page",
  variants: ["rail", "highlight"],
  sizes: ["sm", "md"],
  defaults: { variant: "rail", size: "md" },
  states: {
    default: {},
  },
})

export type TableOfContentsVariant = (typeof tableOfContentsMeta.variants)[number]
export type TableOfContentsSize = (typeof tableOfContentsMeta.sizes)[number]
