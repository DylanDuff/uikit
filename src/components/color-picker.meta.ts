import type { ColorChannel, ColorPickerSpace } from "@ui-sdk/vue/color-picker"
import { defineMeta } from "./meta"
import tokens from "../tokens/tokens.json"

/*
 * The ways the picker's number fields can write a colour, like Figma's
 * format dropdown. Each names the UI SDK space whose channels it edits;
 * `channels` empty means one text field (hex, or any CSS colour typed in).
 */
export interface ColorFieldFormat {
  label: string
  space: ColorPickerSpace
  channels: ColorChannel[]
}

export const colorFieldFormats = {
  hex: { label: "Hex", space: "srgb", channels: [] },
  rgb: { label: "RGB", space: "srgb", channels: ["red", "green", "blue"] },
  hsl: { label: "HSL", space: "hsl", channels: ["hue", "saturation", "lightness"] },
  hsb: { label: "HSB", space: "hsv", channels: ["hue", "saturation", "brightness"] },
} as const satisfies Record<string, ColorFieldFormat>

export type ColorFieldFormatName = keyof typeof colorFieldFormats

/** A preset: `color` is any CSS colour UI SDK can parse (not a var()). */
export interface ColorSwatch {
  value: string
  color: string
  label?: string
}

/**
 * The kit's hues as presets: each palette hue's 600 solid. UI SDK has to
 * parse a preset, so it's the light theme's hex rather than a var().
 */
export const paletteSwatches: ColorSwatch[] = Object.entries(tokens.palette.hues).map(([hue, stops]) => ({
  value: hue,
  color: stops["600"].light.hex,
  label: hue.charAt(0).toUpperCase() + hue.slice(1),
}))

const blue = paletteSwatches.find((swatch) => swatch.value === "blue")!.color

export const colorPickerMeta = defineMeta({
  name: "color-picker",
  label: "Fill",
  // Previews are named by aria-label; the picker is usually a bare field row.
  labelled: false,
  // popover: a field row (swatch, hex, opacity) that opens the panel. inline: the panel itself.
  variants: ["popover", "inline"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "popover", size: "md" },
  states: {
    default: { props: { defaultValue: blue } },
    translucent: { props: { defaultValue: `${blue}80` } },
    "no alpha": { props: { defaultValue: blue, alpha: false } },
    "round presets": { props: { defaultValue: blue, swatchShape: "round" } },
    "no presets": { props: { defaultValue: blue, swatches: [] } },
    disabled: { props: { defaultValue: blue, disabled: true } },
    "read only": { props: { defaultValue: blue, readOnly: true } },
  },
})

export type ColorPickerVariant = (typeof colorPickerMeta.variants)[number]
export type ColorPickerSize = (typeof colorPickerMeta.sizes)[number]

/** Controls inside the panel run a size smaller than the picker, like Figma's dense panel. */
export const panelControlSize = { sm: "sm", md: "sm", lg: "md" } as const satisfies Record<ColorPickerSize, ColorPickerSize>
