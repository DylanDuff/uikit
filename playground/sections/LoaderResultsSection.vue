<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiLoader from "@uikit/components/UiLoader.vue"
import { loaderStates, resolvingLoaders, type LoaderState } from "@uikit/components/loader.meta"

/*
 * Spinners ending: each spinner in every result state. They load for a
 * moment, then resolve together; Replay runs it again (from loading, so
 * the transitions play).
 */
const results = loaderStates.filter((state) => state !== "loading")
const loadingFor = 1400

const resolved = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function replay() {
  clearTimeout(timer)
  resolved.value = false
  timer = setTimeout(() => (resolved.value = true), loadingFor)
}

const stateFor = (result: LoaderState) => (resolved.value ? result : "loading")

onMounted(replay)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="loader-results">
    <div class="variant-grid" :style="{ '--variant-columns': results.length }">
      <span />
      <code v-for="result in results" :key="result" class="variant-grid-heading">{{ result }}</code>
      <template v-for="variant in resolvingLoaders" :key="variant">
        <code class="variant-grid-heading">{{ variant }}</code>
        <div v-for="result in results" :key="result" class="variant-grid-cell">
          <UiLoader :variant="variant" size="lg" :state="stateFor(result)" />
        </div>
      </template>
    </div>
    <UiButton variant="secondary" size="sm" icon-start="refresh" @click="replay">Replay</UiButton>
  </div>
</template>
