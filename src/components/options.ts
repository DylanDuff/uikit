import type { IconName } from "./icons"

/**
 * An option for list components (select, combobox, menus): a string, or a
 * value + label with optional icon (shown before the label) and keyboard
 * shortcut (shown on the right, e.g. "⌘K").
 */
export type ListOption =
  | string
  | { value: string; label: string; disabled?: boolean; icon?: IconName; shortcut?: string }

export interface NormalizedOption {
  value: string
  label: string
  disabled: boolean
  icon?: IconName
  shortcut?: string
}

/** Strings become { value, label } pairs so templates handle one shape. */
export const normalizeOptions = (items: readonly ListOption[]): NormalizedOption[] =>
  items.map((item) =>
    typeof item === "string" ? { value: item, label: item, disabled: false } : { disabled: false, ...item }
  )
