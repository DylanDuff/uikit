import type { IconName } from "./icons"

/*
 * Breadcrumb data and the collapse rule, shared by UiBreadcrumb and its
 * parts. The last item is the current page.
 */
export interface BreadcrumbItem {
  label: string
  /** Where the crumb goes. The current page may leave it out. */
  href?: string
  /** Shown before the label. */
  icon?: IconName
  /** Show only the icon; the label becomes its hidden name and tooltip. */
  iconOnly?: boolean
}

/** The separator variants and the icon each draws between crumbs. */
export const separatorIcons = {
  chevron: "chevron-right",
  slash: "slash",
  arrow: "arrow-right",
  dot: "dot",
} as const satisfies Record<string, IconName>

/** A crumb, or the collapsed run of crumbs behind the ellipsis menu. */
export type BreadcrumbSegment =
  | { type: "item"; item: BreadcrumbItem; current: boolean }
  | { type: "overflow"; items: BreadcrumbItem[] }

export interface CollapseRule {
  /** Collapse once the trail has more crumbs than this (0 never collapses). */
  max: number
  /** Crumbs kept before the ellipsis. */
  before: number
  /** Crumbs kept after it, the current page included. */
  after: number
}

/**
 * Splits a trail into the crumbs shown and the run hidden in the ellipsis
 * menu. Collapsing only happens when it hides at least two crumbs: an
 * ellipsis standing in for one crumb saves no room.
 */
export function toSegments(items: BreadcrumbItem[], { max, before, after }: CollapseRule): BreadcrumbSegment[] {
  const crumb = (item: BreadcrumbItem, index: number): BreadcrumbSegment => ({
    type: "item",
    item,
    current: index === items.length - 1,
  })
  const hidden = items.length - before - after
  if (!max || items.length <= max || hidden < 2) {
    return items.map(crumb)
  }
  const end = items.length - after
  return [
    ...items.slice(0, before).map(crumb),
    { type: "overflow", items: items.slice(before, end) },
    ...items.slice(end).map((item, index) => crumb(item, end + index)),
  ]
}
