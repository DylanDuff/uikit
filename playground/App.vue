<script setup lang="ts">
import CanvasSection from "./canvas/CanvasSection.vue"
import CanvasToolbar from "./canvas/CanvasToolbar.vue"
import CanvasViewport from "./canvas/CanvasViewport.vue"
import { sections } from "./sections"
</script>

<template>
  <CanvasViewport>
    <CanvasSection v-for="section in sections" :key="section.id" :title="section.title" :x="section.x" :y="section.y" :controls="section.controls">
      <component :is="section.component" />
    </CanvasSection>
    <template #overlay>
      <CanvasToolbar />
    </template>
  </CanvasViewport>
</template>
