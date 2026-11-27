<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, readonly, ref } from "vue"
import type { CanvasSectionEntry } from "../pages"
import { defaultControlValues, sectionControlsKey } from "../canvas/sectionState"

/*
 * A section's live content, shrunk to fit its frame (never enlarged): the
 * search palette's preview. Header pickers sit at their first option, as
 * on a freshly loaded canvas. It's inert: a look, not a second place to
 * use the component, so focus and the pointer stay with the palette.
 */
const props = defineProps<{ section: CanvasSectionEntry }>()
provide(sectionControlsKey, readonly(defaultControlValues(props.section.controls)))

const frame = ref<HTMLElement>()
const content = ref<HTMLElement>()
const scale = ref(1)

function fit() {
  const { clientWidth, clientHeight } = frame.value!
  const { offsetWidth, offsetHeight } = content.value!
  if (offsetWidth && offsetHeight) {
    scale.value = Math.min(1, clientWidth / offsetWidth, clientHeight / offsetHeight)
  }
}

const observer = new ResizeObserver(fit)
onMounted(() => {
  observer.observe(frame.value!)
  observer.observe(content.value!)
})
onBeforeUnmount(() => observer.disconnect())
</script>

<template>
  <div ref="frame" class="section-preview">
    <div ref="content" class="section-preview-content" :style="{ scale }" inert>
      <component :is="section.component" v-bind="section.props" />
    </div>
  </div>
</template>
