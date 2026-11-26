import { defineMeta } from "./meta"
import type { ListEntry } from "./options"

const frameworks: ListEntry[] = [
  { type: "group", label: "Vue", items: [{ value: "nuxt", label: "Nuxt" }] },
  { type: "separator" },
  {
    type: "group",
    label: "React",
    items: [
      { value: "next", label: "Next.js" },
      { value: "remix", label: "Remix", disabled: true },
    ],
  },
  { type: "separator" },
  {
    type: "group",
    label: "Other",
    items: [
      { value: "sveltekit", label: "SvelteKit" },
      { value: "astro", label: "Astro" },
    ],
  },
]

export const comboboxMeta = defineMeta({
  name: "combobox",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    empty: { props: { items: frameworks, placeholder: "Search frameworks…" } },
    selected: { props: { items: frameworks, defaultValue: "nuxt" } },
    disabled: { props: { items: frameworks, defaultValue: "nuxt", disabled: true } },
    invalid: { props: { items: frameworks, placeholder: "Search frameworks…", invalid: true, error: "Pick a framework." } },
  },
})

export type ComboboxVariant = (typeof comboboxMeta.variants)[number]
export type ComboboxSize = (typeof comboboxMeta.sizes)[number]
