<script setup lang="ts">
import { computed } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import ThemeSwitcher from "../ThemeSwitcher.vue"
import { useCanvas } from "./controller"

const canvas = useCanvas()
const percent = computed(() => `${Math.round(canvas.scale.value * 100)}%`)
</script>

<template>
  <div class="canvas-toolbar canvas-no-pan" role="toolbar" aria-label="Canvas">
    <strong class="canvas-toolbar-title">uikit</strong>
    <div class="playground-row" role="group" aria-label="Zoom">
      <UiButton variant="ghost" size="sm" aria-label="Zoom out" title="Zoom out (-)" @click="canvas.zoomOut">−</UiButton>
      <UiButton variant="ghost" size="sm" title="Zoom to 100% (Shift+0)" @click="canvas.zoomTo(1)">
        <span class="canvas-toolbar-percent">{{ percent }}</span>
      </UiButton>
      <UiButton variant="ghost" size="sm" aria-label="Zoom in" title="Zoom in (=)" @click="canvas.zoomIn">+</UiButton>
      <UiButton variant="ghost" size="sm" title="Zoom to fit (Shift+1)" @click="canvas.fit()">Fit</UiButton>
    </div>
    <ThemeSwitcher />
  </div>
</template>
