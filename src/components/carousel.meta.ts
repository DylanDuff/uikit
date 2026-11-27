import { defineMeta } from "./meta"

/*
 * Carousel: a scroll-snap track drawn entirely in CSS. Variants are the
 * layout: single (one rounded slide per view), peek (several slides, the
 * next one showing at the edge) and bleed (edge to edge, no rounding,
 * markers over the slides). Sizes scale the buttons and markers
 * (sm → caption-1, md → body, lg → headline). States switch the generated
 * controls on and off.
 */
export const carouselMeta = defineMeta({
  name: "carousel",
  label: "Featured",
  variants: ["single", "peek", "bleed"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "single", size: "md" },
  states: {
    default: {},
    "markers only": { props: { buttons: false } },
    "buttons only": { props: { markers: false } },
    "no controls": { props: { buttons: false, markers: false } },
  },
})

export type CarouselVariant = (typeof carouselMeta.variants)[number]
export type CarouselSize = (typeof carouselMeta.sizes)[number]
