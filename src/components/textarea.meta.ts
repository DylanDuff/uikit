import { defineMeta } from "./meta"

const notes = "Leave it with the concierge.\nThe buzzer is broken, so please call on arrival."

export const textareaMeta = defineMeta({
  name: "textarea",
  label: "Delivery Notes",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    empty: { props: { placeholder: "Add notes for the driver…" } },
    filled: { props: { defaultValue: notes } },
    "auto resize": { props: { autoResize: true, placeholder: "Type a few lines: it grows, then scrolls." } },
    "with description": { props: { placeholder: "Add notes for the driver…", description: "Shown to the driver only." } },
    disabled: { props: { defaultValue: notes, disabled: true } },
    "read only": { props: { defaultValue: notes, readOnly: true } },
    invalid: { props: { defaultValue: "Hi", invalid: true, error: "Add at least 10 characters." } },
  },
})

export type TextareaVariant = (typeof textareaMeta.variants)[number]
export type TextareaSize = (typeof textareaMeta.sizes)[number]
