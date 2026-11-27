<script setup lang="ts">
import { provide, reactive, readonly } from "vue"
import OptionSelect from "../OptionSelect.vue"
import { defaultControlValues, sectionControlsKey, type SectionControls } from "./sectionState"

/*
 * A Figma-style section: a framed group placed at fixed world coordinates.
 * Each entry in `controls` becomes a dropdown in the header; content reads
 * the current values with useSectionControl(name) (useSectionState() for
 * the component preview `state`). `id` is set as [data-section], which
 * the camera finds it by (CanvasController.focusSection).
 */
const props = defineProps<{ id: string; title: string; x: number; y: number; controls?: SectionControls }>()

const values = reactive(defaultControlValues(props.controls))
provide(sectionControlsKey, readonly(values))
</script>

<template>
  <section class="canvas-section" :data-section="id" :style="{ left: `${x}px`, top: `${y}px` }" :aria-label="title">
    <header class="canvas-section-header">
      <h2 class="canvas-section-title">{{ title }}</h2>
      <div v-if="controls" class="canvas-section-controls canvas-no-pan">
        <template v-for="(options, name) in controls" :key="name">
          <OptionSelect
            v-if="options.length > 1"
            v-model="values[name]"
            :options="options"
            :label="`${title} ${name}`"
          />
        </template>
      </div>
    </header>
    <div class="canvas-section-body canvas-no-pan">
      <slot />
    </div>
  </section>
</template>
