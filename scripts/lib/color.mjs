/*
 * Dependency-free OKLCH colour maths for the palette scripts.
 * Colours are { l, c, h } with l in 0..1.
 */

/** Parse `oklch(97% 0.014 254.6)` (the only form the palette uses). */
export function parseOklch(text) {
  const match = text.match(/oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*\)/)
  if (!match) {
    throw new Error(`Unsupported colour: ${text}`)
  }
  return { l: Number(match[1]) / 100, c: Number(match[2]), h: Number(match[3]) }
}

export function formatOklch({ l, c, h }) {
  return `oklch(${round(l * 100, 2)}% ${round(c, 4)} ${round(h, 3)})`
}

const round = (value, places) => Number(value.toFixed(places))

/** OKLCH -> linear sRGB (may fall outside 0..1 when out of gamut). */
export function toLinearSrgb({ l, c, h }) {
  const hue = (h * Math.PI) / 180
  const a = c * Math.cos(hue)
  const b = c * Math.sin(hue)
  const long = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const medium = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const short = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ]
}

export function inGamut(color, tolerance = 1e-4) {
  return toLinearSrgb(color).every((channel) => channel >= -tolerance && channel <= 1 + tolerance)
}

/** Reduce chroma (keeping lightness and hue) until the colour fits sRGB. */
export function clampToGamut(color) {
  if (inGamut(color)) {
    return color
  }
  let low = 0
  let high = color.c
  for (let step = 0; step < 24; step++) {
    const middle = (low + high) / 2
    if (inGamut({ ...color, c: middle })) {
      low = middle
    } else {
      high = middle
    }
  }
  return { ...color, c: low }
}

const encode = (channel) => {
  const clamped = Math.min(1, Math.max(0, channel))
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055
}

export function toHex(color) {
  return `#${toLinearSrgb(color)
    .map((channel) => Math.round(encode(channel) * 255).toString(16).padStart(2, "0"))
    .join("")}`
}

/** WCAG 2 relative luminance. */
export function luminance(color) {
  const [red, green, blue] = toLinearSrgb(color).map((channel) => Math.min(1, Math.max(0, channel)))
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

/** WCAG 2 contrast ratio between two colours. */
export function contrast(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((x, y) => y - x)
  return (lighter + 0.05) / (darker + 0.05)
}

/** OKLCH -> gamma-encoded sRGB channels in 0..1 (the space browsers composite alpha in). */
export function toSrgb(color) {
  return toLinearSrgb(color).map(encode)
}

const decode = (channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)

/** Paint `top` (sRGB channels) at `alpha` over the opaque `bottom`. */
export function compositeSrgb(top, alpha, bottom) {
  return top.map((channel, index) => channel * alpha + bottom[index] * (1 - alpha))
}

/** WCAG 2 contrast ratio between two opaque gamma-encoded sRGB colours. */
export function srgbContrast(first, second) {
  const lum = (rgb) => {
    const [red, green, blue] = rgb.map(decode)
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }
  const [lighter, darker] = [lum(first), lum(second)].sort((x, y) => y - x)
  return (lighter + 0.05) / (darker + 0.05)
}
