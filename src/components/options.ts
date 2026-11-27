import type { IconName } from "./icons"

/**
 * An option for list components (select, combobox, menus, suggestions,
 * commands): a string, or a value + label with optional icon (before the
 * label), description (muted, after it), keyboard shortcut (on the right:
 * display text like "⌘K", or keys like "mod+k" where the list runs them,
 * as in the command palette) and keywords (extra words search matches).
 * Segmented controls and tabs also read `iconOnly` (show only the icon;
 * the label becomes its hidden accessible name) and `badge` (a count or
 * short label in a chip after the label). Command lists read `items`:
 * choosing the option opens them as a nested page.
 */
export type ListOption =
  | string
  | {
      value: string
      label: string
      disabled?: boolean
      icon?: IconName
      description?: string
      shortcut?: string
      keywords?: string[]
      iconOnly?: boolean
      badge?: string | number
      items?: ListEntry[]
    }

/** A divider between segments. */
export interface ListSeparator {
  type: "separator"
}

/** A segment of options, with an optional heading. */
export interface ListGroup {
  type: "group"
  label?: string
  items: ListOption[]
}

/** What a list's `items` accepts: options, separators and groups, in order. */
export type ListEntry = ListOption | ListSeparator | ListGroup

export interface NormalizedOption {
  value: string
  label: string
  disabled: boolean
  icon?: IconName
  description?: string
  shortcut?: string
  keywords?: string[]
  iconOnly?: boolean
  badge?: string | number
  items?: ListEntry[]
}

export interface NormalizedGroup {
  type: "group"
  label?: string
  items: NormalizedOption[]
  /** Built from consecutive loose options (not a group the caller wrote). */
  loose?: boolean
}

/** Entries in UI SDK's ListData shape: option objects, separators and groups. */
export type NormalizedEntry = NormalizedOption | ListSeparator | NormalizedGroup

const isSeparator = (entry: unknown): entry is ListSeparator =>
  typeof entry === "object" && entry !== null && (entry as { type?: string }).type === "separator"

const isGroup = <T>(entry: unknown): entry is { type: "group"; label?: string; items: T[] } =>
  typeof entry === "object" && entry !== null && (entry as { type?: string }).type === "group"

const normalizeOption = (item: ListOption): NormalizedOption =>
  typeof item === "string" ? { value: item, label: item, disabled: false } : { disabled: false, ...item }

/** Strings become { value, label } pairs so templates handle one shape. */
export const normalizeOptions = (items: readonly ListOption[]): NormalizedOption[] => items.map(normalizeOption)

/** Normalises options inside groups too; also UI SDK's `items` (ListData) shape. */
export const normalizeEntries = (entries: readonly ListEntry[]): NormalizedEntry[] =>
  entries.map((entry) => {
    if (isSeparator(entry)) {
      return entry
    }
    if (isGroup<ListOption>(entry)) {
      return { type: "group", label: entry.label, items: normalizeOptions(entry.items) }
    }
    return normalizeOption(entry as ListOption)
  })

/** A rendered segment: a group of options (heading optional) or a divider. */
export type ListSegment = NormalizedGroup | ListSeparator

/**
 * Entries as segments: consecutive loose options become one unlabelled
 * group, so templates only render groups and separators. Also valid as UI
 * SDK's `items` (ListData), so filtering keeps the same shape.
 */
export function toSegments(entries: readonly ListEntry[]): ListSegment[] {
  const segments: ListSegment[] = []
  for (const entry of normalizeEntries(entries)) {
    if (isSeparator(entry) || isGroup<NormalizedOption>(entry)) {
      segments.push(entry as ListSegment)
      continue
    }
    const last = segments.at(-1)
    if (last && !isSeparatorSegment(last) && last.loose) {
      last.items.push(entry as NormalizedOption)
    } else {
      segments.push({ type: "group", items: [entry as NormalizedOption], loose: true })
    }
  }
  return segments
}

/** All options across segments, e.g. to look up a label by value. */
export const flattenOptions = (entries: readonly ListEntry[]): NormalizedOption[] =>
  toSegments(entries).flatMap((segment) => (isGroup<NormalizedOption>(segment) ? segment.items : []))

export const isSeparatorSegment = (segment: ListSegment): segment is ListSeparator => segment.type === "separator"
