import { defineMeta } from "./meta"

export const inputMeta = defineMeta({
  name: "input",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    empty: { props: { placeholder: "you@example.com" } },
    filled: { props: { defaultValue: "ada@example.com" } },
    "prefix icon": { props: { icon: "search", placeholder: "Search…" } },
    clearable: { props: { icon: "search", clearable: true, defaultValue: "Design tokens" } },
    "with description": { props: { placeholder: "you@example.com", description: "We'll never share it." } },
    disabled: { props: { defaultValue: "ada@example.com", disabled: true } },
    "read only": { props: { defaultValue: "ada@example.com", readOnly: true } },
    invalid: { props: { defaultValue: "ada@", invalid: true, error: "Enter a full email address." } },
  },
})

export type InputVariant = (typeof inputMeta.variants)[number]
export type InputSize = (typeof inputMeta.sizes)[number]
