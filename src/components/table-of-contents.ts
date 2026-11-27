import { createParts } from "@ui-sdk/vue/primitive"
import { tableOfContents } from "../behaviours/table-of-contents"

/*
 * Parts of the table-of-contents primitive (src/behaviours), and the
 * entries UiTableOfContents renders: passed in as `items`, or read from
 * the headings in a content element by `itemsFromHeadings`.
 */
export const { Root: TocRoot, Link: TocLink, Indicator: TocIndicator } = createParts(tableOfContents, {
  root: "nav",
  link: "a",
  indicator: "span",
})

export interface TocItem {
  /** The heading's id: the link's target and the spy's value. */
  id: string
  label: string
  /** Entries nested under this one (h3s under an h2). */
  items?: TocItem[]
}

/** A heading's text as an id: lower case, words joined by hyphens. */
export function slugify(text: string): string {
  return (
    text
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  )
}

/** Its id, giving it one (from its text, unique in its document) if it has none. */
function headingId(heading: HTMLElement): string {
  if (heading.id) {
    return heading.id
  }
  const base = slugify(heading.textContent ?? "")
  let id = base
  for (let count = 2; heading.ownerDocument.getElementById(id); count++) {
    id = `${base}-${count}`
  }
  heading.id = id
  return id
}

const headingLevel = (heading: HTMLElement) =>
  Number(heading.getAttribute("aria-level") ?? heading.tagName.match(/^H(\d)$/)?.[1] ?? 2)

/*
 * Entries for the headings in `content` that match `selector`, nested by
 * level: a heading goes under the nearest earlier one of a higher level.
 * Headings without an id get one. `data-toc-label` overrides a heading's
 * text in the list; `data-toc-skip` leaves it out.
 */
export function itemsFromHeadings(content: ParentNode, selector: string): TocItem[] {
  const root: TocItem[] = []
  const stack: { level: number; items: TocItem[] }[] = [{ level: 0, items: root }]
  for (const heading of content.querySelectorAll<HTMLElement>(selector)) {
    if (heading.hasAttribute("data-toc-skip")) {
      continue
    }
    const level = headingLevel(heading)
    while (stack.length > 1 && stack[stack.length - 1].level >= level) {
      stack.pop()
    }
    const label = heading.dataset.tocLabel ?? heading.textContent?.trim() ?? ""
    const item: TocItem = { id: headingId(heading), label }
    stack[stack.length - 1].items.push(item)
    stack.push({ level, items: (item.items = []) })
  }
  return prune(root)
}

/** Drops empty `items` arrays, so leaves read as leaves. */
function prune(items: TocItem[]): TocItem[] {
  return items.map(({ items: children, ...item }) => (children?.length ? { ...item, items: prune(children) } : item))
}

/** Whether `id` is this entry or one nested anywhere under it. */
export function tocContains(item: TocItem, id: string | null): boolean {
  return !!id && (item.id === id || !!item.items?.some((child) => tocContains(child, id)))
}
