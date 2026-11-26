/*
 * Resolves the motion config in scripts/tokens.config.mjs: durations as
 * they are, easings as CSS values plus sampled curves (for graphs and the
 * raw-data API). Springs are solved analytically and written as linear().
 */
import { motion } from "../tokens.config.mjs"

const round = (value, places = 3) => Number(value.toFixed(places))

/*
 * Position of a unit spring released from 0 towards 1, at `time` seconds.
 * Apple's parameters: the perceptual `duration` is the undamped period and
 * `bounce` is 1 - damping ratio.
 */
function springPosition({ duration, bounce }, time) {
  const omega = (2 * Math.PI) / duration
  const dampingRatio = 1 - bounce
  if (dampingRatio >= 1) {
    return 1 - Math.exp(-omega * time) * (1 + omega * time)
  }
  const decay = dampingRatio * omega
  const damped = omega * Math.sqrt(1 - dampingRatio ** 2)
  return 1 - Math.exp(-decay * time) * (Math.cos(damped * time) + (decay / damped) * Math.sin(damped * time))
}

/** Seconds until the spring stays within `tolerance` of its target, to 10ms. */
function settleTime(spring, tolerance = 0.001) {
  const step = 0.001
  let settled = 0
  for (let time = 0; time < 10; time += step) {
    if (Math.abs(springPosition(spring, time) - 1) > tolerance) settled = time
  }
  return Math.ceil((settled + step) * 100) / 100
}

/** Point on a cubic-bezier easing at curve parameter `t` (not time). */
function bezierPoint([x1, y1, x2, y2], t) {
  const cubic = (a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3
  return [cubic(x1, x2), cubic(y1, y2)]
}

/*
 * Ramer-Douglas-Peucker: keeps only the samples needed to redraw the curve
 * within `tolerance` with straight lines, so linear() stays short.
 */
function simplify(points, tolerance = 0.002) {
  if (points.length < 3) return points
  const [x0, y0] = points[0]
  const [x1, y1] = points.at(-1)
  let furthest = 0
  let distance = 0
  for (let index = 1; index < points.length - 1; index++) {
    const [x, y] = points[index]
    const offset = Math.abs(y - (y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)))
    if (offset > distance) {
      distance = offset
      furthest = index
    }
  }
  if (distance <= tolerance) return [points[0], points.at(-1)]
  return [...simplify(points.slice(0, furthest + 1), tolerance).slice(0, -1), ...simplify(points.slice(furthest), tolerance)]
}

const percent = (x) => `${round(x * 100, 1)}%`
const linearCss = (points) =>
  `linear(${points.map(([x, y], index) => (index === 0 || index === points.length - 1 ? `${round(y)}` : `${round(y)} ${percent(x)}`)).join(", ")})`

/* CSS's `ease` keyword is cubic-bezier(0.25, 0.1, 0.25, 1). */
const keywordCurves = { linear: [0, 0, 1, 1], ease: [0.25, 0.1, 0.25, 1] }

function resolveEasing({ purpose, keyword, bezier, spring }) {
  if (keyword) {
    const { samples } = resolveEasing({ bezier: keywordCurves[keyword] })
    return { kind: "keyword", purpose, css: keyword, bezier: keywordCurves[keyword], samples }
  }
  if (bezier) {
    const samples = Array.from({ length: 41 }, (_, index) => bezierPoint(bezier, index / 40).map((value) => round(value)))
    return { kind: "cubic-bezier", purpose, css: `cubic-bezier(${bezier.join(", ")})`, bezier, samples }
  }
  const duration = settleTime(spring)
  const count = 120
  const raw = Array.from({ length: count + 1 }, (_, index) => {
    const x = index / count
    return [x, index === count ? 1 : springPosition(spring, x * duration)]
  })
  const samples = simplify(raw).map(([x, y]) => [round(x), round(y)])
  return {
    kind: "spring",
    purpose,
    css: linearCss(samples),
    spring: { ...spring, duration: { ms: Math.round(duration * 1000) } },
    samples,
  }
}

/*
 * A preset's phases: `enter` always, `exit` when it has one. Each phase is
 * a duration (step name or the spring's own) plus the preset's easing.
 */
function resolvePreset({ easing, duration, exit, stagger, ms, loop, purpose }, easings) {
  const springDuration = easings[easing].spring?.duration.ms
  const phase = (step) => ({
    duration: step ?? easing, // a spring's settle time is --ui-duration-{easing}
    ms: step ? motion.durations[step].ms : springDuration,
  })
  if (loop) return { purpose, easing, loop: true, enter: { duration: null, ms } }
  return {
    purpose,
    easing,
    enter: phase(duration),
    ...(exit ? { exit: phase(exit) } : {}),
    ...(stagger ? { stagger: { ms: stagger } } : {}),
  }
}

export function buildMotion() {
  const easings = Object.fromEntries(Object.entries(motion.easings).map(([name, easing]) => [name, resolveEasing(easing)]))
  const presets = Object.fromEntries(
    Object.entries(motion.presets).map(([name, preset]) => [name, resolvePreset(preset, easings)])
  )
  return { durations: motion.durations, easings, presets }
}
