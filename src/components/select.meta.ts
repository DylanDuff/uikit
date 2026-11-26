import { defineMeta } from "./meta"
import type { ListEntry } from "./options"

const roles: ListEntry[] = [
  { value: "viewer", label: "Viewer", icon: "eye", shortcut: "⌘1" },
  { value: "editor", label: "Editor", icon: "pencil", shortcut: "⌘2" },
  { value: "admin", label: "Admin", icon: "shield", shortcut: "⌘3" },
  { type: "separator" },
  { type: "group", label: "Restricted", items: [{ value: "owner", label: "Owner", icon: "key", shortcut: "⌘4", disabled: true }] },
]

export const selectMeta = defineMeta({
  name: "select",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    placeholder: { props: { items: roles, placeholder: "Choose a role" } },
    selected: { props: { items: roles, defaultValue: "editor" } },
    disabled: { props: { items: roles, defaultValue: "editor", disabled: true } },
    "read only": { props: { items: roles, defaultValue: "editor", readOnly: true } },
    invalid: { props: { items: roles, placeholder: "Choose a role", invalid: true, error: "Pick a role." } },
  },
})

export type SelectVariant = (typeof selectMeta.variants)[number]
export type SelectSize = (typeof selectMeta.sizes)[number]
