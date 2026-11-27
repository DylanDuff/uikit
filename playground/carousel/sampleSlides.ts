/*
 * Sample slides for the Carousel section: drawn landscapes (SVG data URIs,
 * no network) and text cards.
 */

/** A drawn landscape: a sky gradient, a sun and two ridges, in one hue family. */
const landscape = (hue: number, sun: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="hsl(${hue} 70% 82%)"/><stop offset="1" stop-color="hsl(${hue + 30} 80% 92%)"/></linearGradient></defs><rect width="640" height="400" fill="url(#sky)"/><circle cx="${sun}" cy="150" r="46" fill="hsl(${hue + 50} 95% 96%)"/><path d="M0 270C90 200 170 210 250 250S420 170 520 210 640 240 640 240V400H0Z" fill="hsl(${hue + 10} 45% 62%)"/><path d="M0 330C120 280 220 300 330 320S520 270 640 300V400H0Z" fill="hsl(${hue - 10} 50% 42%)"/></svg>`
  )}`

export interface SamplePhoto {
  title: string
  src: string
}

export const samplePhotos: SamplePhoto[] = [
  { title: "Alpine lake at dawn", src: landscape(200, 460) },
  { title: "Dunes after sunset", src: landscape(20, 180) },
  { title: "Meadow in spring", src: landscape(110, 520) },
  { title: "Lavender hills", src: landscape(270, 320) },
  { title: "Coastal cliffs", src: landscape(180, 120) },
]

export interface SampleCard {
  title: string
  text: string
  tag: string
  tagVariant: "lime" | "blue" | "rose" | "yellow" | "cyan"
}

export const sampleCards: SampleCard[] = [
  { title: "Design tokens", text: "Colour, type and motion as plain custom properties.", tag: "Foundations", tagVariant: "blue" },
  { title: "Glass theme", text: "Translucent panels over a blurred backdrop.", tag: "New", tagVariant: "lime" },
  { title: "Charts", text: "Unovis charts that follow the kit's tokens.", tag: "Data", tagVariant: "cyan" },
  { title: "Motion presets", text: "One duration and curve per job, never raw values.", tag: "Foundations", tagVariant: "blue" },
  { title: "Toasts", text: "A Sonner-style stack you can swipe away.", tag: "Feedback", tagVariant: "rose" },
  { title: "Date wheel", text: "iOS-style drums for picking a date.", tag: "Inputs", tagVariant: "yellow" },
]
