<script setup lang="ts">
import { computed } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import Icon from "../Icon.vue"
import { useCanvas } from "./controller"

const canvas = useCanvas()
const percent = computed(() => `${Math.round(canvas.scale.value * 100)}%`)
</script>

<template>
  <UiButton
    variant="ghost"
    size="sm"
    class="playground-icon-button"
    aria-label="Zoom out"
    title="Zoom out (-)"
    @click="canvas.zoomOut"
  >
    <Icon name="minus" />
  </UiButton>
  <UiButton variant="ghost" size="sm" aria-label="Zoom to 100%" title="Zoom to 100% (Shift+0)" @click="canvas.zoomTo(1)">
    <span class="canvas-toolbar-percent">{{ percent }}</span>
  </UiButton>
  <UiButton
    variant="ghost"
    size="sm"
    class="playground-icon-button"
    aria-label="Zoom in"
    title="Zoom in (=)"
    @click="canvas.zoomIn"
  >
    <Icon name="plus" />
  </UiButton>
  <UiButton
    variant="ghost"
    size="sm"
    class="playground-icon-button"
    aria-label="Zoom to fit"
    title="Zoom to fit (Shift+1)"
    @click="canvas.fit()"
  >
    <Icon name="fit" />
  </UiButton>
</template>
