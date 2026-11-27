import type { BreadcrumbItem } from "./breadcrumb"
import { defineMeta } from "./meta"

/** Sample trails for previews (the playground's links go nowhere). */
export const sampleTrail: BreadcrumbItem[] = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#" },
  { label: "Website", href: "#" },
  { label: "Settings" },
]

const withIcons: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: "home", iconOnly: true },
  { label: "Documents", href: "#", icon: "folder" },
  { label: "Report.pdf", icon: "file" },
]

export const longTrail: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: "home", iconOnly: true },
  { label: "Workspace", href: "#" },
  { label: "Projects", href: "#" },
  { label: "Website", href: "#" },
  { label: "Design", href: "#" },
  { label: "Settings" },
]

const truncated: BreadcrumbItem[] = [
  { label: "Home", href: "#" },
  { label: "Quarterly planning and roadmap reviews", href: "#" },
  { label: "Notes from the October offsite" },
]

export const breadcrumbMeta = defineMeta({
  name: "breadcrumb",
  labelled: false,
  // The separator drawn between crumbs; the #separator slot replaces it.
  variants: ["chevron", "slash", "arrow", "dot"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "chevron", size: "md" },
  states: {
    default: { props: { items: sampleTrail } },
    icons: { props: { items: withIcons } },
    collapsed: { props: { items: longTrail, maxItems: 4 } },
    truncated: { props: { items: truncated } },
    "compact (collapse)": { props: { items: longTrail, presentation: "compact" } },
    "compact (back)": { props: { items: longTrail, presentation: "compact", compact: "back" } },
  },
})

export type BreadcrumbVariant = (typeof breadcrumbMeta.variants)[number]
export type BreadcrumbSize = (typeof breadcrumbMeta.sizes)[number]
