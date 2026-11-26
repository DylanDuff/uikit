import { hueColors, type HueColor } from "./chip.meta"
import { defineMeta } from "./meta"

/** A soft placeholder portrait (playground only; no network). */
const portrait = (hue: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 70% 78%)"/><stop offset="1" stop-color="hsl(${hue + 40} 60% 52%)"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="26" r="11" fill="#fff" fill-opacity=".85"/><path d="M12 64c2-14 10-20 20-20s18 6 20 20" fill="#fff" fill-opacity=".85"/></svg>`
  )}`

export const samplePortraits = [portrait(20), portrait(200), portrait(140), portrait(280), portrait(330)]

export const avatarMeta = defineMeta({
  name: "avatar",
  label: "Ada Lovelace",
  // Colour of the initials tint; "auto" picks a hue from the name.
  variants: ["neutral", "auto", ...hueColors],
  sizes: ["xs", "sm", "md", "lg"],
  defaults: { variant: "neutral", size: "md" },
  states: {
    initials: { props: { name: "Ada Lovelace" } },
    image: { props: { name: "Ada Lovelace", src: samplePortraits[0] } },
    "broken image": { props: { name: "Ada Lovelace", src: "/missing-avatar.png" } },
    online: { props: { name: "Ada Lovelace", status: "lime", statusLabel: "Online" } },
    busy: { props: { name: "Ada Lovelace", src: samplePortraits[1], status: "red", statusLabel: "Busy" } },
  },
})

export type AvatarVariant = (typeof avatarMeta.variants)[number]
export type AvatarSize = (typeof avatarMeta.sizes)[number]

/** A stable hue for a name, so one person keeps one colour everywhere. */
export function avatarColorFor(name: string): HueColor {
  let hash = 0
  for (const character of name) {
    hash = (hash * 31 + character.charCodeAt(0)) | 0
  }
  return hueColors[Math.abs(hash) % hueColors.length]
}

/** Up to two initials (first and last word); one at the smallest sizes. */
export function initialsOf(name: string, count = 2) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const letters = words.length > 1 ? [words[0], words.at(-1)!] : words
  return letters
    .slice(0, count)
    .map((word) => word[0]!.toUpperCase())
    .join("")
}
