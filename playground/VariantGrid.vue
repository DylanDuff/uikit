<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch, type Component } from "vue"
import type { ComponentMeta } from "@uikit/components/meta"
import { useSectionState } from "./canvas/sectionState"

/*
 * Renders every size × variant combination a component's meta declares,
 * in the state the enclosing section has selected. New variants, sizes or
 * states added to a *.meta.ts file appear here automatically.
 */
const props = defineProps<{ component: Component; meta: ComponentMeta }>()

const label = props.meta.label ?? props.meta.name.charAt(0).toUpperCase() + props.meta.name.slice(1)
const labelled = props.meta.labelled ?? true
const state = useSectionState()
const preset = computed(() => props.meta.states[state.value] ?? {})
/** The state's props, plus an aria-label for previews shown without a visible label. */
const instanceProps = computed(() => ({ ...preset.value.props, ...(labelled ? {} : { "aria-label": label }) }))
const grid = ref<HTMLElement>()

// Instances remount on every state change (keyed below), so a state that
// needs a press (e.g. pending) gets fresh instances to press.
async function pressAll() {
  if (!preset.value.press) {
    return
  }
  await nextTick()
  grid.value?.querySelectorAll<HTMLElement>(".variant-grid-cell > *").forEach((instance) => instance.click())
}

onMounted(pressAll)
watch(state, pressAll, { flush: "post" })
</script>

<template>
  <div ref="grid" :key="state" class="variant-grid canvas-scroll" :style="{ '--variant-columns': meta.variants.length }">
    <span />
    <code v-for="variant in meta.variants" :key="variant" class="variant-grid-heading">{{ variant }}</code>
    <template v-for="size in meta.sizes" :key="size">
      <code class="variant-grid-heading">{{ size }}</code>
      <div v-for="variant in meta.variants" :key="variant" class="variant-grid-cell">
        <component
          :is="component"
          v-bind="instanceProps"
          :variant="variant"
          :size="size"
        >
          <template v-if="preset.asLink" #render="{ props: renderProps }">
            <a v-bind="renderProps" href="#">{{ label }}</a>
          </template>
          <template v-if="labelled" #default>
            <slot :variant="variant" :size="size">{{ label }}</slot>
          </template>
        </component>
      </div>
    </template>
  </div>
</template>
