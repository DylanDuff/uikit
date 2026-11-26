/*
 * Builds the resolved palette from scripts/palette.config.mjs. Shared by the
 * generator (writes CSS + JSON) and the contrast check.
 */
import { clampToGamut, parseOklch } from "./color.mjs"
import {
  darkChroma,
  hueDarkLightness,
  hues,
  neutral,
  neutralDarkLightness,
  neutralDarkWeight,
  stops,
} from "../palette.config.mjs"

export { stops }
export const themes = ["light", "dark"]

/** Chromatic hues: { hue: { stop: { light, dark } } } as { l, c, h }. */
export function buildHues() {
  return Object.fromEntries(
    Object.entries(hues).map(([name, scale]) => {
      const light = Object.fromEntries(stops.map((stop) => [stop, parseOklch(scale[stop])]))
      const peakChroma = Math.max(...Object.values(light).map((color) => color.c))
      const shades = Object.fromEntries(
        stops.map((stop) => [
          stop,
          {
            light: light[stop],
            dark: clampToGamut({ l: hueDarkLightness[stop], c: peakChroma * darkChroma[stop], h: light[stop].h }),
          },
        ])
      )
      return [name, shades]
    })
  )
}

/** Neutral stops: { stop: { light, dark } } as { lightness, weight }. */
export function buildNeutral() {
  return Object.fromEntries(
    stops.map((stop) => [
      stop,
      {
        light: { lightness: neutral[stop].lightness, weight: neutral[stop].lightWeight },
        dark: { lightness: neutralDarkLightness[stop], weight: neutralDarkWeight[stop] },
      },
    ])
  )
}

/** Resolve a neutral stop for a given tint ({ hue, chroma }), as { l, c, h }. */
export function resolveNeutral({ lightness, weight }, tint = { hue: 0, chroma: 0 }) {
  return clampToGamut({ l: lightness, c: tint.chroma * weight, h: tint.hue })
}
