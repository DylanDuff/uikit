<script setup lang="ts">
import { computed } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import { useCanvas } from "./controller"

const canvas = useCanvas()
const percent = computed(() => `${Math.round(canvas.scale.value * 100)}%`)
</script>

<template>
  <UiButton class="canvas-zoom-step" variant="ghost" size="md" icon="minus" title="Zoom out (-)" @click="canvas.zoomOut">Zoom out</UiButton>
  <UiButton variant="ghost" size="md" aria-label="Zoom to 100%" title="Zoom to 100% (Shift+0)" @click="canvas.zoomTo(1)">
    <span class="canvas-toolbar-percent">{{ percent }}</span>
  </UiButton>
  <UiButton class="canvas-zoom-step" variant="ghost" size="md" icon="plus" title="Zoom in (=)" @click="canvas.zoomIn">Zoom in</UiButton>
  <UiButton variant="ghost" size="md" icon="fit" title="Zoom to fit (Shift+1)" @click="canvas.fit()">Zoom to fit</UiButton>
</template>
