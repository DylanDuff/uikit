/*
 * Resolves the typography, spacing and radius scales from
 * scripts/tokens.config.mjs into concrete values (px + rem).
 */
import { radius, space, typography } from "../tokens.config.mjs"

const rootPx = 16
const rem = (px) => `${Number((px / rootPx).toFixed(4))}rem`
const measure = (px) => ({ px, rem: rem(px) })

/** { xs: { size, lineHeight, tracking }, … } in scale order. */
export function buildTypeSteps() {
  const { baseSize, ratio, steps, grid, leading, trackingPerStep } = typography
  const ordered = Object.entries(steps).sort(([, a], [, b]) => a - b)
  const first = ordered[0][1]
  const last = ordered.at(-1)[1]
  return Object.fromEntries(
    ordered.map(([name, step]) => {
      const size = Math.round(baseSize * ratio ** step)
      // Leading multiplier tightens linearly from the smallest to the largest step.
      const progress = (step - first) / (last - first)
      const multiplier = leading.smallest + (leading.largest - leading.smallest) * progress
      const lineHeight = Math.max(grid, Math.round((size * multiplier) / grid) * grid)
      const tracking = Number((trackingPerStep * step).toFixed(3))
      return [name, { step, size: measure(size), lineHeight: measure(lineHeight), tracking: `${tracking}em` }]
    })
  )
}

export function buildTypography() {
  return { families: typography.families, weights: typography.weights, steps: buildTypeSteps() }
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
