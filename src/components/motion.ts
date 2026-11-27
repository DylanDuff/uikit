/*
 * Motion presets for script-driven animation (Web Animations, NumberFlow).
 * CSS transitions use `var(--ui-motion-*)` directly; code that animates
 * through JS reads the same preset from the element's computed style, so
 * a subtree that retunes a preset retunes its scripted motion too.
 */

/** A CSS <time> ("250ms", "0.25s") in milliseconds; 0 when unset. */
function toMs(time: string): number {
  const value = Number.parseFloat(time)
  if (Number.isNaN(value)) {
    return 0
  }
  return time.trim().endsWith("ms") ? value : value * 1000
}

/** `--ui-motion-<preset>` as Web Animations timing, read on `element`. */
export function readMotionTiming(element: Element, preset: string): EffectTiming {
  const style = getComputedStyle(element)
  return {
    duration: toMs(style.getPropertyValue(`--ui-motion-${preset}-duration`)),
    easing: style.getPropertyValue(`--ui-motion-${preset}-ease`).trim() || "ease-out",
  }
}
