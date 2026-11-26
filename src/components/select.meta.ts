import { defineMeta } from "./meta"

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
  { value: "owner", label: "Owner", disabled: true },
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
