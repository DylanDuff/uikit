<script setup lang="ts">
import CanvasSection from "./canvas/CanvasSection.vue"
import CanvasToolbar from "./canvas/CanvasToolbar.vue"
import CanvasZoomControls from "./canvas/CanvasZoomControls.vue"
import CanvasViewport from "./canvas/CanvasViewport.vue"
import { sections } from "./sections"
import ThemeSwitcher from "./ThemeSwitcher.vue"
</script>

<template>
  <CanvasViewport>
    <CanvasSection v-for="section in sections" :key="section.id" :title="section.title" :x="section.x" :y="section.y" :controls="section.controls">
      <component :is="section.component" />
    </CanvasSection>
    <template #overlay>
      <CanvasToolbar position="start" label="Theme">
        <ThemeSwitcher />
      </CanvasToolbar>
      <CanvasToolbar position="end" label="Zoom">
        <CanvasZoomControls />
      </CanvasToolbar>
    </template>
  </CanvasViewport>
</template>
