import type { ListEntry, ListOption } from "@uikit/components/options"
import type { ComponentMeta } from "@uikit/components/meta"
import { pages, type CanvasPage, type CanvasSectionEntry } from "../pages"

/*
 * The search palette's index of the canvas: every page and every section,
 * built from pages.ts so a new section is searchable as soon as it's
 * placed. Command values say what to do:
 *   page:<page>               open the page
 *   section:<page>/<section>  open its page and centre the section
 *   browse:<page>             a nested page: "Show <page>", then its sections
 * Pages are browsed into rather than opened, so the palette can list a
 * page's sections; the page list (top left) opens them directly.
 */
export type SearchTarget =
  | { kind: "page"; page: CanvasPage }
  | { kind: "section"; page: CanvasPage; section: CanvasSectionEntry; meta?: ComponentMeta }

type SearchOption = Exclude<ListOption, string>

const targets = new Map<string, SearchTarget>()

const pageValue = (page: CanvasPage) => `page:${page.id}`
const sectionValue = (page: CanvasPage, section: CanvasSectionEntry) => `section:${page.id}/${section.id}`

/** The meta of a component section (componentSection in pages.ts passes it to VariantGrid). */
const metaOf = (section: CanvasSectionEntry) => section.props?.meta as ComponentMeta | undefined

function pageOption(page: CanvasPage): SearchOption {
  return { value: pageValue(page), label: page.title, icon: page.icon, keywords: ["page"] }
}

/** Search also matches the section's id, its header pickers and its variants. */
function sectionOption(page: CanvasPage, section: CanvasSectionEntry): SearchOption {
  const meta = metaOf(section)
  return {
    value: sectionValue(page, section),
    label: section.title,
    icon: page.icon,
    keywords: [section.id, ...Object.keys(section.controls ?? {}), ...(meta?.variants ?? [])],
  }
}

for (const page of pages) {
  targets.set(pageValue(page), { kind: "page", page })
  targets.set(`browse:${page.id}`, { kind: "page", page })
  for (const section of page.sections) {
    targets.set(sectionValue(page, section), { kind: "section", page, section, meta: metaOf(section) })
  }
}

/** What a command value points at; undefined for one no longer on the canvas (an old recent). */
export const targetOf = (value: string | null | undefined) => (value ? targets.get(value) : undefined)

/** Pages to browse into: the whole page first, then its sections. */
const browseItems: SearchOption[] = pages.map((page) => ({
  value: `browse:${page.id}`,
  label: page.title,
  icon: page.icon,
  description: `${page.sections.length} sections`,
  items: [
    { ...pageOption(page), label: `Show ${page.title}`, icon: "arrow-right" },
    { type: "group", label: "Sections", items: page.sections.map((section) => sectionOption(page, section)) },
  ],
}))

/** Searched while typing: pages (to browse into), then each page's sections under its name. */
export const searchItems: ListEntry[] = [
  { type: "group", label: "Pages", items: browseItems },
  ...pages.map(
    (page): ListEntry => ({ type: "group", label: page.title, items: page.sections.map((section) => sectionOption(page, section)) })
  ),
]

/** The first page while the search is empty: recently opened, then pages to browse. */
export function emptyItems(recent: readonly string[]): ListEntry[] {
  const recentItems = recent.flatMap((value) => {
    const target = targetOf(value)
    if (!target) {
      return []
    }
    return [
      target.kind === "page"
        ? pageOption(target.page)
        : { ...sectionOption(target.page, target.section), description: target.page.title },
    ]
  })
  return [
    ...(recentItems.length ? [{ type: "group" as const, label: "Recent", items: recentItems }] : []),
    { type: "group", label: "Pages", items: browseItems },
  ]
}
