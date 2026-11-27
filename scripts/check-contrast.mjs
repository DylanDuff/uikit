/*
 * Asserts WCAG contrast for semantic colour pairs in every theme (light,
 * dark, glass), at the default (untinted) neutrals and at the warm ivory
 * tint. Resolves semantic.css through the same palette builder the
 * generator uses. Glass is translucent, so each pair is measured over the
 * worst backdrops, pure black and pure white put through the glass
 * backdrop filter, and the lower ratio is reported: panels (glassPanels) are composited straight over the
 * backdrop, other translucent fills over a surface panel over it.
 * Run with `pnpm check:contrast`; exits non-zero if a required pair fails.
 */
import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { clampToGamut, compositeSrgb, parseOklch, srgbContrast, toSrgb } from "./lib/color.mjs"
import { buildHues, buildNeutral, resolveNeutral } from "./lib/palette.mjs"
import { hues as hueSource } from "./tokens.config.mjs"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const read = (path) => readFileSync(resolve(root, path), "utf8")

/** `--ui-name: value;` declarations, whitespace collapsed. */
function declarations(css) {
  return Object.fromEntries(
    [...css.matchAll(/--ui-([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.replace(/\s+/g, " ").trim()])
  )
}

/** Rule blocks as [selector, declarations], comments stripped. */
function rules(css) {
  return [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => [
    selector.replace(/\s+/g, " ").trim(),
    declarations(body),
  ])
}

const glassSelector = '[data-theme="glass"]'
const semanticRules = rules(read("src/css/tokens/semantic.css"))
const semantic = Object.assign({}, ...semanticRules.filter(([selector]) => selector !== glassSelector).map(([, values]) => values))
const glass = Object.assign({}, ...semanticRules.filter(([selector]) => selector === glassSelector).map(([, values]) => values))
const primitives = declarations(read("src/css/tokens/primitives.css"))
const hues = buildHues()
const neutral = buildNeutral()

const themes = ["light", "dark", "glass"]
/** The palette (colour scheme) each theme runs on: glass is a material on light. */
const schemeOf = (theme) => (theme === "glass" ? "light" : theme)
/** Glass roles that stand on the backdrop itself; every other translucent role sits on a surface panel. */
const glassPanels = new Set(["surface", "surface-raised", "surface-pane"])
const black = [0, 0, 0]
const white = [1, 1, 1]
/* Glass panels filter their backdrop (--ui-backdrop): contrast(c) then brightness(b), per sRGB channel. */
const glassFilter = (channel) =>
  Math.min(1, Math.max(0, ((channel - 0.5) * Number(glass["glass-contrast"]) + 0.5) * Number(glass["glass-brightness"])))
const backdrops = { light: [white], dark: [black], glass: [black, white].map((rgb) => rgb.map(glassFilter)) }

const tints = {
  untinted: { hue: 0, chroma: 0, baseLightness: 1 },
  "warm ivory": { hue: parseOklch(hueSource.yellow["300"]).h, chroma: 0.0135, baseLightness: 0.982 },
}

const opaque = (color) => ({ rgb: toSrgb(color), alpha: 1 })

/** Resolve a token name (without --ui-) to { rgb, alpha } for a theme and tint. */
function resolveToken(name, theme, tint) {
  const scheme = schemeOf(theme)
  if (name === "white" || name === "neutral-0") {
    return { rgb: white, alpha: 1 }
  }
  if (name === "black" || name === "neutral-1000") {
    return { rgb: black, alpha: 1 }
  }
  if (name === "base") {
    return scheme === "light"
      ? opaque(clampToGamut({ l: tint.baseLightness, c: tint.chroma * 0.4, h: tint.hue }))
      : resolveToken("neutral-50", theme, tint)
  }
  const stop = name.match(/^([a-z]+)-(\d+)$/)
  if (stop && stop[1] === "neutral") {
    return opaque(resolveNeutral(neutral[stop[2]][scheme], tint))
  }
  if (stop && hues[stop[1]]) {
    return opaque(hues[stop[1]][stop[2]][scheme])
  }
  const value = (theme === "glass" ? glass[name] : undefined) ?? semantic[name] ?? primitives[name]
  if (!value) {
    throw new Error(`Unknown token --ui-${name}`)
  }
  return resolveValue(value, theme, tint)
}

function resolveValue(value, theme, tint) {
  const pair = value.match(/^light-dark\(var\(--ui-([\w-]+)\), var\(--ui-([\w-]+)\)\)$/)
  if (pair) {
    return resolveToken(schemeOf(theme) === "light" ? pair[1] : pair[2], theme, tint)
  }
  const single = value.match(/^var\(--ui-([\w-]+)\)$/)
  if (single) {
    return resolveToken(single[1], theme, tint)
  }
  const translucent = value.match(/^color-mix\(in oklab, var\(--ui-([\w-]+)\) ([\d.]+)%, transparent\)$/)
  if (translucent) {
    const color = resolveToken(translucent[1], theme, tint)
    return { ...color, alpha: color.alpha * (Number(translucent[2]) / 100) }
  }
  throw new Error(
    `Can't resolve "${value}": use var(), light-dark(var(), var()) or color-mix(in oklab, var() N%, transparent)`
  )
}

/** A background as painted over `backdrop` (opaque sRGB channels). */
function paint(name, theme, tint, backdrop) {
  const { rgb, alpha } = resolveToken(name, theme, tint)
  if (alpha >= 1) {
    return rgb
  }
  const under = glassPanels.has(name) ? backdrop : paint("surface", theme, tint, backdrop)
  return compositeSrgb(rgb, alpha, under)
}

/** The lowest contrast of `foreground` on `background` over the theme's backdrops. */
function ratio(foreground, background, theme, tint) {
  return Math.min(
    ...backdrops[theme].map((backdrop) => {
      const under = paint(background, theme, tint, backdrop)
      const { rgb, alpha } = resolveToken(foreground, theme, tint)
      return srgbContrast(compositeSrgb(rgb, alpha, under), under)
    })
  )
}

const AA = 4.5
const NON_TEXT = 3

/* [foreground, background, minimum, required]. Non-required pairs only warn. */
const pairs = [
  ...["surface", "surface-raised", "surface-muted"].flatMap((background) => [
    ["text", background, AA, true],
    ["danger-text", background, AA, true],
    ["link", background, AA, true],
  ]),
  ["text-muted", "surface", AA, true],
  ["text-muted", "surface-raised", AA, true],
  ["text-muted", "surface-muted", AA, true],
  // A muted pane standing on the page (sidebar): a panel of its own in glass.
  ["text", "surface-pane", AA, true],
  ["text-muted", "surface-pane", AA, true],
  ["text", "surface-selected", AA, true],
  // Tooltips: text, muted titles and shortcuts on the tooltip surface.
  ["tooltip-text", "tooltip-bg", AA, true],
  ["tooltip-muted", "tooltip-bg", AA, true],
  ["text-on-accent", "accent", AA, true],
  ["text-on-accent", "accent-hover", AA, true],
  ["text-on-danger", "danger", AA, true],
  ["text-on-danger", "danger-hover", AA, true],
  ["success", "success-surface", AA, true],
  ["warning", "warning-surface", AA, true],
  ["info", "info-surface", AA, true],
  // Toast type icons and rich-colour text on the raised toast surface.
  ...["success", "warning", "info"].map((role) => [role, "surface-raised", AA, true]),
  ["danger-text", "danger-surface", AA, true],
  // Chips: a hue's 800 text on its 100 tint; neutral chips on tertiary.
  ...["blue", "red", "lime", "yellow", "cyan", "rose"].map((hue) => [`${hue}-800`, `${hue}-100`, AA, true]),
  ["text", "surface-tertiary", AA, true],
  // Code syntax on the code block surface.
  ...["keyword", "string", "literal", "function", "type", "property", "comment", "punctuation"].map((role) => [
    `code-${role}`,
    "code-bg",
    AA,
    true,
  ]),
  // Avatar initials: a hue's 800 on its 200; neutral 700 on 200.
  ...["blue", "red", "lime", "yellow", "cyan", "rose"].map((hue) => [`${hue}-800`, `${hue}-200`, AA, true]),
  ["neutral-700", "neutral-200", AA, true],
  ["focus-ring", "surface", NON_TEXT, true],
  // Chart series marks on the page and on cards. Slot 4 (yellow) is about
  // 2.9:1 in light; charts relieve it with tooltips and the data table.
  ...[1, 2, 3, 4, 5, 6].flatMap((slot) =>
    ["surface", "surface-raised"].map((background) => [`chart-${slot}`, background, NON_TEXT, slot !== 4])
  ),
  ["text-subtle", "surface", NON_TEXT, false],
  ["text-placeholder", "surface", NON_TEXT, false],
  ["border-strong", "surface", NON_TEXT, false],
  // Scrollbar thumbs: shown on hover only, so advisory.
  ["scrollbar-thumb", "surface", NON_TEXT, false],
  ["scrollbar-thumb-hover", "surface", NON_TEXT, false],
]

let failures = 0
for (const [tintName, tint] of Object.entries(tints)) {
  console.log(`\n${tintName}`)
  console.log(`${"pair".padEnd(40)} ${themes.map((theme) => theme.padStart(8)).join(" ")}`)
  for (const [foreground, background, minimum, required] of pairs) {
    const cells = themes.map((theme) => {
      const value = ratio(foreground, background, theme, tint)
      const passes = value >= minimum
      if (!passes && required) {
        failures++
      }
      const mark = passes ? " " : required ? "✗" : "!"
      return `${value.toFixed(2)}${mark}`.padStart(8)
    })
    console.log(`${`${foreground} / ${background} (≥${minimum})`.padEnd(40)} ${cells.join(" ")}`)
  }
}

console.log(failures ? `\n✗ ${failures} required pair(s) below minimum` : "\n✓ all required pairs pass (! = known/advisory)")
process.exit(failures ? 1 : 0)
