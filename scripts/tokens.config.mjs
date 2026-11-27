/*
 * Design token source of truth: palette, typography, spacing, radius and motion.
 * Edit here, then run `pnpm tokens` to regenerate src/css/tokens/palette.css,
 * src/css/tokens/scales.css, src/css/tokens/motion.css and src/tokens/tokens.json.
 *
 * ── Palette ────────────────────────────────────────────────────────────
 *
 * Stops have the same job in both themes (see docs/tokens.md):
 *   50 page bg · 100 muted surface · 200 tertiary surface/border ·
 *   300 strong border · 400 subtle text · 500 muted text/focus ·
 *   600 solid fill · 700 solid hover · 800 status text · 900/950 text
 * Light values are Tailwind v4's OKLCH palette (MIT). Dark values are
 * generated: lightness from neutralDarkLightness / hueDarkLightness, chroma = the hue's peak light
 * chroma × darkChroma, hue from the same light stop, clamped to sRGB.
 * Dark solids (600) sit at 55%: deep and vivid, with white text, so the
 * primary colour reads the same in both themes.
 */

export const stops = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"]

/**
 * Dark-theme lightness per stop (0..1) for neutrals, which carry the text
 * roles: 500 muted text and up must read on the #121212 page (50).
 */
export const neutralDarkLightness = {
  50: 0.182, 100: 0.225, 200: 0.27, 300: 0.33, 400: 0.52, 500: 0.62,
  600: 0.64, 700: 0.69, 800: 0.8, 900: 0.9, 950: 0.97,
}

/**
 * Dark-theme lightness per stop for coloured hues, which carry the solid
 * roles: 600 is a deep, vivid solid that takes white text (blue 5.18:1,
 * red 5.45:1) and 700 its slightly lighter hover. 800+ carry coloured text.
 */
export const hueDarkLightness = {
  50: 0.182, 100: 0.225, 200: 0.27, 300: 0.33, 400: 0.48, 500: 0.52,
  600: 0.55, 700: 0.57, 800: 0.8, 900: 0.9, 950: 0.97,
}

/**
 * Dark-theme chroma per stop, as a share of the hue's peak light chroma.
 * Values above 1 mean "as saturated as sRGB allows at this lightness"
 * (the generator clamps to gamut), so 400-800 stay vivid, not pastel.
 */
export const darkChroma = {
  50: 0.1, 100: 0.15, 200: 0.22, 300: 0.4, 400: 1.5, 500: 1.5,
  600: 1.5, 700: 1.5, 800: 1.5, 900: 0.35, 950: 0.12,
}

/**
 * Neutral scale. Hue comes from --ui-tint at runtime; chroma is
 * --ui-tint-chroma × weight. Light weights are modelled on Anthropic's warm
 * greys (strongest in the light greys); dark weights keep dark surfaces
 * nearly grey and give text a light touch.
 */
export const neutral = {
  50: { lightness: 0.985, lightWeight: 0.4 },
  100: { lightness: 0.97, lightWeight: 0.7 },
  200: { lightness: 0.922, lightWeight: 1 },
  300: { lightness: 0.87, lightWeight: 1 },
  400: { lightness: 0.708, lightWeight: 0.95 },
  500: { lightness: 0.54, lightWeight: 0.75 }, // Tailwind 55.6%; darkened so muted text stays AA on warm off-whites
  600: { lightness: 0.439, lightWeight: 0.5 },
  700: { lightness: 0.371, lightWeight: 0.38 },
  800: { lightness: 0.269, lightWeight: 0.27 },
  900: { lightness: 0.205, lightWeight: 0.19 },
  950: { lightness: 0.145, lightWeight: 0.15 },
}

export const neutralDarkWeight = {
  50: 0.2, 100: 0.25, 200: 0.3, 300: 0.35, 400: 0.45, 500: 0.5,
  600: 0.5, 700: 0.45, 800: 0.4, 900: 0.3, 950: 0.2,
}

/** Chromatic hues: Tailwind light values per stop. */
export const hues = {
  blue: {
    50: "oklch(97% 0.014 254.604)",
    100: "oklch(93.2% 0.032 255.585)",
    200: "oklch(88.2% 0.059 254.128)",
    300: "oklch(80.9% 0.105 251.813)",
    400: "oklch(70.7% 0.165 254.624)",
    500: "oklch(62.3% 0.214 259.815)",
    600: "oklch(54.6% 0.245 262.881)",
    700: "oklch(48.8% 0.243 264.376)",
    800: "oklch(42.4% 0.199 265.638)",
    900: "oklch(37.9% 0.146 265.522)",
    950: "oklch(28.2% 0.091 267.935)",
  },
  red: {
    50: "oklch(97.1% 0.013 17.38)",
    100: "oklch(93.6% 0.032 17.717)",
    200: "oklch(88.5% 0.062 18.334)",
    300: "oklch(80.8% 0.114 19.571)",
    400: "oklch(70.4% 0.191 22.216)",
    500: "oklch(63.7% 0.237 25.331)",
    600: "oklch(57.7% 0.245 27.325)",
    700: "oklch(50.5% 0.213 27.518)",
    800: "oklch(44.4% 0.177 26.899)",
    900: "oklch(39.6% 0.141 25.723)",
    950: "oklch(25.8% 0.092 26.042)",
  },
  lime: {
    50: "oklch(98.6% 0.031 120.757)",
    100: "oklch(96.7% 0.067 122.328)",
    200: "oklch(93.8% 0.127 124.321)",
    300: "oklch(89.7% 0.196 126.665)",
    400: "oklch(84.1% 0.238 128.85)",
    500: "oklch(76.8% 0.233 130.85)",
    600: "oklch(64.8% 0.2 131.684)",
    700: "oklch(53.2% 0.157 131.589)",
    800: "oklch(45.3% 0.124 130.933)",
    900: "oklch(40.5% 0.101 131.063)",
    950: "oklch(27.4% 0.072 132.109)",
  },
  yellow: {
    50: "oklch(98.7% 0.026 102.212)",
    100: "oklch(97.3% 0.071 103.193)",
    200: "oklch(94.5% 0.129 101.54)",
    300: "oklch(90.5% 0.182 98.111)",
    400: "oklch(85.2% 0.199 91.936)",
    500: "oklch(79.5% 0.184 86.047)",
    600: "oklch(68.1% 0.162 75.834)",
    700: "oklch(55.4% 0.135 66.442)",
    800: "oklch(47.6% 0.114 61.907)",
    900: "oklch(42.1% 0.095 57.708)",
    950: "oklch(28.6% 0.066 53.813)",
  },
  // Chip and status-dot colours (BoardUI's chip set).
  cyan: {
    50: "oklch(98.4% 0.019 200.873)",
    100: "oklch(95.6% 0.045 203.388)",
    200: "oklch(91.7% 0.08 205.041)",
    300: "oklch(86.5% 0.127 207.078)",
    400: "oklch(78.9% 0.154 211.53)",
    500: "oklch(71.5% 0.143 215.221)",
    600: "oklch(60.9% 0.126 221.723)",
    700: "oklch(52% 0.105 223.128)",
    800: "oklch(45% 0.085 224.283)",
    900: "oklch(39.8% 0.07 227.392)",
    950: "oklch(30.2% 0.056 229.695)",
  },
  rose: {
    50: "oklch(96.9% 0.015 12.422)",
    100: "oklch(94.1% 0.03 12.58)",
    200: "oklch(89.2% 0.058 10.001)",
    300: "oklch(81% 0.117 11.638)",
    400: "oklch(71.2% 0.194 13.428)",
    500: "oklch(64.5% 0.246 16.439)",
    600: "oklch(58.6% 0.253 17.585)",
    700: "oklch(51.4% 0.222 16.935)",
    800: "oklch(45.5% 0.188 13.697)",
    900: "oklch(41% 0.159 10.272)",
    950: "oklch(27.1% 0.105 12.094)",
  },
  purple: {
    50: "oklch(97.7% 0.014 308.299)",
    100: "oklch(94.6% 0.033 307.174)",
    200: "oklch(90.2% 0.063 306.703)",
    300: "oklch(82.7% 0.119 306.383)",
    400: "oklch(71.4% 0.203 305.504)",
    500: "oklch(62.7% 0.265 303.9)",
    600: "oklch(55.8% 0.288 302.321)",
    700: "oklch(49.6% 0.265 301.924)",
    800: "oklch(43.8% 0.218 303.724)",
    900: "oklch(38.1% 0.176 304.987)",
    950: "oklch(29.1% 0.149 302.717)",
  },
}

/* ── Typography ───────────────────────────────────────────────────────
 * Thirteen type styles (BoardUI's families), each a composite of size,
 * line height and tracking, generated in four weights.
 *
 * Sizes are a modular scale: size = baseSize × ratio^step, rounded to whole
 * px. Each style sits on a step; small styles use half steps and displays
 * quarter steps, because small text needs finer gaps than large text.
 * Change `ratio` or `baseSize` to re-tune every style at once.
 *
 * Line height = size × a multiplier that loosens from `leading.largest`
 * (top step) to `leading.smallest` (bottom step), snapped to `grid` px.
 * Tracking opens below the base step and tightens above it, in em per step.
 */
export const typography = {
  baseSize: 14,
  ratio: 1.2,
  grid: 2,
  leading: { smallest: 1.45, largest: 1.25 },
  tracking: { belowPerStep: -0.012, abovePerStep: -0.004 },
  styles: [
    { name: "large-title", step: 8.25, purpose: "Hero numerals and marketing-scale headings" },
    { name: "display-1", step: 7.5, purpose: "Full-page hero headings" },
    { name: "display-2", step: 6.75, purpose: "Large section heroes" },
    { name: "display-3", step: 5.75, purpose: "Prominent stats and page heroes" },
    { name: "display-4", step: 4.5, purpose: "Page titles; the largest style inside an app shell" },
    { name: "title-1", step: 3, purpose: "Card headline figures" },
    { name: "title-2", step: 2, purpose: "Section headings inside pages and panels" },
    { name: "title-3", step: 1.5, purpose: "Sub-section headings" },
    { name: "headline", step: 0.75, purpose: "Emphasised body copy and lead paragraphs" },
    { name: "body", step: 0, purpose: "Default UI text: labels, table cells, navigation" },
    { name: "body-2", step: -0.5, purpose: "Dense contexts: compact tables, secondary descriptions" },
    { name: "caption-1", step: -1, purpose: "Axis labels, unit suffixes, timestamps" },
    { name: "caption-2", step: -1.5, purpose: "The smallest legible annotations: badges, fine print" },
  ],
  /*
   * Typefaces. `tracking` adapts each style's tracking to the face:
   * letter-spacing = style tracking × scale + offset. Sans is the
   * reference. Serif keeps less of the display tightening and opens small
   * text a touch; Mono is fixed-pitch, so it ignores most of the scale.
   */
  fonts: {
    sans: {
      stack: ['"Geist"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      tracking: { scale: 1, offset: 0 },
    },
    serif: {
      stack: ['"Geist Serif"', "ui-serif", "Georgia", "serif"],
      tracking: { scale: 0.6, offset: 0.004 },
    },
    mono: {
      stack: ['"Geist Mono"', "ui-monospace", '"SF Mono"', "Menlo", "monospace"],
      tracking: { scale: 0.25, offset: -0.01 },
    },
  },
  weights: { regular: 400, medium: 500, semibold: 600, bold: 700 },
}

/* ── Spacing ──────────────────────────────────────────────────────────
 * --ui-space-{n} = n × unit px (in rem). `px` is a 1px hairline step.
 */
export const space = {
  unit: 4,
  steps: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24],
}

/* ── Radius ───────────────────────────────────────────────────────────
 * In px; `full` is a pill.
 */
export const radius = { none: 0, xs: 2, sm: 4, md: 8, lg: 12, xl: 16, "2xl": 20, "3xl": 24, full: 9999 }

/* ── Motion ───────────────────────────────────────────────────────────
 * Built like typography: a few primitive scales (durations, easings) and a
 * family of presets, one per job, that combine them. Presets share one
 * ease-out family and one duration scale, so they feel related; each is
 * tuned to how often it's seen and what it's for. Values follow Emil
 * Kowalski's guidance (aiforui.dev animate / choreograph skills): UI stays
 * under 300ms, enters and exits ease out (never ease-in), exits are
 * quicker than entrances (about half), staggers are 30-80ms per item and
 * under ~300ms in total, hover uses plain `ease` (standard), loops are linear.
 *
 * Easings are cubic-bezier() points [x1, y1, x2, y2], a CSS keyword, or a
 * spring. A spring is a damped spring's shape as linear(), normalised so it
 * has come to rest (within 0.1%) at 100%: the transition's duration is its
 * time to rest, so any duration works. `bounce` is how far it overshoots
 * (damping ratio = 1 - bounce, as in Motion); 0 settles without
 * overshoot, keep it under 0.3.
 */
export const motion = {
  durations: {
    instant: { ms: 100, purpose: "The quickest exits: tooltips leaving" },
    fast: { ms: 150, purpose: "Hover, press and small popups" },
    normal: { ms: 200, purpose: "Toggles, menus and selects" },
    moderate: { ms: 250, purpose: "Dialogs, indicators sliding, panels expanding" },
    slow: { ms: 350, purpose: "Content revealing on the page" },
    slower: { ms: 500, purpose: "Drawers and sheets travelling the whole viewport" },
  },
  easings: {
    linear: { keyword: "linear", purpose: "Constant speed: spinners, progress sweeps" },
    standard: { keyword: "ease", purpose: "CSS `ease`: a gentle in-and-out for hover and colour" },
    out: { bezier: [0.23, 1, 0.32, 1], purpose: "The default. Strong ease-out for entering, exiting and responding" },
    "in-out": { bezier: [0.77, 0, 0.175, 1], purpose: "Moving between two places already on screen" },
    drawer: { bezier: [0.32, 0.72, 0, 1], purpose: "iOS-style sheet curve for long travel" },
    "spring-smooth": { spring: { bounce: 0 }, purpose: "Physical, no overshoot: drags released, size changes" },
    spring: { spring: { bounce: 0.14 }, purpose: "A slight overshoot (about 0.5%): shape morphs, menus" },
    "spring-bouncy": { spring: { bounce: 0.3 }, purpose: "Visible bounce, rare moments only: success, drag-to-dismiss" },
  },
  /*
   * Presets: `duration` and `exit` name a duration step, or give ms where a
   * preset is tuned off the scale (morph, loops); `stagger` is the
   * per-item delay in ms for lists entering one after another. Loops set
   * `loop`: their duration is a period, not a UI duration.
   */
  presets: {
    hover: { easing: "standard", duration: "fast", purpose: "Hover tints, link underlines, colour changes" },
    press: { easing: "out", duration: "fast", purpose: "Press feedback on buttons and pressable surfaces" },
    toggle: { easing: "out", duration: "normal", purpose: "Switches, checkboxes, radios: state flips" },
    tooltip: { easing: "out", duration: "fast", exit: "instant", purpose: "Tooltips and hover cards" },
    popover: { easing: "out", duration: "normal", exit: "fast", purpose: "Dropdowns, selects, comboboxes, popovers" },
    dialog: { easing: "out", duration: "moderate", exit: "fast", purpose: "Modals and their backdrop" },
    drawer: { easing: "drawer", duration: "slower", exit: "slow", stagger: 30, purpose: "Off-canvas menus and sheets; their links stagger in" },
    expand: { easing: "out", duration: "moderate", purpose: "Accordions, disclosures, sidebars collapsing" },
    move: { easing: "in-out", duration: "moderate", purpose: "Indicators and elements travelling on screen" },
    count: { easing: "spring-smooth", duration: "moderate", purpose: "Digits rolling to a new value: UiNumber (NumberFlow)" },
    swap: { easing: "spring-smooth", duration: "moderate", exit: "fast", purpose: "Labels sliding out as new ones slide in, and the box resizing to fit: tooltip content (Copy to Copied)" },
    reveal: { easing: "out", duration: "slow", stagger: 50, purpose: "Content entering the page: lists, cards, scroll reveals" },
    // A collapsing spring rests later than an expanding one, so morph's exit is the longer phase.
    morph: { easing: "spring", duration: 300, exit: 420, stagger: 15, purpose: "Shapes that spring between sizes: the morph menu" },
    // Toasts entering, restacking, fanning out and snapping back from a swipe; a slight spring like morph.
    toast: { easing: "spring", duration: 400, exit: "normal", purpose: "Toasts entering, restacking and leaving; released swipes" },
    // A hanging label swinging back upright once a drag stops: the slider's value tooltip. Settles visibly, so off the UI scale.
    sway: { easing: "spring-bouncy", duration: 700, purpose: "Hanging labels swinging back upright after a drag: the slider value tooltip" },
    spin: { easing: "linear", duration: 700, loop: true, purpose: "Spinners" },
    pulse: { easing: "out", duration: 2000, loop: true, purpose: "Live status dots, attention pulses" },
    shimmer: { easing: "in-out", duration: 1400, loop: true, purpose: "Indeterminate progress, skeleton sweeps" },
  },
}
