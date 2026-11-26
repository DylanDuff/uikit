import { defineMeta } from "./meta"

const faq = [
  {
    value: "billing",
    title: "How Does Billing Work?",
    content: "Plans bill at the start of each month for every active seat. Seats added mid-month are prorated.",
  },
  {
    value: "plans",
    title: "Can I Change Plans Later?",
    content: "Yes. Upgrades apply right away; downgrades take effect at the end of the billing period.",
  },
  {
    value: "data",
    title: "What Happens to My Data If I Cancel?",
    content: "You can export everything for 30 days, then it's deleted for good.",
  },
]

const settings = [
  { value: "profile", title: "Profile", description: "Name, photo and email", icon: "user", content: "Edit how you appear to your team." },
  { value: "security", title: "Security", description: "Two-factor sign-in and sessions", icon: "shield", content: "Turn on two-factor sign-in and review active sessions." },
  { value: "keys", title: "API Keys", description: "Managed by your workspace owner", icon: "key", disabled: true, content: "" },
]

export const accordionMeta = defineMeta({
  name: "accordion",
  // Previews are the accordions themselves; there's no field label.
  labelled: false,
  label: "FAQ",
  variants: ["divided", "contained", "separated"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "divided", size: "md" },
  states: {
    default: { props: { items: faq, defaultValue: ["billing"] } },
    "plus indicator": { props: { items: faq, defaultValue: ["plans"], indicator: "plus" } },
    "icons + description": { props: { items: settings, defaultValue: ["profile"], multiple: true } },
    "all closed": { props: { items: faq } },
  },
})

export type AccordionVariant = (typeof accordionMeta.variants)[number]
export type AccordionSize = (typeof accordionMeta.sizes)[number]
