/** An option for list components (select, combobox): a string, or value + label. */
export type ListOption = string | { value: string; label: string; disabled?: boolean }

export interface NormalizedOption {
  value: string
  label: string
  disabled: boolean
}

/** Strings become { value, label } pairs so templates handle one shape. */
export const normalizeOptions = (items: readonly ListOption[]): NormalizedOption[] =>
  items.map((item) =>
    typeof item === "string" ? { value: item, label: item, disabled: false } : { disabled: false, ...item }
  )
