import { onBeforeUnmount, type Ref } from "vue"

/*
 * Pendulum sway for labels hanging under something that moves (the
 * slider's value tooltip under its thumb). While the anchor moves, each
 * label tilts against its horizontal velocity, as if dragged along by its
 * top; once the anchor has been still for a few frames (released, or
 * paused mid-drag), the inline tilt is dropped and the label's CSS transition (the `sway`
 * motion preset, a bouncy spring) swings it back upright.
 *
 * Everything runs in one rAF loop writing `rotate` straight to the
 * elements: no Vue reactivity per frame. The loop only runs between a
 * kick and the swing back. Reduced motion: no sway at all.
 */
export interface SwayTarget {
  /** What moves (its offsetLeft is sampled, so canvas zoom doesn't matter). */
  anchor: HTMLElement
  /** What tilts; give it transform-origin at its hanging point. */
  label: HTMLElement
}

/** Degrees of tilt per px/ms of anchor velocity, and the most it tilts. */
const tiltPerSpeed = 12
const maxTilt = 16
/** How quickly the tilt chases its target each frame (0–1). */
const follow = 0.3
/** Still frames before the label is released to spring back. */
const settleFrames = 4

interface Track {
  x: number
  tilt: number
  still: number
}

/**
 * `targets()` lists what to sway now (read on every frame, so thumbs can
 * come and go). Call the returned `kick` whenever the anchor may move: a
 * value change, a pointer down. A drag that pauses springs upright too,
 * and the next move kicks the loop again.
 */
export function useSway(targets: () => SwayTarget[], enabled: Ref<boolean> | (() => boolean)) {
  const isEnabled = typeof enabled === "function" ? enabled : () => enabled.value
  const tracks = new WeakMap<HTMLElement, Track>()
  let frame = 0
  let last = 0

  const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches

  function release(label: HTMLElement) {
    label.style.removeProperty("rotate")
    label.style.removeProperty("transition")
  }

  function step(now: number) {
    const elapsed = Math.max(1, now - last)
    last = now
    let moving = false
    for (const { anchor, label } of targets()) {
      const x = anchor.offsetLeft
      let track = tracks.get(label)
      if (!track) {
        track = { x, tilt: 0, still: 0 }
        tracks.set(label, track)
      }
      const speed = (x - track.x) / elapsed
      track.x = x
      track.still = Math.abs(speed) < 0.01 ? track.still + 1 : 0
      if (track.still >= settleFrames) {
        if (track.tilt !== 0) {
          track.tilt = 0
          release(label)
        }
        continue
      }
      moving = true
      // Moving right, the label lags left: with its origin at the top, a positive rotate swings its foot left.
      const target = Math.max(-maxTilt, Math.min(maxTilt, speed * tiltPerSpeed))
      track.tilt += (target - track.tilt) * follow
      label.style.transition = "none"
      label.style.rotate = `${track.tilt.toFixed(2)}deg`
    }
    frame = moving ? requestAnimationFrame(step) : 0
  }

  function kick() {
    if (frame || !isEnabled() || reduced()) {
      return
    }
    last = performance.now()
    // Start from where each anchor is now, so the first frame has no jump.
    for (const { anchor, label } of targets()) {
      const track = tracks.get(label)
      if (track) {
        track.still = 0
      } else {
        tracks.set(label, { x: anchor.offsetLeft, tilt: 0, still: 0 })
      }
    }
    frame = requestAnimationFrame(step)
  }

  onBeforeUnmount(() => cancelAnimationFrame(frame))
  return kick
}
