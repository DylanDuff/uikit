import { onBeforeUnmount, onMounted, ref } from "vue"
import tokens from "@uikit/tokens/tokens.json"

/*
 * Shared model for the Foundations motion previews. A preview plays one or
 * two phases (enter, then optionally exit back to the start); each phase is
 * a CSS duration + easing, read from the real tokens so the preview is
 * exactly what components get.
 */
export type Point = readonly [number, number]

export interface MotionPhase {
  /** CSS <time>, e.g. var(--ui-motion-popover-duration). */
  duration: string
  /** CSS <easing-function>, e.g. var(--ui-ease-out). */
  ease: string
  /** The same duration in ms, for scheduling. */
  ms: number
}

export interface MotionPreview {
  /** Curve samples [time, progress], 0-1 (progress may overshoot). */
  samples: readonly Point[]
  enter: MotionPhase
  exit?: MotionPhase
  /** Per-item delay when several items enter in sequence. */
  stagger?: { css: string; ms: number }
  /** Loops repeat (alternating) instead of playing once. */
  loop?: boolean
}

interface EasingToken {
  kind: string
  purpose: string
  css: string
  samples: Point[]
  spring?: { duration: { ms: number } }
}

interface PresetToken {
  purpose: string
  easing: string
  loop?: boolean
  enter: { duration: string | null; ms: number }
  exit?: { duration: string | null; ms: number }
  stagger?: { ms: number }
}

export const easings = tokens.motion.easings as unknown as Record<string, EasingToken>
export const presets = tokens.motion.presets as unknown as Record<string, PresetToken>

/* Curves with no duration of their own play over a second, so their shapes compare. */
const curvePreviewMs = 1000

export function easingPreview(name: string): MotionPreview {
  const easing = easings[name]
  const ms = easing.spring?.duration.ms ?? curvePreviewMs
  return {
    samples: easing.samples,
    enter: { duration: easing.spring ? `var(--ui-duration-${name})` : `${ms}ms`, ease: `var(--ui-ease-${name})`, ms },
  }
}

export function presetPreview(name: string): MotionPreview {
  const preset = presets[name]
  const phase = (suffix: string, ms: number): MotionPhase => ({
    duration: `var(--ui-motion-${name}${suffix}-duration)`,
    ease: `var(--ui-motion-${name}-ease)`,
    ms,
  })
  return {
    samples: easings[preset.easing].samples,
    enter: phase("", preset.enter.ms),
    exit: preset.exit && phase("-exit", preset.exit.ms),
    stagger: preset.stagger && { css: `var(--ui-motion-${name}-stagger)`, ms: preset.stagger.ms },
    loop: preset.loop,
  }
}

/** "200ms", or "var name · 200ms" style metrics for a phase. */
export const formatMs = (ms: number) => (ms >= 1000 ? `${ms / 1000}s` : `${ms}ms`)

export type ReplayPhase = "start" | "enter" | "exit"

/* How long the end pose holds before an exit phase plays back. */
const holdMs = 500
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

/**
 * Drives one preview: `play()` snaps to the start without transitions,
 * then transitions to the end with the enter phase and, if there is an
 * exit phase, back to the start with it. Plays once on mount.
 */
export function useReplay(preview: () => MotionPreview) {
  const phase = ref<ReplayPhase>("start")
  const instant = ref(true)
  let timer: ReturnType<typeof setTimeout> | undefined
  let run = 0

  async function play() {
    const current = ++run
    clearTimeout(timer)
    instant.value = true
    phase.value = "start"
    await nextFrame()
    if (current !== run) return
    instant.value = false
    phase.value = "enter"
    const { enter, exit, stagger } = preview()
    if (!exit) return
    const last = enter.ms + (stagger ? stagger.ms * (staggerCount - 1) : 0)
    timer = setTimeout(() => (phase.value = "exit"), last + holdMs)
  }

  onMounted(play)
  onBeforeUnmount(() => clearTimeout(timer))
  return { phase, instant, play }
}

/** Items shown for a staggered preset. */
export const staggerCount = 4

/** Live prefers-reduced-motion: the kit's reset makes every preview jump to its end. */
export function useReducedMotion() {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)")
  const reduced = ref(query.matches)
  const update = () => (reduced.value = query.matches)
  onMounted(() => query.addEventListener("change", update))
  onBeforeUnmount(() => query.removeEventListener("change", update))
  return reduced
}
