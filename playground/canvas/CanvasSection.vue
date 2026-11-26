<script setup lang="ts">
import { readonly, ref, provide } from "vue"
import OptionSwitcher from "../OptionSwitcher.vue"
import { sectionStateKey } from "./sectionState"

/*
 * A Figma-style section: a framed group placed at fixed world coordinates.
 * With `states`, its header offers a picker that puts every component in
 * the section into that state (read via useSectionState()).
 */
const props = defineProps<{ title: string; x: number; y: number; states?: readonly string[] }>()

const state = ref(props.states?.[0] ?? "default")
provide(sectionStateKey, readonly(state))
</script>

<template>
  <section class="canvas-section" :style="{ left: `${x}px`, top: `${y}px` }" :aria-label="title">
    <header class="canvas-section-header">
      <h2 class="canvas-section-title">{{ title }}</h2>
      <OptionSwitcher
        v-if="states && states.length > 1"
        v-model="state"
        class="canvas-no-pan"
        :options="states"
        :label="`${title} state`"
      />
    </header>
    <div class="canvas-section-body canvas-no-pan">
      <slot />
    </div>
  </section>
</template>
