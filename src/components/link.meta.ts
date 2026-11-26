import { defineMeta } from "./meta"

// Previews need a target so they render as real, focusable links.
const preview = { href: "#" }

export const linkMeta = defineMeta({
  name: "link",
  variants: ["accent", "neutral", "muted"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "accent", size: "md" },
  states: {
    default: { props: preview },
    "icon start": { props: { ...preview, iconStart: "file" } },
    "icon end": { props: { ...preview, iconEnd: "arrow-right" } },
    "icon both": { props: { ...preview, iconStart: "file", iconEnd: "arrow-right" } },
    disabled: { props: { ...preview, disabled: true } },
  },
})

export type LinkVariant = (typeof linkMeta.variants)[number]
export type LinkSize = (typeof linkMeta.sizes)[number]
