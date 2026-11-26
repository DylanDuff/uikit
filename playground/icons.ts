/*
 * Playground toolbar icons, drawn on a 16px grid: 1.5px strokes with round
 * caps and joins, no fills, so they inherit `currentColor` and match the
 * type weight of the toolbar.
 */
export interface IconShape {
  /** Stroked path data. */
  paths: string[]
  /** Stroked circles as [cx, cy, r]. */
  circles?: [number, number, number][]
}

export const icons = {
  minus: { paths: ["M4 8h8"] },
  plus: { paths: ["M8 4v8", "M4 8h8"] },
  // Four corner brackets around the content: "fit everything in view".
  fit: { paths: ["M2.75 5.75v-3h3", "M10.25 2.75h3v3", "M13.25 10.25v3h-3", "M5.75 13.25h-3v-3"] },
  sun: {
    paths: [
      "M8 1.75v1.25",
      "M8 13v1.25",
      "M1.75 8h1.25",
      "M13 8h1.25",
      "M3.58 3.58l.88.88",
      "M11.54 11.54l.88.88",
      "M3.58 12.42l.88-.88",
      "M11.54 4.46l.88-.88",
    ],
    circles: [[8, 8, 2.75]],
  },
  // Crescent: an outer arc with a smaller inner arc cut out.
  moon: { paths: ["M13.25 9.6A5.5 5.5 0 1 1 6.4 2.75a4.25 4.25 0 0 0 6.85 6.85Z"] },
} satisfies Record<string, IconShape>

export type IconName = keyof typeof icons
