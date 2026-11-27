<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import UiNumber from "@uikit/components/UiNumber.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import { useCanvas } from "./controller"

const canvas = useCanvas()
const percent: Intl.NumberFormatOptions = { style: "percent", maximumFractionDigits: 0 }
</script>

<template>
  <UiTooltip content="Zoom out" shortcut="-" type="label">
    <UiButton class="canvas-zoom-step" variant="ghost" size="md" icon="minus" @click="canvas.zoomOut">Zoom out</UiButton>
  </UiTooltip>
  <UiTooltip content="Zoom to 100%" shortcut="shift+0" type="label">
    <UiButton variant="ghost" size="md" @click="canvas.zoomTo(1)">
      <UiNumber class="canvas-toolbar-percent" :value="canvas.scale.value" :format="percent" />
    </UiButton>
  </UiTooltip>
  <UiTooltip content="Zoom in" shortcut="=" type="label">
    <UiButton class="canvas-zoom-step" variant="ghost" size="md" icon="plus" @click="canvas.zoomIn">Zoom in</UiButton>
  </UiTooltip>
  <UiTooltip content="Zoom to fit" shortcut="shift+1" type="label">
    <UiButton variant="ghost" size="md" icon="fit" @click="canvas.fit()">Zoom to fit</UiButton>
  </UiTooltip>
</template>
