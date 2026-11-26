import { computed } from "vue"
import type { MotionPreview, ReplayPhase } from "./motion"

/*
 * Inline custom properties for the phase a preview is in: the exit phase
 * swaps in its own duration on the way back. `data-at` puts elements at
 * their start or end pose; CSS transitions do the rest.
 */
export function usePhaseStyle(preview: () => MotionPreview, phase: () => ReplayPhase) {
  return computed(() => {
    const { enter, exit } = preview()
    const current = phase() === "exit" && exit ? exit : enter
    return {
      at: phase() === "enter" ? "end" : "start",
      style: { "--motion-duration": current.duration, "--motion-ease": current.ease },
    }
  })
}

