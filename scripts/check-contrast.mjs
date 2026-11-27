/*
 * Asserts WCAG contrast for semantic colour pairs in both themes, at the
 * default (untinted) neutrals and at the warm ivory tint. Resolves
 * semantic.css through the same palette builder the generator uses.
 * Run with `pnpm check:contrast`; exits non-zero if a required pair fails.
 */
import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { clampToGamut, contrast, parseOklch } from "./lib/color.mjs"
import { buildHues, buildNeutral, resolveNeutral, themes } from "./lib/palette.mjs"
import { hues as hueSource } from "./tokens.config.mjs"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const read = (path) => readFileSync(resolve(root, path), "utf8")

/** `--ui-name: value;` declarations, whitespace collapsed. */
function declarations(css) {
  return Object.fromEntries(
    [...css.matchAll(/--ui-([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.replace(/\s+/g, " ").trim()])
  )
}

const semantic = declarations(read("src/css/tokens/semantic.css"))
const primitives = declarations(read("src/css/tokens/primitives.css"))
const hues = buildHues()
const neutral = buildNeutral()

const tints = {
  untinted: { hue: 0, chroma: 0, baseLightness: 1 },
  "warm ivory": { hue: parseOklch(hueSource.yellow["300"]).h, chroma: 0.0135, baseLightness: 0.982 },
}

/** Resolve a token name (without --ui-) to { l, c, h } for a theme and tint. */
function resolveToken(name, theme, tint) {
  if (name === "white" || name === "neutral-0") {
    return { l: 1, c: 0, h: 0 }
  }
  if (name === "black" || name === "neutral-1000") {
    return { l: 0, c: 0, h: 0 }
  }
  if (name === "base") {
    return theme === "light"
      ? clampToGamut({ l: tint.baseLightness, c: tint.chroma * 0.4, h: tint.hue })
      : resolveToken("neutral-50", theme, tint)
  }
  const stop = name.match(/^([a-z]+)-(\d+)$/)
  if (stop && stop[1] === "neutral") {
    return resolveNeutral(neutral[stop[2]][theme], tint)
  }
  if (stop && hues[stop[1]]) {
    return hues[stop[1]][stop[2]][theme]
  }
  const value = semantic[name] ?? primitives[name]
  if (!value) {
    throw new Error(`Unknown token --ui-${name}`)
  }
  return resolveValue(value, theme, tint)
}

function resolveValue(value, theme, tint) {
  const pair = value.match(/^light-dark\(var\(--ui-([\w-]+)\), var\(--ui-([\w-]+)\)\)$/)
  if (pair) {
    return resolveToken(theme === "light" ? pair[1] : pair[2], theme, tint)
  }
  const single = value.match(/^var\(--ui-([\w-]+)\)$/)
  if (single) {
    return resolveToken(single[1], theme, tint)
  }
  throw new Error(`Can't resolve "${value}": use var() or light-dark(var(), var())`)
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
  ["text", "surface-selected", AA, true],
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
]

let failures = 0
for (const [tintName, tint] of Object.entries(tints)) {
  console.log(`\n${tintName}`)
  console.log(`${"pair".padEnd(40)} ${themes.map((theme) => theme.padStart(8)).join(" ")}`)
  for (const [foreground, background, minimum, required] of pairs) {
    const cells = themes.map((theme) => {
      const ratio = contrast(resolveToken(foreground, theme, tint), resolveToken(background, theme, tint))
      const passes = ratio >= minimum
      if (!passes && required) {
        failures++
      }
      const mark = passes ? " " : required ? "✗" : "!"
      return `${ratio.toFixed(2)}${mark}`.padStart(8)
    })
    console.log(`${`${foreground} / ${background} (≥${minimum})`.padEnd(40)} ${cells.join(" ")}`)
  }
}

console.log(failures ? `\n✗ ${failures} required pair(s) below minimum` : "\n✓ all required pairs pass (! = known/advisory)")
process.exit(failures ? 1 : 0)
