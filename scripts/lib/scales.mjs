/*
 * Resolves the typography, spacing and radius scales from
 * scripts/tokens.config.mjs into concrete values (px + rem).
 */
import { radius, space, typography } from "../tokens.config.mjs"

const rootPx = 16
const rem = (px) => `${Number((px / rootPx).toFixed(4))}rem`
const measure = (px) => ({ px, rem: rem(px) })

/** { "large-title": { step, purpose, size, lineHeight, tracking }, … } largest first. */
export function buildTypeStyles() {
  const { baseSize, ratio, grid, leading, tracking, styles } = typography
  const stepValues = styles.map((style) => style.step)
  const lowest = Math.min(...stepValues)
  const highest = Math.max(...stepValues)
  return Object.fromEntries(
    styles.map(({ name, step, purpose }) => {
      const size = Math.round(baseSize * ratio ** step)
      // Leading loosens linearly from the top step to the bottom step.
      const progress = (step - lowest) / (highest - lowest)
      const multiplier = leading.smallest + (leading.largest - leading.smallest) * progress
      const lineHeight = Math.max(grid, Math.round((size * multiplier) / grid) * grid)
      const perStep = step < 0 ? tracking.belowPerStep : tracking.abovePerStep
      const em = Number((perStep * step).toFixed(3)) || 0
      return [name, { step, purpose, size: measure(size), lineHeight: measure(lineHeight), tracking: `${em}em` }]
    })
  )
}

export function buildTypography() {
  return { fonts: typography.fonts, weights: typography.weights, styles: buildTypeStyles() }
}

/** { px: …, 0: …, 1: …, … } */
export function buildSpace() {
  return {
    px: measure(1),
    ...Object.fromEntries(space.steps.map((step) => [step, measure(step * space.unit)])),
  }
}

export function buildRadius() {
  return Object.fromEntries(
    Object.entries(radius).map(([name, px]) => [name, name === "full" ? { px, rem: `${px}px` } : measure(px)])
  )
}
