<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import EasingGraph from "./EasingGraph.vue"
import MotionTrack from "./MotionTrack.vue"
import { useReplay, type MotionPreview } from "./motion"

/*
 * One easing or preset: name, metrics and purpose beside its curve graph
 * and ball track. Plays on mount, on hover and from the replay button.
 * `card` stacks it (easing grid); `row` lays it out like a type style.
 */
const props = defineProps<{
  name: string
  metrics: string
  purpose: string
  preview: MotionPreview
  layout: "card" | "row"
}>()

const { phase, instant, play } = useReplay(() => props.preview)
</script>

<template>
  <div class="motion-specimen" :data-layout="layout" @mouseenter="play">
    <div class="motion-specimen-info">
      <div class="motion-specimen-heading">
        <code class="motion-specimen-name">{{ name }}</code>
        <UiTooltip :content="`Replay ${name}`" type="label">
          <UiButton variant="ghost" size="sm" icon="refresh" @click="play">Replay {{ name }}</UiButton>
        </UiTooltip>
      </div>
      <code class="motion-specimen-metrics">{{ metrics }}</code>
      <span class="motion-specimen-purpose">{{ purpose }}</span>
    </div>
    <EasingGraph
      :preview="preview"
      :phase="phase"
      :instant="instant"
      :width="layout === 'row' ? 120 : 208"
      :height="layout === 'row' ? 80 : 144"
    />
    <MotionTrack :preview="preview" :phase="phase" :instant="instant" :width="layout === 'row' ? 240 : 208" />
  </div>
</template>
