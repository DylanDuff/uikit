import type { PropType } from "vue"

/*
 * The kit's icon set, drawn on a 16px grid: 1.5px strokes with round caps
 * and joins, no fills, so icons inherit `currentColor`. Used by components
 * (check, dash, chevron) and the playground. This is the single source for every icon: edit a drawing
 * here and it changes everywhere; the playground Icons page shows them all.
 * Render with UiIcon.
 */
export interface IconShape {
  /** Stroked path data. */
  paths: string[]
  /** Stroked circles as [cx, cy, r]. */
  circles?: [number, number, number][]
}

export const icons = {
  minus: { paths: ["M4 8h8"] },
  // Checkbox tick and indeterminate dash; drawn heavier by the checkbox.
  check: { paths: ["M3.75 8.25l2.75 2.75 5.75-6"] },
  dash: { paths: ["M4.5 8h7"] },
  "chevron-down": { paths: ["M4.5 6.25 8 9.75l3.5-3.5"] },
  "chevron-up": { paths: ["M4.5 9.75 8 6.25l3.5 3.5"] },
  // Sortable table headers: unsorted.
  "chevrons-up-down": { paths: ["M5.5 6 8 3.5 10.5 6", "M5.5 10 8 12.5 10.5 10"] },
  // Textarea resize grip: two diagonals with round (capsule) caps.
  "resize-grip": { paths: ["M12.5 5.5 5.5 12.5", "M12.5 9.5 9.5 12.5"] },
  // Browser frame toolbar.
  "chevron-left": { paths: ["M9.75 4.5 6.25 8l3.5 3.5"] },
  "chevron-right": { paths: ["M6.25 4.5 9.75 8l-3.5 3.5"] },
  refresh: { paths: ["M12.75 8a4.75 4.75 0 1 1-1.4-3.36", "M11.75 2.5v2.25H9.5"] },
  lock: { paths: ["M4.25 7.25h7.5v6h-7.5Z", "M5.75 7.25V5.5a2.25 2.25 0 0 1 4.5 0v1.75"] },
  share: { paths: ["M8 1.75v7.5", "M5.25 4.5 8 1.75l2.75 2.75", "M5.5 6.75H4.25v6.5h7.5v-6.5H10.5"] },
  list: { paths: ["M3.25 4.75h9.5", "M3.25 8h9.5", "M3.25 11.25h9.5"] },
  // Site header and off-canvas menu.
  menu: { paths: ["M2.75 5.75h10.5", "M2.75 10.25h10.5"] },
  "arrow-right": { paths: ["M3.25 8h9.5", "M8.75 4 12.75 8l-4 4"] },
  // Sidebar navigation and its collapse toggle.
  home: { paths: ["M2.75 7.25 8 2.75l5.25 4.5", "M4.25 6.25v7h7.5v-7"] },
  inbox: { paths: ["M2.25 8.75h3.25l1 1.75h3l1-1.75h3.25", "M3.75 3.25h8.5l1.5 5.5v4H2.25v-4Z"] },
  folder: {
    paths: ["M2.25 4.25c0-.55.45-1 1-1h3.25l1.5 1.5h4.75c.55 0 1 .45 1 1v6.5c0 .55-.45 1-1 1h-9.5c-.55 0-1-.45-1-1Z"],
  },
  chart: { paths: ["M2.75 13.25h10.5", "M4.75 13v-4.5", "M8 13V4", "M11.25 13V6.5"] },
  "panel-left": {
    paths: ["M3.25 2.75h9.5c.28 0 .5.22.5.5v9.5c0 .28-.22.5-.5.5h-9.5a.5.5 0 0 1-.5-.5v-9.5c0-.28.22-.5.5-.5Z", "M6.25 2.75v10.5"],
  },
  // Code block copy button.
  copy: {
    paths: [
      "M5.75 5.25V3.5c0-.97.78-1.75 1.75-1.75h5c.97 0 1.75.78 1.75 1.75v5c0 .97-.78 1.75-1.75 1.75h-1.75",
      "M3.5 5.75h5c.97 0 1.75.78 1.75 1.75v5c0 .97-.78 1.75-1.75 1.75h-5c-.97 0-1.75-.78-1.75-1.75v-5c0-.97.78-1.75 1.75-1.75Z",
    ],
  },
  // Token and command items.
  file: { paths: ["M4.25 1.75h4.5l3 3v9.5h-7.5Z", "M8.75 1.75v3h3"] },
  user: { paths: ["M3 14.25c.5-2.75 2.5-4.25 5-4.25s4.5 1.5 5 4.25"], circles: [[8, 5.25, 2.75]] },
  sliders: {
    paths: ["M2.75 5h1.5", "M7.75 5h5.5", "M2.75 11h5.5", "M11.75 11h1.5"],
    circles: [[6, 5, 1.75], [10, 11, 1.75]],
  },
  // Input pieces: prefix icon and clear button.
  search: { paths: ["m10.25 10.25 3.5 3.5"], circles: [[7, 7, 4.5]] },
  x: { paths: ["m4.5 4.5 7 7", "m11.5 4.5-7 7"] },
  // Menu item icons.
  eye: {
    paths: ["M1.75 8S4 3.75 8 3.75 14.25 8 14.25 8 12 12.25 8 12.25 1.75 8 1.75 8Z"],
    circles: [[8, 8, 1.75]],
  },
  pencil: { paths: ["M10.5 2.75l2.75 2.75-7.5 7.5H3v-2.75l7.5-7.5Z", "M9 4.25l2.75 2.75"] },
  shield: { paths: ["M8 1.75l5 1.75v4c0 3-2.25 5-5 6.75-2.75-1.75-5-3.75-5-6.75v-4l5-1.75Z"] },
  key: { paths: ["M7.25 8.75l6-6", "M11.25 4.75l1.5 1.5", "M9.75 6.25l1.25 1.25"], circles: [[5.25, 10.75, 2.5]] },
  plus: { paths: ["M8 4v8", "M4 8h8"] },
  // Colour picker eyedropper: bulb, collar and a barrel down to the tip.
  pipette: {
    paths: ["M9.5 4.25 11 2.75a1.59 1.59 0 0 1 2.25 2.25l-1.5 1.5", "M8.5 3.75l3.75 3.75", "M9.75 5 4 10.75v1.25L2.75 13.25", "M11 6.25 5.25 12H4"],
  },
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

/**
 * Icon props shared by buttons and links (rendered by IconLabel): an icon
 * before and/or after the label, or `icon` alone for an icon-only control
 * whose label is kept for screen readers but hidden. Spread into a
 * component's defineProps.
 */
const iconName = String as PropType<IconName>
export const iconLabelProps = { icon: iconName, iconStart: iconName, iconEnd: iconName }
